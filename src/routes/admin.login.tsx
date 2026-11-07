import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2, Lock } from "lucide-react";
import { toast } from "sonner";

import { SiteLayout, Section } from "@/components/site/SiteLayout";
import { supabase } from "@/integrations/supabase/client";
import { oauthReturnPath } from "@/lib/oauth-return-path";

export const Route = createFileRoute("/admin/login")({
  validateSearch: (s: Record<string, unknown>): { next?: string } => ({
    next: typeof s["next"] === "string" ? s["next"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Business Login | Sun_Era Solar Solutions" },
      {
        name: "description",
        content:
          "Private sign-in for Sun_Era Solar Solutions staff to manage leads, quotations, projects and FAQs.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Business Login | Sun_Era Solar Solutions" },
      { property: "og:description", content: "Staff sign-in for the Sun_Era business dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const { next } = Route.useSearch();
  const returnPath = next ? oauthReturnPath(next) : null;
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    setBusy(true);
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: returnPath ? new URL(returnPath, window.location.origin).href : `${window.location.origin}/admin/login` },
      });
      setBusy(false);
      if (error) {
        toast.error("Could not create the account. It may already exist.");
        return;
      }
      toast.success(
        "Account created. Ask for dashboard access to be switched on for this email.",
      );
      setMode("signin");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      toast.error("Sign-in failed. Please check your email and password.");
      return;
    }
    if (returnPath && returnPath !== "/") {
      window.location.assign(returnPath);
      return;
    }
    void navigate({ to: "/admin" });
  }


  return (
    <SiteLayout>
      <Section>
        <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-8 shadow-card">
          <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-primary">
            <Lock className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold">Business login</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This area is for Sun_Era Solar Solutions staff only.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium" htmlFor="al-email">
                Email
              </label>
              <input
                id="al-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm font-medium" htmlFor="al-password">
                Password
              </label>
              <input
                id="al-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary font-display text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {mode === "signup" ? "Create account" : "Sign in"}
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === "signup" ? "signin" : "signup")}
              className="w-full text-center text-xs text-muted-foreground underline"
            >
              {mode === "signup"
                ? "Already have an account? Sign in"
                : "First time here? Create the business account"}
            </button>
          </form>
        </div>
      </Section>
    </SiteLayout>
  );
}
