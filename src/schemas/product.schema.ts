import { z } from "zod";

// The largest number a Postgres INTEGER column can hold.
const MAX_ID = 2_147_483_647;
const MAX_CATEGORY_LENGTH = 50;
const MAX_LIMIT = 50;
const DEFAULT_LIMIT = 20;


export const listProductsSchema = z.strictObject({
  category: z.string().trim().min(1).max(MAX_CATEGORY_LENGTH).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(MAX_LIMIT).default(DEFAULT_LIMIT),
});

export const productParamsSchema = z.strictObject({
  id: z.coerce.number().int().positive().max(MAX_ID),
});

export type ListProductsQuery = z.infer<typeof listProductsSchema>;
export type ProductParams = z.infer<typeof productParamsSchema>;
