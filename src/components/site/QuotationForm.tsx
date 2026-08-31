import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from "@/lib/analytics";
import { useLang } from "@/lib/lang";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{6,20}$/),
  email: z.string().trim().max(255).email().optional().or(z.literal("")),
  customer_type: z.enum(["Residential", "Commercial"]),
  capacity_kw: z.coerce.number().positive().max(10000),
  address: z.string().trim().min(5).max(500),
  consumer_number: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const field =
  "mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelCls = "block text-sm font-medium text-foreground";

/** Public solar requirement form. Rows are readable by admins only (RLS). */
export function QuotationForm() {
  const { t } = useLang();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<
      string,
      string
    >;

    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (next[key]) continue;
        next[key] =
          key === "phone"
            ? t("err.phone")
            : key === "email"
              ? t("err.email")
              : key === "capacity_kw"
                ? t("err.capacity")
                : key === "address"
                  ? t("err.address")
                  : t("err.name");
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setBusy(true);
    const v = parsed.data;
    const { error } = await supabase.from("quotation_requests").insert({
      name: v.name,
      phone: v.phone,
      email: v.email || null,
      customer_type: v.customer_type,
      capacity_kw: v.capacity_kw,
      address: v.address,
      consumer_number: v.consumer_number || null,
      message: v.message || null,
    });
    setBusy(false);

    if (error) {
      toast.error(t("err.generic"));
      return;
    }
    void trackEvent("quotation_request_submitted");
    setDone(true);
    toast.success(t("quote.success"));
  }

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
        <p className="mt-4 text-sm text-muted-foreground">{t("quote.success")}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-border bg-card p-6 shadow-card md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="qr-capacity">
            {t("quote.capacity")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="qr-capacity"
            name="capacity_kw"
            required
            inputMode="decimal"
            placeholder={t("quote.capacityPh")}
            className={field}
            aria-invalid={!!errors["capacity_kw"]}
          />
          {errors["capacity_kw"] && (
            <p className="mt-1 text-xs text-destructive">{errors["capacity_kw"]}</p>
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="qr-type">
            {t("quote.customerType")} <span aria-hidden="true">*</span>
          </label>
          <select
            id="qr-type"
            name="customer_type"
            required
            defaultValue="Residential"
            className={field}
          >
            <option value="Residential">{t("quote.residential")}</option>
            <option value="Commercial">{t("quote.commercial")}</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="qr-address">
            {t("quote.address")} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="qr-address"
            name="address"
            required
            rows={3}
            maxLength={500}
            placeholder={t("quote.addressPh")}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-invalid={!!errors["address"]}
          />
          {errors["address"] && (
            <p className="mt-1 text-xs text-destructive">{errors["address"]}</p>
          )}
        </div>

        <div>
          <label className={labelCls} htmlFor="qr-name">
            {t("quote.name")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="qr-name"
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            placeholder={t("quote.namePh")}
            className={field}
            aria-invalid={!!errors["name"]}
          />
          {errors["name"] && <p className="mt-1 text-xs text-destructive">{errors["name"]}</p>}
        </div>

        <div>
          <label className={labelCls} htmlFor="qr-phone">
            {t("quote.mobile")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="qr-phone"
            name="phone"
            required
            inputMode="tel"
            maxLength={20}
            autoComplete="tel"
            className={field}
            aria-invalid={!!errors["phone"]}
          />
          {errors["phone"] && <p className="mt-1 text-xs text-destructive">{errors["phone"]}</p>}
        </div>

        <div>
          <label className={labelCls} htmlFor="qr-email">
            {t("quote.email")}
          </label>
          <input
            id="qr-email"
            name="email"
            type="email"
            maxLength={255}
            autoComplete="email"
            className={field}
            aria-invalid={!!errors["email"]}
          />
          {errors["email"] && <p className="mt-1 text-xs text-destructive">{errors["email"]}</p>}
        </div>

        <div>
          <label className={labelCls} htmlFor="qr-consumer">
            {t("quote.consumer")}
          </label>
          <input id="qr-consumer" name="consumer_number" maxLength={60} className={field} />
          <p className="mt-1 text-xs text-muted-foreground">{t("quote.consumerHelp")}</p>
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="qr-message">
            {t("quote.message")}
          </label>
          <textarea
            id="qr-message"
            name="message"
            rows={4}
            maxLength={2000}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <p className="mt-6 rounded-md border border-border bg-secondary/60 p-4 text-sm text-secondary-foreground">
        {t("quote.privacy")}
      </p>

      <button
        type="submit"
        disabled={busy}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary font-display text-base font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary-deep disabled:opacity-60"
      >
        {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {busy ? t("quote.submitting") : t("quote.submit")}
      </button>
    </form>
  );
}
