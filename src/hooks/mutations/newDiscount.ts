import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/routes/_authed";
import z from "zod";
import { mutationOptions, useQueryClient } from "@tanstack/react-query";
import db from "@/integrations/drizzle/client";
import { Discount, DiscountedProduct } from "@/integrations/drizzle/schema";

export const newDiscountValidator = z.object({
	name: z.string().min(1, "Nazwa musi zawierać co najmniej jeden znak"),
	description: z.string().min(1, "Opis musi zawierać co najmniej jeden znak"),
	thresholdWeight: z.number().nonnegative("Próg wagowy nie może być ujemny"),
	discountedProducts: z
		.array(
			z.object({
				productId: z.int().nonnegative(),
				discountedPrice: z.int().nonnegative(),
			}),
		)
		.min(1, "Wybierz co najmniej jeden produkt objęty promocją"),
});

export type TNewDiscoutMutationParams = z.infer<typeof newDiscountValidator>;

// .inputValidator(newDiscountValidator)
export const changeDiscount = createServerFn({ method: "POST" })
	.middleware([authMiddleware])
	.inputValidator(newDiscountValidator)
	.handler(async ({ data, context }) => {
		const d = await db
			.insert(Discount)
			.values({
				name: data.name,
				description: data.description,
				thresholdWeight: data.thresholdWeight,
				ownerId: context.user.id,

				endDate: new Date(),
				startDate: new Date(),
			})
			.returning({ id: Discount.id });
		const discountId = d.at(0)?.id;
		if (discountId === undefined) {
			throw new Error("Discount not created");
		}
		const discountedProducts = data.discountedProducts.map((dp) => ({
			discountId,
			...dp,
		}));
		await db.insert(DiscountedProduct).values(discountedProducts);
	});

export const newDiscountMutation = () => {
	const queryClient = useQueryClient();
	return mutationOptions({
		mutationFn: async (data: TNewDiscoutMutationParams) => {
			return await changeDiscount({
				data,
			});
		},
		onSettled: () => {
			queryClient.invalidateQueries({
				queryKey: ["discounts"],
			});
		},
	});
};
