import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { FileRoutesByTo } from "@/routeTree.gen";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from ".";
import { useState } from "react";

export type SidebarNodeProps = { title: string } & (
	| {
			url: keyof FileRoutesByTo;
			adminOnly: boolean;
	  }
	| {
			items: SidebarNodeProps[];
	  }
);

function isNodeVisible(node: SidebarNodeProps, role: string ): boolean {
	if ("items" in node) {
		return node.items.some((item) => isNodeVisible(item, role));
	} else {
		if (!node.adminOnly) {
			return true;
		}
		if (role === "admin") {
			return true;
		}
		return false;
	}
}

export function SidebarNode(props: SidebarNodeProps & { role: string }) {
	const routerState = useRouterState();
	const [opened, setOpened] = useState(true);
	const currentRoute = routerState.matches.at(-1)?.fullPath;
	if (isNodeVisible(props, props.role) === false) {
		return null;
	}

	if ("items" in props) {
		return (
			<Collapsible
				key={props.title}
				title={props.title}
				open={opened}
				onOpenChange={setOpened}
				className="group/collapsible"
			>
				<SidebarGroup>
					<SidebarGroupLabel
						asChild
						className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sm"
					>
						<CollapsibleTrigger>
							{props.title}{" "}
							<ChevronRight
								className={`ml-auto transition-transform ${opened ? "rotate-90" : ""}`}
							/>
						</CollapsibleTrigger>
					</SidebarGroupLabel>
					<CollapsibleContent>
						<SidebarGroupContent>
							<SidebarMenu>
								{props.items
									.filter((item) => isNodeVisible(item, props.role))
									.map((item) => (
										<SidebarNode key={item.title} {...item} role={props.role} />
									))}
							</SidebarMenu>
						</SidebarGroupContent>
					</CollapsibleContent>
				</SidebarGroup>
			</Collapsible>
		);
	} else {
		return (
			<SidebarMenuItem key={props.title}>
				<SidebarMenuButton asChild isActive={currentRoute === props.url}>
					<Link to={props.url}>{props.title}</Link>
				</SidebarMenuButton>
			</SidebarMenuItem>
		);
	}
}
