import { Router } from "express";
import { getById, list } from "../controllers/product.controller";
import { validate } from "../middleware/validate";
import { listProductsSchema, productParamsSchema } from "../schemas/product.schema";

export const productRoutes = Router();

productRoutes.get("/", validate({ query: listProductsSchema }), list);
productRoutes.get("/:id", validate({ params: productParamsSchema }), getById);
