import type { ReactNode } from "react";

import { AttestationGate } from "@/components/safety/AttestationGate";

import { Footer } from "./Footer";
import { Header } from "./Header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="no-print sr-only z-50 rounded-lg bg-sun px-4 py-2 font-bold text-sun-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <AttestationGate />
    </>
  );
}

/** Standard header block for content pages: a flat colour band, no decoration. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line/40 bg-surface-2">
      <div className="container-page py-8 sm:py-10">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="mt-3 max-w-3xl text-3xl text-balance sm:text-4xl">{title}</h1>
        {lead && (
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
        )}
        {children}
      </div>
    </section>
  );
}
