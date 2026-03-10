"use client";

import {
	createContext,
	memo,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import z from "zod";

export interface UseThemeProps {
	setTheme: React.Dispatch<React.SetStateAction<string>>;
	theme: TTheme;
	systemTheme: TResolvedTheme;
	resolvedTheme: TResolvedTheme;
}

export interface ThemeProviderProps extends React.PropsWithChildren {
	cookieName: string;
	defaultTheme: string;
}
const colorSchemes = ["light", "dark"];
const themes = ["light", "dark", "system"];
export const themeValidator = z.enum(themes).default("system");
type TTheme = z.infer<typeof themeValidator>;
export const resolvedThemeValidator = z.enum(colorSchemes);
type TResolvedTheme = z.infer<typeof resolvedThemeValidator>;

const MEDIA = "(prefers-color-scheme: dark)";
const ThemeContext = createContext<UseThemeProps | undefined>(undefined);
const defaultContext: UseThemeProps = {
	setTheme: (_) => {},
	theme: "system",
	systemTheme: "light",
	resolvedTheme: "light",
};

export const useTheme = () => useContext(ThemeContext) ?? defaultContext;

export const ThemeProvider = (props: ThemeProviderProps): React.ReactNode => {
	const context = useContext(ThemeContext);
	// Ignore nested context providers, just passthrough children
	if (context) return props.children;
	return <Theme {...props} />;
};

const Theme = ({ cookieName, defaultTheme, children }: ThemeProviderProps) => {
	const [theme, setThemeState] = useState(defaultTheme);
	const [systemTheme, setSystemTheme] = useState<TResolvedTheme>(
		getSystemTheme(),
	);

	// apply selected theme function (light, dark, system)
	const applyTheme = useCallback((theme: string) => {
		let resolved = theme;

		// If theme is system, resolve it before setting theme
		if (theme === "system") {
			resolved = getSystemTheme();
		}

		const d = document.documentElement;
		d.classList.remove(...themes);
		d.classList.add(resolved);
	}, []);

	useEffect(() => {
		applyTheme(theme);
	}, [theme, applyTheme]);

	// Set theme state and save to cookie
	const setTheme = useCallback(
		(value: React.SetStateAction<TTheme>) => {
			const newTheme = typeof value === "function" ? value(theme) : value;
			setThemeState(newTheme);

			// biome-ignore lint/suspicious/noDocumentCookie: No jak inaczej ustawić cookie?
			document.cookie = `${cookieName}=${newTheme}; path=/; max-age=${Number.MAX_SAFE_INTEGER}`;
		},
		[theme, cookieName],
	);

	const handleMediaQuery = useCallback(
		(e: MediaQueryListEvent | MediaQueryList) => {
			setSystemTheme(getSystemTheme(e));

			if (theme === "system") {
				applyTheme("system");
			}
		},
		[theme, applyTheme],
	);

	// Always listen to System preference
	useEffect(() => {
		const media = window.matchMedia(MEDIA);

		// Intentionally use deprecated listener methods to support iOS & old browsers
		media.addEventListener("change", handleMediaQuery);
		handleMediaQuery(media);

		return () => media.removeEventListener("change", handleMediaQuery);
	}, [handleMediaQuery]);

	// localStorage event handling, allow to sync theme changes between tabs
	// useEffect(() => {
	// 	const handleStorage = (e: StorageEvent) => {
	// 		if (e.key !== cookieName) {
	// 			return;
	// 		}

	// 		// If default theme set, use it if localstorage === null (happens on local storage manual deletion)
	// 		const theme = e.newValue || defaultTheme;
	// 		setTheme(theme);
	// 	};

	// 	window.addEventListener("storage", handleStorage);
	// 	return () => window.removeEventListener("storage", handleStorage);
	// }, [setTheme, defaultTheme, cookieName]);

	const providerValue = useMemo<UseThemeProps>(
		() => ({
			theme,
			resolvedTheme: theme === "system" ? getSystemTheme() : theme,
			systemTheme,
			setTheme,
		}),
		[theme, setTheme, systemTheme],
	);

	return (
		<ThemeContext.Provider value={providerValue}>
			<ThemeScript defaultTheme={defaultTheme} />
			{children}
		</ThemeContext.Provider>
	);
};

const ThemeScript = memo(({ defaultTheme }: { defaultTheme: TTheme }) => {
	return (
		<script
			suppressHydrationWarning
			// biome-ignore lint/security/noDangerouslySetInnerHtml: Needed to inject script before hydration
			dangerouslySetInnerHTML={{
				__html: `(${script.toString()})(${JSON.stringify(defaultTheme)})`,
			}}
		/>
	);
});

const getSystemTheme = (
	e?: MediaQueryList | MediaQueryListEvent,
): "dark" | "light" => {
	if (typeof window === "undefined") return "light";
	const event = e ?? window.matchMedia(MEDIA);
	const isDark = event.matches;
	const systemTheme = isDark ? "dark" : "light";
	return systemTheme;
};
export function script(theme: TTheme) {
	const getSystemTheme = (): TResolvedTheme => {
		const event = window.matchMedia("(prefers-color-scheme: dark)");
		return event.matches ? "dark" : "light";
	};
	const el = document.documentElement;
	const colorSchemes = ["dark", "light"];
	el.classList.remove(...colorSchemes);
	el.classList.add(theme === "system" ? getSystemTheme() : theme);
}
