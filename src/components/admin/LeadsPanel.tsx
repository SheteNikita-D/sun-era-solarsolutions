import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { formatDateTime } from "@/lib/admin";

type Lead = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  location: string | null;
  property_type: string | null;
  service: string | null;
  requirement: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

const STATUSES = [
  "New",
  "Contacted",
  "Interested",
  "Converted",
  "Not Interested",
  "Closed",
] as const;

export function LeadsPanel() {
  const qc = useQueryClient();
  const leads = useQuery({
    queryKey: ["admin", "leads"],
    queryFn: async (): Promise<Lead[]> => {
      const { data, error } = await supabase
        .from("leads")
        .select(
          "id,name,phone,email,location,property_type,service,requirement,message,status,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;
      return data ?? [];
    },
  });

  async function setStatus(id: string, status: (typeof STATUSES)[number]) {
    const { error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", id);
    if (error) {
      toast.error("Could not update this lead.");
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin", "leads"] });
  }

  return (
    <div className="space-y-4">
      <h2 className="font-display text-sm font-semibold tracking-wider uppercase">Leads</h2>
      {leads.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      <div className="overflow-x-auto rounded-xl border border-border bg-card p-5 shadow-card">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted-foreground uppercase">
            <tr>
              <th className="pb-2">Received</th>
              <th className="pb-2">Name</th>
              <th className="pb-2">Mobile</th>
              <th className="pb-2">Email</th>
              <th className="pb-2">Service</th>
              <th className="pb-2">Requirement</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {(leads.data ?? []).map((l) => (
              <tr key={l.id} className="border-t border-border align-top">
                <td className="py-2.5 whitespace-nowrap">{formatDateTime(l.created_at)}</td>
                <td className="py-2.5">{l.name}</td>
                <td className="py-2.5 whitespace-nowrap">{l.phone}</td>
                <td className="py-2.5 break-all">{l.email ?? "—"}</td>
                <td className="py-2.5">{l.service ?? "—"}</td>
                <td className="max-w-xs py-2.5">{l.requirement ?? l.message ?? "—"}</td>
                <td className="py-2.5">
                  <select
                    value={l.status}
                    onChange={(e) => void setStatus(l.id, e.target.value as (typeof STATUSES)[number])}
                    className="h-9 rounded-md border border-input bg-background px-2 text-xs"
                    aria-label={`Status for ${l.name}`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!leads.isLoading && (leads.data ?? []).length === 0 && (
          <p className="text-sm text-muted-foreground">No leads yet.</p>
        )}
      </div>
    </div>
  );
}
