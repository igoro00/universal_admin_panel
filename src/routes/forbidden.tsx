import { Button } from "@/components/ui";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/forbidden")({
	component: RouteComponent,
});

function RouteComponent() {
	const router = useRouter();

	return (
		<div className="flex items-center justify-center h-screen w-full flex-col">
			<h1 className="text-5xl font-bold font-serif">403 - Forbidden</h1>
			<p className="mt-4 text-lg">
				You do not have permission to access this page.
			</p>
			<Button className="mt-6" onClick={() => router.history.back()}>
				Go Back
			</Button>
		</div>
	);
}