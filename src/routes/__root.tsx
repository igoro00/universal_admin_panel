import type { QueryClient } from "@tanstack/react-query";
import {
	ClientOnly,
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
} from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider, Toaster } from "@/components/ui";
import { auth } from "@/integrations/better-auth/auth";
import appCss from "../styles.css?url";
import { sidebarMiddleware, themeMiddleware } from "@/start";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";

interface MyRouterContext {
	queryClient: QueryClient;
}

export const getUser = createServerFn().handler(async () => {
	const session = await auth.api.getSession({ headers: getRequestHeaders() });
	if (!session) {
		return { user: null };
	}
	return {
		user: {
			...session.user,
			impersonatedBy: session.session.impersonatedBy ?? null,
		},
	};
});

export const getSidebarState = createServerFn()
	.middleware([sidebarMiddleware])
	.handler(({ context }) => context.sidebarState);

export const getTheme = createServerFn()
	.middleware([themeMiddleware])
	.handler(({ context }) => context.theme);

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "TanStack Start Starter",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	component: RootDocument,
	notFoundComponent: () => <div>404</div>,
	beforeLoad: async () => {
		return {
			...(await getUser()),
			sidebarState: await getSidebarState(),
			theme: await getTheme(),
		};
	},
	loader: ({ context }) => {
		return {
			user: context.user,
			sidebarState: context.sidebarState,
			theme: context.theme,
		};
	},
});

function RootDocument() {
	const { sidebarState, theme } = Route.useLoaderData();

	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body suppressHydrationWarning>
				<ThemeProvider defaultTheme={theme} cookieName="theme">
					<SidebarProvider defaultOpen={sidebarState}>
						<Toaster position="top-center" closeButton />
						<div className="flex-1 w-screen">
							<Outlet />
						</div>
						<ClientOnly fallback={null}>
							<TanStackDevtools
								config={{
									position: "bottom-right",
								}}
								plugins={[
									{
										name: "Tanstack Router",
										render: <TanStackRouterDevtoolsPanel />,
									},
									TanStackQueryDevtools,
								]}
							/>
						</ClientOnly>
					</SidebarProvider>
				</ThemeProvider>
				<Scripts />
			</body>
		</html>
	);
}
