/**
 * Opens an external destination (WhatsApp, phone, mail) as a real top-level
 * navigation. Inside an embedded frame a plain target="_blank" link can be
 * downgraded to an in-frame load, and WhatsApp refuses to be framed
 * (ERR_BLOCKED_BY_RESPONSE). Opening a new tab — or escaping to the top
 * window — avoids that entirely.
 */
export function openExternal(url: string) {
  if (typeof window === "undefined") return;
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (opened) return;
  try {
    if (window.top && window.top !== window.self) {
      window.top.location.href = url;
      return;
    }
  } catch {
    /* cross-origin top frame — fall through to a same-frame navigation */
  }
  window.location.href = url;
}

/** Click handler for external anchors: keeps the href for accessibility. */
export function externalClick(url: string, onTrack?: () => void) {
  return (event: React.MouseEvent<HTMLAnchorElement>) => {
    onTrack?.();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    openExternal(url);
  };
}
