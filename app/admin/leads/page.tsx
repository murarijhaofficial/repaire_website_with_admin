import { requireAdmin } from "../../../lib/admin-session";
import { AdminNav } from "../AdminNav";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  zip: string;
  equipment: string;
  issue: string;
  consent: boolean;
  business_only: boolean;
  attribution: Record<string, string>;
};

const pageSize = 25;
const maxLeadId = "9223372036854775807";
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Denver", year: "numeric", month: "short", day: "numeric",
  hour: "numeric", minute: "2-digit", timeZoneName: "short",
});

function leadCursor(value: unknown) {
  if (typeof value !== "string" || !/^[1-9][0-9]{0,18}$/.test(value)) return null;
  return value.length < maxLeadId.length || value <= maxLeadId ? value : null;
}

export default async function AdminLeads({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  const { sql } = await requireAdmin();
  const before = leadCursor((await searchParams).before);
  const leads = await sql`
    SELECT id::text, created_at, name, company, email, phone, zip, equipment, issue, consent, business_only, attribution
    FROM enquiries
    WHERE (${before}::bigint IS NULL OR enquiries.id < ${before}::bigint)
    ORDER BY enquiries.id DESC LIMIT ${pageSize + 1}
  ` as Lead[];
  const visible = leads.slice(0, pageSize);

  return (
    <main className="admin-shell">
      <AdminNav current="leads" />
      <h1>Form submissions</h1>
      <section className="admin-panel admin-leads" aria-label="Form submissions">
        {!visible.length && <p>{before ? "There are no older submissions." : "No form submissions yet."}</p>}
        {visible.map(lead => {
          const date = new Date(lead.created_at);
          const attribution = Object.entries(lead.attribution ?? {});
          return (
            <details className="admin-lead" key={lead.id}>
              <summary>
                <span><strong>{lead.company}</strong> <span className="admin-muted">· {lead.equipment}</span></span>
                <time dateTime={date.toISOString()}>{formatter.format(date)}</time>
              </summary>
              <dl>
                <div><dt>Lead ID</dt><dd>{lead.id}</dd></div>
                <div><dt>Name</dt><dd>{lead.name}</dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${encodeURIComponent(lead.email).replace(/%40/g, "@")}`}>{lead.email}</a></dd></div>
                <div><dt>Phone</dt><dd><a href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`}>{lead.phone}</a></dd></div>
                <div><dt>Service ZIP code</dt><dd>{lead.zip}</dd></div>
                <div><dt>Contact consent</dt><dd>{lead.consent ? "Yes" : "No"}</dd></div>
                <div><dt>Business equipment</dt><dd>{lead.business_only ? "Yes" : "No"}</dd></div>
                <div className="admin-lead-wide"><dt>Reported issue</dt><dd className="editable-copy">{lead.issue}</dd></div>
                {attribution.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
              </dl>
            </details>
          );
        })}
        {(before || leads.length > pageSize) && (
          <nav className="admin-pagination" aria-label="Submission history">
            {before && <a className="btn outline" href="/admin/leads">Newest submissions</a>}
            {leads.length > pageSize && <a className="btn outline" href={`/admin/leads?before=${visible[visible.length - 1].id}`}>Older submissions →</a>}
          </nav>
        )}
      </section>
    </main>
  );
}
