import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_faqs",
  title: "List FAQs",
  description: "List the website's FAQ entries in English and Marathi.",
  inputSchema: {},
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    const sb = supabaseForUser(ctx);
    const { data, error } = await sb
      .from("faq")
      .select("id, question, answer, question_mr, answer_mr, category, is_active, sort_order")
      .order("sort_order");
    if (error) throw new ToolError("Could not load FAQs.");
    const rows = (data ?? []).map((r) => ({ ...r }));
    return { content: [{ type: "text", text: JSON.stringify(rows) }], structuredContent: { faqs: rows } };
  },
});
