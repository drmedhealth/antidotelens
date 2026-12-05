import type { Derived } from "@/lib/tox/derive";
import type { MentalStatus } from "@/lib/tox/types";

import type { SourceId } from "./sources";

/**
 * Toxidrome patterns for the deterministic matcher. Each feature names the cited source it
 * comes from; weights (1 = minor, 2 = typical, 3 = characteristic) are an AntidoteLens
 * convention, published on /coverage so the scoring is fully transparent. A test returns
 * null when the input was not assessed, so missing data never counts for or against.
 */

export interface Feature {
  id: string;
  label: string;
  weight: 1 | 2 | 3;
  kind: "supports" | "against";
  source: SourceId;
  test: (d: Derived) => boolean | null;
}

export interface Toxidrome {
  id: string;
  name: string;
  /** One-line plain-language summary, written for this app. */
  summary: string;
  sources: SourceId[];
  /** Antidote reference cards relevant to this pattern (ids in src/data/antidotes.ts). */
  antidoteIds: string[];
  /** Short management pointer from a cited source when there is no antidote card. */
  pointer?: { text: string; source: SourceId };
  features: Feature[];
}

const mental =
  (...states: MentalStatus[]) =>
  (d: Derived): boolean | null =>
    d.c.mental === "unknown" ? null : states.includes(d.c.mental);
const pupils =
  (p: Derived["c"]["pupils"]) =>
  (d: Derived): boolean | null =>
    d.c.pupils === "unknown" ? null : d.c.pupils === p;
const skin =
  (s: Derived["c"]["skin"]) =>
  (d: Derived): boolean | null =>
    d.c.skin === "unknown" ? null : d.c.skin === s;
const bowel =
  (b: Derived["c"]["bowel"]) =>
  (d: Derived): boolean | null =>
    d.c.bowel === "unknown" ? null : d.c.bowel === b;
/** Checkbox findings and agent picks are "present or not recorded", never evidence against. */
const finding = (id: Parameters<Derived["has"]>[0]) => (d: Derived) => (d.has(id) ? true : null);
const agent =
  (...ids: Parameters<Derived["agent"]>) =>
  (d: Derived) =>
    d.agent(...ids) ? true : null;

const ALTERED: MentalStatus[] = ["agitated", "delirium", "depressed", "coma"];

export const TOXIDROMES: readonly Toxidrome[] = [
  {
    id: "sympathomimetic",
    name: "Sympathomimetic",
    summary: "Adrenergic excess: fast heart, high blood pressure, big pupils, sweating, agitation.",
    sources: ["chemmSympathomimetic", "cdcToxidromes"],
    antidoteIds: [],
    features: [
      {
        id: "agent",
        label: "Suspected sympathomimetic exposure",
        weight: 2,
        kind: "supports",
        source: "chemmSympathomimetic",
        test: agent("sympathomimetic"),
      },
      {
        id: "hr",
        label: "Tachycardia",
        weight: 2,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.tachycardia,
      },
      {
        id: "bp",
        label: "Hypertension",
        weight: 2,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.hypertension,
      },
      {
        id: "temp",
        label: "Hyperthermia",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.hyperthermia,
      },
      {
        id: "skin",
        label: "Diaphoresis",
        weight: 2,
        kind: "supports",
        source: "chemmSympathomimetic",
        test: skin("diaphoretic"),
      },
      {
        id: "pupils",
        label: "Mydriasis",
        weight: 2,
        kind: "supports",
        source: "chemmSympathomimetic",
        test: pupils("mydriasis"),
      },
      {
        id: "mental",
        label: "Agitation or delirium",
        weight: 2,
        kind: "supports",
        source: "chemmSympathomimetic",
        test: mental("agitated", "delirium"),
      },
      {
        id: "reflex",
        label: "Hyperreflexia",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => (d.c.reflexes === "unknown" ? null : d.c.reflexes === "hyperreflexia"),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: finding("seizures"),
      },
      {
        id: "dry",
        label: "Dry skin (points to anticholinergic instead)",
        weight: 2,
        kind: "against",
        source: "cdcToxidromes",
        test: skin("dry"),
      },
      {
        id: "miosis",
        label: "Miosis",
        weight: 2,
        kind: "against",
        source: "chemmSympathomimetic",
        test: pupils("miosis"),
      },
      {
        id: "brady",
        label: "Bradycardia",
        weight: 2,
        kind: "against",
        source: "cdcToxidromes",
        test: (d) => d.bradycardia,
      },
      {
        id: "depressed",
        label: "Depressed consciousness or coma",
        weight: 1,
        kind: "against",
        source: "chemmSympathomimetic",
        test: mental("depressed", "coma"),
      },
    ],
  },
  {
    id: "anticholinergic",
    name: "Anticholinergic (antimuscarinic)",
    summary:
      "Muscarinic blockade: hot, dry, flushed, big pupils, delirium, quiet gut, urinary retention.",
    sources: ["chemmAnticholinergic", "cdcToxidromes"],
    antidoteIds: ["physostigmine"],
    features: [
      {
        id: "agent",
        label: "Suspected antimuscarinic exposure",
        weight: 2,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: agent("antimuscarinic"),
      },
      {
        id: "hr",
        label: "Tachycardia",
        weight: 2,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.tachycardia,
      },
      {
        id: "temp",
        label: "Hyperthermia",
        weight: 1,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: (d) => d.hyperthermia,
      },
      {
        id: "skin",
        label: "Dry skin",
        weight: 3,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: skin("dry"),
      },
      {
        id: "flush",
        label: "Flushing",
        weight: 1,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: finding("flushing"),
      },
      {
        id: "pupils",
        label: "Mydriasis",
        weight: 2,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: pupils("mydriasis"),
      },
      {
        id: "mental",
        label: "Delirium or agitation",
        weight: 2,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: mental("delirium", "agitated"),
      },
      {
        id: "bowel",
        label: "Decreased bowel sounds",
        weight: 2,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: bowel("decreased"),
      },
      {
        id: "urine",
        label: "Urinary retention",
        weight: 2,
        kind: "supports",
        source: "cdcToxidromes",
        test: finding("urinaryRetention"),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "chemmAnticholinergic",
        test: finding("seizures"),
      },
      {
        id: "sweat",
        label: "Diaphoresis",
        weight: 3,
        kind: "against",
        source: "cdcToxidromes",
        test: skin("diaphoretic"),
      },
      {
        id: "miosis",
        label: "Miosis",
        weight: 2,
        kind: "against",
        source: "chemmAnticholinergic",
        test: pupils("miosis"),
      },
      {
        id: "bowelUp",
        label: "Increased bowel sounds",
        weight: 2,
        kind: "against",
        source: "chemmAnticholinergic",
        test: bowel("increased"),
      },
      {
        id: "brady",
        label: "Bradycardia",
        weight: 1,
        kind: "against",
        source: "cdcToxidromes",
        test: (d) => d.bradycardia,
      },
    ],
  },
  {
    id: "cholinergic",
    name: "Cholinergic",
    summary:
      "Acetylcholinesterase inhibition: wet (secretions, sweating, diarrhea), small pupils, fasciculations, often slow heart.",
    sources: ["chemmCholinergic", "cdcToxidromes"],
    antidoteIds: ["atropine", "pralidoxime"],
    features: [
      {
        id: "agent",
        label: "Suspected organophosphate, carbamate or nerve agent",
        weight: 3,
        kind: "supports",
        source: "chemmCholinergic",
        test: agent("cholinesterase-inhibitor"),
      },
      {
        id: "pupils",
        label: "Miosis",
        weight: 2,
        kind: "supports",
        source: "chemmCholinergic",
        test: pupils("miosis"),
      },
      {
        id: "secretions",
        label: "Salivation, lacrimation or bronchorrhea",
        weight: 3,
        kind: "supports",
        source: "chemmCholinergic",
        test: finding("secretions"),
      },
      {
        id: "brady",
        label: "Bradycardia",
        weight: 2,
        kind: "supports",
        source: "chemmCholinergic",
        test: (d) => d.bradycardia,
      },
      {
        id: "sweat",
        label: "Diaphoresis",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: skin("diaphoretic"),
      },
      {
        id: "bowel",
        label: "Increased bowel sounds or diarrhea",
        weight: 2,
        kind: "supports",
        source: "chemmCholinergic",
        test: bowel("increased"),
      },
      {
        id: "fasc",
        label: "Fasciculations",
        weight: 2,
        kind: "supports",
        source: "cdcToxidromes",
        test: finding("fasciculations"),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: finding("seizures"),
      },
      {
        id: "mydriasis",
        label: "Mydriasis",
        weight: 2,
        kind: "against",
        source: "chemmCholinergic",
        test: pupils("mydriasis"),
      },
      {
        id: "dry",
        label: "Dry skin",
        weight: 2,
        kind: "against",
        source: "cdcToxidromes",
        test: skin("dry"),
      },
      {
        id: "bowelDown",
        label: "Decreased bowel sounds",
        weight: 1,
        kind: "against",
        source: "chemmCholinergic",
        test: bowel("decreased"),
      },
    ],
  },
  {
    id: "opioid",
    name: "Opioid",
    summary:
      "Mu-opioid agonism: depressed consciousness, pinpoint pupils, slow or shallow breathing.",
    sources: ["chemmOpioid", "cdcToxidromes"],
    antidoteIds: ["naloxone"],
    features: [
      {
        id: "agent",
        label: "Suspected opioid exposure",
        weight: 2,
        kind: "supports",
        source: "chemmOpioid",
        test: agent("opioid"),
      },
      {
        id: "mental",
        label: "Depressed consciousness or coma",
        weight: 2,
        kind: "supports",
        source: "chemmOpioid",
        test: mental("depressed", "coma"),
      },
      {
        id: "pupils",
        label: "Miosis",
        weight: 3,
        kind: "supports",
        source: "chemmOpioid",
        test: pupils("miosis"),
      },
      {
        id: "rr",
        label: "Bradypnea",
        weight: 3,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.bradypnea,
      },
      {
        id: "bp",
        label: "Hypotension",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.hypotension,
      },
      {
        id: "hr",
        label: "Bradycardia",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: (d) => d.bradycardia,
      },
      {
        id: "temp",
        label: "Hypothermia",
        weight: 1,
        kind: "supports",
        source: "chemmOpioid",
        test: (d) => d.hypothermia,
      },
      {
        id: "bowel",
        label: "Decreased bowel sounds",
        weight: 1,
        kind: "supports",
        source: "chemmOpioid",
        test: bowel("decreased"),
      },
      {
        id: "mydriasis",
        label: "Mydriasis",
        weight: 2,
        kind: "against",
        source: "chemmOpioid",
        test: pupils("mydriasis"),
      },
      {
        id: "agitation",
        label: "Agitation or delirium",
        weight: 2,
        kind: "against",
        source: "chemmOpioid",
        test: mental("agitated", "delirium"),
      },
      {
        id: "tachypnea",
        label: "Tachypnea",
        weight: 1,
        kind: "against",
        source: "chemmOpioid",
        test: (d) => d.tachypnea,
      },
    ],
  },
  {
    id: "sedative-hypnotic",
    name: "Sedative-hypnotic",
    summary:
      "CNS depression from drowsy to comatose, with slurred speech, nystagmus and ataxia; agitation is less common.",
    sources: ["chemmSedative"],
    antidoteIds: ["flumazenil"],
    features: [
      {
        id: "agent",
        label: "Suspected benzodiazepine or barbiturate exposure",
        weight: 2,
        kind: "supports",
        source: "chemmSedative",
        test: agent("benzodiazepine", "barbiturate"),
      },
      {
        id: "mental",
        label: "Depressed consciousness or coma",
        weight: 3,
        kind: "supports",
        source: "chemmSedative",
        test: mental("depressed", "coma"),
      },
      {
        id: "nyst",
        label: "Nystagmus, ataxia or slurred speech",
        weight: 2,
        kind: "supports",
        source: "chemmSedative",
        test: finding("nystagmusAtaxia"),
      },
      {
        id: "rr",
        label: "Bradypnea",
        weight: 1,
        kind: "supports",
        source: "chemmSedative",
        test: (d) => d.bradypnea,
      },
      {
        id: "agitation",
        label: "Agitation",
        weight: 2,
        kind: "against",
        source: "chemmSedative",
        test: mental("agitated"),
      },
    ],
  },
  {
    id: "serotonin",
    name: "Serotonin toxicity",
    summary:
      "Serotonergic excess: clonus (spontaneous, inducible or ocular), hyperreflexia, tremor, agitation, sweating, hyperthermia. See the Hunter checklist.",
    sources: ["hunter", "hunterRestated"],
    antidoteIds: ["cyproheptadine"],
    features: [
      {
        id: "agent",
        label: "Serotonergic agent taken (required by the Hunter criteria)",
        weight: 3,
        kind: "supports",
        source: "hunter",
        test: agent("serotonergic"),
      },
      {
        id: "spont",
        label: "Spontaneous clonus",
        weight: 3,
        kind: "supports",
        source: "hunter",
        test: finding("spontaneousClonus"),
      },
      {
        id: "induc",
        label: "Inducible clonus",
        weight: 2,
        kind: "supports",
        source: "hunter",
        test: finding("inducibleClonus"),
      },
      {
        id: "ocular",
        label: "Ocular clonus",
        weight: 2,
        kind: "supports",
        source: "hunter",
        test: finding("ocularClonus"),
      },
      {
        id: "reflex",
        label: "Hyperreflexia",
        weight: 2,
        kind: "supports",
        source: "hunter",
        test: (d) => (d.c.reflexes === "unknown" ? null : d.c.reflexes === "hyperreflexia"),
      },
      {
        id: "tremor",
        label: "Tremor",
        weight: 1,
        kind: "supports",
        source: "hunter",
        test: finding("tremor"),
      },
      {
        id: "agitation",
        label: "Agitation",
        weight: 1,
        kind: "supports",
        source: "hunter",
        test: mental("agitated", "delirium"),
      },
      {
        id: "sweat",
        label: "Diaphoresis",
        weight: 1,
        kind: "supports",
        source: "hunter",
        test: skin("diaphoretic"),
      },
      {
        id: "tone",
        label: "Hypertonia",
        weight: 1,
        kind: "supports",
        source: "hunter",
        test: (d) => (d.c.tone === "unknown" ? null : d.c.tone === "increased"),
      },
      {
        id: "temp",
        label: "Temperature above 38 °C",
        weight: 1,
        kind: "supports",
        source: "hunter",
        test: (d) => d.hyperthermia,
      },
    ],
  },
  {
    id: "nms",
    name: "Neuroleptic malignant syndrome",
    summary:
      "After dopamine antagonist exposure (or dopamine agonist withdrawal): hyperthermia, rigidity, altered mental status, raised CK, autonomic lability.",
    sources: ["gurrera"],
    antidoteIds: ["dantrolene"],
    features: [
      {
        id: "agent",
        label: "Dopamine antagonist exposure (or dopamine agonist withdrawal)",
        weight: 3,
        kind: "supports",
        source: "gurrera",
        test: agent("dopamine-antagonist"),
      },
      {
        id: "temp",
        label: "Temperature above 38 °C",
        weight: 2,
        kind: "supports",
        source: "gurrera",
        test: (d) => d.hyperthermia,
      },
      {
        id: "rigid",
        label: "Rigidity",
        weight: 3,
        kind: "supports",
        source: "gurrera",
        test: (d) => (d.c.tone === "unknown" ? null : d.c.tone === "increased"),
      },
      {
        id: "mental",
        label: "Altered mental status",
        weight: 2,
        kind: "supports",
        source: "gurrera",
        test: mental(...ALTERED),
      },
      {
        id: "ck",
        label: "CK at least 4 times the upper limit of normal",
        weight: 2,
        kind: "supports",
        source: "gurrera",
        test: finding("ckHigh"),
      },
      {
        id: "bp",
        label: "Blood pressure elevation",
        weight: 1,
        kind: "supports",
        source: "gurrera",
        test: (d) => d.hypertension,
      },
      {
        id: "hr",
        label: "Tachycardia",
        weight: 1,
        kind: "supports",
        source: "gurrera",
        test: (d) => d.tachycardia,
      },
      {
        id: "rr",
        label: "Tachypnea",
        weight: 1,
        kind: "supports",
        source: "gurrera",
        test: (d) => d.tachypnea,
      },
    ],
  },
  {
    id: "salicylate",
    name: "Salicylate",
    summary:
      "Tinnitus, vomiting, hyperpnea, mixed respiratory alkalosis and anion gap metabolic acidosis, altered mental status in severe cases.",
    sources: ["sidlak", "extrip"],
    antidoteIds: ["sodium-bicarbonate"],
    features: [
      {
        id: "agent",
        label: "Suspected salicylate exposure",
        weight: 3,
        kind: "supports",
        source: "sidlak",
        test: agent("salicylate"),
      },
      {
        id: "level",
        label: "Salicylate level above 30 mg/dL",
        weight: 3,
        kind: "supports",
        source: "sidlak",
        test: (d) => d.salicylateHigh,
      },
      {
        id: "tinnitus",
        label: "Tinnitus",
        weight: 2,
        kind: "supports",
        source: "sidlak",
        test: finding("tinnitus"),
      },
      {
        id: "vomit",
        label: "Nausea or vomiting",
        weight: 1,
        kind: "supports",
        source: "sidlak",
        test: finding("vomiting"),
      },
      {
        id: "rr",
        label: "Tachypnea or hyperpnea",
        weight: 2,
        kind: "supports",
        source: "sidlak",
        test: (d) => d.tachypnea,
      },
      {
        id: "ag",
        label: "Anion gap metabolic acidosis",
        weight: 2,
        kind: "supports",
        source: "sidlak",
        test: (d) => d.agAcidosis,
      },
      {
        id: "mental",
        label: "Altered mental status",
        weight: 1,
        kind: "supports",
        source: "sidlak",
        test: mental(...ALTERED),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "sidlak",
        test: finding("seizures"),
      },
    ],
  },
  {
    id: "sodium-channel",
    name: "Sodium-channel blockade (TCA ECG pattern)",
    summary:
      "QRS widening and a tall terminal R wave in aVR; risk of seizures and ventricular arrhythmias.",
    sources: ["boehnert", "liebelt"],
    antidoteIds: ["sodium-bicarbonate"],
    features: [
      {
        id: "agent",
        label: "Suspected tricyclic or other sodium-channel blocker",
        weight: 2,
        kind: "supports",
        source: "boehnert",
        test: agent("tca", "sodium-channel-blocker"),
      },
      {
        id: "qrs",
        label: "QRS 100 ms or more",
        weight: 3,
        kind: "supports",
        source: "boehnert",
        test: (d) => d.qrsWide,
      },
      {
        id: "avr",
        label: "Terminal R wave in aVR of 3 mm or more",
        weight: 3,
        kind: "supports",
        source: "liebelt",
        test: finding("raVR"),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "boehnert",
        test: finding("seizures"),
      },
      {
        id: "narrow",
        label: "QRS under 100 ms",
        weight: 2,
        kind: "against",
        source: "boehnert",
        test: (d) => (d.qrsWide === null ? null : !d.qrsWide),
      },
    ],
  },
  {
    id: "toxic-alcohol",
    name: "Toxic alcohol (ethylene glycol / methanol)",
    summary:
      "Early inebriation and raised osmolal gap, later anion gap metabolic acidosis; visual change (methanol) or oxalate crystals (ethylene glycol). Either gap can be absent depending on timing.",
    sources: ["atsdrEthyleneGlycol", "krautToxicAlcohol", "fomepizoleLabel", "lyndOsmolal"],
    antidoteIds: ["fomepizole"],
    features: [
      {
        id: "agent",
        label: "Suspected ethylene glycol or methanol",
        weight: 3,
        kind: "supports",
        source: "fomepizoleLabel",
        test: agent("ethylene-glycol", "methanol"),
      },
      {
        id: "og",
        label: "Osmolal gap above 10",
        weight: 3,
        kind: "supports",
        source: "lyndOsmolal",
        test: (d) => d.osmolalGapHigh,
      },
      {
        id: "ag",
        label: "Anion gap metabolic acidosis",
        weight: 3,
        kind: "supports",
        source: "krautToxicAlcohol",
        test: (d) => d.agAcidosis,
      },
      {
        id: "visual",
        label: "Visual disturbance",
        weight: 2,
        kind: "supports",
        source: "fomepizoleLabel",
        test: finding("visualDisturbance"),
      },
      {
        id: "oxalate",
        label: "Urinary oxalate crystals",
        weight: 2,
        kind: "supports",
        source: "fomepizoleLabel",
        test: finding("oxalateCrystals"),
      },
      {
        id: "cns",
        label: "Inebriation: nystagmus, ataxia or slurred speech",
        weight: 1,
        kind: "supports",
        source: "atsdrEthyleneGlycol",
        test: finding("nystagmusAtaxia"),
      },
    ],
  },
  {
    id: "methemoglobinemia",
    name: "Methemoglobinemia",
    summary:
      "Cyanosis that does not improve with oxygen and chocolate-brown blood after an oxidant exposure; symptoms scale with MetHb %.",
    sources: ["atsdrMethemoglobin"],
    antidoteIds: ["methylene-blue"],
    features: [
      {
        id: "agent",
        label: "Suspected oxidant exposure (e.g. nitrites, dapsone, local anesthetics)",
        weight: 2,
        kind: "supports",
        source: "atsdrMethemoglobin",
        test: agent("methemoglobin-inducer"),
      },
      {
        id: "cyanosis",
        label: "Cyanosis unresponsive to oxygen or chocolate-brown blood",
        weight: 3,
        kind: "supports",
        source: "atsdrMethemoglobin",
        test: finding("cyanosisUnresponsive"),
      },
      {
        id: "level",
        label: "MetHb 10 % or more",
        weight: 3,
        kind: "supports",
        source: "atsdrMethemoglobin",
        test: (d) => d.metHbHigh,
      },
      {
        id: "spo2",
        label: "Low SpO2",
        weight: 1,
        kind: "supports",
        source: "atsdrMethemoglobin",
        test: (d) => d.lowSpo2,
      },
      {
        id: "mental",
        label: "Headache, fatigue, lethargy or coma",
        weight: 1,
        kind: "supports",
        source: "atsdrMethemoglobin",
        test: mental("depressed", "coma"),
      },
    ],
  },
  {
    id: "cyanide",
    name: "Cyanide",
    summary:
      "Rapid collapse, seizures or coma with severe lactic (anion gap) acidosis and hypotension, often after enclosed-space smoke inhalation.",
    sources: ["atsdrCyanide", "baudLactate"],
    antidoteIds: ["hydroxocobalamin"],
    features: [
      {
        id: "agent",
        label: "Suspected cyanide or enclosed-space smoke exposure",
        weight: 3,
        kind: "supports",
        source: "atsdrCyanide",
        test: (d) => (d.agent("cyanide") || d.has("smokeExposure") ? true : null),
      },
      {
        id: "cns",
        label: "Coma or seizures",
        weight: 2,
        kind: "supports",
        source: "atsdrCyanide",
        test: (d) =>
          d.has("seizures") || d.c.mental === "coma"
            ? true
            : d.c.mental === "unknown"
              ? null
              : false,
      },
      {
        id: "lactate",
        label: "Lactate 8 mmol/L or more",
        weight: 3,
        kind: "supports",
        source: "baudLactate",
        test: (d) => d.lactateHigh,
      },
      {
        id: "ag",
        label: "Anion gap metabolic acidosis",
        weight: 1,
        kind: "supports",
        source: "atsdrCyanide",
        test: (d) => d.agAcidosis,
      },
      {
        id: "bp",
        label: "Hypotension",
        weight: 1,
        kind: "supports",
        source: "atsdrCyanide",
        test: (d) => d.hypotension,
      },
      {
        id: "hr",
        label: "Bradycardia",
        weight: 1,
        kind: "supports",
        source: "atsdrCyanide",
        test: (d) => d.bradycardia,
      },
    ],
  },
  {
    id: "carbon-monoxide",
    name: "Carbon monoxide",
    summary:
      "Nonspecific headache, dizziness, nausea, confusion up to coma after a combustion source; standard pulse oximetry is not accurate.",
    sources: ["cdcCarbonMonoxide", "cdcToxidromes"],
    antidoteIds: [],
    pointer: {
      text: "No antidote card: CDC guidance is 100% oxygen until symptom-free (typically about 4 to 5 hours) and to consider hyperbaric oxygen for selected patients.",
      source: "cdcCarbonMonoxide",
    },
    features: [
      {
        id: "agent",
        label: "Combustion source / suspected CO exposure",
        weight: 3,
        kind: "supports",
        source: "cdcCarbonMonoxide",
        test: (d) => (d.agent("carbon-monoxide") || d.has("coSource") ? true : null),
      },
      {
        id: "sx",
        label: "Headache, dizziness or nausea",
        weight: 2,
        kind: "supports",
        source: "cdcCarbonMonoxide",
        test: (d) => (d.has("headacheDizziness") || d.has("vomiting") ? true : null),
      },
      {
        id: "cohb",
        label: "COHb above 2 % (non-smoker) or 9 % (smoker)",
        weight: 3,
        kind: "supports",
        source: "cdcCarbonMonoxide",
        test: (d) => d.coHbHigh,
      },
      {
        id: "mental",
        label: "Confusion, syncope or coma",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: mental("delirium", "depressed", "coma"),
      },
      {
        id: "seizure",
        label: "Seizures",
        weight: 1,
        kind: "supports",
        source: "cdcToxidromes",
        test: finding("seizures"),
      },
    ],
  },
];
