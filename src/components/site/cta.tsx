import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, FileText, Mail } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { BUSINESS, whatsappUrl } from "@/lib/business";
import { externalClick } from "@/lib/external";
import { trackContactEvent, trackEvent } from "@/lib/analytics";
import { useLang } from "@/lib/lang";

export const ctaVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-display text-sm font-semibold transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        primary:
          "bg-primary text-primary-foreground shadow-card hover:bg-primary-deep",
        gold: "bg-gold text-gold-foreground shadow-card hover:brightness-105",
        outline:
          "border border-border bg-background text-foreground hover:bg-secondary",
        ghostLight:
          "border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
        charcoal:
          "bg-charcoal text-charcoal-foreground hover:brightness-125 shadow-card",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-11 px-5",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: { tone: "primary", size: "md" },
  },
);

type CtaProps = VariantProps<typeof ctaVariants> & {
  className?: string;
  label?: string;
};

/** Opens the phone dialer on mobile. We record the click only — never the call. */
export function CallNowButton({ tone, size, className, label }: CtaProps) {
  const { t } = useLang();
  return (
    <a
      href={`tel:${BUSINESS.phoneDial}`}
      onClick={() => void trackContactEvent("call_cta_clicked")}
      className={cn(ctaVariants({ tone, size }), className)}
      aria-label={`Call Sun_Era Solar Solutions on ${BUSINESS.phoneDisplay}`}
    >
      <Phone aria-hidden="true" />
      {label ?? t("cta.call")}
    </a>
  );
}

/** Opens WhatsApp with a pre-filled message. The visitor must press send. */
export function MessageUsButton({
  tone = "outline",
  size,
  className,
  label,
  message,
}: CtaProps & { message?: string }) {
  const { t } = useLang();
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={externalClick(whatsappUrl(message), () =>
        void trackContactEvent("message_cta_clicked"),
      )}
      className={cn(ctaVariants({ tone, size }), className)}
      aria-label="Message Sun_Era Solar Solutions on WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
      {label ?? t("cta.message")}
    </a>
  );
}

export function EmailUsButton({ tone = "outline", size, className, label }: CtaProps) {
  const { t } = useLang();
  return (
    <a
      href={`mailto:${BUSINESS.email}`}
      className={cn(ctaVariants({ tone, size }), className)}
    >
      <Mail aria-hidden="true" />
      {label ?? t("cta.email")}
    </a>
  );
}

export function QuoteButton({ tone = "gold", size, className, label }: CtaProps) {
  const { t } = useLang();
  return (
    <Link
      to="/get-quotation"
      onClick={() => void trackEvent("quote_cta_clicked")}
      className={cn(ctaVariants({ tone, size }), className)}
    >
      <FileText aria-hidden="true" />
      {label ?? t("cta.quote")}
    </Link>
  );
}
