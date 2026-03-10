import { ZodError, z } from "zod";

if (!process) {
	throw new Error("@/env imported in browser!");
}

const EnvSchema = z.object({
	NODE_ENV: z.string().default("development"),
	DATABASE_URL: z.string(),
	DB_MIGRATING: z.coerce.boolean().default(false),
	DB_SEEDING: z.coerce.boolean().default(false),
});

export type EnvSchema = z.infer<typeof EnvSchema>;

try {
	EnvSchema.parse(process.env);
} catch (error) {
	if (error instanceof ZodError) {
		let message = "Missing required values in .env:\n";
		error.issues.forEach((issue) => {
			message += `${String(issue.path[0])}\n`;
		});
		const e = new Error(message);
		e.stack = "";
		throw e;
	} else {
		console.error(error);
	}
}

export default EnvSchema.parse(process.env);
