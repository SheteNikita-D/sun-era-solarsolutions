/**
 * Helpers for opening external destinations (WhatsApp, phone, mail).
 *
 * WhatsApp refuses to be framed (ERR_BLOCKED_BY_RESPONSE), so we must never
 * navigate the current frame to a wa.me URL. Real anchors with
 * target="_blank" are the reliable path: the browser handles the user gesture
 * itself. Programmatic opens fall back to a synthesised top-level anchor
 * click instead of a same-frame navigation.
 */
export function openExternal(url: string) {
  if (typeof window === "undefined") return;
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (opened) return;
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * Click handler for external anchors: records the interaction and then lets
 * the anchor's own target="_blank" navigation happen. We deliberately do not
 * preventDefault — intercepting it can end in a blocked in-frame load.
 */
export function externalClick(_url: string, onTrack?: () => void) {
  return (_event: React.MouseEvent<HTMLAnchorElement>) => {
    onTrack?.();
  };
}
