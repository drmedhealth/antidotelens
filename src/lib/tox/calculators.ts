import { SOURCES, type SourceId } from "@/data/sources";

import type { LabUnits } from "./types";

/**
 * Toxicology calculators. Pure functions, no rounding until display. Each returns the inputs
 * it used and the citations for its formula so the UI and the copied note can show them.
 */

export const round = (value: number, digits = 0): number => {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
};

export const fToC = (f: number): number => ((f - 32) * 5) / 9;
export const cToF = (c: number): number => (c * 9) / 5 + 32;

// ---------- Anion gap ----------

/** App convention for "elevated": many labs use about 12 without potassium; check yours. */
export const ANION_GAP_HIGH = 12;

export interface AnionGapResult {
  value: number;
  elevated: boolean;
  sources: SourceId[];
}

/** AG = Na - (Cl + HCO3), all mmol/L (= mEq/L). Kraut & Madias 2007. */
export function anionGap(na: number, cl: number, hco3: number): AnionGapResult {
  const value = na - (cl + hco3);
  return { value, elevated: value > ANION_GAP_HIGH, sources: ["krautAnionGap"] };
}

// ---------- Osmolal gap ----------

/** Lynd 2008 evaluated an osmole gap threshold of 10 as a screen. */
export const OSMOLAL_GAP_HIGH = 10;

/**
 * Ethanol term. Conventional units divide mg/dL by 3.7 (Purssell 2001) or 4.6 (the molar
 * divisor, Nguyen 2020). SI multiplies mmol/L by 1.25 (Purssell 2001) or 1.0 (molar).
 */
export type EthanolFactor = "purssell" | "molar";

export interface OsmolalGapInput {
  units: LabUnits;
  measuredOsm: number;
  na: number;
  glucose: number;
  bun: number;
  ethanol: number | null;
  ethanolFactor?: EthanolFactor;
}

export interface OsmolalGapResult {
  calculated: number;
  gap: number;
  elevated: boolean;
  ethanolTerm: number;
  ethanolIncluded: boolean;
  formula: string;
  sources: SourceId[];
}

export function osmolalGap(input: OsmolalGapInput): OsmolalGapResult {
  const factor = input.ethanolFactor ?? "purssell";
  const etoh = input.ethanol ?? 0;
  let base: number;
  let ethanolTerm: number;
  let formula: string;
  if (input.units === "conventional") {
    base = 2 * input.na + input.glucose / 18 + input.bun / 2.8;
    const divisor = factor === "purssell" ? 3.7 : 4.6;
    ethanolTerm = etoh / divisor;
    formula = `2 x Na + glucose/18 + BUN/2.8 + ethanol/${divisor} (mg/dL)`;
  } else {
    base = 2 * input.na + input.glucose + input.bun;
    const multiplier = factor === "purssell" ? 1.25 : 1;
    ethanolTerm = etoh * multiplier;
    formula = `2 x Na + glucose + urea + ${multiplier} x ethanol (mmol/L)`;
  }
  const calculated = base + ethanolTerm;
  const gap = input.measuredOsm - calculated;
  return {
    calculated,
    gap,
    elevated: gap > OSMOLAL_GAP_HIGH,
    ethanolTerm,
    ethanolIncluded: input.ethanol !== null,
    formula,
    sources:
      input.units === "conventional"
        ? ["purssell", "nguyenEthanol", "lyndOsmolal"]
        : ["choyOsmolal", "purssell", "lyndOsmolal"],
  };
}

// ---------- QTc ----------

export interface QtcResult {
  rrSeconds: number;
  bazett: number;
  fridericia: number;
  sources: SourceId[];
}

/** QT in ms, heart rate in beats/min. RR = 60 / HR seconds. */
export function qtc(qtMs: number, hr: number): QtcResult {
  const rr = 60 / hr;
  return {
    rrSeconds: rr,
    bazett: qtMs / Math.sqrt(rr),
    fridericia: qtMs / Math.cbrt(rr),
    sources: ["bazett", "fridericia", "vandenberk"],
  };
}

// ---------- Salicylate units ----------

/** EXTRIP states 100 mg/dL as 7.2 mmol/L; used only to convert SI entries for display. */
export const SALICYLATE_MGDL_PER_MMOL = 100 / 7.2;

// ---------- Acetaminophen nomogram (single acute ingestion) ----------

/**
 * The treatment line runs from 150 mcg/mL at 4 h through 37.5 mcg/mL at 12 h (verbatim in the
 * Fresenius Kabi acetylcysteine label), i.e. it halves every 4 h; drawn to 24 h as in the
 * Acetadote label's Figure 1. Plotted from this equation, not copied from any figure.
 */
export const NOMOGRAM_START_H = 4;
export const NOMOGRAM_END_H = 24;
export const TREATMENT_LINE_AT_4H = 150;

export function treatmentLine(hours: number): number {
  return TREATMENT_LINE_AT_4H * 0.5 ** ((hours - NOMOGRAM_START_H) / 4);
}

export interface NomogramInput {
  hours: number | null;
  /** mcg/mL (= mg/L). */
  level: number | null;
  timeUnknown: boolean;
  staggered: boolean;
  extendedRelease: boolean;
}

export type NomogramStatus = "incomplete" | "not-applicable" | "too-early" | "above" | "below";

export interface NomogramResult {
  status: NomogramStatus;
  threshold: number | null;
  reasons: string[];
  sources: SourceId[];
}

const NOMOGRAM_SOURCES: SourceId[] = [
  "acetadoteLabel",
  "acetylcysteineGenericLabel",
  "dart2023",
  "rumackMatthew",
];

export function evaluateNomogram(input: NomogramInput): NomogramResult {
  const reasons: string[] = [];
  if (input.timeUnknown)
    reasons.push(
      "Time of ingestion unknown: the nomogram cannot be used. The Acetadote label (2.1, 2.2) directs a loading dose without waiting when the time is unknown.",
    );
  if (input.staggered)
    reasons.push(
      "Staggered or repeated supratherapeutic ingestion: the label states the nomogram does not apply (2.6).",
    );
  if (input.hours !== null && input.hours > NOMOGRAM_END_H)
    reasons.push("More than 24 h after ingestion: beyond the end of the nomogram.");
  if (reasons.length > 0)
    return { status: "not-applicable", threshold: null, reasons, sources: NOMOGRAM_SOURCES };

  if (input.hours === null || input.level === null || input.hours < 0 || input.level < 0)
    return { status: "incomplete", threshold: null, reasons: [], sources: NOMOGRAM_SOURCES };

  if (input.hours < NOMOGRAM_START_H)
    return {
      status: "too-early",
      threshold: null,
      reasons: [
        "Level drawn before 4 h: it cannot be plotted. The label (2.1) says levels drawn earlier than 4 h may be misleading; repeat at 4 h or later.",
      ],
      sources: NOMOGRAM_SOURCES,
    };

  const threshold = treatmentLine(input.hours);
  const extra = input.extendedRelease
    ? [
        "Extended-release product: a single nomogram point may underestimate risk. The label (2.2) advises a repeat level at 8 to 10 h if the 4-h level is below the line. Consult your Poison Center (1-800-222-1222) or a medical toxicologist.",
      ]
    : [];
  return {
    status: input.level >= threshold ? "above" : "below",
    threshold,
    reasons: extra,
    sources: NOMOGRAM_SOURCES,
  };
}

export function citationsFor(ids: readonly SourceId[]) {
  return ids.map((id) => SOURCES[id]);
}
