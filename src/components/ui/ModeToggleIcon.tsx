import { Monitor, Moon, Sun } from "lucide-react";

export function ModeToggleIcon({ theme }: { theme: string }) {
	const defaultCSS = "transition-all absolute";
	const enabledCSS = `${defaultCSS} h-[1.2rem] w-[1.2rem] scale-100 rotate-0`;
	const disabledCSS = `${defaultCSS} h-0 w-0 scale-0 -rotate-90`;
	return (
		<>
			<Sun
				className={theme === "light" ? enabledCSS : disabledCSS}
				suppressHydrationWarning
			/>
			<Moon
				className={theme === "dark" ? enabledCSS : disabledCSS}
				suppressHydrationWarning
			/>
			<Monitor
				className={theme === "system" ? enabledCSS : disabledCSS}
				suppressHydrationWarning
			/>
		</>
	);
}
