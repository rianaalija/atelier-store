import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

// Loads the development env files (.env.development*, .env.local, .env) by
// default, and the production ones (.env.production*, .env.local, .env) when
// NODE_ENV=production, e.g. in CI or deploy migrate jobs.
loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
