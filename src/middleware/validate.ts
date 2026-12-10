import type { RequestHandler } from "express";
import { z, type ZodType } from "zod";
import { ValidationError, type ErrorDetail } from "../errors/app.error";

interface RequestSchemas {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

export const validate = <Params, Query>(
  schemas: RequestSchemas,
): RequestHandler<Params, unknown, unknown, Query> => (req, _res, next) => {
  const details: ErrorDetail[] = [];

  const check = (part: keyof RequestSchemas, value: unknown): unknown => {
    let schema = schemas[part];
    if (!schema) {
      return value;
    }
    // Unknown body fields are always rejected, also when a route writes z.object().
    if (part === "body" && schema instanceof z.ZodObject) {
      schema = schema.strict();
    }
    const result = schema.safeParse(value);
    if (result.success) {
      return result.data;
    }

    for (const issue of result.error.issues) {
      details.push({ path: [part, ...issue.path].join("."), message: issue.message });
    }
    return value;
  };

  const body = check("body", req.body);
  const query = check("query", req.query);
  const params = check("params", req.params);

  if (details.length > 0) {
    throw new ValidationError(details);
  }

  req.body = body;
  // Express 5 makes req.query read-only, so "req.query = query" would throw.
  Object.defineProperty(req, "query", { value: query, writable: true, configurable: true, enumerable: true });
  Object.defineProperty(req, "params", { value: params, writable: true, configurable: true, enumerable: true });
  next();
};
