import { Avatar, AvatarFallback, Input } from "@/components/ui";
import { Field, FieldLabel } from "@/components/ui/field";
import { AvatarImage } from "@radix-ui/react-avatar";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/me")({
	component: RouteComponent,
	staticData: {
		title: "Mój profil"
	},
	loader: ({ context, location }) => {
		if (!context.user) {
			throw redirect({
				to: "/login",
				search: { redirectTo: location.pathname },
			});
		}
		return { user: context.user };
	},
});

function RouteComponent() {
	const { user } = Route.useLoaderData();

	return (
		<main className="p-8 flex flex-col items-center justify-start min-h-screen">
			<div className="flex-1 w-full max-w-120 md:w-120 flex flex-col gap-4">
				<Avatar className="w-32 h-32 mb-4">
					<AvatarImage
						src={user.image || undefined}
						alt={user.name || "User Avatar"}
						className="object-cover"
					/>
					<AvatarFallback className="text-5xl">
						{user.name?.charAt(0).toLocaleUpperCase()}
					</AvatarFallback>
				</Avatar>
				<h1>Cześć {user.name}!</h1>
				<Field>
					<FieldLabel htmlFor="name">Nazwa użytkownika</FieldLabel>
					<Input
						name={"name"}
						value={user.name}
						disabled
						placeholder="Wprowadź nazwę użytkownika"
					/>
				</Field>
				<Field>
					<FieldLabel htmlFor="email">Adres e-mail</FieldLabel>
					<Input
						name={"email"}
						value={user.email}
						disabled
						placeholder="Wprowadź adres e-mail"
					/>
				</Field>
				<Field>
					<FieldLabel htmlFor="avatar">Awatar</FieldLabel>
					<Input
						name={"avatar"}
						value={user.image ?? "Brak danych"}
						disabled
						placeholder="Wprowadź adres URL awatara"
					/>
				</Field>
			</div>
		</main>
	);
}
