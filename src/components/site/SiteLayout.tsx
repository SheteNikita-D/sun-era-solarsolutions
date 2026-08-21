import type { ReactNode } from "react";

import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileCTABar } from "./MobileCTABar";
import { Chatbot } from "./Chatbot";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 pb-24 md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileCTABar />
      <Chatbot />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-border panel-surface">
      <div className="container-page py-14 md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-balance md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-2xl text-base text-muted-foreground md:text-lg">{intro}</p>
        )}
      </div>
    </section>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "default",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  tone?: "default" | "muted";
}) {
  return (
    <section
      id={id}
      className={tone === "muted" ? "border-y border-border bg-secondary/50" : undefined}
    >
      <div className="container-page py-14 md:py-20">
        {(eyebrow || title) && (
          <div className="max-w-3xl">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && (
              <h2 className="mt-3 text-2xl font-bold text-balance md:text-3xl lg:text-4xl">
                {title}
              </h2>
            )}
            {intro && <p className="mt-4 text-muted-foreground md:text-lg">{intro}</p>}
          </div>
        )}
        <div className={eyebrow || title ? "mt-10" : undefined}>{children}</div>
      </div>
    </section>
  );
}
