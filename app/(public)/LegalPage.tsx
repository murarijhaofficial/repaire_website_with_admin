import { business } from "../../lib/business";
import { contentItems } from "../../lib/content-fields";
import { publishedContent } from "../../lib/site-content";

function fillBusinessDetails(text: string) {
  return text.replace(/\{\{business(Name|Email)\}\}/g, (_, type) => type === "Name" ? business.name : business.email);
}

export async function LegalPage({ section, draft }: { section: "privacy" | "terms"; draft: string }) {
  const copy = await publishedContent(section);
  return (
    <main className="utility">
      <a href="/">← Back to printer repair</a>
      <h1>{copy.heading}</h1>
      {!business.ready && <p><strong>{draft}</strong></p>}
      <p className="editable-copy">{fillBusinessDetails(copy.intro)}</p>
      {contentItems(copy, section === "privacy" ? 4 : 3).map(({ title, text }, index) => (
        <section key={index}>
          <h2>{fillBusinessDetails(title)}</h2>
          <p className="editable-copy">{fillBusinessDetails(text)}</p>
        </section>
      ))}
    </main>
  );
}
