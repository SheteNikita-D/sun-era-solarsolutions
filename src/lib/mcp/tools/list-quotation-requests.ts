import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_quotation_requests",
  title: "List quotation requests",
  description: "List recent solar quotation requests submitted from the website (staff only).",
  inputSchema: {
    status: z.string().optional().describe("Optional status filter, e.g. new, contacted, closed."),
    limit: z.number().int().min(1).max(100).optional().describe("Max rows (default 25)."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ status, limit }, ctx) => {
    const sb = supabaseForUser(ctx);
    let q = sb
      .from("quotation_requests")
      .select("id, created_at, name, phone, email, address, capacity_kw, customer_type, status, message")
      .order("created_at", { ascending: false })
      .limit(limit ?? 25);
    if (status) q = q.eq("status", status);
    const { data, error } = await q;
    if (error) throw new ToolError("Could not load quotation requests.");
    const rows = (data ?? []).map((r) => ({ ...r }));
    return {
      content: [{ type: "text", text: rows.length ? JSON.stringify(rows) : "No quotation requests visible to this account." }],
      structuredContent: { requests: rows },
    };
  },
});
