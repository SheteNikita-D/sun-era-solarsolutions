import { supabase } from "@/integrations/supabase/client";

/**
 * Privacy-first analytics.
 *
 * - No cookies, no fingerprinting, no personal data.
 * - A random anonymous session id is kept in sessionStorage only, so it cannot
 *   be used to follow a visitor across days or devices.
 * - Nothing is recorded server-side that can identify a visitor.
 */

const SESSION_KEY = "sunera_anon_session";

export function getAnonymousSessionId(): string | null {
  if (typeof window === "undefined") return null;
  try {
    let id = window.sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID().replace(/-/g, "");
      window.sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return null;
  }
}

function deviceCategory(): string {
  if (typeof window === "undefined") return "unknown";
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function trafficSource(): string {
  if (typeof document === "undefined") return "direct";
  const ref = document.referrer;
  if (!ref) return "direct";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    if (host === window.location.hostname) return "internal";
    return host;
  } catch {
    return "other";
  }
}

/** Coarse, non-identifying region derived from the browser time zone. */
function approximateRegion(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";
  } catch {
    return "unknown";
  }
}

/** Guards against double-counting the same page from a re-render or remount. */
let lastView: { page: string; at: number } | null = null;

export async function trackPageView(page: string) {
  const sid = getAnonymousSessionId();
  if (!sid) return;
  if (page.startsWith("/admin")) return;
  const now = Date.now();
  if (lastView && lastView.page === page && now - lastView.at < 30_000) return;
  lastView = { page, at: now };
  try {
    await Promise.all([
      supabase.from("page_views").insert({ page, anonymous_session_id: sid }),
      supabase.from("analytics_events").insert({
        event_type: "page_view",
        page,
        anonymous_session_id: sid,
        device_category: deviceCategory(),
        source: trafficSource(),
        approximate_region: approximateRegion(),
      }),
    ]);
  } catch {
    /* analytics must never break the page */
  }
}

export async function trackEvent(eventType: string, page?: string) {
  const sid = getAnonymousSessionId();
  if (!sid) return;
  try {
    await supabase.from("analytics_events").insert({
      event_type: eventType,
      page: page ?? window.location.pathname,
      anonymous_session_id: sid,
      device_category: deviceCategory(),
      source: trafficSource(),
      approximate_region: approximateRegion(),
    });
  } catch {
    /* ignore */
  }
}

/** Call / message CTA clicks. We only record that the button was clicked. */
export async function trackContactEvent(
  eventType: "call_cta_clicked" | "message_cta_clicked",
) {
  const sid = getAnonymousSessionId();
  if (!sid) return;
  try {
    await Promise.all([
      supabase
        .from("contact_events")
        .insert({ event_type: eventType, anonymous_session_id: sid }),
      trackEvent(eventType),
    ]);
  } catch {
    /* ignore */
  }
}
