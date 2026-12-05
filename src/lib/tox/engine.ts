import { ANTIDOTES } from "@/data/antidotes";
import type { Antidote } from "@/data/schema";
import type { SourceId } from "@/data/sources";
import { TOXIDROMES, type Feature, type Toxidrome } from "@/data/toxidromes";

import { derive, type Derived } from "./derive";
import type { CaseInput } from "./types";

/**
 * Deterministic, transparent toxidrome scoring.
 *   score = sum(weights of supporting findings present) - sum(weights of conflicting findings)
 * Findings that were not assessed count for nothing either way and are listed as "would help".
 * The ranking is the only decision the app makes; the optional AI explanation never changes it.
 */

export type Strength = "strong" | "possible" | "weak" | "unsupported";

export const STRENGTH_RULES = {
  strong: { minScore: 7, minSupporting: 3 },
  possible: { minScore: 4 },
} as const;

export const STRENGTH_LABEL: Record<Strength, string> = {
  strong: "Strong match",
  possible: "Possible match",
  weak: "Weak match",
  unsupported: "Not supported",
};

export interface FeatureHit {
  id: string;
  label: string;
  weight: number;
  source: SourceId;
}

export interface ToxidromeResult {
  id: string;
  name: string;
  summary: string;
  score: number;
  /** Sum of all supporting weights: the best possible score. */
  maxScore: number;
  strength: Strength;
  supporting: FeatureHit[];
  against: FeatureHit[];
  /** Supporting findings that were not assessed: what would discriminate further. */
  notAssessed: FeatureHit[];
  sources: SourceId[];
  antidoteIds: string[];
  pointer?: Toxidrome["pointer"];
}

const hit = (f: Feature): FeatureHit => ({
  id: f.id,
  label: f.label,
  weight: f.weight,
  source: f.source,
});

export function strengthOf(score: number, supportingCount: number): Strength {
  if (
    score >= STRENGTH_RULES.strong.minScore &&
    supportingCount >= STRENGTH_RULES.strong.minSupporting
  )
    return "strong";
  if (score >= STRENGTH_RULES.possible.minScore) return "possible";
  if (score > 0) return "weak";
  return "unsupported";
}

export function scoreToxidrome(t: Toxidrome, d: Derived): ToxidromeResult {
  const supporting: FeatureHit[] = [];
  const against: FeatureHit[] = [];
  const notAssessed: FeatureHit[] = [];
  let score = 0;
  let maxScore = 0;
  for (const f of t.features) {
    const r = f.test(d);
    if (f.kind === "supports") {
      maxScore += f.weight;
      if (r === true) {
        score += f.weight;
        supporting.push(hit(f));
      } else if (r === null) {
        notAssessed.push(hit(f));
      }
    } else if (r === true) {
      score -= f.weight;
      against.push(hit(f));
    }
  }
  return {
    id: t.id,
    name: t.name,
    summary: t.summary,
    score,
    maxScore,
    strength: strengthOf(score, supporting.length),
    supporting,
    against,
    notAssessed,
    sources: t.sources,
    antidoteIds: t.antidoteIds,
    pointer: t.pointer,
  };
}

/** Sorted best first: score, then fewer conflicts, then more supporting findings. */
export function rankToxidromes(c: CaseInput): ToxidromeResult[] {
  const d = derive(c);
  return TOXIDROMES.map((t) => scoreToxidrome(t, d)).sort(
    (a, b) =>
      b.score - a.score ||
      a.against.length - b.against.length ||
      b.supporting.length - a.supporting.length,
  );
}

// ---------- Hunter Serotonin Toxicity Criteria ----------

export interface HunterResult {
  serotonergicAgent: boolean;
  met: boolean;
  /** The decision rules satisfied (any one is enough, with a serotonergic agent). */
  rulesMet: string[];
}

export const HUNTER_RULES = [
  "Spontaneous clonus",
  "Inducible clonus + agitation or diaphoresis",
  "Ocular clonus + agitation or diaphoresis",
  "Tremor + hyperreflexia",
  "Hypertonia + temperature > 38 °C + ocular or inducible clonus",
] as const;

/** Dunkley et al., QJM 2003: in the presence of a serotonergic agent, any one rule. */
export function evaluateHunter(c: CaseInput): HunterResult {
  const d = derive(c);
  const agitationOrSweat =
    c.mental === "agitated" || c.mental === "delirium" || c.skin === "diaphoretic";
  const rules: [string, boolean][] = [
    [HUNTER_RULES[0], d.has("spontaneousClonus")],
    [HUNTER_RULES[1], d.has("inducibleClonus") && agitationOrSweat],
    [HUNTER_RULES[2], d.has("ocularClonus") && agitationOrSweat],
    [HUNTER_RULES[3], d.has("tremor") && c.reflexes === "hyperreflexia"],
    [
      HUNTER_RULES[4],
      c.tone === "increased" &&
        d.hyperthermia === true &&
        (d.has("ocularClonus") || d.has("inducibleClonus")),
    ],
  ];
  const rulesMet = rules.filter(([, ok]) => ok).map(([name]) => name);
  const serotonergicAgent = c.agents.includes("serotonergic");
  return { serotonergicAgent, met: serotonergicAgent && rulesMet.length > 0, rulesMet };
}

// ---------- Antidote suggestions ----------

export interface AntidoteSuggestion {
  antidote: Antidote;
  /** Why it is listed: the toxidrome(s) or suspected agent(s) that point to it. */
  reasons: string[];
}

const BY_ID = new Map(ANTIDOTES.map((a) => [a.id, a]));

export function getAntidote(id: string): Antidote | undefined {
  return BY_ID.get(id);
}

/**
 * Reference cards worth reviewing: from suspected agents first, then from toxidromes with at
 * least a "possible" match. This is a reading list, never an instruction to give a drug.
 */
export function suggestAntidotes(c: CaseInput, ranked: ToxidromeResult[]): AntidoteSuggestion[] {
  const out = new Map<string, AntidoteSuggestion>();
  const add = (id: string, reason: string) => {
    const antidote = BY_ID.get(id);
    if (!antidote) return;
    const existing = out.get(id);
    if (existing) {
      if (!existing.reasons.includes(reason)) existing.reasons.push(reason);
    } else out.set(id, { antidote, reasons: [reason] });
  };
  for (const a of ANTIDOTES) {
    const matched = a.agents.filter((g) => c.agents.includes(g));
    if (matched.length > 0) add(a.id, `Suspected agent: ${matched.join(", ")}`);
  }
  for (const r of ranked) {
    if (r.strength === "strong" || r.strength === "possible") {
      for (const id of r.antidoteIds) add(id, `${STRENGTH_LABEL[r.strength]}: ${r.name}`);
    }
  }
  return [...out.values()];
}

export interface Assessment {
  derived: Derived;
  ranked: ToxidromeResult[];
  hunter: HunterResult;
  antidotes: AntidoteSuggestion[];
  /** True once anything at all has been entered. */
  hasInput: boolean;
}

export function hasAnyInput(c: CaseInput): boolean {
  const { vitals, labs, ecg } = c;
  return (
    Object.values(vitals).some((v) => v !== null) ||
    Object.entries(labs).some(([k, v]) => k !== "units" && v !== null) ||
    Object.values(ecg).some((v) => v !== null) ||
    [c.mental, c.pupils, c.skin, c.bowel, c.tone, c.reflexes].some((v) => v !== "unknown") ||
    Object.values(c.findings).some(Boolean) ||
    c.agents.length > 0
  );
}

export function assess(c: CaseInput): Assessment {
  const ranked = rankToxidromes(c);
  return {
    derived: derive(c),
    ranked,
    hunter: evaluateHunter(c),
    antidotes: suggestAntidotes(c, ranked),
    hasInput: hasAnyInput(c),
  };
}
