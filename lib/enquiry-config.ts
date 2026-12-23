import "server-only";
export function enquiryConfig() {
  const databaseUrl = process.env.DATABASE_URL;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!databaseUrl || Boolean(siteKey) !== Boolean(secret)) return null;

  return { databaseUrl, turnstile: siteKey && secret ? { siteKey, secret } : null };
}
