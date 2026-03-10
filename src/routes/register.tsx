import { Button, Input } from "@/components/ui";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui";
import { authClient } from "@/integrations/better-auth/auth-client";
import { useForm } from "@tanstack/react-form";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";

export const Route = createFileRoute("/register")({
	loader: async ({ context }) => ({ user: context.user }),
	component: RouteComponent,
});

const registerValidator = z
	.object({
		name: z.string().min(1),
		email: z.email(),
		password: z
			.string()
			.min(8, "Hasło musi mieć co najmniej 8 znaków")
			.refine(
				(val) => /[A-Z]/.test(val),
				"Hasło musi zawierać co najmniej jedną wielką literę",
			)
			.refine(
				(val) => /[a-z]/.test(val),
				"Hasło musi zawierać co najmniej jedną małą literę",
			)
			.refine(
				(val) => /[0-9]/.test(val),
				"Hasło musi zawierać co najmniej jedną cyfrę",
			)
			.refine(
				(val) => /[!@#$%^&*(),.?":{}|<>]/.test(val),
				"Hasło musi zawierać co najmniej jeden znak specjalny",
			),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Hasła muszą być identyczne",
		path: ["confirmPassword"],
	});

function RouteComponent() {
	const { user } = Route.useLoaderData();
	const navigate = useNavigate();
	const form = useForm({
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
		validators: { onSubmit: registerValidator },
		onSubmit: (f) => {
			authClient.signUp.email(
				{
					name: f.value.name,
					email: f.value.email,
					password: f.value.password,
				},
				{
					onSuccess: () => {
						toast.success("Rejestracja powiodła się");
						navigate({ to: "/login" });
					},
					onError: (error) => {
						console.log("Register failed:", error);
						toast.error("Rejestracja nie powiodła się", {
							className:
								"![box-shadow:inset_0_0_5px_rgba(255,0,0,0.6)] !text-red",
						});
					},
				},
			);
		},
	});

	if (user) {
		return (
			<main className="flex flex-col items-center justify-center min-h-screen gap-8">
				<h1 className="text-2xl font-bold mb-4">You are already logged in.</h1>
				<Button asChild>
					<Link to="/me">Go to App</Link>
				</Button>
			</main>
		);
	}

	return (
		<div className="flex items-center justify-center h-screen w-full flex-col p-8">
			<h1 className="text-5xl font-bold font-serif">shop</h1>
			<form
				id="register-form"
				className="w-full max-w-120 md:w-120 flex flex-col gap-4 items-center"
				onSubmit={(e) => {
					e.preventDefault();
					e.stopPropagation();
					form.handleSubmit(e);
				}}
			>
				<FieldGroup>
					<form.Field name="name">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="name">Nazwa użytkownika</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										aria-invalid={isInvalid}
										onBlur={field.handleBlur}
										placeholder="Wprowadź nazwa użytkownika"
									/>
									{isInvalid && <FieldError errors={field.state.meta.errors} />}
								</Field>
							);
						}}
					</form.Field>
					<form.Field name="email">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="email">Email</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										aria-invalid={isInvalid}
										onBlur={field.handleBlur}
										placeholder="Wprowadź adres email"
										type="email"
									/>
									{isInvalid && <FieldError errors={field.state.meta.errors} />}
								</Field>
							);
						}}
					</form.Field>
					<form.Field name="password">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="password">Hasło</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										aria-invalid={isInvalid}
										onBlur={field.handleBlur}
										placeholder="Wprowadź hasło"
										type="password"
									/>
									{isInvalid && <FieldError errors={field.state.meta.errors} />}
								</Field>
							);
						}}
					</form.Field>
					<form.Field name="confirmPassword">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="confirmPassword">
										Potwierdź hasło
									</FieldLabel>
									<Input
										id={field.name}
										name={field.name}
										value={field.state.value}
										onChange={(e) => field.handleChange(e.target.value)}
										aria-invalid={isInvalid}
										onBlur={field.handleBlur}
										placeholder="Wprowadź ponownie hasło"
										type="password"
									/>
									{isInvalid && <FieldError errors={field.state.meta.errors} />}
								</Field>
							);
						}}
					</form.Field>
				</FieldGroup>
				<Link
					to="/register"
					className="text-sm underline mb-2 text-left w-full"
				>
					Masz konto? Zaloguj się.
				</Link>
				<Button type="submit" form="register-form">
					Zarejestruj się
				</Button>
			</form>
		</div>
	);
}
