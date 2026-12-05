"use client";

import { ExternalLink, Phone, Search, TriangleAlert } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import { VerifiedStamp } from "@/components/cite/Citations";
import { ANTIDOTES } from "@/data/antidotes";
import type { Antidote, OffLabelUse } from "@/data/schema";
import { POISON_CENTER } from "@/lib/config/site";
import { cn } from "@/lib/utils/cn";

export const NO_DOSE_TEXT = "See label / consult poison center";

function statusOf(a: Antidote): { text: string; cls: string } {
  if (a.market?.status === "withdrawn")
    return { text: "Withdrawn from US market", cls: "bg-danger text-surface" };
  if (a.status === "label")
    return { text: "FDA label indication", cls: "bg-primary text-primary-ink" };
  if (a.status === "mixed") return { text: "Label + off-label uses", cls: "bg-sun text-sun-ink" };
  return { text: "Off-label, guideline-supported", cls: "bg-pop text-on-pop" };
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-bold">
      {children}
      <ExternalLink aria-hidden className="ml-1 inline size-3" strokeWidth={2.5} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function NoDose() {
  return (
    <p
      className="flex items-center gap-2 rounded-lg bg-surface-2 p-3 font-bold"
      data-testid="no-dose"
    >
      <Phone aria-hidden className="size-4 fill-current" strokeWidth={2.5} />
      {NO_DOSE_TEXT}{" "}
      <a href={POISON_CENTER.tel} className="num">
        {POISON_CENTER.display}
      </a>
    </p>
  );
}

function OffLabel({ o }: { o: OffLabelUse }) {
  return (
    <li className="edge rounded-lg border-pop bg-surface-2 p-3">
      <p className="text-sm font-bold">
        <span className="mr-2 rounded bg-pop px-1.5 py-0.5 text-xs text-on-pop">Off-label</span>
        {o.use}
      </p>
      <p className="mt-1 text-sm">{o.summary}</p>
      {o.doseText ? (
        <blockquote className="mt-2 border-l-4 border-line pl-3 text-[14px] leading-relaxed tabular-nums">
          “{o.doseText}”
        </blockquote>
      ) : (
        <div className="mt-2">
          <NoDose />
        </div>
      )}
      <p className="mt-2 text-xs text-muted">
        Source: <Ext href={o.url}>{o.citation}</Ext>
        {o.doi && <span className="num"> doi:{o.doi}</span>}
        {o.section && <> · {o.section}</>}
      </p>
    </li>
  );
}

function AntidoteCard({ a }: { a: Antidote }) {
  const s = statusOf(a);
  const L = a.label;
  return (
    <article
      id={a.id}
      aria-labelledby={`${a.id}-name`}
      className={cn(
        "edge scroll-mt-40 rounded-xl border-y border-r border-y-line/40 border-r-line/40 bg-surface p-4",
        a.market
          ? "border-danger"
          : a.status === "label"
            ? "border-primary"
            : a.status === "mixed"
              ? "border-sun"
              : "border-pop",
      )}
      data-testid={`antidote-${a.id}`}
    >
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={`${a.id}-name`} className="text-2xl">
          {a.name}
        </h2>
        {a.brandExamples.length > 0 && (
          <span className="text-sm text-muted">({a.brandExamples.join(", ")})</span>
        )}
        <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", s.cls)}>{s.text}</span>
      </header>
      <p className="mt-1 text-sm">
        <span className="font-bold">Used for:</span> {a.poisonings.join(", ")}
      </p>

      {a.market && (
        <div
          className="mt-3 flex gap-2 rounded-lg border-l-4 border-danger bg-danger-soft p-3 text-sm"
          role="note"
        >
          <TriangleAlert
            aria-hidden
            className="mt-0.5 size-4 shrink-0 fill-danger/20 text-danger"
            strokeWidth={2.5}
          />
          <p>
            {a.market.note} <Ext href={a.market.url}>FDA safety communication</Ext>
          </p>
        </div>
      )}

      {L && (
        <div className="mt-3 space-y-3">
          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Indication ({L.indicationSection})
            </h3>
            <p className="mt-0.5">{L.indicationSummary}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Label dosing{L.dosingSection ? ` (${L.dosingSection})` : ""}
            </h3>
            {L.dosingContext && (
              <p className="mt-0.5 text-sm font-bold text-warn">{L.dosingContext}</p>
            )}
            {L.dosingQuote ? (
              <blockquote
                className="mt-1 border-l-4 border-primary bg-surface-2 p-3 text-[14px] leading-relaxed tabular-nums"
                data-testid="label-quote"
              >
                “{L.dosingQuote}”
              </blockquote>
            ) : (
              <div className="mt-1">
                <NoDose />
              </div>
            )}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
                Contraindications ({L.contraindicationsSection})
              </h3>
              <p className="mt-0.5 text-sm">{L.contraindicationsSummary}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
                Key cautions
              </h3>
              <ul className="mt-0.5 list-disc space-y-1 pl-5 text-sm">
                {L.keyCautions.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-muted">
            Label: <Ext href={L.url}>{L.title}</Ext> ·{" "}
            <span className="num">SPL set ID {L.setId}</span> · {L.labelDate}
          </p>
        </div>
      )}

      {a.offLabel.length > 0 && (
        <div className="mt-3">
          <h3 className="font-mono text-xs font-bold tracking-[0.12em] text-muted uppercase">
            Off-label toxicology uses (not in the FDA label)
          </h3>
          <ul className="mt-1 space-y-2">
            {a.offLabel.map((o) => (
              <OffLabel key={o.use + o.citation} o={o} />
            ))}
          </ul>
        </div>
      )}
      <p className="num mt-3 text-xs text-muted">Verified on {a.verifiedOn}</p>
    </article>
  );
}

export function AntidotesView() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const sorted = [...ANTIDOTES].sort((x, y) => x.name.localeCompare(y.name));
    if (!t) return sorted;
    return sorted.filter((a) =>
      [a.name, ...a.brandExamples, ...a.poisonings, ...a.agents].some((s) =>
        s.toLowerCase().includes(t),
      ),
    );
  }, [q]);

  return (
    <div className="container-page py-6">
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor="antidote-search" className="sr-only">
          Search antidotes or poisonings
        </label>
        <div className="relative w-full max-w-md">
          <Search
            aria-hidden
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            strokeWidth={2.5}
          />
          <input
            id="antidote-search"
            type="search"
            className="input pl-9"
            placeholder="Search antidote or poisoning (e.g. digoxin, cyanide)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            data-testid="antidote-search"
          />
        </div>
        <p className="num text-sm text-muted">
          {list.length} of {ANTIDOTES.length} cards
        </p>
      </div>
      <nav aria-label="Antidote index" className="mt-3 flex flex-wrap gap-1.5">
        {list.map((a) => (
          <a key={a.id} href={`#${a.id}`} className="chip no-underline">
            {a.name}
          </a>
        ))}
      </nav>
      <div className="mt-4 space-y-4">
        {list.map((a) => (
          <AntidoteCard key={a.id} a={a} />
        ))}
      </div>
      <div className="mt-4">
        <VerifiedStamp
          href="https://dailymed.nlm.nih.gov/dailymed/"
          label="current label on DailyMed"
        />
      </div>
    </div>
  );
}
