import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const keyFormat = /^[a-f0-9]{64}$/;
const sessionSeconds = 8 * 60 * 60;
const secure = process.env.NODE_ENV === "production";
const cookieName = secure ? "__Host-printer-admin" : "printer-admin";
const cookieOptions = { httpOnly: true, secure, sameSite: "strict", path: "/" } as const;

function config() {
  const key = process.env.ADMIN_ACCESS_KEY;
  const database = process.env.ADMIN_DATABASE_URL;
  return key && keyFormat.test(key) && database && process.env.DATABASE_URL ? { key, database } : null;
}

export function adminConfigured() {
  return Boolean(config());
}

function digestToken(token: string, key: string) {
  return createHmac("sha256", Buffer.from(key, "hex")).update(token).digest("hex");
}

async function sessionContext() {
  const jar = await cookies();
  const settings = config();
  if (!settings) return null;
  const token = jar.get(cookieName)?.value;
  if (!token || !keyFormat.test(token)) return null;
  return {
    sql: neon(settings.database, { fetchOptions: { cache: "no-store" } }),
    digest: digestToken(token, settings.key),
    jar,
  };
}

export async function adminSession() {
  const session = await sessionContext();
  if (!session) return null;
  const { sql, digest } = session;
  const rows = await sql`SELECT 1 FROM admin_sessions WHERE token_digest = ${digest} AND expires_at > now()`;
  return rows.length ? { sql } : null;
}

export async function requireAdmin() {
  const session = await adminSession();
  if (!session) redirect("/admin");
  return session;
}

export async function startAdminSession(submitted: FormDataEntryValue | null) {
  const settings = config();
  if (!settings || typeof submitted !== "string" || !keyFormat.test(submitted)) return false;
  const equal = timingSafeEqual(
    createHash("sha256").update(submitted).digest(),
    createHash("sha256").update(settings.key).digest(),
  );
  if (!equal) return false;

  const token = randomBytes(32).toString("hex");
  const sql = neon(settings.database, { fetchOptions: { cache: "no-store" } });
  const previousSession = await sessionContext();
  await sql.transaction([
    sql`DELETE FROM admin_sessions WHERE expires_at <= now() OR token_digest = ${previousSession?.digest ?? ""}`,
    sql`INSERT INTO admin_sessions (token_digest, expires_at)
        VALUES (${digestToken(token, settings.key)}, now() + ${sessionSeconds} * interval '1 second')`,
  ]);
  const jar = await cookies();
  jar.set(cookieName, token, { ...cookieOptions, maxAge: sessionSeconds });
  return true;
}

export async function endAdminSession() {
  const session = await sessionContext();
  if (session) await session.sql`DELETE FROM admin_sessions WHERE token_digest = ${session.digest}`;
  const jar = await cookies();
  jar.set(cookieName, "", { ...cookieOptions, maxAge: 0 });
}
