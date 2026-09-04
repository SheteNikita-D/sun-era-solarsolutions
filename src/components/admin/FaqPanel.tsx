import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

type Faq = {
  id: string;
  question: string;
  answer: string;
  question_mr: string | null;
  answer_mr: string | null;
  category: string | null;
  is_active: boolean;
  sort_order: number;
};

const card = "rounded-xl border border-border bg-card p-5 shadow-card";
const input =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const area = "w-full rounded-md border border-input bg-background p-3 text-sm";

const empty = {
  question: "",
  answer: "",
  question_mr: "",
  answer_mr: "",
  category: "",
  is_active: true,
  sort_order: 0,
};

export function FaqPanel() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<typeof empty | null>(null);

  const faqs = useQuery({
    queryKey: ["admin", "faq"],
    queryFn: async (): Promise<Faq[]> => {
      const { data, error } = await supabase
        .from("faq")
        .select("id,question,answer,question_mr,answer_mr,category,is_active,sort_order")
        .order("sort_order", { ascending: true })
        .limit(300);
      if (error) throw error;
      return data ?? [];
    },
  });

  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ["admin", "faq"] });
    void qc.invalidateQueries({ queryKey: ["faq"] });
  };

  async function saveRow(row: Faq) {
    const { id, ...rest } = row;
    const { error } = await supabase.from("faq").update(rest).eq("id", id);
    if (error) {
      toast.error("Could not save this question.");
      return;
    }
    toast.success("Question saved.");
    refresh();
  }

  async function addRow() {
    if (!draft?.question.trim() || !draft.answer.trim()) {
      toast.error("English question and answer are required.");
      return;
    }
    const { error } = await supabase.from("faq").insert({
      ...draft,
      category: draft.category.trim() || null,
      question_mr: draft.question_mr.trim() || null,
      answer_mr: draft.answer_mr.trim() || null,
      sort_order: Number(draft.sort_order) || 0,
    });
    if (error) {
      toast.error("Could not add this question.");
      return;
    }
    setDraft(null);
    toast.success("Question added.");
    refresh();
  }

  async function remove(id: string) {
    const { error } = await supabase.from("faq").delete().eq("id", id);
    if (error) {
      toast.error("Could not delete this question.");
      return;
    }
    refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
          Frequently asked questions
        </h2>
        <button
          type="button"
          onClick={() => setDraft({ ...empty })}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add question
        </button>
      </div>

      {draft && (
        <div className={card}>
          <h3 className="font-display text-base font-semibold">New question</h3>
          <div className="mt-3 grid gap-3">
            <input
              className={input}
              placeholder="Question (English)"
              value={draft.question}
              onChange={(e) => setDraft({ ...draft, question: e.target.value })}
            />
            <textarea
              className={area}
              rows={3}
              placeholder="Answer (English)"
              value={draft.answer}
              onChange={(e) => setDraft({ ...draft, answer: e.target.value })}
            />
            <input
              className={input}
              placeholder="प्रश्न (मराठी)"
              value={draft.question_mr}
              onChange={(e) => setDraft({ ...draft, question_mr: e.target.value })}
            />
            <textarea
              className={area}
              rows={3}
              placeholder="उत्तर (मराठी)"
              value={draft.answer_mr}
              onChange={(e) => setDraft({ ...draft, answer_mr: e.target.value })}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                className={input}
                placeholder="Category"
                value={draft.category}
                onChange={(e) => setDraft({ ...draft, category: e.target.value })}
              />
              <input
                className={input}
                type="number"
                placeholder="Display order"
                value={draft.sort_order}
                onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) })}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void addRow()}
                className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
              >
                Save question
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="h-10 rounded-md border border-border px-4 text-sm font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {faqs.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-4">
        {(faqs.data ?? []).map((f) => (
          <FaqRow key={f.id} row={f} onSave={saveRow} onDelete={remove} />
        ))}
      </div>
    </div>
  );
}

function FaqRow({
  row,
  onSave,
  onDelete,
}: {
  row: Faq;
  onSave: (row: Faq) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [local, setLocal] = useState(row);
  const dirty = JSON.stringify(local) !== JSON.stringify(row);

  return (
    <div className={card}>
      <div className="grid gap-3">
        <input
          className={input}
          value={local.question}
          onChange={(e) => setLocal({ ...local, question: e.target.value })}
          aria-label="Question (English)"
        />
        <textarea
          className={area}
          rows={3}
          value={local.answer}
          onChange={(e) => setLocal({ ...local, answer: e.target.value })}
          aria-label="Answer (English)"
        />
        <input
          className={input}
          value={local.question_mr ?? ""}
          placeholder="प्रश्न (मराठी)"
          onChange={(e) => setLocal({ ...local, question_mr: e.target.value })}
          aria-label="Question (Marathi)"
        />
        <textarea
          className={area}
          rows={3}
          value={local.answer_mr ?? ""}
          placeholder="उत्तर (मराठी)"
          onChange={(e) => setLocal({ ...local, answer_mr: e.target.value })}
          aria-label="Answer (Marathi)"
        />
        <div className="grid gap-3 sm:grid-cols-[1fr_8rem_auto]">
          <input
            className={input}
            value={local.category ?? ""}
            placeholder="Category"
            onChange={(e) => setLocal({ ...local, category: e.target.value })}
            aria-label="Category"
          />
          <input
            className={input}
            type="number"
            value={local.sort_order}
            onChange={(e) => setLocal({ ...local, sort_order: Number(e.target.value) })}
            aria-label="Display order"
          />
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={local.is_active}
              onChange={(e) => setLocal({ ...local, is_active: e.target.checked })}
              className="size-4 accent-primary"
            />
            Active
          </label>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={!dirty}
            onClick={() => void onSave(local)}
            className="h-9 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground disabled:opacity-50"
          >
            Save changes
          </button>
          <button
            type="button"
            onClick={() => void onDelete(local.id)}
            className="ml-auto rounded-md border border-destructive p-2 text-destructive"
            aria-label="Delete question"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
