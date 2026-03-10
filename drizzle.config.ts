import env from "@/env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/integrations/drizzle/schema.ts",
  out: "./src/integrations/drizzle/migrations",
  dbCredentials: {
    url: env.DATABASE_URL
  },
  verbose: true,
  strict: true,
});