import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

const card = "rounded-xl border border-border bg-card p-5 shadow-card";

function daysAgo(n: number) {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();
}

/**
 * Aggregated, anonymous statistics. Visitors are counted through the
 * anonymous session id recorded on the public site — never an identity.
 */
export function AdminOverview() {
  const stats = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [views, leads, quotes, chats, contacts] = await Promise.all([
        supabase
          .from("page_views")
          .select("anonymous_session_id,created_at")
          .order("created_at", { ascending: false })
          .limit(20000),
        supabase.from("leads").select("id", { count: "exact", head: true }),
        supabase.from("quotation_requests").select("id", { count: "exact", head: true }),
        supabase.from("chat_sessions").select("id", { count: "exact", head: true }),
        supabase.from("contact_events").select("event_type").limit(20000),
      ]);
      if (views.error) throw views.error;

      const rows = views.data ?? [];
      const uniqueSince = (iso?: string) =>
        new Set(
          rows
            .filter((r) => !iso || r.created_at >= iso)
            .map((r) => r.anonymous_session_id),
        ).size;

      const events = contacts.data ?? [];
      const countEvent = (type: string) =>
        events.filter((e) => e.event_type === type).length;

      return {
        totalVisitors: uniqueSince(),
        dailyVisitors: uniqueSince(daysAgo(1)),
        weeklyVisitors: uniqueSince(daysAgo(7)),
        monthlyVisitors: uniqueSince(daysAgo(30)),
        pageViews: rows.length,
        leads: leads.count ?? 0,
        quotes: quotes.count ?? 0,
        chatSessions: chats.count ?? 0,
        callClicks: countEvent("call_cta_clicked"),
        messageClicks: countEvent("message_cta_clicked"),
      };
    },
  });

  const groups: { title: string; items: { label: string; value: number | undefined }[] }[] = [
    {
      title: "Visitors",
      items: [
        { label: "Total visitors", value: stats.data?.totalVisitors },
        { label: "Today", value: stats.data?.dailyVisitors },
        { label: "Last 7 days", value: stats.data?.weeklyVisitors },
        { label: "Last 30 days", value: stats.data?.monthlyVisitors },
      ],
    },
    {
      title: "Engagement",
      items: [
        { label: "Page views", value: stats.data?.pageViews },
        { label: "Call clicks", value: stats.data?.callClicks },
        { label: "Message clicks", value: stats.data?.messageClicks },
        { label: "Chatbot sessions", value: stats.data?.chatSessions },
      ],
    },
    {
      title: "Enquiries",
      items: [
        { label: "Leads", value: stats.data?.leads },
        { label: "Quotation requests", value: stats.data?.quotes },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            {g.title}
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {g.items.map((s) => (
              <div key={s.label} className={card}>
                <p className="text-xs tracking-wide text-muted-foreground uppercase">
                  {s.label}
                </p>
                <p className="mt-2 font-display text-3xl font-bold">
                  {stats.isLoading ? "…" : (s.value ?? 0).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">
        All figures are anonymous aggregates. Visitor identities, emails and IP addresses
        are never collected, and these numbers are visible only to signed-in admins.
      </p>
    </div>
  );
}
