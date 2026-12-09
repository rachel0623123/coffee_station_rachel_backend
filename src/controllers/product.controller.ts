import type { RequestHandler } from "express";
import type { ProductParams, ListProductsQuery } from "../schemas/product.schema";
import { getProduct, listProducts } from "../services/product.service";

export const list: RequestHandler<unknown, unknown, unknown, ListProductsQuery> = async (req, res) => {
  const products = await listProducts(req.query.category);
  res.json({ data: products });
};

export const getById: RequestHandler<ProductParams> = async (req, res) => {
  const product = await getProduct(req.params.id);
  res.json({ data: product });
};
