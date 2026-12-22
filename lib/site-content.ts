import "server-only";
import { neon } from "@neondatabase/serverless";
import { connection } from "next/server";
import { cache } from "react";
import { fieldsFor, type ContentSection, type ContentValues } from "./content-fields";

type ContentRow = { section: string; content: Record<string, unknown> };

const readPublishedRows = cache(async (): Promise<ContentRow[]> => {
  const database = process.env.DATABASE_URL;
  if (!database || !process.env.ADMIN_DATABASE_URL) return [];
  await connection();
  try {
    const sql = neon(database, { fetchOptions: { cache: "no-store" } });
    return await sql`SELECT section, content FROM site_content` as ContentRow[];
  } catch {
    console.error("Could not load published site content");
    return [];
  }
});

export function contentWithDefaults<S extends ContentSection>(section: S, saved?: Record<string, unknown>) {
  return Object.fromEntries(fieldsFor(section).map(([key, field]) => {
    const value = saved?.[key];
    return [key, typeof value === "string" ? value : field.initial];
  })) as ContentValues<S>;
}

export async function publishedContent<S extends ContentSection>(section: S) {
  const rows = await readPublishedRows();
  return contentWithDefaults(section, rows.find(row => row.section === section)?.content);
}
