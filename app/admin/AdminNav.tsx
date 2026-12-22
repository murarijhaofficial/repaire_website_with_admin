import { signOut } from "./actions";

export function AdminNav({ current }: { current: "leads" | "content" }) {
  return (
    <div className="admin-topbar">
      <div className="admin-name">Printer Repair Admin</div>
      <nav aria-label="Admin navigation">
        <a href="/admin/leads" aria-current={current === "leads" ? "page" : undefined}>Leads</a>
        <a href="/admin/content" aria-current={current === "content" ? "page" : undefined}>Website content</a>
      </nav>
      <div className="admin-topbar-actions">
        <a href="/">View website</a>
        <form action={signOut}><button className="btn outline" type="submit">Sign out</button></form>
      </div>
    </div>
  );
}
