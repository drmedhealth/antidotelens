"use client";

import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { POISON_CENTER } from "@/lib/config/site";

export const ATTEST_KEY = "antidotelens.attest.v1";
export const ATTEST_TEXT =
  "I am a licensed clinician or trainee using this for professional decision support.";

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function read(): "yes" | "no" {
  try {
    return localStorage.getItem(ATTEST_KEY) === "yes" ? "yes" : "no";
  } catch {
    return "no";
  }
}

/**
 * One-time clinician attestation and first-visit notice (not a login). Stored in localStorage
 * as a single flag; nothing about the user is recorded. Blocks the page behind a modal until
 * accepted; legal and support pages stay reachable through the links inside it.
 */
export function AttestationGate() {
  const state = useSyncExternalStore(subscribe, read, () => "pending" as const);
  const [checked, setChecked] = useState(false);
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state === "no") box.current?.focus();
  }, [state]);

  if (state !== "no") return null;

  const accept = () => {
    try {
      localStorage.setItem(ATTEST_KEY, "yes");
    } catch {
      // Private mode: accept for this page view only.
    }
    listeners.forEach((l) => l());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 p-3">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="attest-title"
        aria-describedby="attest-body"
        data-testid="attestation"
        className="edge max-h-[92dvh] w-full max-w-lg overflow-auto rounded-xl border-primary bg-surface p-5 text-ink"
      >
        <h2 id="attest-title" className="flex items-center gap-2 text-2xl">
          <ShieldCheck
            aria-hidden
            className="size-6 fill-primary/15 text-primary"
            strokeWidth={2.5}
          />
          For clinicians only
        </h2>
        <div id="attest-body" className="mt-3 space-y-2 text-[15px] leading-relaxed">
          <p>
            AntidoteLens is decision support for qualified professionals. It does not replace your
            judgement, a poison center, a medical toxicologist or the official FDA label and
            guideline it cites.
          </p>
          <p>
            It is not affiliated with or endorsed by the FDA, CDC, ATSDR, HHS, NLM or any poison
            center. US Poison Center:{" "}
            <a href={POISON_CENTER.tel} className="num font-bold">
              {POISON_CENTER.display}
            </a>
            .
          </p>
          <p className="text-sm text-muted">
            Read the <Link href="/terms">terms</Link> and <Link href="/privacy">privacy</Link>{" "}
            notes. Enter no patient identifiers.
          </p>
        </div>
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg bg-surface-2 p-3 font-bold">
          <input
            ref={box}
            type="checkbox"
            className="mt-1 size-5 shrink-0 accent-[rgb(var(--c-primary))]"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            data-testid="attest-check"
          />
          {ATTEST_TEXT}
        </label>
        <button
          type="button"
          className="btn-primary mt-4 w-full btn-lg"
          disabled={!checked}
          onClick={accept}
          data-testid="attest-accept"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
