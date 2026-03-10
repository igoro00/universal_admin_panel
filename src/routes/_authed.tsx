import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";
import Header from "@/components/Header";
import { createMiddleware } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { auth } from "@/integrations/better-auth/auth";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/shadcn-io/spinner";

export const authMiddleware = createMiddleware().server(async ({ next }) => {
	const headers = getRequestHeaders();
	const session = await auth.api.getSession({ headers });
	if (!session) {
		throw redirect({ to: "/login" });
	}
	return await next({
		context: {
			user: session.user,
		},
	});
});

export const Route = createFileRoute("/_authed")({
	beforeLoad: async ({ context, location }) => {
		if (!context.user) {
			throw redirect({
				to: "/login",
				search: { redirectTo: location.pathname },
			});
		}
		if (location.pathname !== "/banned") {
			if (context.user.banned) {
				throw redirect({ to: "/banned" });
			}
		}
	},
	loader: ({ context }) => ({ user: context.user! }),
	component: () => {
		const { user } = Route.useLoaderData();
		return (
			<div className="flex">
				<AppSidebar user={user} suppressHydrationWarning />
				<div className="flex-1 min-h-screen flex flex-col">
					<Header loggedIn={!!user} />
					<main className="flex-1 flex flex-col justify-center">
						<Suspense fallback={<Spinner className="self-center" />}>
							<Outlet />
						</Suspense>
					</main>
				</div>
			</div>
		);
	},
});
