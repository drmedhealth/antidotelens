import type { FindingId } from "./types";

/** Display labels for the pick-list findings. */
export const FINDING_LABELS: Record<FindingId, string> = {
  spontaneousClonus: "Spontaneous clonus",
  inducibleClonus: "Inducible clonus",
  ocularClonus: "Ocular clonus",
  tremor: "Tremor",
  seizures: "Seizures",
  flushing: "Flushing",
  urinaryRetention: "Urinary retention",
  secretions: "Salivation, lacrimation or bronchorrhea",
  fasciculations: "Fasciculations",
  nystagmusAtaxia: "Nystagmus, ataxia or slurred speech",
  tinnitus: "Tinnitus",
  vomiting: "Nausea or vomiting",
  visualDisturbance: "Visual disturbance",
  cyanosisUnresponsive: "Cyanosis unresponsive to O2 / chocolate-brown blood",
  headacheDizziness: "Headache or dizziness",
  oxalateCrystals: "Urinary oxalate crystals",
  ckHigh: "CK at least 4x upper limit of normal",
  raVR: "Terminal R in aVR at least 3 mm",
  smokeExposure: "Enclosed-space smoke or fire exposure",
  coSource: "Combustion source (generator, heater, vehicle)",
  smoker: "Smoker (for COHb interpretation)",
};

export const FINDING_GROUPS: { label: string; ids: FindingId[] }[] = [
  {
    label: "Neuromuscular",
    ids: [
      "spontaneousClonus",
      "inducibleClonus",
      "ocularClonus",
      "tremor",
      "fasciculations",
      "seizures",
      "nystagmusAtaxia",
    ],
  },
  {
    label: "Autonomic and other signs",
    ids: [
      "secretions",
      "flushing",
      "urinaryRetention",
      "tinnitus",
      "vomiting",
      "visualDisturbance",
      "headacheDizziness",
      "cyanosisUnresponsive",
    ],
  },
  { label: "ECG and labs", ids: ["raVR", "ckHigh", "oxalateCrystals"] },
  { label: "Exposure context", ids: ["smokeExposure", "coSource", "smoker"] },
];
