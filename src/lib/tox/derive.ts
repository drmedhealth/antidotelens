import { anionGap, osmolalGap, qtc, SALICYLATE_MGDL_PER_MMOL } from "./calculators";
import type { CaseInput, FindingId } from "./types";

/**
 * Vital-sign cut-offs used to turn numbers into findings. These are AntidoteLens conventions
 * (stated on /coverage), not values from a cited source, except where a comment says so.
 */
export const THRESHOLDS = {
  tachycardia: 100, // HR > 100
  bradycardia: 60, // HR < 60
  hypertensionSbp: 140, // SBP >= 140
  hypotensionSbp: 90, // SBP < 90
  tachypnea: 20, // RR > 20
  bradypnea: 12, // RR < 12
  hyperthermiaC: 38, // > 38.0 °C, the Hunter and Gurrera (NMS) cut-off
  hypothermiaC: 35, // < 35 °C
  lowSpo2: 94, // SpO2 < 94 %
  acidosisHco3: 22, // HCO3 < 22 mmol/L
  acidosisPh: 7.35, // pH < 7.35
  qrsWide: 100, // QRS >= 100 ms (Boehnert & Lovejoy 1985: 0.10 s)
  lactateCyanide: 8, // lactate >= 8 mmol/L (Baud 2002)
  metHbCyanosis: 10, // MetHb >= 10 % (ATSDR: cyanosis from about 10-15 %)
  salicylateAboveTherapeutic: 30, // mg/dL (Sidlak 2025: therapeutic 15-30)
  coHbNonSmoker: 2, // % (CDC)
  coHbSmoker: 9, // % (CDC)
} as const;

/** null = not assessed, so a missing value never counts for or against a toxidrome. */
type Tri = boolean | null;

const gt = (v: number | null, t: number): Tri => (v === null ? null : v > t);
const lt = (v: number | null, t: number): Tri => (v === null ? null : v < t);
const ge = (v: number | null, t: number): Tri => (v === null ? null : v >= t);

export interface Derived {
  c: CaseInput;
  has: (id: FindingId) => boolean;
  agent: (...ids: CaseInput["agents"]) => boolean;
  tachycardia: Tri;
  bradycardia: Tri;
  hypertension: Tri;
  hypotension: Tri;
  tachypnea: Tri;
  bradypnea: Tri;
  hyperthermia: Tri;
  hypothermia: Tri;
  lowSpo2: Tri;
  anionGap: number | null;
  agAcidosis: Tri;
  osmolalGap: number | null;
  osmolalGapHigh: Tri;
  qrsWide: Tri;
  qtcBazett: number | null;
  qtcFridericia: number | null;
  lactateHigh: Tri;
  metHbHigh: Tri;
  coHbHigh: Tri;
  salicylateMgDl: number | null;
  salicylateHigh: Tri;
}

export function derive(c: CaseInput): Derived {
  const { vitals: v, labs: l } = c;
  const ag =
    l.na !== null && l.cl !== null && l.hco3 !== null ? anionGap(l.na, l.cl, l.hco3) : null;
  const acidotic =
    l.hco3 === null && l.ph === null
      ? null
      : (l.hco3 !== null && l.hco3 < THRESHOLDS.acidosisHco3) ||
        (l.ph !== null && l.ph < THRESHOLDS.acidosisPh);
  const og =
    l.measuredOsm !== null && l.na !== null && l.glucose !== null && l.bun !== null
      ? osmolalGap({
          units: l.units,
          measuredOsm: l.measuredOsm,
          na: l.na,
          glucose: l.glucose,
          bun: l.bun,
          ethanol: l.ethanol,
        })
      : null;
  const q = c.ecg.qtMs !== null && v.hr !== null && v.hr > 0 ? qtc(c.ecg.qtMs, v.hr) : null;
  const sal =
    l.salicylate === null
      ? null
      : l.units === "si"
        ? l.salicylate * SALICYLATE_MGDL_PER_MMOL
        : l.salicylate;
  const smoker = Boolean(c.findings.smoker);
  return {
    c,
    has: (id) => Boolean(c.findings[id]),
    agent: (...ids) => ids.some((id) => c.agents.includes(id)),
    tachycardia: gt(v.hr, THRESHOLDS.tachycardia),
    bradycardia: lt(v.hr, THRESHOLDS.bradycardia),
    hypertension: ge(v.sbp, THRESHOLDS.hypertensionSbp),
    hypotension: lt(v.sbp, THRESHOLDS.hypotensionSbp),
    tachypnea: gt(v.rr, THRESHOLDS.tachypnea),
    bradypnea: lt(v.rr, THRESHOLDS.bradypnea),
    hyperthermia: gt(v.tempC, THRESHOLDS.hyperthermiaC),
    hypothermia: lt(v.tempC, THRESHOLDS.hypothermiaC),
    lowSpo2: lt(v.spo2, THRESHOLDS.lowSpo2),
    anionGap: ag ? ag.value : null,
    agAcidosis: ag === null || acidotic === null ? null : ag.elevated && acidotic,
    osmolalGap: og ? og.gap : null,
    osmolalGapHigh: og ? og.elevated : null,
    qrsWide: ge(c.ecg.qrsMs, THRESHOLDS.qrsWide),
    qtcBazett: q ? q.bazett : null,
    qtcFridericia: q ? q.fridericia : null,
    lactateHigh: ge(l.lactate, THRESHOLDS.lactateCyanide),
    metHbHigh: ge(l.metHbPct, THRESHOLDS.metHbCyanosis),
    coHbHigh:
      l.coHbPct === null
        ? null
        : l.coHbPct > (smoker ? THRESHOLDS.coHbSmoker : THRESHOLDS.coHbNonSmoker),
    salicylateMgDl: sal,
    salicylateHigh: gt(sal, THRESHOLDS.salicylateAboveTherapeutic),
  };
}
