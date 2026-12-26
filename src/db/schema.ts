// Drizzle schema entry point, read by drizzle.config.ts and the Better Auth
// Drizzle adapter. Every table must be re-exported from here.
//
//   - App tables: define with `pgTable` in their own module and export them below.
//   - Better Auth tables: run `npm run auth:generate` to scaffold
//     src/db/auth-schema.ts, then add `export * from "./auth-schema"`.
//
// Then run `npm run db:generate` and `npm run db:migrate`.

export * from "./catalog-schema";
