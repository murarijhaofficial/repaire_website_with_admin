import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { publishedContent } from "../../../lib/site-content";

export const metadata: Metadata = { title: "Service request submitted", robots: { index: false, follow: false } };

export default async function Thanks() {
  const copy = await publishedContent("thanks");
  return (
    <main className="utility">
      <CheckCircle2 size={60} color="#0057D9" aria-hidden="true" />
      <h1>{copy.heading}</h1>
      <p className="editable-copy">{copy.intro}</p>
      <a className="btn primary" href="/">{copy.cta}</a>
    </main>
  );
}