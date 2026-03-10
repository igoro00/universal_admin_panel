import { auth } from "@/integrations/better-auth/auth";
import type { DB } from "@/integrations/drizzle/client";
import { User } from "@/integrations/drizzle/schema";
import { eq } from "drizzle-orm";

export default async function seed(db: DB) {
	const igoro00 = await auth.api.signUpEmail({
		body: {
			email: "251601@edu.p.lodz.pl",
			name: "igoro00",
			password: "ChangeMe123$",
		},
		returnHeaders: true,
	});

	await db
		.update(User)
		.set({ role: "admin" })
		.where(eq(User.id, igoro00.response.user.id));
}
