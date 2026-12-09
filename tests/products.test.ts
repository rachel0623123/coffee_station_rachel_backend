import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../src/app";

// These tests read the seeded local database: run `npx prisma db seed` first.
const PRODUCT_KEYS = ["category", "description", "id", "imageFile", "name", "priceCents", "rating"];
const MISSING_ID = 999999;

describe("GET /products", () => {
  it("returns every product with only the public fields", async () => {
    const response = await request(app).get("/products");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(13);
    expect(Object.keys(response.body.data[0]).sort()).toEqual(PRODUCT_KEYS);
  });

  it("returns only the products of the chosen category", async () => {
    const response = await request(app).get("/products?category=Tea");

    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
    expect(response.body.data.length).toBeLessThan(13);
    expect(response.body.data.every((product: { category: string }) => product.category === "Tea")).toBe(true);
  });

  it("returns an empty list for an unknown category", async () => {
    const response = await request(app).get("/products?category=Pizza");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: [] });
  });

  it("rejects an unknown query field", async () => {
    const response = await request(app).get("/products?role=admin");

    expect(response.status).toBe(400);
    expect(response.body.error.details).toEqual([{ path: "query", message: 'Unrecognized key: "role"' }]);
  });

  it("rejects an empty category", async () => {
    const response = await request(app).get("/products?category=");

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("query.category");
  });
});

describe("GET /products/:id", () => {
  it("returns one product with the category name", async () => {
    const list = await request(app).get("/products");
    const first = list.body.data[0];

    const response = await request(app).get(`/products/${first.id}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: first });
    expect(typeof response.body.data.category).toBe("string");
  });

  it("returns 404 in the shared error format for a missing product", async () => {
    const response = await request(app).get(`/products/${MISSING_ID}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: { code: "NOT_FOUND", message: "Resource not found", details: [] } });
  });

  it("rejects an id that is not a number", async () => {
    const response = await request(app).get("/products/abc");

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("params.id");
  });

  it("rejects an id that is too big for the database", async () => {
    const response = await request(app).get("/products/99999999999");

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("params.id");
  });
});
