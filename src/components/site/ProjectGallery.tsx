import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/lib/lang";
import { COMPLETED_WORK } from "@/lib/projects";

type Project = {
  id: string;
  title: string;
  location: string | null;
  project_type: string | null;
  description: string | null;
  capacity_kw: number | null;
  image_url: string | null;
};

/**
 * Published projects managed by the admin. Falls back to the photographs
 * supplied by the business when no project rows are published yet.
 */
export function ProjectGallery() {
  const { t } = useLang();
  const { data, isLoading } = useQuery({
    queryKey: ["projects", "approved"],
    queryFn: async (): Promise<Project[]> => {
      const { data, error } = await supabase
        .from("projects")
        .select("id,title,location,project_type,description,capacity_kw,image_url")
        .eq("approved", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">{t("faq.loading")}</p>;
  }

  if (!data || data.length === 0) {
    return (
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {COMPLETED_WORK.map((item) => (
          <li
            key={item.title + item.location}
            className="overflow-hidden rounded-xl border border-border bg-card shadow-card"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-display text-base font-semibold">{item.title}</h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                {item.location}
              </p>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((p) => (
        <li
          key={p.id}
          className="overflow-hidden rounded-xl border border-border bg-card shadow-card"
        >
          {p.image_url && (
            <img
              src={p.image_url}
              alt={p.title}
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
          )}
          <div className="p-5">
            <h3 className="font-display text-base font-semibold">{p.title}</h3>
            {p.location && (
              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                {p.location}
              </p>
            )}
            <dl className="mt-3 space-y-1 text-sm text-muted-foreground">
              {p.project_type && (
                <div className="flex gap-2">
                  <dt className="font-medium text-foreground">{t("project.type")}:</dt>
                  <dd>{p.project_type}</dd>
                </div>
              )}
              {p.capacity_kw !== null && (
                <div className="flex gap-2">
                  <dt className="font-medium text-foreground">{t("project.capacity")}:</dt>
                  <dd>{p.capacity_kw} kW</dd>
                </div>
              )}
            </dl>
            {p.description && <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
