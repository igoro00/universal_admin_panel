import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/routes/_authed";
import z from "zod";
import { mutationOptions, useQueryClient } from "@tanstack/react-query";
import db from "@/integrations/drizzle/client";
import { DeclarationReward } from "@/integrations/drizzle/schema";
import { and, eq } from "drizzle-orm";

const params = z.object({
	discountId: z.coerce.number().int(),
	discountedProductId: z.coerce.number().int(),
	quantity: z.coerce.number().int().nonnegative(),
});

export type TChangeWorkMutationParams = z.infer<typeof params>;

export const changeReward = createServerFn({ method: "POST" })
	.middleware([authMiddleware])
	.inputValidator(params)
	.handler(async ({ data, context }) => {
		if (data.quantity <= 0) {
			await db
				.delete(DeclarationReward)
				.where(
					and(
						eq(DeclarationReward.discountId, data.discountId),
						eq(DeclarationReward.discountedProductId, data.discountedProductId),
						eq(DeclarationReward.userId, context.user.id),
					),
				);
			return;
		}
		await db
			.insert(DeclarationReward)
			.values({
				discountId: data.discountId,
				discountedProductId: data.discountedProductId,
				userId: context.user.id,
				quantity: data.quantity,
			})
			.onConflictDoUpdate({
				target: [
					DeclarationReward.discountId,
					DeclarationReward.discountedProductId,
					DeclarationReward.userId,
				],
				set: {
					quantity: data.quantity,
				},
			});
	});

export const changeRewardMutation = (discountId: number) => {
	const queryClient = useQueryClient();
	return mutationOptions({
		mutationFn: async (body: {
			discountedProductId: number;
			quantity: number;
		}) => {
			return await changeReward({
				data: {
					discountId,
					...body,
				},
			});
		},
		onSettled: () => {
			queryClient.invalidateQueries({
				queryKey: ["discountedProductsByDiscount", discountId],
			});
			queryClient.invalidateQueries({
				queryKey: ["discounts"],
			});
		},
	});
};
