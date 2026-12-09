import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../src/app";

// These tests read the seeded local database: run `npx prisma db seed` first.
const PRODUCT_KEYS = ["category", "description", "id", "imageFile", "name", "priceCents", "rating"];
const MISSING_ID = 999999;
const BIGGEST_ID = 2_147_483_647;
const NOT_AN_ID = ["0", "-1", "1.5", "0x0D", "1e1", "+13", "013", "2147483648"];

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

  it.each(["limit=2", "page=2", "page=2&limit=5"])("rejects the paging field in %s", async (query) => {
    const response = await request(app).get(`/products?${query}`);

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("query");
  });

  it("returns the products in a fixed order, by id", async () => {
    const response = await request(app).get("/products");
    const ids = response.body.data.map((product: { id: number }) => product.id);

    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  it("ignores spaces around the category", async () => {
    const plain = await request(app).get("/products?category=Tea");
    const spaced = await request(app).get("/products?category=%20Tea%20");

    expect(spaced.body).toEqual(plain.body);
  });

  it.each([
    ["too long", "x".repeat(51)],
    ["a NUL byte", "Te%00a"],
    ["a line break inside", "Te%0Aa"],
  ])("rejects a category with %s", async (_label, category) => {
    const response = await request(app).get(`/products?category=${category}`);

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("query.category");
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

  it.each(NOT_AN_ID)("rejects the id %s", async (id) => {
    const response = await request(app).get(`/products/${id}`);

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("params.id");
  });

  it("treats the biggest valid id as a missing product, not as bad input", async () => {
    const response = await request(app).get(`/products/${BIGGEST_ID}`);

    expect(response.status).toBe(404);
  });
});
