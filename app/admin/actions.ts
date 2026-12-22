"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endAdminSession, requireAdmin, startAdminSession } from "../../lib/admin-session";
import { fieldsFor, isContentSection } from "../../lib/content-fields";

export async function signIn(form: FormData) {
  let signedIn: boolean;
  try {
    signedIn = await startAdminSession(form.get("accessKey"));
  } catch {
    console.error("Could not start admin session");
    redirect("/admin?error=unavailable");
  }
  redirect(signedIn ? "/admin/leads" : "/admin?error=credentials");
}

export async function signOut() {
  await endAdminSession();
  redirect("/admin");
}

export async function publishContent(section: string, expectedRevision: number, _message: string, form: FormData) {
  const { sql } = await requireAdmin();
  if (!isContentSection(section) || !Number.isInteger(expectedRevision) || expectedRevision < 0 || expectedRevision >= 2147483647) {
    return "Open the editor again before publishing.";
  }

  const content: Record<string, string> = {};
  for (const [key, field] of fieldsFor(section)) {
    const value = form.get(key);
    const trimmed = typeof value === "string" ? value.trim() : "";
    if (!trimmed || trimmed.length > field.maxLength || trimmed.includes("\0")) {
      return `${field.label} must be between 1 and ${field.maxLength} characters.`;
    }
    content[key] = trimmed;
  }

  try {
    const json = JSON.stringify(content);
    const rows = expectedRevision === 0
      ? await sql`INSERT INTO site_content (section, content) VALUES (${section}, ${json}::jsonb)
                  ON CONFLICT (section) DO NOTHING RETURNING revision`
      : await sql`UPDATE site_content SET content = ${json}::jsonb, revision = revision + 1
                  WHERE section = ${section} AND revision = ${expectedRevision} RETURNING revision`;
    if (!rows.length) return "This section changed while you were editing. Copy your edits before reloading the latest version.";
  } catch {
    console.error("Could not publish site content");
    return "Publishing failed. Your edits are still in the form. Try again.";
  }

  const path = section === "privacy" ? "/privacy-policy" : section === "terms" ? "/terms" : section === "thanks" ? "/thank-you" : "/";
  revalidatePath(path);
  redirect(`/admin/content?section=${section}&published=1`);
}
