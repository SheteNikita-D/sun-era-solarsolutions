import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

type Entry = {
  id: string;
  category: string | null;
  title: string;
  content: string;
  approved: boolean;
};

const card = "rounded-xl border border-border bg-card p-5 shadow-card";
const input =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const area = "w-full rounded-md border border-input bg-background p-3 text-sm";

/** Approved information the controlled chatbot is allowed to quote. */
export function KnowledgePanel() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<{
    category: string;
    title: string;
    content: string;
    approved: boolean;
  } | null>(null);

  const entries = useQuery({
    queryKey: ["admin", "knowledge_base"],
    queryFn: async (): Promise<Entry[]> => {
      const { data, error } = await supabase
        .from("knowledge_base")
        .select("id,category,title,content,approved")
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;
      return data ?? [];
    },
  });

  const refresh = () => void qc.invalidateQueries({ queryKey: ["admin", "knowledge_base"] });

  async function add() {
    if (!draft?.title.trim() || !draft.content.trim()) {
      toast.error("Title and information are required.");
      return;
    }
    const { error } = await supabase.from("knowledge_base").insert({
      title: draft.title.trim(),
      content: draft.content.trim(),
      category: draft.category.trim() || null,
      approved: draft.approved,
    });
    if (error) {
      toast.error("Could not add this entry.");
      return;
    }
    setDraft(null);
    toast.success("Entry added.");
    refresh();
  }

  async function save(entry: Entry) {
    const { id, ...rest } = entry;
    const { error } = await supabase.from("knowledge_base").update(rest).eq("id", id);
    if (error) {
      toast.error("Could not save this entry.");
      return;
    }
    toast.success("Entry saved.");
    refresh();
  }

  async function remove(id: string) {
    const { error } = await supabase.from("knowledge_base").delete().eq("id", id);
    if (error) {
      toast.error("Could not delete this entry.");
      return;
    }
    refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
            Chatbot knowledge base
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            The assistant answers only from approved entries. Unapproved entries are ignored.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setDraft({ category: "", title: "", content: "", approved: true })}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add entry
        </button>
      </div>

      {draft && (
        <div className={card}>
          <div className="grid gap-3">
            <input
              className={input}
              placeholder="Title"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
            <input
              className={input}
              placeholder="Category"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            />
            <textarea
              className={area}
              rows={4}
              placeholder="Approved information"
              value={draft.content}
              onChange={(e) => setDraft({ ...draft, content: e.target.value })}
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={draft.approved}
                onChange={(e) => setDraft({ ...draft, approved: e.target.checked })}
                className="size-4 accent-primary"
              />
              Approved for the chatbot
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void add()}
                className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
              >
                Save entry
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

      {entries.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-4">
        {(entries.data ?? []).map((e) => (
          <EntryRow key={e.id} entry={e} onSave={save} onDelete={remove} />
        ))}
        {!entries.isLoading && (entries.data ?? []).length === 0 && (
          <p className="text-sm text-muted-foreground">No entries yet.</p>
        )}
      </div>
    </div>
  );
}

function EntryRow({
  entry,
  onSave,
  onDelete,
}: {
  entry: Entry;
  onSave: (entry: Entry) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [local, setLocal] = useState(entry);
  const dirty = JSON.stringify(local) !== JSON.stringify(entry);
  return (
    <div className={card}>
      <div className="grid gap-3">
        <input
          className={input}
          value={local.title}
          onChange={(e) => setLocal({ ...local, title: e.target.value })}
          aria-label="Title"
        />
        <input
          className={input}
          value={local.category ?? ""}
          placeholder="Category"
          onChange={(e) => setLocal({ ...local, category: e.target.value })}
          aria-label="Category"
        />
        <textarea
          className={area}
          rows={4}
          value={local.content}
          onChange={(e) => setLocal({ ...local, content: e.target.value })}
          aria-label="Information"
        />
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={local.approved}
            onChange={(e) => setLocal({ ...local, approved: e.target.checked })}
            className="size-4 accent-primary"
          />
          Approved for the chatbot
        </label>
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
            aria-label="Delete entry"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
