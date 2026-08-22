import { MapPin } from "lucide-react";

import { COMPLETED_WORK } from "@/lib/projects";

export function CompletedWork() {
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
