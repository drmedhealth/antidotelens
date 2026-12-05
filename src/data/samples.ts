import { emptyCase, type CaseInput } from "@/lib/tox/types";

/**
 * Synthetic example cases (invented, no real patient). Each is built so the engine's top
 * match is the named pattern; `samples.test.ts` checks that stays true.
 */
export interface SampleCase {
  id: string;
  title: string;
  blurb: string;
  expectedTop: string;
  build: () => CaseInput;
}

function make(patch: (c: CaseInput) => void): CaseInput {
  const c = emptyCase();
  patch(c);
  return c;
}

export const SAMPLES: readonly SampleCase[] = [
  {
    id: "opioid",
    title: "Unresponsive, pinpoint pupils",
    blurb: "Synthetic adult found down: RR 6, miosis, coma.",
    expectedTop: "opioid",
    build: () =>
      make((c) => {
        c.vitals = { hr: 58, sbp: 96, dbp: 60, rr: 6, tempC: 35.8, spo2: 84 };
        c.mental = "coma";
        c.pupils = "miosis";
        c.skin = "normal";
        c.bowel = "decreased";
        c.agents = ["opioid"];
      }),
  },
  {
    id: "anticholinergic",
    title: "Hot, dry and delirious",
    blurb: "Synthetic teen after antihistamine ingestion.",
    expectedTop: "anticholinergic",
    build: () =>
      make((c) => {
        c.vitals = { hr: 138, sbp: 142, dbp: 84, rr: 20, tempC: 38.6, spo2: 98 };
        c.mental = "delirium";
        c.pupils = "mydriasis";
        c.skin = "dry";
        c.bowel = "decreased";
        c.findings = { flushing: true, urinaryRetention: true };
        c.agents = ["antimuscarinic"];
      }),
  },
  {
    id: "cholinergic",
    title: "Wet, small pupils, fasciculations",
    blurb: "Synthetic farm worker after pesticide exposure.",
    expectedTop: "cholinergic",
    build: () =>
      make((c) => {
        c.vitals = { hr: 48, sbp: 100, dbp: 62, rr: 26, tempC: 36.9, spo2: 89 };
        c.mental = "depressed";
        c.pupils = "miosis";
        c.skin = "diaphoretic";
        c.bowel = "increased";
        c.findings = { secretions: true, fasciculations: true };
        c.agents = ["cholinesterase-inhibitor"];
      }),
  },
  {
    id: "serotonin",
    title: "Clonus after a new serotonergic drug",
    blurb: "Synthetic adult on an SSRI given tramadol: clonus, sweating, agitation.",
    expectedTop: "serotonin",
    build: () =>
      make((c) => {
        c.vitals = { hr: 122, sbp: 150, dbp: 90, rr: 22, tempC: 38.4, spo2: 98 };
        c.mental = "agitated";
        c.pupils = "mydriasis";
        c.skin = "diaphoretic";
        c.bowel = "increased";
        c.tone = "increased";
        c.reflexes = "hyperreflexia";
        c.findings = { inducibleClonus: true, ocularClonus: true, tremor: true };
        c.agents = ["serotonergic"];
      }),
  },
  {
    id: "sympathomimetic",
    title: "Agitated, sweaty and hypertensive",
    blurb: "Synthetic adult after stimulant use.",
    expectedTop: "sympathomimetic",
    build: () =>
      make((c) => {
        c.vitals = { hr: 132, sbp: 182, dbp: 108, rr: 22, tempC: 38.3, spo2: 98 };
        c.mental = "agitated";
        c.pupils = "mydriasis";
        c.skin = "diaphoretic";
        c.bowel = "normal";
        c.agents = ["sympathomimetic"];
      }),
  },
  {
    id: "tca",
    title: "Wide QRS after an antidepressant overdose",
    blurb: "Synthetic adult: QRS 132 ms, tall R in aVR, a seizure.",
    expectedTop: "sodium-channel",
    build: () =>
      make((c) => {
        c.vitals = { hr: 124, sbp: 88, dbp: 50, rr: 18, tempC: 37.6, spo2: 95 };
        c.mental = "depressed";
        c.ecg = { qrsMs: 132, qtMs: 420 };
        c.findings = { raVR: true, seizures: true };
        c.agents = ["tca"];
      }),
  },
  {
    id: "toxic-alcohol",
    title: "Acidosis with an osmolal gap",
    blurb: "Synthetic adult, possible antifreeze ingestion.",
    expectedTop: "toxic-alcohol",
    build: () =>
      make((c) => {
        c.vitals = { hr: 104, sbp: 128, dbp: 80, rr: 28, tempC: 36.8, spo2: 97 };
        c.mental = "depressed";
        c.findings = { nystagmusAtaxia: true };
        c.labs = {
          ...c.labs,
          na: 140,
          cl: 102,
          hco3: 10,
          glucose: 90,
          bun: 14,
          ethanol: 0,
          measuredOsm: 330,
          ph: 7.12,
        };
        c.agents = ["ethylene-glycol"];
      }),
  },
  {
    id: "salicylate",
    title: "Tinnitus, vomiting and tachypnea",
    blurb: "Synthetic adult after a large aspirin ingestion.",
    expectedTop: "salicylate",
    build: () =>
      make((c) => {
        c.vitals = { hr: 112, sbp: 130, dbp: 78, rr: 30, tempC: 37.9, spo2: 98 };
        c.mental = "normal";
        c.findings = { tinnitus: true, vomiting: true };
        c.labs = { ...c.labs, na: 141, cl: 104, hco3: 16, ph: 7.38, salicylate: 58 };
        c.agents = ["salicylate"];
      }),
  },
  {
    id: "methemoglobinemia",
    title: "Cyanosis that oxygen does not fix",
    blurb: "Synthetic adult after topical benzocaine: SpO2 85 % on oxygen.",
    expectedTop: "methemoglobinemia",
    build: () =>
      make((c) => {
        c.vitals = { hr: 108, sbp: 124, dbp: 76, rr: 22, tempC: 37, spo2: 85 };
        c.mental = "normal";
        c.findings = { cyanosisUnresponsive: true, headacheDizziness: true };
        c.labs = { ...c.labs, metHbPct: 28 };
        c.agents = ["methemoglobin-inducer"];
      }),
  },
];

export function getSample(id: string): SampleCase | undefined {
  return SAMPLES.find((s) => s.id === id);
}
