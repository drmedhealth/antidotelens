"use client";

import { ArrowDown, Check, ClipboardCopy, Printer, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { VerifiedStamp } from "@/components/cite/Citations";
import { SAMPLES } from "@/data/samples";
import { ExplainPanel } from "@/features/ai/ExplainPanel";
import { CLINICIAN_NOTICE } from "@/lib/config/site";
import { STRENGTH_LABEL, assess } from "@/lib/tox/engine";
import { buildNote } from "@/lib/tox/note";
import { cn } from "@/lib/utils/cn";
import { useCaseStore } from "@/stores/caseStore";

import { CaseForm } from "./CaseForm";
import { AntidoteList, DerivedStats, HunterCard, RankingList } from "./Results";

function NoteActions({ note }: { note: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="no-print flex flex-wrap gap-2">
      <button
        type="button"
        className="btn-primary"
        data-testid="copy-note"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(note);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? (
          <Check aria-hidden className="size-4" strokeWidth={3} />
        ) : (
          <ClipboardCopy aria-hidden className="size-4" strokeWidth={2.5} />
        )}
        <span aria-live="polite">{copied ? "Copied" : "Copy as note"}</span>
      </button>
      <button
        type="button"
        className="btn-outline"
        onClick={() => window.print()}
        data-testid="print"
      >
        <Printer aria-hidden className="size-4" strokeWidth={2.5} /> Print
      </button>
    </div>
  );
}

/**
 * Small screens: the form is long, so the current top match stays pinned to the bottom edge
 * with a jump link. Plain text and colour edge; no animation.
 */
function MobileGlance({ a }: { a: ReturnType<typeof assess> }) {
  const top = a.ranked[0];
  if (!a.hasInput || !top || top.strength === "unsupported") return null;
  return (
    <a
      href="#results"
      data-testid="mobile-glance"
      className="no-print fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t-4 border-pop bg-navy-deep px-4 py-2 text-on-navy no-underline lg:hidden"
    >
      <span className="min-w-0 flex-1 truncate font-display font-bold">
        #1 {top.name} · {STRENGTH_LABEL[top.strength]}
      </span>
      <span className="num font-bold text-sun">
        {top.score}/{top.maxScore}
      </span>
      <ArrowDown aria-hidden className="size-4 shrink-0" strokeWidth={2.5} />
    </a>
  );
}

export function AssessView() {
  const c = useCaseStore((s) => s.c);
  const tempUnit = useCaseStore((s) => s.tempUnit);
  const sampleId = useCaseStore((s) => s.sampleId);
  const loadSample = useCaseStore((s) => s.loadSample);
  const reset = useCaseStore((s) => s.reset);
  // Synchronous and cheap (13 patterns): results render in the same frame as the input.
  const a = useMemo(() => assess(c), [c]);
  const note = useMemo(() => buildNote(c, a, tempUnit), [c, a, tempUnit]);

  return (
    <div className="container-page py-5 pb-16 lg:pb-5">
      <p className="no-print text-sm font-bold">Try an example (synthetic):</p>
      {/* One scrollable row on small screens so the form is not pushed below the fold. */}
      <div
        className="no-print -mx-4 mt-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        data-testid="samples"
      >
        {SAMPLES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => loadSample(s.id)}
            aria-pressed={sampleId === s.id}
            className={cn("chip shrink-0", sampleId === s.id && "chip-active")}
            title={s.blurb}
            data-testid={`sample-${s.id}`}
          >
            {s.title}
          </button>
        ))}
        <button
          type="button"
          className="btn-ghost shrink-0 btn-sm"
          onClick={reset}
          data-testid="reset"
        >
          <RotateCcw aria-hidden className="size-4" strokeWidth={2.5} /> Clear
        </button>
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="no-print">
          <a href="#results" className="btn-outline mb-3 btn-sm lg:hidden">
            Jump to results
          </a>
          <CaseForm />
        </div>
        <div id="results" className="space-y-5 print:hidden" data-testid="results">
          <RankingList a={a} />
          <HunterCard a={a} />
          <DerivedStats a={a} />
          <AntidoteList a={a} />
          <div className="space-y-2">
            <NoteActions note={note} />
            <p className="text-xs text-muted">{CLINICIAN_NOTICE}</p>
            <VerifiedStamp />
          </div>
          <ExplainPanel c={c} a={a} />
        </div>
      </div>

      <MobileGlance a={a} />

      {/* Print view: the same note, as plain text with its citations. */}
      <section className="print-sheet hidden print:block" aria-hidden="true">
        <pre className="font-sans text-[11pt] whitespace-pre-wrap">{note}</pre>
      </section>
    </div>
  );
}
