/*
 * Startup check for Better Auth secrets.
 *
 * Better Auth accepts any configured secret and only warns about short or
 * low-entropy ones. Its entropy estimate counts distinct characters, so
 * guessable phrases pass without a warning. The secret signs HS256 tokens
 * (email verification, change email) and session cookies, so anyone who
 * guesses it can forge them.
 *
 * This refuses to start when any secret Better Auth could read is the
 * library's public default, a placeholder, shorter than 32 characters, or
 * built from too few distinct characters. It can't prove a value is random,
 * so always generate it: `openssl rand -base64 32`.
 *
 * Kept free of "server-only" so it can be checked outside Next.js. It holds
 * no secret itself, and its errors never include the value.
 */

/** Better Auth's built-in fallback secret, published in its source. */
const DEFAULT_SECRET = "better-auth-secret-12345678901234567890";
const MIN_LENGTH = 32;
const MIN_DISTINCT_CHARS = 10;
/** Words that mark a copied placeholder or a hand-picked phrase. */
const PLACEHOLDER = /secret|password|changeme|change-me|replace|example|placeholder/i;

const HOW_TO_FIX = "Generate one with `openssl rand -base64 32`.";

type Env = Record<string, string | undefined>;

function problemWith(value: string): string | null {
  if (value === DEFAULT_SECRET) return "is Better Auth's public default secret";
  if (value.length < MIN_LENGTH) return `is shorter than ${MIN_LENGTH} characters`;
  if (new Set(value).size < MIN_DISTINCT_CHARS) {
    return `uses fewer than ${MIN_DISTINCT_CHARS} distinct characters`;
  }
  if (PLACEHOLDER.test(value)) return "looks like a placeholder or a chosen phrase";
  return null;
}

/**
 * Throws unless every auth secret that is set is strong and at least one is
 * set. Checks each variable Better Auth reads: BETTER_AUTH_SECRET,
 * AUTH_SECRET, and every entry of BETTER_AUTH_SECRETS ("<version>:<secret>").
 */
export function assertStrongAuthSecrets(env: Env = process.env): void {
  const secrets: [label: string, value: string][] = [];

  // Better Auth treats an empty value as unset, so skip empty ones here too.
  for (const name of ["BETTER_AUTH_SECRET", "AUTH_SECRET"]) {
    const value = env[name];
    if (value) secrets.push([name, value]);
  }

  // Versioned secrets take priority over BETTER_AUTH_SECRET inside Better
  // Auth, so a weak entry here would bypass the check above.
  const versioned = env.BETTER_AUTH_SECRETS;
  if (versioned) {
    versioned.split(",").forEach((entry, i) => {
      const value = entry.slice(entry.indexOf(":") + 1).trim();
      secrets.push([`BETTER_AUTH_SECRETS entry ${i + 1}`, value]);
    });
  }

  if (secrets.length === 0) {
    throw new Error(`BETTER_AUTH_SECRET is not set. ${HOW_TO_FIX}`);
  }

  const problems = secrets.flatMap(([label, value]) => {
    const problem = problemWith(value);
    return problem ? [`${label} ${problem}`] : [];
  });
  if (problems.length > 0) {
    throw new Error(
      `Refusing to start with a weak auth secret: ${problems.join("; ")}. ${HOW_TO_FIX}`,
    );
  }
}
