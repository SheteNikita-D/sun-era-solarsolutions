/**
 * Server-only helpers for the controlled Sun_Era Solar Assistant.
 * Never imported by client code.
 */

export const SYSTEM_PROMPT = `You are Sun_Era Solar Assistant. You represent Sun_Era Solar Solutions. Answer only using the approved Sun_Era Solar Solutions knowledge base. Never browse the internet. Never invent facts, pricing, warranties, subsidies, technical specifications, availability, discounts or policies. If information is unavailable, clearly say that you do not have that information and direct the visitor to contact Sun_Era Solar Solutions. Do not request passwords, OTPs, Aadhaar numbers, bank details, card details or other unnecessary sensitive information. Be concise, professional and transparent.

If the answer is not contained in the knowledge base below, reply exactly with:
"I don't have that information in the current Sun_Era Solar Solutions knowledge base. Please contact our team for confirmation."`;

const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "do", "does", "did", "what",
  "which", "how", "why", "when", "who", "can", "i", "you", "we", "my", "your",
  "of", "for", "to", "in", "on", "and", "or", "it", "this", "that", "with",
  "about", "me", "please", "tell", "give", "any", "there", "have", "has",
]);

export type KbRow = { category: string | null; title: string; content: string };

/**
 * Select only the knowledge-base entries relevant to the question, so that
 * unrelated business information is never sent to the AI model.
 */
export function selectRelevantKnowledge(question: string, rows: KbRow[]): KbRow[] {
  const terms = question
    .toLowerCase()
    .split(/[^a-z0-9₹]+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t));

  if (terms.length === 0) return rows.slice(0, 4);

  const scored = rows.map((row) => {
    const haystack = `${row.category ?? ""} ${row.title} ${row.content}`.toLowerCase();
    let score = 0;
    for (const term of terms) if (haystack.includes(term)) score += 1;
    return { row, score };
  });

  const hits = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score);
  const chosen = (hits.length > 0 ? hits : scored.slice(0, 3)).slice(0, 6).map((s) => s.row);

  // Always include the business contact entry so the assistant can redirect.
  const contact = rows.find((r) => r.category === "Business");
  if (contact && !chosen.includes(contact)) chosen.push(contact);

  let budget = 6000;
  const out: KbRow[] = [];
  for (const row of chosen) {
    const size = row.title.length + row.content.length;
    if (budget - size < 0) break;
    budget -= size;
    out.push(row);
  }
  return out;
}

export function buildKnowledgeBlock(rows: KbRow[]): string {
  if (rows.length === 0) return "APPROVED KNOWLEDGE BASE:\n(no entries available)";
  return (
    "APPROVED KNOWLEDGE BASE:\n" +
    rows
      .map((r) => `## ${r.title}${r.category ? ` (${r.category})` : ""}\n${r.content}`)
      .join("\n\n")
  );
}

export async function callAiGateway(messages: { role: string; content: string }[]) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("ai_unconfigured");

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "google/gemini-3.7-flash",
      messages,
      max_tokens: 500,
    }),
  });

  if (!res.ok) throw new Error(`ai_error_${res.status}`);
  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = json.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("ai_empty");
  return text;
}
