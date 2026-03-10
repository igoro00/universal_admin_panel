import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: 1000 * 60, // 1 minute
				retry: false,
				refetchOnWindowFocus: true,
				refetchOnMount: true,
				refetchOnReconnect: true,
			},
		},
	});

	const router = createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		// defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		// defaultErrorComponent: DefaultCatchBoundary,
		// defaultNotFoundComponent: () => <h1>Not Found</h1>,
	});
	setupRouterSsrQueryIntegration({
		router,
		queryClient,
	});

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
	interface StaticDataRouteOption {
	  title?: string
	}
}
