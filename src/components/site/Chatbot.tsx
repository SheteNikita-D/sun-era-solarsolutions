import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";

import { askSolarAssistant } from "@/lib/chat.functions";
import { CHATBOT_ERROR } from "@/lib/business";
import { getAnonymousSessionId, trackEvent } from "@/lib/analytics";
import { CallNowButton, MessageUsButton, QuoteButton } from "./cta";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hello! I am the Sun_Era Solar Assistant. I can answer questions using Sun_Era Solar Solutions' approved information — services, the 3KW proposal, pricing, warranty and payment terms. How can I help?",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const ask = useServerFn(askSolarAssistant);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    const sid = getAnonymousSessionId();
    if (!sid) return;

    if (!sessionStarted) {
      setSessionStarted(true);
      void trackEvent("chatbot_session_started");
    }

    const history = messages.filter((m) => m !== GREETING).slice(-8);
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setBusy(true);

    try {
      const res = await ask({
        data: { anonymousSessionId: sid, message: text, history },
      });
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: CHATBOT_ERROR }]);
    } finally {
      setBusy(false);
    }
  }

  const showLeadPrompt = messages.filter((m) => m.role === "user").length >= 2;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="solar-assistant"
        aria-label={open ? "Close Sun_Era Solar Assistant" : "Open Sun_Era Solar Assistant"}
        className="fixed right-4 bottom-20 z-50 flex size-13 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated transition-transform hover:scale-105 md:bottom-6"
      >
        {open ? <X className="size-6" /> : <MessageSquare className="size-6" />}
      </button>

      {open && (
        <section
          id="solar-assistant"
          aria-label="Sun_Era Solar Assistant"
          className="fixed inset-x-3 bottom-36 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-elevated md:inset-x-auto md:right-6 md:bottom-24 md:w-96"
        >
          <header className="border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <h2 className="font-display text-sm font-semibold">Sun_Era Solar Assistant</h2>
            <p className="text-xs text-primary-foreground/75">
              Answers only from Sun_Era's approved information
            </p>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground"
                    : "mr-auto max-w-[90%] rounded-lg rounded-bl-sm bg-secondary px-3 py-2 text-sm text-secondary-foreground"
                }
              >
                {m.content}
              </div>
            ))}
            {busy && (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                Thinking…
              </p>
            )}
            {showLeadPrompt && !busy && (
              <div className="rounded-lg border border-border bg-background p-3">
                <p className="font-display text-sm font-semibold">Interested in Solar?</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Would you like our team to contact you?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <QuoteButton size="sm" label="Request Quote" />
                  <CallNowButton size="sm" tone="outline" />
                  <MessageUsButton size="sm" tone="outline" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-3">
            <label htmlFor="assistant-input" className="sr-only">
              Ask the Sun_Era Solar Assistant
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask about services, the 3KW system…"
              className="h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="size-4" />
            </button>
          </form>
          <p className="border-t border-border px-3 py-2 text-[0.68rem] text-muted-foreground">
            Chat messages are stored anonymously for up to 30 days. Please do not share
            passwords, OTPs, Aadhaar, bank or card details.
          </p>
        </section>
      )}
    </>
  );
}
