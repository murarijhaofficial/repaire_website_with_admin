import { NextRequest, NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { Resend } from "resend";
import { enquirySchema } from "../../../lib/validation";
import { business } from "../../../lib/business";
import { enquiryConfig } from "../../../lib/enquiry-config";

export const runtime = "nodejs";

const fail = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: NextRequest) {
  const config = enquiryConfig();
  if (!config) return fail(503);

  let origin: URL;
  try {
    const host = request.headers.get("host") ?? request.nextUrl.host;
    origin = new URL(business.url || `${request.nextUrl.protocol}//${host}`);
  } catch {
    return fail(403);
  }
  if (request.headers.get("origin") !== origin.origin ||
      !request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(403);
  }

  const reader = request.body?.getReader();
  if (!reader) return fail(400);

  let payload: unknown;
  try {
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16384) {
        await reader.cancel();
        return fail(413);
      }
      chunks.push(value);
    }
    payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return fail(400);
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success || parsed.data.website) return fail(400);
  const data = parsed.data;

  try {
    if (config.turnstile) {
      if (!data.token) return fail(400);
      const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: config.turnstile.secret, response: data.token }),
        signal: AbortSignal.timeout(8000),
      });
      if (!verify.ok) return fail(502);
      const result = await verify.json();
      if (result.success !== true || result.hostname !== origin.hostname) return fail(403);
    }

    const sql = neon(config.databaseUrl);
    const [lead] = await sql`
      INSERT INTO enquiries (name, company, email, phone, zip, equipment, issue, consent, business_only, attribution)
      VALUES (${data.name}, ${data.company}, ${data.email}, ${data.phone}, ${data.zip}, ${data.equipment},
        ${data.issue}, ${data.consent}, ${data.businessOnly}, ${JSON.stringify(data.attribution)}::jsonb)
      RETURNING id
    `;

    if (process.env.RESEND_API_KEY && process.env.LEAD_FROM_EMAIL && process.env.LEAD_TO_EMAIL) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const sent = await resend.emails.send({
          from: process.env.LEAD_FROM_EMAIL,
          to: process.env.LEAD_TO_EMAIL,
          subject: "New commercial printer service enquiry",
          text: `Lead ID: ${lead.id}\nCompany: ${data.company}\nZIP: ${data.zip}\nEquipment: ${data.equipment}\nReview the secure lead database for contact and issue details.`,
        });
        if (sent.error) console.error("Lead notification failed", lead.id);
      } catch {
        console.error("Lead notification failed", lead.id);
      }
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    console.error("Could not save service enquiry");
    return fail(500);
  }
}
