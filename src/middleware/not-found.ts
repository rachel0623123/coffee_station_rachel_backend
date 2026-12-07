import type { RequestHandler } from "express";
import { NotFoundError } from "../errors/app.error";

export const notFound: RequestHandler = () => {
  throw new NotFoundError();
};
