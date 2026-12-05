import { Activity, ArrowRight, Calculator, KeyRound, Lock, Pill } from "lucide-react";
import Link from "next/link";

import { EcgTrace } from "@/components/layout/EcgTrace";
import { ANTIDOTES } from "@/data/antidotes";
import { TOXIDROMES } from "@/data/toxidromes";
import { HeroVisual } from "@/features/hero/HeroVisual";
import { DATA_VERIFIED_ON } from "@/lib/config/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-navy-deep text-on-navy">
      <div className="container-page grid items-center gap-6 pt-8 pb-6 lg:grid-cols-[1.15fr_1fr] lg:pt-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-md bg-on-navy/10 px-2.5 py-1 font-mono text-xs font-bold tracking-[0.12em] text-sun uppercase">
            For EM, ICU and toxicology clinicians
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-[2.4rem] leading-[1.05] text-on-navy sm:text-6xl"
          >
            Suspected poisoning? <span className="text-sun">See the pattern.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-navy/85">
            Enter vitals and exam findings. AntidoteLens ranks {TOXIDROMES.length} toxidromes with
            the findings for and against each, runs the calculators, and opens antidote cards that
            quote the FDA label with its section and SPL set ID.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/assess"
              className="btn-sun btn-lg whitespace-normal"
              data-testid="cta-assess"
            >
              <Activity aria-hidden className="size-5" strokeWidth={2.5} /> Start an assessment
              <ArrowRight aria-hidden className="size-5" strokeWidth={2.5} />
            </Link>
            <Link href="/antidotes" className="btn-on-navy btn-lg whitespace-normal">
              <Pill aria-hidden className="size-5" strokeWidth={2.5} /> Antidote cards
            </Link>
          </div>
          <ul className="mt-6 grid max-w-xl gap-2 text-sm text-on-navy/85 sm:grid-cols-2">
            {[
              { icon: Activity, text: "Deterministic, transparent scoring" },
              { icon: Calculator, text: "Anion and osmolal gap, QTc, APAP line" },
              { icon: Lock, text: "No identifiers, nothing stored" },
              { icon: KeyRound, text: "AI explanation optional, your own key" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden className="size-4 shrink-0 text-sun" strokeWidth={2.5} />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
      <EcgTrace className="text-sun" beats={20} />
      <div className="container-page grid gap-px py-4 sm:grid-cols-3">
        {[
          { k: String(TOXIDROMES.length), v: "toxidrome patterns + Hunter checklist" },
          { k: String(ANTIDOTES.length), v: "antidote cards, label-quoted or cited" },
          { k: DATA_VERIFIED_ON, v: "rules data verified" },
        ].map((s) => (
          <div key={s.v} className="flex items-baseline gap-2 py-1">
            <span className="num text-2xl font-bold text-sun">{s.k}</span>
            <span className="text-sm text-on-navy/80">{s.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
