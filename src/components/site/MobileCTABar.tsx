import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText } from "lucide-react";

import { BUSINESS, whatsappUrl } from "@/lib/business";
import { externalClick } from "@/lib/external";
import { trackContactEvent, trackEvent } from "@/lib/analytics";
import { useLang } from "@/lib/lang";

/** Fixed bottom CTA bar on small screens. Page content adds matching padding. */
export function MobileCTABar() {
  const { t } = useLang();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href={`tel:${BUSINESS.phoneDial}`}
          onClick={() => void trackContactEvent("call_cta_clicked")}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-primary"
        >
          <Phone className="size-5" aria-hidden="true" />
          {t("cta.callShort")}
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={externalClick(whatsappUrl(), () => void trackContactEvent("message_cta_clicked"))}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-primary"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          {t("cta.messageShort")}
        </a>
        <Link
          to="/get-quotation"
          onClick={() => void trackEvent("quote_cta_clicked")}
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-gold-foreground"
        >
          <FileText className="size-5" aria-hidden="true" />
          {t("cta.quoteShort")}
        </Link>
      </div>
    </div>
  );
}
