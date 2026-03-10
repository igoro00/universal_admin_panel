import { useMemo } from "react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarRail,
	SidebarHeader,
} from "@/components/ui/sidebar";
import { SidebarNode, type SidebarNodeProps } from "./ui/SidebarNode";
import { NavUser } from "./nav-user";
import { Separator } from "./ui";

export type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
	user?: {
		id: string;
		createdAt: Date;
		updatedAt: Date;
		email: string;
		emailVerified: boolean;
		name: string;
		image?: string | null;
		banned?: boolean | null;
		role?: string | null;
		banReason?: string | null;
		banExpires?: Date | null;
		impersonatedBy: string | null;
	};
};

const nodes: SidebarNodeProps[] = [
	{
		title: "Strona Główna",
		items: [
		],
	},
	{
		title: "Tylko dla pracowników",
		items: [
			{
				title: "Użytkownicy",
				url: "/users",
				adminOnly: true,
			},
		],
	},
	{
		title: "Debug",
		url: "/debug",
		adminOnly: true,
	},
];

export function AppSidebar({ user, ...props }: AppSidebarProps) {
	const role = user?.role ?? "user";
	const data = useMemo<SidebarNodeProps[]>(() => nodes, []);

	return (
		<Sidebar {...props}>
			<SidebarHeader>
				<h1 className="font-serif">[EXAMPLE TITLE]</h1>
				<Separator />
			</SidebarHeader>
			<SidebarContent className="">
				{/* We create a collapsible SidebarGroup for each parent. */}
				{data.map((item) => (
					<SidebarNode key={item.title} {...item} role={role} />
				))}
			</SidebarContent>
			<SidebarFooter>
				{user && (
					<NavUser
						user={{
							name: user.name,
							email: user.email,
							avatar: user.image ?? undefined,
							impersonated: user.impersonatedBy !== null,
						}}
					/>
				)}
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
