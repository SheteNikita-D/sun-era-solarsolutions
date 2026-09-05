import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/lib/admin";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/site/Logo";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { LeadsPanel } from "@/components/admin/LeadsPanel";
import { QuotationsPanel } from "@/components/admin/QuotationsPanel";
import { ProjectsPanel } from "@/components/admin/ProjectsPanel";
import { FaqPanel } from "@/components/admin/FaqPanel";
import { KnowledgePanel } from "@/components/admin/KnowledgePanel";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Business Dashboard | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Private dashboard for Sun_Era Solar Solutions: visitor statistics, leads, quotation requests, custom quotations, projects, FAQ and chatbot knowledge base.",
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

function AdminDashboard() {
  const { loading, isAdmin, email } = useAdmin();
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/", replace: true });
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
          onClick={() => void signOut()}
          className="mt-6 h-10 rounded-md border border-border px-4 text-sm font-semibold"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b border-border bg-background print:hidden">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <Logo className="h-9 w-auto" />
            <span className="font-display text-sm font-bold">Business dashboard</span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="hidden sm:inline">{email}</span>
            <button
              type="button"
              onClick={() => void signOut()}
              className="h-9 rounded-md border border-border px-3 text-sm font-semibold text-foreground"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container-page py-8">
        <Tabs defaultValue="overview">
          <TabsList className="flex-wrap print:hidden">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="leads">Leads</TabsTrigger>
            <TabsTrigger value="quotations">Quotations</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="knowledge">Knowledge base</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <AdminOverview />
          </TabsContent>
          <TabsContent value="leads" className="mt-6">
            <LeadsPanel />
          </TabsContent>
          <TabsContent value="quotations" className="mt-6">
            <QuotationsPanel />
          </TabsContent>
          <TabsContent value="projects" className="mt-6">
            <ProjectsPanel />
          </TabsContent>
          <TabsContent value="faq" className="mt-6">
            <FaqPanel />
          </TabsContent>
          <TabsContent value="knowledge" className="mt-6">
            <KnowledgePanel />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
