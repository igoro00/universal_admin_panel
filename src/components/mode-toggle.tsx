import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui";
import { ModeToggleIcon } from "./ui/ModeToggleIcon";

export function ModeToggle() {
	const { theme, setTheme } = useTheme();
	return (
		<div className="h-full flex flex-col items-center justify-center">
			<Tooltip>
				<TooltipTrigger className="w-12 h-12" asChild>
					<Button
						variant="ghost"
						size="icon"
						onClick={() => {
							if (theme === "light") setTheme("dark");
							else if (theme === "dark") setTheme("system");
							else setTheme("light");
						}}
					>
						<ModeToggleIcon theme={theme} />
					</Button>
				</TooltipTrigger>
				<TooltipContent>
					<p>
						Zmień motyw na{" "}
						{theme === "light"
							? "ciemny"
							: theme === "dark"
								? "systemowy"
								: "jasny"}
					</p>
				</TooltipContent>
			</Tooltip>
		</div>
	);
}
