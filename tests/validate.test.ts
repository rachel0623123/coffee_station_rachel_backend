import { describe, it, expect } from "vitest";
import express from "express";
import request from "supertest";
import { z } from "zod";
import { validate } from "../src/middleware/validate";
import { errorHandler } from "../src/middleware/error-handler";

const testApp = express();
testApp.use(express.json());

testApp.post(
  "/drinks",
  validate({ body: z.strictObject({ name: z.string().trim().min(1) }) }),
  (req, res) => {
    res.json(req.body);
  },
);

testApp.get(
  "/drinks/:id",
  validate({
    params: z.strictObject({ id: z.coerce.number().int().positive() }),
    query: z.strictObject({ page: z.coerce.number().int().min(1).default(1) }),
  }),
  (req, res) => {
    res.json({ params: req.params, query: req.query });
  },
);

testApp.post("/teas", validate({ body: z.object({ name: z.string() }) }), (req, res) => {
  res.json(req.body);
});

testApp.use(errorHandler);

describe("validate body", () => {
  it("passes a valid body to the route, cleaned by the schema", async () => {

    const response = await request(testApp).post("/drinks").send({ name: "  Latte  " });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: "Latte" });
  });

  it("rejects an unknown field", async () => {

    const response = await request(testApp).post("/drinks").send({ name: "Latte", role: "admin" });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe("VALIDATION_ERROR");
    expect(response.body.error.details).toEqual([{ path: "body", message: 'Unrecognized key: "role"' }]);
  });

  it("rejects a missing field", async () => {

    const response = await request(testApp).post("/drinks").send({});

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("body.name");
  });

  it("rejects a request with no body", async () => {

    const response = await request(testApp).post("/drinks");

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("body");
  });

  it("rejects an unknown field even if the route used z.object", async () => {
    const response = await request(testApp).post("/teas").send({ name: "Green", role: "admin" });

    expect(response.status).toBe(400);
    expect(response.body.error.details).toEqual([{ path: "body", message: 'Unrecognized key: "role"' }]);
  });
});

describe("validate query and params", () => {
  it("turns text into numbers and fills defaults", async () => {

    const response = await request(testApp).get("/drinks/5?page=2");
    const withoutPage = await request(testApp).get("/drinks/5");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ params: { id: 5 }, query: { page: 2 } });
    expect(withoutPage.body.query).toEqual({ page: 1 });
  });

  it("rejects an invalid param", async () => {

    const response = await request(testApp).get("/drinks/abc");

    expect(response.status).toBe(400);
    expect(response.body.error.details[0].path).toBe("params.id");
  });

  it("rejects an unknown query field", async () => {

    const response = await request(testApp).get("/drinks/5?role=admin");

    expect(response.status).toBe(400);
    expect(response.body.error.details).toEqual([{ path: "query", message: 'Unrecognized key: "role"' }]);
  });

  it("reports every problem at once", async () => {

    const response = await request(testApp).get("/drinks/abc?page=0");
    const paths = response.body.error.details.map((detail: { path: string }) => detail.path);

    expect(response.status).toBe(400);
    expect(paths).toEqual(["query.page", "params.id"]);
  });
});
