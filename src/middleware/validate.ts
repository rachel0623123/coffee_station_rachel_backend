import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ValidationError } from "../errors/app.error";

interface RequestSchemas {
  body?: ZodType;
}

export const validate = (schemas: RequestSchemas): RequestHandler => (req, _res, next) => {
  if (schemas.body) {
    const result = schemas.body.safeParse(req.body);

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: ["body", ...issue.path].join("."),
        message: issue.message,
      }));
      throw new ValidationError(details);
    }

    req.body = result.data;
  }

  next();
};
