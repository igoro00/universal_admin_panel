import { defineRelations } from "drizzle-orm";
import * as schema from "@/integrations/drizzle/schema";

export const relations = defineRelations(schema, (r) => ({
	// auth
	Account: {
		user: r.one.User({
			from: r.Account.userId,
			to: r.User.id,
		}),
	},
	Session: {
		user: r.one.User({
			from: r.Session.userId,
			to: r.User.id,
		}),
	},
	Member: {
		organization: r.one.Organization({
			from: r.Member.organizationId,
			to: r.Organization.id,
		}),
		user: r.one.User({
			from: r.Member.userId,
			to: r.User.id,
		}),
	},
	Invitation: {
		organization: r.one.Organization({
			from: r.Invitation.organizationId,
			to: r.Organization.id,
		}),
		user: r.one.User({
			from: r.Invitation.inviterId,
			to: r.User.id,
		}),
	},
	Organization: {
		members: r.many.Member({
			from: r.Organization.id,
			to: r.Member.organizationId,
		}),
		invitations: r.many.Invitation({
			from: r.Organization.id,
			to: r.Invitation.organizationId,
		}),
	},

	// domain
	
}));
