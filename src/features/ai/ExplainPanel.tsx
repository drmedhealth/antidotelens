"use client";

import { Sparkles, Square } from "lucide-react";
import { useState } from "react";

import { Notice } from "@/components/ui/Notice";
import { MarkdownBlocks } from "@/components/ui/MarkdownBlocks";
import { EXPLAIN_SYSTEM_PROMPT, buildExplainPayload, explainMessages } from "@/lib/ai/prompts";
import { CLINICIAN_NOTICE } from "@/lib/config/site";
import type { Assessment } from "@/lib/tox/engine";
import type { CaseInput } from "@/lib/tox/types";
import { selectIsProviderReady, useSettingsStore } from "@/stores/settingsStore";

import { KeyNeededCard } from "./KeyNeeded";
import { StreamOutput } from "./StreamOutput";
import { IDLE_RUN, type AiRun } from "./types";
import { useAiRunner } from "./useAiRunner";

/**
 * Optional BYOK explanation. Sends only the structured case and the rule results. The output
 * sits below the deterministic results and can never change them.
 */
export function ExplainPanel({ c, a }: { c: CaseInput; a: Assessment }) {
  const ready = useSettingsStore(selectIsProviderReady);
  const keysLoaded = useSettingsStore((s) => s.keysLoaded);
  const [run, setRun] = useState<AiRun>(IDLE_RUN);
  const runner = useAiRunner();
  const busy = run.status === "connecting" || run.status === "streaming";

  const start = () =>
    void runner.run({
      system: EXPLAIN_SYSTEM_PROMPT,
      messages: explainMessages(buildExplainPayload(c, a)),
      update: (patch) => setRun((r) => ({ ...r, ...patch })),
    });

  return (
    <section aria-labelledby="explain-title" className="no-print space-y-3" data-testid="explain">
      <h2 id="explain-title" className="flex items-center gap-2 text-lg">
        <Sparkles aria-hidden className="size-5 fill-sun text-ink" strokeWidth={2} /> Optional AI
        explanation
      </h2>
      <p className="text-sm text-muted">
        Explains the ranking above and suggests findings that would discriminate. It cannot change
        the ranking and never gives doses. Sends only the structured case and rule results to your
        chosen provider.
      </p>
      {keysLoaded && !ready ? (
        <KeyNeededCard />
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn-primary"
            onClick={start}
            disabled={busy || !a.hasInput}
            data-testid="explain-run"
          >
            <Sparkles aria-hidden className="size-4" strokeWidth={2.5} />
            {run.status === "done" ? "Explain again" : "Explain the ranking"}
          </button>
          {busy && (
            <button type="button" className="btn-outline" onClick={runner.cancel}>
              <Square aria-hidden className="size-4 fill-current" /> Stop
            </button>
          )}
        </div>
      )}
      {(run.status === "connecting" || run.status === "streaming") && (
        <StreamOutput status={run.status} text={run.text} />
      )}
      <div aria-live="polite">
        {run.status === "done" && (
          <div
            className="rounded-xl border border-line/40 bg-surface p-4"
            data-testid="explain-output"
          >
            <MarkdownBlocks text={run.text} />
            <p className="mt-3 border-t border-line/40 pt-2 text-xs text-muted">
              {CLINICIAN_NOTICE} AI text may be wrong; the rule results above are the reference.
            </p>
          </div>
        )}
        {run.status === "error" && run.error && (
          <Notice tone="danger" title="The explanation could not run" role="alert">
            {run.error.message} {run.error.hint ?? ""}
          </Notice>
        )}
      </div>
    </section>
  );
}
