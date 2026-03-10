import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/Header";
import FloatingLines from "@/components/ui/FloatingLines";
import { useTheme } from "@/components/theme-provider";

export const Route = createFileRoute("/")({
	component: App,
	loader: ({ context }) => ({ user: context.user }),
});

const colorDark = ["#cf1786", "#0000FF", "#FF0000"];
const colorLight = ["#00422e", "#616100", "#003838"];
function App() {
	const { user } = Route.useLoaderData();
	const { resolvedTheme } = useTheme();
	return (
		<div className="min-h-screen w-full flex flex-col flex-1 z-20">
			<Header
				className="bg-transparent z-10 w-full border-none"
				loggedIn={!!user}
				naked
			/>
			<div className="w-full h-full z-0 absolute bg-background">
				<FloatingLines
					linesGradient={resolvedTheme === "light" ? colorLight : colorDark}
					enabledWaves={["top", "middle", "bottom"]}
					lineCount={[10, 10, 10]}
					lineDistance={[100, 90, 95]}
					bendRadius={5.0}
					bendStrength={6.967}
					interactive={true}
					parallax={true}
					animationSpeed={1}
					mixBlendMode={"exclusion"}
				/>
			</div>
			<main className="z-10 max-w-5xl flex-1 mx-4 self-center flex flex-col justify-center gap-12 pointer-events-none">
				<div>
					<h1 className="text-5xl font-bold text-center">
						[PLACEHOLDER TITLE]
					</h1>
					<p className="text-xl text-center">
						[PLACEHOLDER DESCRIPTION]
					</p>
				</div>
				<div className="flex flex-col md:flex-row gap-8">
					<div className="bg-transparent rounded-lg p-6 shadow-lg border-accent border backdrop-blur-sm">
						<h2 className="text-2xl font-semibold mb-2">[PLACEHOLDER FEATURE 1]</h2>
						<p>[PLACEHOLDER FEATURE 1 DESCRIPTION]</p>
					</div>
					<div className="bg-transparent rounded-lg p-6 shadow-lg border-accent border backdrop-blur-sm">
						<h2 className="text-2xl font-semibold mb-2">
							[PLACEHOLDER FEATURE 2]
						</h2>
						<p>[PLACEHOLDER FEATURE 2 DESCRIPTION]</p>
					</div>
				</div>
			</main>
		</div>
	);
}
