import { Link, useMatches, useNavigate } from "@tanstack/react-router";
import { ModeToggle } from "./mode-toggle";
import { Button, SidebarTrigger } from "./ui";
import { authClient } from "@/integrations/better-auth/auth-client";

type HeaderProps = {
	loggedIn: boolean;
	naked?: boolean;
	className?: string;
};

export default function Header({
	loggedIn,
	naked = false,
	className,
}: HeaderProps) {
	const navigate = useNavigate();
	const matches = useMatches();

	// Get the last match that has a title defined
	const lastMatchWithTitle = [...matches]
		.reverse()
		.find((m) => m.staticData?.title);
	const title = lastMatchWithTitle?.staticData?.title || "";
	return (
		<header
			className={`flex h-16 shrink-0 items-center gap-2 border-b px-4 ${className}`}
		>
			{!naked && <SidebarTrigger className="-ml-1" />}
			{!naked && <h2>{title}</h2>}
			{naked && <h1 className="font-serif">Discount Tracker</h1>}
			<div className="flex-1" />
			{!loggedIn && (
				<>
					<Button asChild variant="secondary">
						<Link to="/register">Zarejestruj się</Link>
					</Button>
					<Button asChild variant="default">
						<Link to="/login">Zaloguj się</Link>
					</Button>
				</>
			)}
			{loggedIn && (
				<Button
					onClick={async () => {
						await authClient.signOut();
						localStorage.removeItem("auth_token");
						navigate({ to: "/" });
					}}
					variant="secondary"
				>
					Wyloguj się
				</Button>
			)}
			<ModeToggle />
		</header>
	);
}
