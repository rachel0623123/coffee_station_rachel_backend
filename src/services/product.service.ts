import { NotFoundError } from "../errors/app.error";
import type { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";

const productSelect = {
  id: true,
  name: true,
  description: true,
  priceCents: true,
  rating: true,
  imageFile: true,
  category: { select: { name: true } },
} satisfies Prisma.ProductSelect;

type ProductRow = Prisma.ProductGetPayload<{ select: typeof productSelect }>;

const toProduct = ({ category, ...product }: ProductRow) => ({ ...product, category: category.name });

export const listProducts = async (category?: string) => {
  const rows = await prisma.product.findMany({
    where: category ? { category: { name: category } } : {},
    select: productSelect,
    orderBy: { id: "asc" },
  });
  return rows.map(toProduct);
};

export const getProduct = async (id: number) => {
  const row = await prisma.product.findUnique({ where: { id }, select: productSelect });
  if (!row) {
    throw new NotFoundError();
  }
  return toProduct(row);
};
