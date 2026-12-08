import { describe, it, expect, vi, afterEach } from "vitest";
import express from "express";
import request from "supertest";
import { app } from "../src/app";
import { errorHandler } from "../src/middleware/error-handler";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("error handler", () => {
  it("returns 404 JSON for an unknown URL", async () => {

    const response = await request(app).get("/nope");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: { code: "NOT_FOUND", message: "Resource not found", details: [] } });
  });

  it("returns a safe 500 and logs the real error", async () => {
    const logSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const testApp = express();
    testApp.get("/crash", () => {
      throw new Error("database password is secret123");
    });
    testApp.use(errorHandler);

    const response = await request(testApp).get("/crash");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: { code: "INTERNAL_ERROR", message: "Something went wrong", details: [] } });
    expect(response.text).not.toContain("secret123");
    expect(logSpy).toHaveBeenCalledOnce();
  });

  it("returns 400 JSON for broken JSON and does not log the body", async () => {
    const logSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await request(app)
      .post("/health")
      .set("Content-Type", "application/json")
      .send('{"password": "secret123"');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: { code: "BAD_REQUEST", message: "Invalid request", details: [] } });
    expect(response.text).not.toContain("secret123");
    expect(logSpy).not.toHaveBeenCalled();
  });
});
