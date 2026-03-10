import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/Header";

export const Route = createFileRoute("/debug")({
	component: App,
	loader: ({ context }) => ({ user: context.user }),
});

function App() {
	const { user } = Route.useLoaderData();
	return (
		<div className="">
			<Header loggedIn={!!user} naked />
			<main className="bg-[#282c34] text-white text-[calc(10px+2vmin)] p-24 min-h-screen wrap-anywhere">
				{Object.entries(user || {}).map(([key, value]) => (
					<div key={key}>
						<strong>{key}:</strong> {JSON.stringify(value, null, 2)}
					</div>
				))}
			</main>
		</div>
	);
}
