import { z } from "zod";

// The largest number a Postgres INTEGER column can hold.
const MAX_ID = 2_147_483_647;
const MAX_CATEGORY_LENGTH = 50;

export const listProductsSchema = z.strictObject({
  // No control characters: Postgres cannot store a NUL byte, so it would be a 500.
  category: z.string().trim().min(1).max(MAX_CATEGORY_LENGTH).regex(/^\P{Cc}+$/u).optional(),
});

export const productParamsSchema = z.strictObject({
  // Digits only: Number() alone would also accept "0x0D", "1e1" and "+13".
  id: z
    .string()
    .regex(/^[1-9]\d*$/)
    .transform(Number)
    .pipe(z.number().max(MAX_ID)),
});

export type ListProductsQuery = z.infer<typeof listProductsSchema>;
export type ProductParams = z.infer<typeof productParamsSchema>;
