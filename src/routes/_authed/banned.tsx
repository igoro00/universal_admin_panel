import { Button } from "@/components/ui";
import { authClient } from "@/integrations/better-auth/auth-client";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/banned")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="w-full flex flex-col items-center text-center align-center mt-50">
			<h1>Zostałeś zbanowany.</h1>
			<p>Skontaktuj się z administratorem, aby uzyskać więcej informacji.</p>
			<Button
				className="mt-4"
				onClick={() => {
					authClient.signOut();
				}}
			>
				Wyloguj się
			</Button>
		</div>
	);
}
