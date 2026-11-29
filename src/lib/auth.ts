import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";

// Without an explicit baseURL, Better Auth derives the origin from the request's
// Host header, which an attacker can spoof (e.g. to poison links in emails).
// `next build` imports this module with NODE_ENV=production while collecting
// page data, and CI may build without auth env vars, so skip the build phase.
if (
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build" &&
  !process.env.BETTER_AUTH_URL
) {
  throw new Error("BETTER_AUTH_URL must be set in production.");
}

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, { provider: "pg" }),
  // No requireEmailVerification: there is no mail sender yet.
  emailAndPassword: { enabled: true },
  // nextCookies must be the last plugin.
  plugins: [nextCookies()],
});
