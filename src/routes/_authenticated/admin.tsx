import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { useAdmin, formatDateTime } from "@/lib/admin";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Business Dashboard | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Private dashboard for Sun_Era Solar Solutions: visitor counts, leads, quotation requests, projects and FAQ management.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Business Dashboard | Sun_Era Solar Solutions" },
      { property: "og:description", content: "Private Sun_Era business dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});

const card = "rounded-xl border border-border bg-card p-5 shadow-card";

function AdminDashboard() {
  const { loading, isAdmin, email } = useAdmin();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const overview = useQuery({
    queryKey: ["admin", "overview"],
    enabled: isAdmin,
    queryFn: async () => {
      const [views, leads, quotes, projects] = await Promise.all([
        supabase.from("page_views").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id", { count: "exact", head: true }),
        supabase.from("quotation_requests").select("id", { count: "exact", head: true }),
        supabase.from("projects").select("id", { count: "exact", head: true }),
      ]);
      return {
        views: views.count ?? 0,
        leads: leads.count ?? 0,
        quotes: quotes.count ?? 0,
        projects: projects.count ?? 0,
      };
    },
  });

  const leads = useQuery({
    queryKey: ["admin", "leads"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select("id,name,phone,email,service,requirement,status,created_at")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return data ?? [];
    },
  });

  const quotes = useQuery({
    queryKey: ["admin", "quotation_requests"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quotation_requests")
        .select(
          "id,name,phone,email,customer_type,capacity_kw,address,consumer_number,message,status,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return data ?? [];
    },
  });

  const projects = useQuery({
    queryKey: ["admin", "projects"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("id,title,location,project_type,capacity_kw,approved,sort_order")
        .order("sort_order", { ascending: true })
        .limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });

  const faqs = useQuery({
    queryKey: ["admin", "faq"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("faq")
        .select("id,question,question_mr,is_active,sort_order")
        .order("sort_order", { ascending: true })
        .limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });

  async function toggleProject(id: string, approved: boolean) {
    const { error } = await supabase.from("projects").update({ approved }).eq("id", id);
    if (error) {
      toast.error("Could not update the project.");
      return;
    }
    toast.success(approved ? "Project published." : "Project hidden.");
    void qc.invalidateQueries({ queryKey: ["admin", "projects"] });
    void qc.invalidateQueries({ queryKey: ["projects", "approved"] });
  }

  async function toggleFaq(id: string, is_active: boolean) {
    const { error } = await supabase.from("faq").update({ is_active }).eq("id", id);
    if (error) {
      toast.error("Could not update the question.");
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin", "faq"] });
    void qc.invalidateQueries({ queryKey: ["faq", "active"] });
  }

  async function signOut() {
    await supabase.auth.signOut();
    qc.clear();
    void navigate({ to: "/" });
  }

  if (loading) {
    return <p className="container-page py-20 text-sm text-muted-foreground">Loading…</p>;
  }

  if (!isAdmin) {
    return (
      <div className="container-page py-20">
        <h1 className="font-display text-2xl font-bold">Access restricted</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This account is not authorised for the Sun_Era business dashboard.
        </p>
        <button
          type="button"
          onClick={signOut}
          className="mt-6 h-10 rounded-md border border-border px-4 text-sm font-semibold"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b border-border bg-background">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <Logo className="h-9 w-auto" />
            <span className="font-display text-sm font-bold">Business dashboard</span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:inline">{email}</span>
            <button
              type="button"
              onClick={signOut}
              className="h-9 rounded-md border border-border px-3 text-sm font-semibold text-foreground"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container-page py-8">
        <Tabs defaultValue="overview">
          <TabsList className="flex-wrap">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="quotes">Quotations</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Page views", value: overview.data?.views },
                { label: "Leads", value: overview.data?.leads },
                { label: "Quotation requests", value: overview.data?.quotes },
                { label: "Projects", value: overview.data?.projects },
              ].map((s) => (
                <div key={s.label} className={card}>
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold">{s.value ?? "—"}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Visitor counts are anonymous — no visitor emails or identities are collected.
            </p>
          </TabsContent>

          <TabsContent value="leads" className="mt-6">
            <div className={`${card} overflow-x-auto`}>
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground uppercase">
                  <tr>
                    <th className="pb-2">Received</th>
                    <th className="pb-2">Name</th>
                    <th className="pb-2">Phone</th>
                    <th className="pb-2">Service</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(leads.data ?? []).map((l) => (
                    <tr key={l.id} className="border-t border-border">
                      <td className="py-2.5 whitespace-nowrap">{formatDateTime(l.created_at)}</td>
                      <td className="py-2.5">{l.name}</td>
                      <td className="py-2.5 whitespace-nowrap">{l.phone}</td>
                      <td className="py-2.5">{l.service ?? "—"}</td>
                      <td className="py-2.5">{l.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {(leads.data ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">No leads yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="quotes" className="mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {(quotes.data ?? []).map((q) => (
                <article key={q.id} className={card}>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-base font-semibold">{q.name}</h2>
                    <span className="rounded-md bg-secondary px-2 py-1 text-xs font-semibold">
                      {q.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDateTime(q.created_at)}
                  </p>
                  <dl className="mt-3 space-y-1 text-sm">
                    <div className="flex gap-2">
                      <dt className="text-muted-foreground">Capacity:</dt>
                      <dd>{q.capacity_kw} kW</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-muted-foreground">Type:</dt>
                      <dd>{q.customer_type}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-muted-foreground">Phone:</dt>
                      <dd>{q.phone}</dd>
                    </div>
                    {q.email && (
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Email:</dt>
                        <dd className="break-all">{q.email}</dd>
                      </div>
                    )}
                    {q.consumer_number && (
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">Consumer no.:</dt>
                        <dd>{q.consumer_number}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-muted-foreground">Address:</dt>
                      <dd>{q.address}</dd>
                    </div>
                    {q.message && (
                      <div>
                        <dt className="text-muted-foreground">Message:</dt>
                        <dd>{q.message}</dd>
                      </div>
                    )}
                  </dl>
                </article>
              ))}
              {(quotes.data ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">No quotation requests yet.</p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="projects" className="mt-6">
            <div className={`${card} overflow-x-auto`}>
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-muted-foreground uppercase">
                  <tr>
                    <th className="pb-2">Title</th>
                    <th className="pb-2">Location</th>
                    <th className="pb-2">Type</th>
                    <th className="pb-2">Capacity</th>
                    <th className="pb-2">Visible</th>
                  </tr>
                </thead>
                <tbody>
                  {(projects.data ?? []).map((p) => (
                    <tr key={p.id} className="border-t border-border">
                      <td className="py-2.5">{p.title}</td>
                      <td className="py-2.5">{p.location ?? "—"}</td>
                      <td className="py-2.5">{p.project_type ?? "—"}</td>
                      <td className="py-2.5">{p.capacity_kw ? `${p.capacity_kw} kW` : "—"}</td>
                      <td className="py-2.5">
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={p.approved}
                            onChange={(e) => void toggleProject(p.id, e.target.checked)}
                            className="size-4 accent-primary"
                          />
                          <span className="text-xs text-muted-foreground">
                            {p.approved ? "Published" : "Hidden"}
                          </span>
                        </label>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {(projects.data ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No project records yet — the website shows the supplied installation
                  photographs until projects are added.
                </p>
              )}
            </div>
          </TabsContent>

          <TabsContent value="faq" className="mt-6">
            <div className={`${card} space-y-3`}>
              {(faqs.data ?? []).map((f) => (
                <div
                  key={f.id}
                  className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-3 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium">{f.question}</p>
                    <p className="text-sm text-muted-foreground">
                      {f.question_mr ?? "Marathi version not added"}
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={f.is_active}
                      onChange={(e) => void toggleFaq(f.id, e.target.checked)}
                      className="size-4 accent-primary"
                    />
                    <span className="text-xs text-muted-foreground">
                      {f.is_active ? "Visible" : "Hidden"}
                    </span>
                  </label>
                </div>
              ))}
              {(faqs.data ?? []).length === 0 && (
                <p className="text-sm text-muted-foreground">No questions yet.</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
