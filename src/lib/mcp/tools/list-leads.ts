import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_leads",
  title: "List enquiries",
  description: "List recent customer enquiries (leads) from the website (staff only).",
  inputSchema: {
    limit: z.number().int().min(1).max(100).optional().describe("Max rows (default 25)."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    const sb = supabaseForUser(ctx);
    const { data, error } = await sb
      .from("leads")
      .select("id, created_at, name, phone, email, location, service, requirement, message, source")
      .order("created_at", { ascending: false })
      .limit(limit ?? 25);
    if (error) throw new ToolError("Could not load enquiries.");
    const rows = (data ?? []).map((r) => ({ ...r }));
    return {
      content: [{ type: "text", text: rows.length ? JSON.stringify(rows) : "No enquiries visible to this account." }],
      structuredContent: { leads: rows },
    };
  },
});
