import { Languages } from "lucide-react";

import { cn } from "@/lib/utils";
import { useLang } from "@/lib/lang";
import { LANGUAGES } from "@/lib/translations";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className={cn(
        "flex items-center gap-1 rounded-md border border-border bg-background p-0.5",
        className,
      )}
    >
      <Languages className="ml-1 size-4 text-muted-foreground" aria-hidden="true" />
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={cn(
            "rounded-sm px-2 py-1 text-xs font-semibold transition-colors",
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
