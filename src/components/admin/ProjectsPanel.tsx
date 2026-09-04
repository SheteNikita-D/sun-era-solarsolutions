import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

type Project = {
  id: string;
  title: string;
  location: string | null;
  project_type: string | null;
  description: string | null;
  details: string | null;
  capacity_kw: number | null;
  image_url: string | null;
  image_path: string | null;
  approved: boolean;
  sort_order: number;
};

const card = "rounded-xl border border-border bg-card p-5 shadow-card";
const input =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

export function ProjectsPanel() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Project | "new" | null>(null);

  const projects = useQuery({
    queryKey: ["admin", "projects"],
    queryFn: async (): Promise<Project[]> => {
      const { data, error } = await supabase
        .from("projects")
        .select(
          "id,title,location,project_type,description,details,capacity_kw,image_url,image_path,approved,sort_order",
        )
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  async function togglePublished(p: Project, approved: boolean) {
    const { error } = await supabase.from("projects").update({ approved }).eq("id", p.id);
    if (error) {
      toast.error("Could not update this project.");
      return;
    }
    toast.success(approved ? "Project published." : "Project unpublished.");
    void qc.invalidateQueries({ queryKey: ["admin", "projects"] });
    void qc.invalidateQueries({ queryKey: ["projects", "approved"] });
  }

  async function remove(p: Project) {
    const { error } = await supabase.from("projects").delete().eq("id", p.id);
    if (error) {
      toast.error("Could not delete this project.");
      return;
    }
    if (p.image_path) await supabase.storage.from("project-images").remove([p.image_path]);
    toast.success("Project deleted.");
    void qc.invalidateQueries({ queryKey: ["admin", "projects"] });
    void qc.invalidateQueries({ queryKey: ["projects", "approved"] });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-sm font-semibold tracking-wider uppercase">
          Previous work
        </h2>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground"
        >
          <Plus className="size-4" aria-hidden="true" />
          Add project
        </button>
      </div>

      {projects.isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(projects.data ?? []).map((p) => (
          <article key={p.id} className={`${card} p-0 overflow-hidden`}>
            {p.image_url && (
              <img
                src={p.image_url}
                alt={p.title}
                className="aspect-4/3 w-full object-cover"
                loading="lazy"
              />
            )}
            <div className="p-5">
              <h3 className="font-display text-base font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {[p.location, p.project_type, p.capacity_kw ? `${p.capacity_kw} kW` : null]
                  .filter(Boolean)
                  .join(" · ") || "—"}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(p)}
                  className="h-9 rounded-md border border-border px-3 text-sm font-semibold"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void togglePublished(p, !p.approved)}
                  className="h-9 rounded-md border border-border px-3 text-sm font-semibold"
                >
                  {p.approved ? "Unpublish" : "Publish"}
                </button>
                <button
                  type="button"
                  onClick={() => void remove(p)}
                  className="ml-auto rounded-md border border-destructive p-2 text-destructive"
                  aria-label={`Delete ${p.title}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {p.approved ? "Visible on the website" : "Hidden from the website"}
              </p>
            </div>
          </article>
        ))}
      </div>

      {!projects.isLoading && (projects.data ?? []).length === 0 && (
        <p className="text-sm text-muted-foreground">
          No projects added yet. Until a project is published, the website shows the
          installation photographs already supplied.
        </p>
      )}

      {editing && (
        <ProjectEditor
          project={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}

function ProjectEditor({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const qc = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [imageUrl, setImageUrl] = useState(project?.image_url ?? "");
  const [imagePath, setImagePath] = useState(project?.image_path ?? "");
  const [form, setForm] = useState({
    title: project?.title ?? "",
    location: project?.location ?? "",
    project_type: project?.project_type ?? "",
    capacity_kw: project?.capacity_kw ? String(project.capacity_kw) : "",
    description: project?.description ?? "",
    details: project?.details ?? "",
    sort_order: String(project?.sort_order ?? 0),
    approved: project?.approved ?? false,
  });

  async function upload(file: File) {
    setBusy(true);
    const path = `projects/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    const { error } = await supabase.storage.from("project-images").upload(path, file, {
      upsert: false,
      contentType: file.type,
    });
    if (error) {
      setBusy(false);
      toast.error("Image upload failed.");
      return;
    }
    const { data } = await supabase.storage
      .from("project-images")
      .createSignedUrl(path, TEN_YEARS);
    setBusy(false);
    setImagePath(path);
    setImageUrl(data?.signedUrl ?? "");
    toast.success("Image uploaded.");
  }

  async function save() {
    if (!form.title.trim()) {
      toast.error("A project title is required.");
      return;
    }
    setBusy(true);
    const payload = {
      title: form.title.trim(),
      location: form.location.trim() || null,
      project_type: form.project_type.trim() || null,
      capacity_kw: form.capacity_kw ? Number(form.capacity_kw) : null,
      description: form.description.trim() || null,
      details: form.details.trim() || null,
      sort_order: Number(form.sort_order) || 0,
      approved: form.approved,
      image_url: imageUrl || null,
      image_path: imagePath || null,
    };
    const { error } = project
      ? await supabase.from("projects").update(payload).eq("id", project.id)
      : await supabase.from("projects").insert(payload);
    setBusy(false);
    if (error) {
      toast.error("Could not save this project.");
      return;
    }
    toast.success("Project saved.");
    void qc.invalidateQueries({ queryKey: ["admin", "projects"] });
    void qc.invalidateQueries({ queryKey: ["projects", "approved"] });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-100 overflow-y-auto bg-charcoal/60 p-4">
      <div className="mx-auto max-w-2xl rounded-xl bg-background p-6 shadow-card">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold">
            {project ? "Edit project" : "Add project"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border p-2"
            aria-label="Close"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
          <Field label="Location" value={form.location} onChange={(v) => setForm((f) => ({ ...f, location: v }))} />
          <Field label="Project type" value={form.project_type} onChange={(v) => setForm((f) => ({ ...f, project_type: v }))} />
          <Field label="Capacity (kW)" type="number" value={form.capacity_kw} onChange={(v) => setForm((f) => ({ ...f, capacity_kw: v }))} />
          <Field label="Display order" type="number" value={form.sort_order} onChange={(v) => setForm((f) => ({ ...f, sort_order: v }))} />
        </div>

        <label className="mt-4 block text-sm font-medium" htmlFor="p-desc">
          Short description
        </label>
        <textarea
          id="p-desc"
          rows={2}
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-sm"
        />

        <label className="mt-4 block text-sm font-medium" htmlFor="p-details">
          Detailed information
        </label>
        <textarea
          id="p-details"
          rows={4}
          value={form.details}
          onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
          className="mt-1.5 w-full rounded-md border border-input bg-background p-3 text-sm"
        />

        <div className="mt-5">
          <p className="text-sm font-medium">Photograph</p>
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Selected project photograph"
              className="mt-2 aspect-4/3 w-48 rounded-md border border-border object-cover"
            />
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void upload(file);
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mt-2 inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-sm font-semibold"
          >
            <Upload className="size-4" aria-hidden="true" />
            {imageUrl ? "Replace image" : "Upload image"}
          </button>
        </div>

        <label className="mt-5 inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.approved}
            onChange={(e) => setForm((f) => ({ ...f, approved: e.target.checked }))}
            className="size-4 accent-primary"
          />
          Publish on the website
        </label>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={() => void save()}
            disabled={busy}
            className="h-10 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Working…" : "Save"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-md border border-border px-4 text-sm font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  const id = `pf-${label.replace(/\W+/g, "-").toLowerCase()}`;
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
