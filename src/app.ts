import express from "express";
import { notFound } from "./middleware/not-found";
import { errorHandler } from "./middleware/error-handler";
import { productRoutes } from "./routes/product.routes";

// Builds the app without calling listen(), so tests can import it directly.
export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/products", productRoutes);
app.use(notFound);
app.use(errorHandler);
