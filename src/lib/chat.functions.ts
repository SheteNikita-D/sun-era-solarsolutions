import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const chatInput = z.object({
  anonymousSessionId: z.string().trim().min(8).max(64),
  message: z.string().trim().min(1).max(500),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      }),
    )
    .max(10)
    .default([]),
});

export const askSolarAssistant = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => chatInput.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const {
      SYSTEM_PROMPT,
      selectRelevantKnowledge,
      buildKnowledgeBlock,
      callAiGateway,
    } = await import("@/lib/chat.server");
    const { NO_INFO_REPLY, CHATBOT_ERROR } = await import("@/lib/business");

    try {
      // Find or create an anonymous chat session (retention: 30 days).
      const { data: existing } = await supabaseAdmin
        .from("chat_sessions")
        .select("id")
        .eq("anonymous_session_id", data.anonymousSessionId)
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      let sessionId = existing?.id ?? null;
      if (!sessionId) {
        const { data: created, error } = await supabaseAdmin
          .from("chat_sessions")
          .insert({ anonymous_session_id: data.anonymousSessionId })
          .select("id")
          .single();
        if (error) throw error;
        sessionId = created.id;
      }

      // Rate limiting: max 15 visitor messages per session per 10 minutes.
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count } = await supabaseAdmin
        .from("chat_messages")
        .select("id", { count: "exact", head: true })
        .eq("session_id", sessionId)
        .eq("role", "user")
        .gte("created_at", since);

      if ((count ?? 0) >= 15) {
        return {
          ok: true as const,
          reply:
            "You have sent a lot of messages in a short time. Please wait a moment, or contact our team directly for immediate help.",
        };
      }

      const { data: kb } = await supabaseAdmin
        .from("knowledge_base")
        .select("category, title, content")
        .eq("approved", true);

      const relevant = selectRelevantKnowledge(data.message, kb ?? []);

      if (relevant.length === 0) {
        await supabaseAdmin.from("chat_messages").insert([
          { session_id: sessionId, role: "user", message: data.message },
          { session_id: sessionId, role: "assistant", message: NO_INFO_REPLY },
        ]);
        return { ok: true as const, reply: NO_INFO_REPLY };
      }

      const reply = await callAiGateway([
        { role: "system", content: `${SYSTEM_PROMPT}\n\n${buildKnowledgeBlock(relevant)}` },
        ...data.history.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: data.message },
      ]);

      await supabaseAdmin.from("chat_messages").insert([
        { session_id: sessionId, role: "user", message: data.message },
        { session_id: sessionId, role: "assistant", message: reply },
      ]);

      return { ok: true as const, reply };
    } catch (error) {
      console.error("solar assistant failure", error);
      return { ok: false as const, reply: CHATBOT_ERROR };
    }
  });
