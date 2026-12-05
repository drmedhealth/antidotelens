import { Phone } from "lucide-react";

import { POISON_CENTER } from "@/lib/config/site";

/**
 * Persistent on every screen (and in print): the US Poison Help line as a tap-to-call link and
 * a prompt to consult a medical toxicologist. Coral with near-black text (AA in both themes).
 */
export function PoisonBanner() {
  return (
    <div
      role="region"
      aria-label="Poison center"
      data-testid="poison-banner"
      className="bg-pop text-on-pop"
    >
      <div className="container-page flex flex-wrap items-center gap-x-4 gap-y-0.5 py-1 text-[13px] leading-snug font-bold sm:py-1.5 sm:text-[14px]">
        <a
          href={POISON_CENTER.tel}
          className="inline-flex items-center gap-1.5 text-on-pop underline decoration-2 underline-offset-2"
        >
          <Phone aria-hidden className="size-4 fill-current" strokeWidth={2.5} />
          Call your Poison Center:{" "}
          <span className="num whitespace-nowrap">{POISON_CENTER.display}</span> (US)
        </a>
        <span>Consult a medical toxicologist.</span>
        <span className="hidden font-normal sm:inline">Decision support only.</span>
      </div>
    </div>
  );
}
