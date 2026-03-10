import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	type ColDef,
	colorSchemeDark,
	colorSchemeLight,
	themeQuartz,
} from "ag-grid-community";
import { AgGridReact, type CustomCellRendererProps } from "ag-grid-react";
import { useMemo } from "react";
import { useTheme } from "@/components/theme-provider";

import { Button } from "@/components/ui";
import { authClient } from "@/integrations/better-auth/auth-client";
import type { UserWithRole } from "better-auth/plugins";

export const Route = createFileRoute("/_authed/_admin/users")({
	component: RouteComponent,
	loader: async () => ({
		users: await authClient.admin.listUsers({
			query: {
				limit: Number.MAX_SAFE_INTEGER,
			},
		}),
	}),
});

function RouteComponent() {
	const { users } = Route.useLoaderData();
	const navigate = useNavigate();
	const colDefs = useMemo<ColDef<UserWithRole>[]>(
		(): ColDef<UserWithRole>[] => [
			{ field: "id" },
			{ field: "name" },
			{
				headerName: "Podszyj się",
				cellRenderer: (params: CustomCellRendererProps) => {
					return (
						<Button
							onClick={async () => {
								await authClient.admin.impersonateUser({
									userId: params.data.id,
								});
								localStorage.removeItem("auth_token");
								navigate({ to: "/app" });
							}}
						>
							Podszyj się
						</Button>
					);
				},
			},
		],
		[navigate],
	);
	const { resolvedTheme } = useTheme();
	return (
		<div className="flex-1 flex flex-col p-10 gap-6">
			{(() => {
				return (
					<AgGridReact
						theme={themeQuartz.withPart(
							resolvedTheme === "dark" ? colorSchemeDark : colorSchemeLight,
						)}
						className="flex-1 w-full"
						rowData={users.data?.users ?? []}
						columnDefs={colDefs}
					/>
				);
			})()}
		</div>
	);
}
