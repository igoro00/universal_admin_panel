import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";
import { Button, Input } from "@/components/ui";
import { authClient } from "@/integrations/better-auth/auth-client";
import { useIsHydrated } from "../hooks/useIsHydrated";

const validateSearch = z.object({
	redirectTo: z.string().optional(),
});

export const Route = createFileRoute("/login")({
	validateSearch: validateSearch,
	component: RouteComponent,
	beforeLoad: async ({ context, search }) => {
		if (context.user?.id && search.redirectTo) {
			throw redirect({ to: search.redirectTo });
		}
	},
});

function RouteComponent() {
	const navigate = useNavigate();
	const { redirectTo } = Route.useSearch();
	const isHydrated = useIsHydrated();
	return (
		<div className="flex items-center justify-center h-screen w-full flex-col">
			<form
				className="w-120 flex flex-col gap-4 items-center -mt-7"
				onSubmit={(e) => {
					e.preventDefault();
					const formData = new FormData(e.currentTarget);
					authClient.signIn.email(
						{
							email: formData.get("email") as string,
							password: formData.get("password") as string,
						},
						{
							onError: (error) => {
								console.log("Login failed:", error);
								toast.error("Invalid email or password", {
									className:
										"![box-shadow:inset_0_0_5px_rgba(255,0,0,0.6)] !text-red",
								});
							},
							onSuccess: (data) => {
								console.log("Login successful:", data);
								navigate({ to: redirectTo ?? "/me" });
							},
						},
					);
				}}
			>
				<h1 className="text-5xl font-bold font-serif">[TITLE HERE]</h1>
				<Input name="email" placeholder="Enter your email" type="email" />
				<Input
					name="password"
					placeholder="Enter your password"
					type="password"
				/>
				<Button type="submit" disabled={!isHydrated}>
					Login
				</Button>
			</form>
		</div>
	);
}
