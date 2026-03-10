import { type Table, getTableName, sql } from "drizzle-orm";
import env from "@/env";
import * as schema from "@/integrations/drizzle/schema";
import * as seeds from "./seeds/index";
import db, { type DB } from "@/integrations/drizzle/client";

if (!env.DB_SEEDING) {
	throw new Error('You must set DB_SEEDING to "true" when running seeds');
}

async function resetTable(db: DB, table: Table) {
	return db.execute(
		sql.raw(`TRUNCATE TABLE "${getTableName(table)}" RESTART IDENTITY CASCADE`),
	);
}

for (const table of [
	schema.Account,
	schema.Invitation,
	schema.Member,
	schema.Organization,
	schema.Session,
	schema.User,
	schema.Verification,
]) {
	// await db.delete(table); // clear tables without truncating / resetting ids
	await resetTable(db, table);
}

await seeds.user(db);
await seeds.product(db);
await seeds.discount(db);
