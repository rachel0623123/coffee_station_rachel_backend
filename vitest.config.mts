import "dotenv/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { env: { DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://user:pass@localhost:5432/db" } },
});
