import { createAuthClient } from "better-auth/client";
import {
	adminClient,
	inferAdditionalFields,
	organizationClient,
} from "better-auth/client/plugins";
import type { auth } from "./auth.ts";

export const authClient = createAuthClient({
	baseURL: "http://localhost:3000",
	plugins: [
		inferAdditionalFields<typeof auth>(),
		adminClient(),
		organizationClient(),
	],
});
