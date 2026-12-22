import { requireAdmin } from "../../../lib/admin-session";
import { contentSections, isContentSection } from "../../../lib/content-fields";
import { contentWithDefaults } from "../../../lib/site-content";
import { AdminNav } from "../AdminNav";
import { Editor } from "./Editor";

export default async function AdminContent({ searchParams }: { searchParams: Promise<{ section?: string; published?: string }> }) {
  const { sql } = await requireAdmin();
  const query = await searchParams;
  const section = isContentSection(query.section) ? query.section : "hero";
  const [saved] = await sql`SELECT content, revision FROM site_content WHERE section = ${section}`;
  const revision = Number(saved?.revision ?? 0);

  return (
    <main className="admin-shell">
      <AdminNav current="content" />
      <h1>Website content</h1>
      <div className="admin-content-grid">
        <nav className="admin-panel admin-sections" aria-label="Website sections">
          {Object.entries(contentSections).map(([key, item]) => (
            <a key={key} href={`/admin/content?section=${key}`} aria-current={key === section ? "page" : undefined}>{item.label}</a>
          ))}
        </nav>
        <section className="admin-panel" aria-labelledby="content-title">
          <h2 id="content-title">{contentSections[section].label}</h2>
          {query.published === "1" && <p className="admin-success" role="status">Changes published.</p>}
          {(section === "privacy" || section === "terms") && (
            <p>Use <code>{"{{businessName}}"}</code> and <code>{"{{businessEmail}}"}</code> to insert the configured business details.</p>
          )}
          <Editor key={`${section}-${revision}`} section={section} revision={revision} initial={contentWithDefaults(section, saved?.content)} />
        </section>
      </div>
    </main>
  );
}
