import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type OAuthResult = { data: any; error: { message: string } | null };
type OAuthApi = {
  getAuthorizationDetails(id: string): Promise<OAuthResult>;
  approveAuthorization(id: string): Promise<OAuthResult>;
  denyAuthorization(id: string): Promise<OAuthResult>;
};
const oauth = () => (supabase.auth as unknown as { oauth: OAuthApi }).oauth;

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  head: () => ({ meta: [{ title: "Connect an app | Sun_Era Solar Solutions" }, { name: "robots", content: "noindex" }] }),
  validateSearch: (s: Record<string, unknown>) => ({
    authorization_id: typeof s["authorization_id"] === "string" ? s["authorization_id"] : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("This connection link is missing or invalid.");
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw redirect({ to: "/admin/login", search: { next: location.pathname + location.searchStr } });
  },
  loader: async ({ location }) => {
    const id = new URLSearchParams(location.search).get("authorization_id")!;
    const { data, error } = await oauth().getAuthorizationDetails(id);
    if (error) throw new Error(error.message);
    const immediate = data?.redirect_url ?? data?.redirect_to;
    if (immediate && !data?.client) throw redirect({ href: immediate });
    const { data: u } = await supabase.auth.getUser();
    return { details: data, email: u.user?.email ?? "" };
  },
  component: Consent,
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="font-display text-xl font-bold">Could not load this connection request</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error instanceof Error ? error.message : String(error)}</p>
    </main>
  ),
});

function Consent() {
  const { details, email } = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const client = details?.client?.name ?? "An app";
  const scopes = String(details?.scope ?? "").split(" ").filter(Boolean);
  const label = (s: string) =>
    s === "openid" ? "Confirm your identity" : s === "email" ? "Share your email address" : s === "profile" ? "Share your basic profile" : `Additional permission requested: ${s}`;

  async function decide(approve: boolean) {
    setBusy(true);
    setError(null);
    const { data, error } = approve ? await oauth().approveAuthorization(authorization_id) : await oauth().denyAuthorization(authorization_id);
    const target = data?.redirect_url ?? data?.redirect_to;
    if (error || !target) {
      setBusy(false);
      setError(error?.message ?? "No redirect was returned. Please try again.");
      return;
    }
    window.location.href = target;
  }

  return (
    <main className="mx-auto my-16 max-w-md rounded-xl border border-border bg-card p-8 shadow-card">
      <h1 className="font-display text-2xl font-bold">Connect {client} to Sun_Era Solar Solutions</h1>
      <p className="mt-2 text-sm text-muted-foreground">Signed in as {email}</p>
      <p className="mt-4 text-sm">{client} will be able to read quotation requests, enquiries and FAQs as you.</p>
      {details?.redirect_uri && <p className="mt-2 break-all text-xs text-muted-foreground">Returns to: {details.redirect_uri}</p>}
      {scopes.length > 0 && (
        <ul className="mt-4 list-disc pl-5 text-sm">{scopes.map((s) => <li key={s}>{label(s)}</li>)}</ul>
      )}
      <p className="mt-4 text-xs text-muted-foreground">This does not bypass this app's staff permissions.</p>
      {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      <div className="mt-6 flex gap-3">
        <button disabled={busy} onClick={() => decide(true)} className="h-11 flex-1 rounded-md bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60">Approve</button>
        <button disabled={busy} onClick={() => decide(false)} className="h-11 flex-1 rounded-md border border-border text-sm font-semibold disabled:opacity-60">Cancel connection</button>
      </div>
    </main>
  );
}
