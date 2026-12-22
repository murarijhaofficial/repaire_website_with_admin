import { redirect } from "next/navigation";
import { adminConfigured, adminSession } from "../../lib/admin-session";
import { signIn } from "./actions";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  if (await adminSession()) redirect("/admin/leads");
  const configured = adminConfigured();

  return (
    <main className="admin-login admin-panel">
      <a className="admin-back" href="/">← Back to website</a>
      <h1>Admin sign-in</h1>
      {configured ? (
        <form className="admin-form" action={signIn}>
          {error === "credentials" && <p role="alert" className="admin-alert">Check your access key and try again.</p>}
          {error === "unavailable" && <p role="alert" className="admin-alert">Sign-in is temporarily unavailable. Try again shortly.</p>}
          <label htmlFor="access-key">Admin access key</label>
          <input id="access-key" name="accessKey" type="password" autoComplete="current-password" required maxLength={64} />
          <button className="btn primary" type="submit">Sign in</button>
        </form>
      ) : <p>Admin access is unavailable until the site owner configures it.</p>}
    </main>
  );
}
