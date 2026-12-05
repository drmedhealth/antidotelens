import type { AgentId } from "@/data/schema";

/**
 * The structured, de-identified case. No name, date of birth, MRN or address is ever
 * collected; there is no free-text field. Temperatures are stored in °C and converted for
 * display; lab values are stored in the unit system the clinician chose.
 */

export type MentalStatus = "unknown" | "normal" | "agitated" | "delirium" | "depressed" | "coma";
export type Pupils = "unknown" | "normal" | "miosis" | "mydriasis";
export type Skin = "unknown" | "normal" | "dry" | "diaphoretic";
export type BowelSounds = "unknown" | "normal" | "decreased" | "increased";
export type Tone = "unknown" | "normal" | "increased";
export type Reflexes = "unknown" | "normal" | "hyperreflexia" | "decreased";
export type LabUnits = "conventional" | "si";

/** Findings picked from a list. Present = true; anything else means "not recorded". */
export const FINDING_IDS = [
  "spontaneousClonus",
  "inducibleClonus",
  "ocularClonus",
  "tremor",
  "seizures",
  "flushing",
  "urinaryRetention",
  "secretions",
  "fasciculations",
  "nystagmusAtaxia",
  "tinnitus",
  "vomiting",
  "visualDisturbance",
  "cyanosisUnresponsive",
  "headacheDizziness",
  "oxalateCrystals",
  "ckHigh",
  "raVR",
  "smokeExposure",
  "coSource",
  "smoker",
] as const;
export type FindingId = (typeof FINDING_IDS)[number];

export interface Vitals {
  hr: number | null;
  sbp: number | null;
  dbp: number | null;
  rr: number | null;
  tempC: number | null;
  spo2: number | null;
}

export interface Labs {
  units: LabUnits;
  na: number | null;
  cl: number | null;
  hco3: number | null;
  /** mg/dL (conventional) or mmol/L (SI). */
  glucose: number | null;
  /** BUN mg/dL (conventional) or urea mmol/L (SI). */
  bun: number | null;
  ethanol: number | null;
  measuredOsm: number | null;
  ph: number | null;
  lactate: number | null;
  metHbPct: number | null;
  coHbPct: number | null;
  /** mg/dL (conventional) or mmol/L (SI). */
  salicylate: number | null;
}

export interface Ecg {
  qrsMs: number | null;
  qtMs: number | null;
}

export interface CaseInput {
  vitals: Vitals;
  mental: MentalStatus;
  pupils: Pupils;
  skin: Skin;
  bowel: BowelSounds;
  tone: Tone;
  reflexes: Reflexes;
  findings: Partial<Record<FindingId, boolean>>;
  ecg: Ecg;
  labs: Labs;
  agents: AgentId[];
}

export function emptyCase(): CaseInput {
  return {
    vitals: { hr: null, sbp: null, dbp: null, rr: null, tempC: null, spo2: null },
    mental: "unknown",
    pupils: "unknown",
    skin: "unknown",
    bowel: "unknown",
    tone: "unknown",
    reflexes: "unknown",
    findings: {},
    ecg: { qrsMs: null, qtMs: null },
    labs: {
      units: "conventional",
      na: null,
      cl: null,
      hco3: null,
      glucose: null,
      bun: null,
      ethanol: null,
      measuredOsm: null,
      ph: null,
      lactate: null,
      metHbPct: null,
      coHbPct: null,
      salicylate: null,
    },
    agents: [],
  };
}
