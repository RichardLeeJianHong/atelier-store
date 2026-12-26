import "server-only";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { db } from "@/db";
import * as schema from "@/db/schema";

import { assertStrongAuthSecrets } from "./auth-secret";

// Fail fast on a guessable secret; Better Auth itself would only warn.
assertStrongAuthSecrets();

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  // Auth methods (email/password, OAuth providers, etc.) are configured later.
  // nextCookies must stay last so Server Actions can set auth cookies.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
