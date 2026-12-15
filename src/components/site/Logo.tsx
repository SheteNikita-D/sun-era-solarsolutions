import logoAsset from "@/assets/logo-transparent.png.asset.json";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Sun_Era Solar Solutions logo"
      className={cn("h-12 w-auto object-contain", className)}
      loading="eager"
    />
  );
}
