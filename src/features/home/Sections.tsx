import { Activity, BookOpenCheck, Calculator, Phone, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

import { POISON_CENTER } from "@/lib/config/site";

const STEPS = [
  {
    icon: Activity,
    title: "1. Enter what you see",
    text: "Monitor-style tiles for vitals (°F or °C), pick-lists for exam findings, optional ECG, labs and suspected agent. No free text, no identifiers.",
  },
  {
    icon: BookOpenCheck,
    title: "2. Read the ranking",
    text: "Each toxidrome shows its score, the findings for and against, what was not assessed, and the source for every feature. The Hunter criteria run as their own checklist.",
  },
  {
    icon: Calculator,
    title: "3. Check the numbers",
    text: "Anion gap, osmolal gap with ethanol, QTc by Bazett and Fridericia, and the acetaminophen treatment line with its limits stated up front.",
  },
  {
    icon: ShieldCheck,
    title: "4. Open the antidote card",
    text: "Indications, cautions and label dosing quoted as written with section and SPL set ID. Off-label uses are marked and cite their guideline. No verified dose means no number.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="container-page py-10">
      <h2 id="how-title" className="section-title">
        Built for a glance at the bedside
      </h2>
      <ol className="mt-5 grid gap-3 md:grid-cols-2">
        {STEPS.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="edge rounded-xl border-y border-r border-primary border-y-line/40 border-r-line/40 bg-surface p-4"
          >
            <h3 className="flex items-center gap-2 text-xl">
              <Icon aria-hidden className="size-5 text-primary" strokeWidth={2.5} /> {title}
            </h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SafetyBand() {
  return (
    <section aria-labelledby="safety-title" className="bg-surface-2">
      <div className="container-page grid grid-cols-1 gap-4 py-10 md:grid-cols-2 [&>*]:min-w-0">
        <div>
          <h2 id="safety-title" className="section-title">
            Decision support, not a substitute
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed">
            AntidoteLens is for licensed clinicians and trainees. It does not replace a poison
            center, a medical toxicologist, the FDA label or your judgement. The deterministic rules
            decide the ranking; the optional AI explanation can only explain it and never gives
            doses.
          </p>
          <a href={POISON_CENTER.tel} className="btn-pop mt-4 flex-wrap btn-lg whitespace-normal">
            <Phone aria-hidden className="size-5 fill-current" strokeWidth={2.5} /> Poison Center{" "}
            <span className="num">{POISON_CENTER.display}</span>
          </a>
        </div>
        <div className="space-y-3">
          <div className="edge rounded-xl border-sun bg-surface p-4">
            <h3 className="flex items-center gap-2 text-lg">
              <ShieldCheck aria-hidden className="size-5 text-primary" strokeWidth={2.5} /> Private
              by design
            </h3>
            <p className="mt-1 text-sm text-muted">
              Designed to collect no personal identifiers. Case data stay in this browser tab and
              are gone when it closes. No accounts, no analytics on clinical inputs.
            </p>
          </div>
          <div className="edge rounded-xl border-pop bg-surface p-4">
            <h3 className="flex items-center gap-2 text-lg">
              <Sparkles aria-hidden className="size-5 text-pop-ink" strokeWidth={2.5} /> Bring your
              own key
            </h3>
            <p className="mt-1 text-sm text-muted">
              Everything works without AI. Add an Anthropic, OpenAI, Gemini, OpenRouter or local
              Ollama key in <Link href="/settings">Settings</Link> to get a plain-language
              explanation of the ranking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
