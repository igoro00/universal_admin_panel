import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin, organization } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import db from "../drizzle/client";

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg", // or "pg" or "mysql"
	}),
	emailAndPassword: {
		enabled: true,
	},
	appName: "discount-tracker",
	plugins: [organization(), admin(), tanstackStartCookies()],
	account: { modelName: "Account" },
	invitation: {
		modelName: "Invitation",
	},
	member: {
		modelName: "Member",
	},
	organization: {
		modelName: "Organization",
	},
	session: {
		modelName: "Session",
	},
	user: {
		additionalFields: {
			role: {
				type: ["user", "admin"],
				required: false,
				defaultValue: "user",
				input: false,
			},
		},
		modelName: "User",
	},
	verification: {
		modelName: "Verification",
	},
});
