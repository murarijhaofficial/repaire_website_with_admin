import "server-only";
import { business } from "./business";

export function enquiryConfig() {
  const databaseUrl = process.env.DATABASE_URL;
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

  if (!business.ready || !business.turnstile || !databaseUrl || !turnstileSecret) return null;

  return { databaseUrl, turnstileSecret, siteKey: business.turnstile };
}
