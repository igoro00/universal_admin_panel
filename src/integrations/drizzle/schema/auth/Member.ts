import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { Organization } from "./Organization";
import { User } from "./User";

export const Member = pgTable(
	"member",
	{
		id: text("id").primaryKey(),
		organizationId: text("organization_id")
			.notNull()
			.references(() => Organization.id, { onDelete: "cascade" }),
		userId: text("user_id")
			.notNull()
			.references(() => User.id, { onDelete: "cascade" }),
		role: text("role").default("member").notNull(),
		createdAt: timestamp("created_at").notNull(),
	},
	(table) => [
		index("member_organizationId_idx").on(table.organizationId),
		index("member_userId_idx").on(table.userId),
	],
);
