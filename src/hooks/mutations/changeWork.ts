import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/routes/_authed";
import z from "zod";
import { mutationOptions, useQueryClient } from "@tanstack/react-query";
import db from "@/integrations/drizzle/client";
import { DeclarationWork } from "@/integrations/drizzle/schema";
import { and, eq } from "drizzle-orm";

const params = z.object({
	productId: z.coerce.number().int(),
	discountId: z.coerce.number().int(),
	quantity: z.coerce.number().int().nonnegative(),
});

export type TChangeWorkMutationParams = z.infer<typeof params>;

export const changeWork = createServerFn({ method: "POST" })
	.middleware([authMiddleware])
	.inputValidator(params)
	.handler(async ({ data, context }) => {
		if (data.quantity <= 0) {
			await db
				.delete(DeclarationWork)
				.where(
					and(
						eq(DeclarationWork.discountId, data.discountId),
						eq(DeclarationWork.productId, data.productId),
						eq(DeclarationWork.userId, context.user.id),
					),
				);
			return;
		}
		await db
			.insert(DeclarationWork)
			.values({
				discountId: data.discountId,
				productId: data.productId,
				userId: context.user.id,
				quantity: data.quantity,
			})
			.onConflictDoUpdate({
				target: [
					DeclarationWork.discountId,
					DeclarationWork.productId,
					DeclarationWork.userId,
				],
				set: {
					quantity: data.quantity,
				},
			});
	});

export const changeWorkMutation = (discountId: number) => {
	const queryClient = useQueryClient();
	return mutationOptions({
		mutationFn: async (body: { productId: number; quantity: number }) => {
			return await changeWork({
				data: {
					discountId,
					...body,
				},
			});
		},
		onSettled: () => {
			queryClient.invalidateQueries({
				queryKey: ["productsByDiscount", discountId],
			});
			queryClient.invalidateQueries({
				queryKey: ["discounts"],
			});
		},
	});
};
