import * as schema from "@/integrations/drizzle/schema";
import { relations } from "@/integrations/drizzle/relations";
import { drizzle } from "drizzle-orm/bun-sql";
import { EnhancedQueryLogger } from "drizzle-query-logger";
import env from "@/env";

function createDb() {
	return drizzle(env.DATABASE_URL, {
		schema: {
			...schema,
		},
		relations,
		logger: new EnhancedQueryLogger(),
	});
}

export type DB = ReturnType<typeof createDb>;

const globalForDb = globalThis as unknown as {
	db?: DB;
};

export const db = globalForDb.db ?? createDb();

if (process.env.NODE_ENV !== "production") {
	globalForDb.db = db;
}

export default db;
