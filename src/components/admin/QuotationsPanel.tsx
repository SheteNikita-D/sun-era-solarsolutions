import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Plus, Printer, Send, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { formatDateTime, formatINR } from "@/lib/admin";
import {
  BUSINESS,
  calculateProposalPricing,
  canDeleteQuotationRequest,
  DEFAULT_PROPOSAL_PRICING,
  parseProposalPricing,
  PROPOSAL_PRICING_SETTING_KEY,
  type ProposalPricing,
} from "@/lib/business";
import { openExternal } from "@/lib/external";

type RequestRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  customer_type: string;
  capacity_kw: number;
  address: string;
  consumer_number: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

type Item = { description: string; quantity: number; unit_price: number };

type QuotationRow = {
  id: string;
  request_id: string | null;
  quotation_number: string;
  customer_name: string;
  customer_phone: string | null;
  customer_email: string | null;
  customer_address: string | null;
  capacity_kw: number | null;
  items: unknown;
  gst_percent: number;
  subsidy_amount: number;
  subtotal: number;
  gst_amount: number;
  total_amount: number;
  payable_amount: number;
  notes: string | null;
  valid_until: string | null;
  status: string;
  created_at: string;
};

const card = "rounded-xl border border-border bg-card p-5 shadow-card";
const input =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const toItems = (value: unknown): Item[] =>
  Array.isArray(value)
    ? value.map((i) => {
        const row = i as Partial<Item>;
        return {
          description: String(row.description ?? ""),
          quantity: Number(row.quantity ?? 0),
          unit_price: Number(row.unit_price ?? 0),
        };
      })
    : [];

export function QuotationsPanel() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<{
    request: RequestRow | null;
    quotation: QuotationRow | null;
  } | null>(null);

  const requests = useQuery({
    queryKey: ["admin", "quotation_requests"],
    queryFn: async (): Promise<RequestRow[]> => {
      const { data, error } = await supabase
        .from("quotation_requests")
        .select(
          "id,name,phone,email,customer_type,capacity_kw,address,consumer_number,message,status,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });

  const quotations = useQuery({
    queryKey: ["admin", "quotations"],
    queryFn: async (): Promise<QuotationRow[]> => {
      const { data, error } = await supabase
        .from("quotations")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return (data ?? []) as QuotationRow[];
    },
  });

  const proposalPricing = useQuery({
    queryKey: ["proposal-pricing", PROPOSAL_PRICING_SETTING_KEY],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", PROPOSAL_PRICING_SETTING_KEY)
        .maybeSingle();
      if (error) throw error;
      return parseProposalPricing(data?.value) ?? DEFAULT_PROPOSAL_PRICING;
    },
  });

  async function setRequestStatus(id: string, status: string) {
    const { error } = await supabase.from("quotation_requests").update({ status }).eq("id", id);
    if (error) {
      toast.error("Could not update the request status.");
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin", "quotation_requests"] });
  }

  async function deleteClosedRequest(request: RequestRow) {
    if (!canDeleteQuotationRequest(request.status)) return;
    if (!window.confirm(`Delete the closed request from ${request.name}? Any saved quotation will be kept.`)) return;
    const { error: detachError } = await supabase
      .from("quotations")
      .update({ request_id: null })
      .eq("request_id", request.id);
    if (detachError) {
      toast.error("Could not remove the request. Its saved quotation was left unchanged.");
      return;
    }
    const { error } = await supabase.from("quotation_requests").delete().eq("id", request.id);
    if (error) {
      toast.error("Could not delete the closed request.");
      return;
    }
    toast.success("Closed request deleted. Saved quotations were kept.");
    void qc.invalidateQueries({ queryKey: ["admin", "quotation_requests"] });
    void qc.invalidateQueries({ queryKey: ["admin", "quotations"] });
  }

  return (
    <div className="space-y-8">
      <section className="print:hidden">
        <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
          Quotation requests
        </h2>
        {requests.isLoading && (
          <p className="mt-3 text-sm text-muted-foreground">Loading…</p>
        )}
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          {(requests.data ?? []).map((r) => {
            const existing = (quotations.data ?? []).find((q) => q.request_id === r.id) ?? null;
            return (
              <article key={r.id} className={card}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold">{r.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(r.created_at)}
                    </p>
                  </div>
                  <select
                    value={r.status}
                    onChange={(e) => void setRequestStatus(r.id, e.target.value)}
                    className="h-9 rounded-md border border-input bg-background px-2 text-xs"
                    aria-label={`Status for ${r.name}`}
                  >
                    {["New", "Contacted", "Quoted", "Converted", "Closed"].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
                  <Field label="Mobile" value={r.phone} />
                  <Field label="Email" value={r.email} />
                  <Field label="Capacity" value={`${r.capacity_kw} kW`} />
                  <Field label="Customer type" value={r.customer_type} />
                  <Field label="Consumer number" value={r.consumer_number} />
                  <Field label="Date" value={formatDateTime(r.created_at)} />
                </dl>
                <p className="mt-2 text-sm">
                  <span className="text-muted-foreground">Address: </span>
                  {r.address}
                </p>
                {r.message && (
                  <p className="mt-1 text-sm">
                    <span className="text-muted-foreground">Requirement: </span>
                    {r.message}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing({ request: r, quotation: existing })}
                    className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
                  >
                    <FileText className="size-4" aria-hidden="true" />
                    {existing ? "Edit quotation" : "Create quotation"}
                  </button>
                  <a
                    href={`tel:${r.phone}`}
                    className="inline-flex h-9 items-center rounded-md border border-border px-3 text-sm font-semibold"
                  >
                    Call
                  </a>
                  {canDeleteQuotationRequest(r.status) && (
                    <button
                      type="button"
                      onClick={() => void deleteClosedRequest(r)}
                      className="inline-flex h-9 items-center gap-2 rounded-md border border-destructive px-3 text-sm font-semibold text-destructive"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Delete closed request
                    </button>
                  )}
                </div>
              </article>
            );
          })}
          {!requests.isLoading && (requests.data ?? []).length === 0 && (
            <p className="text-sm text-muted-foreground">No quotation requests yet.</p>
          )}
        </div>
      </section>

      <ProposalPricingEditor
        key={JSON.stringify(proposalPricing.data ?? DEFAULT_PROPOSAL_PRICING)}
        initial={proposalPricing.data ?? DEFAULT_PROPOSAL_PRICING}
      />

      <section className="print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            Saved quotations
          </h2>
          <button
            type="button"
            onClick={() => setEditing({ request: null, quotation: null })}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-semibold"
          >
            <Plus className="size-4" aria-hidden="true" />
            New quotation
          </button>
        </div>
        <div className={`${card} mt-3 overflow-x-auto`}>
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-muted-foreground uppercase">
              <tr>
                <th className="pb-2">Number</th>
                <th className="pb-2">Customer</th>
                <th className="pb-2">Payable</th>
                <th className="pb-2">Valid until</th>
                <th className="pb-2">Status</th>
                <th className="pb-2"></th>
              </tr>
            </thead>
            <tbody>
              {(quotations.data ?? []).map((q) => (
                <tr key={q.id} className="border-t border-border">
                  <td className="py-2.5 whitespace-nowrap">{q.quotation_number}</td>
                  <td className="py-2.5">{q.customer_name}</td>
                  <td className="py-2.5 whitespace-nowrap">{formatINR(q.payable_amount)}</td>
                  <td className="py-2.5 whitespace-nowrap">{q.valid_until ?? "—"}</td>
                  <td className="py-2.5">{q.status}</td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => setEditing({ request: null, quotation: q })}
                      className="h-8 rounded-md border border-border px-3 text-xs font-semibold"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {(quotations.data ?? []).length === 0 && (
            <p className="text-sm text-muted-foreground">No quotations saved yet.</p>
          )}
        </div>
      </section>

      {editing && (
        <QuotationBuilder
          request={editing.request}
          quotation={editing.quotation}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function ProposalPricingEditor({ initial }: { initial: ProposalPricing }) {
  const qc = useQueryClient();
  const [pricing, setPricing] = useState(initial);
  const [saving, setSaving] = useState(false);
  const totals = calculateProposalPricing(pricing);

  async function savePricing() {
    setSaving(true);
    const { error } = await supabase.from("site_settings").upsert(
      {
        key: PROPOSAL_PRICING_SETTING_KEY,
        value: JSON.stringify(pricing),
        label: "Customer-facing 3KW proposal pricing",
      },
      { onConflict: "key" },
    );
    setSaving(false);
    if (error) {
      toast.error("Could not save proposal prices.");
      return;
    }
    toast.success("Customer-facing 3KW proposal prices updated.");
    void qc.invalidateQueries({ queryKey: ["proposal-pricing", PROPOSAL_PRICING_SETTING_KEY] });
  }

  const fields: Array<{ key: keyof ProposalPricing; label: string }> = [
    { key: "systemPrice", label: "System price (₹)" },
    { key: "gst", label: "GST amount (₹)" },
    { key: "licensing", label: "Net meter licensing (₹)" },
    { key: "subsidy", label: "Listed subsidy (₹)" },
  ];

  return (
    <section className={`${card} print:hidden`}>
      <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
        Customer-facing 3KW proposal prices
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Changes here update the public 3KW proposal. Custom quotations can still use any capacity.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {fields.map(({ key, label }) => (
          <label key={key} className="text-sm font-medium">
            {label}
            <input
              className={`${input} mt-1.5`}
              type="number"
              min="0"
              step="1"
              value={pricing[key]}
              onChange={(event) =>
                setPricing((current) => ({ ...current, [key]: Math.max(0, Number(event.target.value) || 0) }))
              }
            />
          </label>
        ))}
      </div>
      <dl className="mt-4 grid gap-2 border-t border-border pt-4 text-sm sm:grid-cols-2">
        <Field label="System total" value={formatINR(totals.systemTotal)} />
        <Field label="Cost to customer" value={formatINR(totals.customerTotal)} />
        <Field label="Effective price after subsidy" value={formatINR(totals.afterSubsidy)} />
      </dl>
      <button
        type="button"
        disabled={saving}
        onClick={() => void savePricing()}
        className="mt-4 h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save customer prices"}
      </button>
    </section>
  );
}

function Field({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex gap-2">
      <dt className="text-muted-foreground">{label}:</dt>
      <dd className="break-all">{value || "—"}</dd>
    </div>
  );
}

function QuotationBuilder({
  request,
  quotation,
  onClose,
}: {
  request: RequestRow | null;
  quotation: QuotationRow | null;
  onClose: () => void;
}) {
  const qc = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(() => ({
    quotation_number:
      quotation?.quotation_number ?? `SUN-${new Date().getFullYear()}-${Date.now() % 100000}`,
    customer_name: quotation?.customer_name ?? request?.name ?? "",
    customer_phone: quotation?.customer_phone ?? request?.phone ?? "",
    customer_email: quotation?.customer_email ?? request?.email ?? "",
    customer_address: quotation?.customer_address ?? request?.address ?? "",
    capacity_kw: String(quotation?.capacity_kw ?? request?.capacity_kw ?? ""),
    gst_percent: String(quotation?.gst_percent ?? 13.8),
    subsidy_amount: String(quotation?.subsidy_amount ?? 0),
    notes: quotation?.notes ?? "",
    valid_until: quotation?.valid_until ?? "",
    status: quotation?.status ?? "Draft",
  }));
  const [items, setItems] = useState<Item[]>(() =>
    quotation ? toItems(quotation.items) : [{ description: "", quantity: 1, unit_price: 0 }],
  );

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, i) => sum + (Number(i.quantity) || 0) * (Number(i.unit_price) || 0),
      0,
    );
    const gst = (subtotal * (Number(form.gst_percent) || 0)) / 100;
    const total = subtotal + gst;
    const payable = Math.max(total - (Number(form.subsidy_amount) || 0), 0);
    return { subtotal, gst, total, payable };
  }, [items, form.gst_percent, form.subsidy_amount]);

  function updateItem(index: number, patch: Partial<Item>) {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  }

  async function save() {
    if (!form.customer_name.trim()) {
      toast.error("Customer name is required.");
      return;
    }
    const cleanItems = items.filter((i) => i.description.trim());
    if (cleanItems.length === 0) {
      toast.error("Add at least one item.");
      return;
    }
    setSaving(true);
    const payload = {
      request_id: quotation?.request_id ?? request?.id ?? null,
      quotation_number: form.quotation_number.trim(),
      customer_name: form.customer_name.trim(),
      customer_phone: form.customer_phone.trim() || null,
      customer_email: form.customer_email.trim() || null,
      customer_address: form.customer_address.trim() || null,
      capacity_kw: form.capacity_kw ? Number(form.capacity_kw) : null,
      items: cleanItems,
      gst_percent: Number(form.gst_percent) || 0,
      subsidy_amount: Number(form.subsidy_amount) || 0,
      subtotal: totals.subtotal,
      gst_amount: totals.gst,
      total_amount: totals.total,
      payable_amount: totals.payable,
      notes: form.notes.trim() || null,
      valid_until: form.valid_until || null,
      status: form.status,
    };
    const { error } = quotation
      ? await supabase.from("quotations").update(payload).eq("id", quotation.id)
      : await supabase.from("quotations").insert(payload);
    setSaving(false);
    if (error) {
      toast.error("Could not save the quotation.");
      return;
    }
    toast.success("Quotation saved.");
    void qc.invalidateQueries({ queryKey: ["admin", "quotations"] });
    onClose();
  }

  async function remove() {
    if (!quotation) return;
    const { error } = await supabase.from("quotations").delete().eq("id", quotation.id);
    if (error) {
      toast.error("Could not delete the quotation.");
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin", "quotations"] });
    onClose();
  }

  function share() {
    const lines = [
      `Sun_Era Solar Solutions — Quotation ${form.quotation_number}`,
      `Customer: ${form.customer_name}`,
      form.capacity_kw ? `Capacity: ${form.capacity_kw} kW` : "",
      ...items
        .filter((i) => i.description.trim())
        .map(
          (i) =>
            `• ${i.description} — ${i.quantity} × ${formatINR(i.unit_price)} = ${formatINR(
              i.quantity * i.unit_price,
            )}`,
        ),
      `Subtotal: ${formatINR(totals.subtotal)}`,
      `GST (${form.gst_percent}%): ${formatINR(totals.gst)}`,
      `Total: ${formatINR(totals.total)}`,
      Number(form.subsidy_amount) > 0
        ? `Subsidy: -${formatINR(Number(form.subsidy_amount))}`
        : "",
      `Payable: ${formatINR(totals.payable)}`,
      form.valid_until ? `Valid until: ${form.valid_until}` : "",
      form.notes ? `Notes: ${form.notes}` : "",
      `${BUSINESS.phoneDisplay} · ${BUSINESS.email}`,
    ].filter(Boolean);
    const digits = form.customer_phone.replace(/\D/g, "");
    const to = digits.length === 10 ? `91${digits}` : digits;
    openExternal(
      to
        ? `https://wa.me/${to}?text=${encodeURIComponent(lines.join("\n"))}`
        : `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
    );
  }

  return (
    <div className="fixed inset-0 z-100 overflow-y-auto bg-charcoal/60 p-4 print:static print:bg-transparent print:p-0">
      <div className="mx-auto max-w-4xl rounded-xl bg-background p-6 shadow-card print:max-w-none print:p-0 print:shadow-none">
        <div className="flex items-start justify-between gap-3 print:hidden">
          <h2 className="font-display text-xl font-bold">
            {quotation ? "Edit quotation" : "Custom quotation"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border p-2"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 print:hidden">
          <Text label="Quotation number" value={form.quotation_number} onChange={(v) => setForm((f) => ({ ...f, quotation_number: v }))} />
          <Text label="Customer name" value={form.customer_name} onChange={(v) => setForm((f) => ({ ...f, customer_name: v }))} />
          <Text label="Mobile" value={form.customer_phone} onChange={(v) => setForm((f) => ({ ...f, customer_phone: v }))} />
          <Text label="Email" value={form.customer_email} onChange={(v) => setForm((f) => ({ ...f, customer_email: v }))} />
          <Text label="Capacity (kW)" value={form.capacity_kw} onChange={(v) => setForm((f) => ({ ...f, capacity_kw: v }))} />
          <Text label="Valid until" type="date" value={form.valid_until} onChange={(v) => setForm((f) => ({ ...f, valid_until: v }))} />
          <div className="sm:col-span-2">
            <Text label="Address" value={form.customer_address} onChange={(v) => setForm((f) => ({ ...f, customer_address: v }))} />
          </div>
        </div>

        <div className="mt-6 print:hidden">
          <h3 className="font-display text-sm font-semibold tracking-wider uppercase">Items</h3>
          <div className="mt-3 space-y-3">
            {items.map((it, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[1fr_6rem_8rem_auto]">
                <input
                  className={input}
                  placeholder="Item / component"
                  value={it.description}
                  onChange={(e) => updateItem(i, { description: e.target.value })}
                />
                <input
                  className={input}
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Qty"
                  value={it.quantity}
                  onChange={(e) => updateItem(i, { quantity: Number(e.target.value) })}
                />
                <input
                  className={input}
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Unit price"
                  value={it.unit_price}
                  onChange={(e) => updateItem(i, { unit_price: Number(e.target.value) })}
                />
                <button
                  type="button"
                  onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
                  className="rounded-md border border-border px-3"
                  aria-label={`Remove item ${i + 1}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setItems((prev) => [...prev, { description: "", quantity: 1, unit_price: 0 }])
            }
            className="mt-3 inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-semibold"
          >
            <Plus className="size-4" aria-hidden="true" />
            Add item
          </button>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Text label="GST %" type="number" value={form.gst_percent} onChange={(v) => setForm((f) => ({ ...f, gst_percent: v }))} />
            <Text label="Subsidy amount (₹)" type="number" value={form.subsidy_amount} onChange={(v) => setForm((f) => ({ ...f, subsidy_amount: v }))} />
          </div>

          <label className="mt-4 block text-sm font-medium" htmlFor="q-notes">
            Notes
          </label>
          <textarea
            id="q-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-sm"
          />

          <label className="mt-4 block text-sm font-medium" htmlFor="q-status">
            Status
          </label>
          <select
            id="q-status"
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            className={`${input} mt-1.5`}
          >
            {["Draft", "Sent", "Accepted", "Rejected"].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Printable preview — also the download surface (Save as PDF). */}
        <div className="mt-8 rounded-xl border border-border p-6 print:border-0 print:p-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-lg font-bold">{BUSINESS.name}</p>
              <p className="text-xs text-muted-foreground">{BUSINESS.addressOneLine}</p>
              <p className="text-xs text-muted-foreground">
                {BUSINESS.phoneDisplay} · {BUSINESS.email}
              </p>
            </div>
            <div className="text-right text-xs">
              <p className="font-semibold">Quotation {form.quotation_number}</p>
              {form.valid_until && <p>Valid until {form.valid_until}</p>}
            </div>
          </div>
          <div className="mt-5 text-sm">
            <p className="font-semibold">{form.customer_name}</p>
            {form.customer_phone && <p>{form.customer_phone}</p>}
            {form.customer_address && (
              <p className="text-muted-foreground">{form.customer_address}</p>
            )}
            {form.capacity_kw && <p className="mt-1">Proposed capacity: {form.capacity_kw} kW</p>}
          </div>
          <table className="mt-5 w-full text-left text-sm">
            <thead className="text-xs text-muted-foreground uppercase">
              <tr>
                <th className="pb-2">Item</th>
                <th className="pb-2 text-right">Qty</th>
                <th className="pb-2 text-right">Unit price</th>
                <th className="pb-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items
                .filter((i) => i.description.trim())
                .map((i, idx) => (
                  <tr key={idx} className="border-t border-border">
                    <td className="py-2">{i.description}</td>
                    <td className="py-2 text-right">{i.quantity}</td>
                    <td className="py-2 text-right">{formatINR(i.unit_price)}</td>
                    <td className="py-2 text-right">{formatINR(i.quantity * i.unit_price)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <dl className="mt-4 ml-auto max-w-xs space-y-1 text-sm">
            <Row label="Subtotal" value={formatINR(totals.subtotal)} />
            <Row label={`GST (${form.gst_percent}%)`} value={formatINR(totals.gst)} />
            <Row label="Total" value={formatINR(totals.total)} />
            {Number(form.subsidy_amount) > 0 && (
              <Row label="Subsidy" value={`- ${formatINR(Number(form.subsidy_amount))}`} />
            )}
            <div className="flex justify-between border-t border-border pt-1 font-semibold">
              <dt>Payable</dt>
              <dd>{formatINR(totals.payable)}</dd>
            </div>
          </dl>
          {form.notes && <p className="mt-4 text-sm whitespace-pre-line">{form.notes}</p>}
        </div>

        <div className="mt-6 flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={() => void save()}
            disabled={saving}
            className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold"
          >
            <Printer className="size-4" aria-hidden="true" />
            Preview / download PDF
          </button>
          <button
            type="button"
            onClick={share}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-gold px-4 text-sm font-semibold text-gold-foreground"
          >
            <Send className="size-4" aria-hidden="true" />
            Share on WhatsApp
          </button>
          {quotation && (
            <button
              type="button"
              onClick={() => void remove()}
              className="ml-auto inline-flex h-10 items-center gap-2 rounded-md border border-destructive px-4 text-sm font-semibold text-destructive"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function Text({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const id = `qf-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label className="block text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${input} mt-1.5`}
      />
    </div>
  );
}
