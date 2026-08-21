import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import {
  GENERIC_ERROR,
  PRIVACY_NOTICE,
  PROPERTY_TYPES,
  SERVICE_OPTIONS,
} from "@/lib/business";
import { trackEvent } from "@/lib/analytics";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name must be under 100 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{6,20}$/, "Please enter a valid mobile number"),
  email: z
    .string()
    .trim()
    .max(255)
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  property_type: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().trim().max(60).optional().or(z.literal("")),
  requirement: z.string().trim().max(500).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const field =
  "mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelCls = "block text-sm font-medium text-foreground";

export function QuoteForm({ source = "website" }: { source?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [consent, setConsent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries()) as Record<string, string>;

    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    if (!consent) {
      setErrors({ consent: "Please confirm so we can respond to your enquiry." });
      return;
    }
    setErrors({});
    setBusy(true);

    const v = parsed.data;
    const { error } = await supabase.from("leads").insert({
      name: v.name,
      phone: v.phone,
      email: v.email || null,
      location: v.location || null,
      property_type: v.property_type || null,
      service: v.service || null,
      requirement: v.requirement || null,
      message: v.message || null,
      source,
    });
    setBusy(false);

    if (error) {
      toast.error(GENERIC_ERROR);
      return;
    }
    void trackEvent("quote_submitted");
    setDone(true);
    toast.success("Enquiry received. Our team will contact you.");
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-bold">Enquiry submitted</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you. Your enquiry has been recorded and the Sun_Era team will get in touch
          with you. For anything urgent, please call us directly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-border bg-card p-6 shadow-card md:p-8"
    >
      <h3 className="font-display text-xl font-bold md:text-2xl">
        Request a Solar Consultation
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Only your name and mobile number are required so that we can call you back.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="qf-name">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            className={field}
            aria-invalid={!!errors["name"]}
            aria-describedby={errors["name"] ? "qf-name-err" : undefined}
          />
          {errors["name"] && (
            <p id="qf-name-err" className="mt-1 text-xs text-destructive">
              {errors["name"]}
            </p>
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-phone">
            Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="qf-phone"
            name="phone"
            required
            inputMode="tel"
            maxLength={20}
            autoComplete="tel"
            className={field}
            aria-invalid={!!errors["phone"]}
            aria-describedby={errors["phone"] ? "qf-phone-err" : undefined}
          />
          {errors["phone"] && (
            <p id="qf-phone-err" className="mt-1 text-xs text-destructive">
              {errors["phone"]}
            </p>
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-email">
            Email <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-email"
            name="email"
            type="email"
            maxLength={255}
            autoComplete="email"
            className={field}
            aria-invalid={!!errors["email"]}
            aria-describedby={errors["email"] ? "qf-email-err" : undefined}
          />
          {errors["email"] && (
            <p id="qf-email-err" className="mt-1 text-xs text-destructive">
              {errors["email"]}
            </p>
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-location">
            Location <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-location"
            name="location"
            maxLength={120}
            placeholder="Village / town / city"
            className={field}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-property">
            Property Type
          </label>
          <select id="qf-property" name="property_type" className={field} defaultValue="">
            <option value="">Select…</option>
            {PROPERTY_TYPES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls} htmlFor="qf-service">
            Interested Service
          </label>
          <select id="qf-service" name="service" className={field} defaultValue="">
            <option value="">Select…</option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="qf-requirement">
            Requirement <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="qf-requirement"
            name="requirement"
            maxLength={500}
            placeholder="e.g. 3KW rooftop system, street lights for a society road"
            className={field}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="qf-message">
            Message <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="qf-message"
            name="message"
            rows={4}
            maxLength={2000}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="mt-6 rounded-md border border-border bg-secondary/60 p-4">
        <p className="text-sm text-secondary-foreground">{PRIVACY_NOTICE}</p>
        <label className="mt-3 flex items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-4 rounded border-input accent-primary"
            aria-describedby={errors["consent"] ? "qf-consent-err" : undefined}
          />
          <span>
            I agree that Sun_Era Solar Solutions may use these details to respond to my
            enquiry. See the{" "}
            <Link to="/privacy" className="font-medium text-primary underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors["consent"] && (
          <p id="qf-consent-err" className="mt-2 text-xs text-destructive">
            {errors["consent"]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary font-display text-base font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-deep disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        Submit Enquiry
      </button>
    </form>
  );
}
