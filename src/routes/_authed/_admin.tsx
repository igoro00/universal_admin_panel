import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/_admin")({
	beforeLoad: async ({ context }) => {
		if (context.user?.role !== "admin") {
			throw redirect({
				to: "/forbidden",
			});
		}
	},
});
