"use client";

import { ArrowRight, CircleAlert, CircleCheck, CircleHelp, CircleMinus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Citations } from "@/components/cite/Citations";
import { round } from "@/lib/tox/calculators";
import { THRESHOLDS } from "@/lib/tox/derive";
import {
  HUNTER_RULES,
  STRENGTH_LABEL,
  type Assessment,
  type Strength,
  type ToxidromeResult,
} from "@/lib/tox/engine";
import { cn } from "@/lib/utils/cn";

/** Left edge and bar colour encode likelihood. Text always states it too (never colour only). */
const TONE: Record<Strength, { edge: string; bar: string; badge: string }> = {
  strong: { edge: "border-pop", bar: "bg-pop", badge: "bg-pop text-on-pop" },
  possible: { edge: "border-sun", bar: "bg-sun", badge: "bg-sun text-sun-ink" },
  weak: { edge: "border-line", bar: "bg-line", badge: "bg-surface-2 text-ink" },
  unsupported: { edge: "border-line/40", bar: "bg-line/40", badge: "bg-surface-2 text-muted" },
};

function ToxidromeRow({
  r,
  rank,
  open,
  onToggle,
}: {
  r: ToxidromeResult;
  rank: number;
  open: boolean;
  onToggle: () => void;
}) {
  const tone = TONE[r.strength];
  const pct = r.maxScore > 0 ? Math.max(0, Math.min(1, r.score / r.maxScore)) : 0;
  const panelId = `tox-${r.id}`;
  return (
    <li
      className={cn(
        "edge rounded-xl border-y border-r border-y-line/40 border-r-line/40 bg-surface",
        tone.edge,
      )}
      data-testid={`tox-${r.id}`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full p-3 text-left"
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="num text-sm font-bold text-muted">#{rank}</span>
          <span className="font-display text-xl font-bold sm:text-2xl">{r.name}</span>
          <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", tone.badge)}>
            {STRENGTH_LABEL[r.strength]}
          </span>
          <span
            className="num ml-auto text-2xl font-bold"
            aria-label={`Score ${r.score} of ${r.maxScore}`}
          >
            {r.score}
            <span className="text-sm text-muted">/{r.maxScore}</span>
          </span>
        </div>
        <div
          className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-2"
          aria-hidden="true"
        >
          <div className={cn("h-full rounded-full", tone.bar)} style={{ width: `${pct * 100}%` }} />
        </div>
        <p className="mt-2 text-[15px] leading-snug">
          <span className="font-bold">For:</span>{" "}
          {r.supporting.length ? r.supporting.map((f) => f.label).join(", ") : "none entered"}
          {r.against.length > 0 && (
            <>
              {" · "}
              <span className="font-bold text-danger">Against:</span>{" "}
              {r.against.map((f) => f.label).join(", ")}
            </>
          )}
        </p>
      </button>
      {open && (
        <div id={panelId} className="space-y-3 border-t border-line/40 p-3">
          <p className="text-sm text-muted">{r.summary}</p>
          <ul className="space-y-1 text-sm">
            {r.supporting.map((f) => (
              <li key={`s-${f.id}`} className="flex gap-2">
                <CircleCheck
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 fill-primary/20 text-primary"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="sr-only">Supports: </span>
                  {f.label} <span className="num text-muted">+{f.weight}</span>
                </span>
              </li>
            ))}
            {r.against.map((f) => (
              <li key={`a-${f.id}`} className="flex gap-2">
                <CircleMinus
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 fill-danger/20 text-danger"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="sr-only">Argues against: </span>
                  {f.label} <span className="num text-muted">-{f.weight}</span>
                </span>
              </li>
            ))}
            {r.notAssessed.map((f) => (
              <li key={`n-${f.id}`} className="flex gap-2 text-muted">
                <CircleHelp aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
                <span>
                  <span className="sr-only">Not assessed: </span>
                  {f.label} (not assessed, would add {f.weight})
                </span>
              </li>
            ))}
          </ul>
          {r.pointer && <p className="rounded-lg bg-surface-2 p-2 text-sm">{r.pointer.text}</p>}
          {r.antidoteIds.length > 0 && (
            <p className="text-sm">
              Reference card{r.antidoteIds.length > 1 ? "s" : ""}:{" "}
              {r.antidoteIds.map((id, i) => (
                <span key={id}>
                  {i > 0 && ", "}
                  <Link href={`/antidotes#${id}`} className="font-bold">
                    {id}
                  </Link>
                </span>
              ))}
            </p>
          )}
          <Citations ids={[...r.sources, ...(r.pointer ? [r.pointer.source] : [])]} />
        </div>
      )}
    </li>
  );
}

export function RankingList({ a }: { a: Assessment }) {
  const [open, setOpen] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const supported = a.ranked.filter((r) => r.strength !== "unsupported");
  const list = showAll ? a.ranked : supported.slice(0, 6);
  return (
    <section aria-labelledby="ranking-title" data-testid="ranking">
      <h2 id="ranking-title" className="text-2xl">
        Toxidrome ranking
      </h2>
      <p className="mt-1 text-sm text-muted">
        Score = supporting finding weights minus conflicting ones. Tap a row for the evidence and
        sources.
      </p>
      {supported.length === 0 && (
        <p className="mt-3 rounded-xl bg-surface-2 p-3 font-bold">
          {a.hasInput
            ? "No toxidrome pattern is supported by the findings entered."
            : "Enter findings or try an example to see a ranking."}
        </p>
      )}
      <ol className="mt-3 space-y-2">
        {list.map((r, i) => (
          <ToxidromeRow
            key={r.id}
            r={r}
            rank={i + 1}
            open={open === r.id}
            onToggle={() => setOpen(open === r.id ? null : r.id)}
          />
        ))}
      </ol>
      <button type="button" className="btn-ghost mt-2 btn-sm" onClick={() => setShowAll((v) => !v)}>
        {showAll ? "Show supported patterns only" : `Show all ${a.ranked.length} patterns`}
      </button>
    </section>
  );
}

export function HunterCard({ a }: { a: Assessment }) {
  const h = a.hunter;
  const tone = h.met ? "border-pop" : h.serotonergicAgent ? "border-sun" : "border-line";
  return (
    <section
      aria-labelledby="hunter-title"
      className={cn(
        "edge rounded-xl border-y border-r border-y-line/40 border-r-line/40 bg-surface p-3",
        tone,
      )}
      data-testid="hunter"
    >
      <h2 id="hunter-title" className="text-lg">
        Hunter serotonin toxicity criteria
      </h2>
      <p className="mt-1 font-bold">
        {h.met
          ? "Criteria met"
          : h.serotonergicAgent
            ? "Not met with the findings entered"
            : "Not applicable: no serotonergic agent recorded"}
      </p>
      <p className="text-sm text-muted">With a serotonergic agent, any one rule is enough:</p>
      <ul className="mt-1 space-y-0.5 text-sm">
        {HUNTER_RULES.map((rule) => {
          const ok = h.rulesMet.includes(rule);
          return (
            <li key={rule} className={cn("flex gap-2", ok ? "font-bold" : "text-muted")}>
              {ok ? (
                <CircleCheck
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  strokeWidth={2.5}
                />
              ) : (
                <CircleMinus aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} />
              )}
              <span>
                <span className="sr-only">{ok ? "Present: " : "Not present: "}</span>
                {rule}
              </span>
            </li>
          );
        })}
      </ul>
      <Citations className="mt-2" ids={["hunter", "hunterRestated"]} />
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  flag,
}: {
  label: string;
  value: string;
  unit?: string;
  flag?: string | null;
}) {
  return (
    <div className="tile">
      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {label}
      </p>
      <p className="num text-[26px] leading-tight font-bold">
        {value}
        {unit && <span className="ml-1 text-sm text-muted">{unit}</span>}
      </p>
      {flag && (
        <p className="flex items-center gap-1 text-xs font-bold text-danger">
          <CircleAlert aria-hidden className="size-3.5" strokeWidth={2.5} /> {flag}
        </p>
      )}
    </div>
  );
}

export function DerivedStats({ a }: { a: Assessment }) {
  const d = a.derived;
  if (d.anionGap === null && d.osmolalGap === null && d.qtcBazett === null) return null;
  return (
    <section aria-labelledby="derived-title" data-testid="derived">
      <h2 id="derived-title" className="text-lg">
        Calculated from your entries
      </h2>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {d.anionGap !== null && (
          <Stat
            label="Anion gap"
            value={String(round(d.anionGap, 1))}
            unit="mmol/L"
            flag={d.agAcidosis ? "Anion gap acidosis" : null}
          />
        )}
        {d.osmolalGap !== null && (
          <Stat
            label="Osmolal gap"
            value={String(round(d.osmolalGap, 1))}
            flag={d.osmolalGapHigh ? "Above 10" : null}
          />
        )}
        {d.qtcBazett !== null && (
          <Stat label="QTc Bazett" value={String(round(d.qtcBazett))} unit="ms" />
        )}
        {d.qtcFridericia !== null && (
          <Stat label="QTc Fridericia" value={String(round(d.qtcFridericia))} unit="ms" />
        )}
      </div>
      <p className="mt-1 text-xs text-muted">
        Flags use AntidoteLens cut-offs (anion gap above 12 with HCO3 under{" "}
        {THRESHOLDS.acidosisHco3} or pH under {THRESHOLDS.acidosisPh}; osmolal gap above 10). Full
        formulas and sources: <Link href="/calculators">calculators</Link>.
      </p>
    </section>
  );
}

export function AntidoteList({ a }: { a: Assessment }) {
  if (a.antidotes.length === 0) return null;
  return (
    <section aria-labelledby="antidotes-title" data-testid="antidote-suggestions">
      <h2 id="antidotes-title" className="text-lg">
        Antidote reference cards to review
      </h2>
      <p className="text-sm text-muted">
        A reading list from the agents and patterns above, not an order.
      </p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {a.antidotes.map(({ antidote: an, reasons }) => (
          <li key={an.id}>
            <Link
              href={`/antidotes#${an.id}`}
              className="edge flex h-full flex-col rounded-xl border-y border-r border-primary border-y-line/40 border-r-line/40 bg-surface p-3 text-ink no-underline hover:bg-surface-2"
            >
              <span className="flex items-center justify-between gap-2 font-display text-lg font-bold">
                {an.name}
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-primary"
                  strokeWidth={2.5}
                />
              </span>
              <span className="text-xs font-bold text-muted uppercase">
                {an.market?.status === "withdrawn"
                  ? "Withdrawn (US)"
                  : an.status === "label"
                    ? "FDA label"
                    : an.status === "mixed"
                      ? "Label + off-label"
                      : "Off-label, guideline-supported"}
              </span>
              <span className="mt-1 text-sm">{reasons.join("; ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
