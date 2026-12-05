import { describe, expect, it } from "vitest";

import { SAMPLES } from "@/data/samples";
import { assess } from "@/lib/tox/engine";
import { emptyCase } from "@/lib/tox/types";

import {
  EXPLAIN_SYSTEM_PROMPT,
  buildExplainPayload,
  cleanModelOutput,
  explainMessages,
} from "./prompts";

describe("explanation prompt contract", () => {
  it("forbids re-ranking and doses, requires rule-id citations and uncertainty", () => {
    expect(EXPLAIN_SYSTEM_PROMPT).toMatch(/Never re-rank/);
    expect(EXPLAIN_SYSTEM_PROMPT).toMatch(/Never recommend, calculate or state a dose/);
    expect(EXPLAIN_SYSTEM_PROMPT).toMatch(/Cite the rule ids/);
    expect(EXPLAIN_SYSTEM_PROMPT).toMatch(/If unsure, say so/);
  });

  it("sends only structured data: the case and the rule results with ids", () => {
    const c = SAMPLES[0]?.build() ?? emptyCase();
    const payload = buildExplainPayload(c, assess(c));
    expect(Object.keys(payload).sort()).toEqual(
      ["antidoteCardsShown", "case", "derived", "hunter", "ranking"].sort(),
    );
    expect(payload.ranking[0]?.supporting[0]).toMatch(/^[a-z-]+\.[a-zA-Z]+$/);
    const [message] = explainMessages(payload);
    expect(message?.text).toContain("<case>");
    expect(message?.text).toContain('"id":"opioid"');
  });

  it("strips code fences and case tags", () => {
    expect(cleanModelOutput("```\n## A\n```")).toBe("## A");
    expect(cleanModelOutput("<case>\nX\n</case>")).toBe("X");
  });
});
