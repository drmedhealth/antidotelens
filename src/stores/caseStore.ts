import { create } from "zustand";

import { getSample } from "@/data/samples";
import type { AgentId } from "@/data/schema";
import type { TempUnit } from "@/lib/tox/note";
import { emptyCase, type CaseInput, type FindingId, type LabUnits } from "@/lib/tox/types";

/**
 * The case being assessed. Tab memory only: never persisted, never sent anywhere unless the
 * clinician asks for the optional AI explanation. Survives client-side navigation (for a look
 * at an antidote card) and is gone when the tab closes.
 */
export interface CaseState {
  c: CaseInput;
  /** Bumped when the whole case is replaced, so number fields re-read their values. */
  version: number;
  tempUnit: TempUnit;
  sampleId: string | null;
  update: (fn: (draft: CaseInput) => void) => void;
  toggleFinding: (id: FindingId) => void;
  toggleAgent: (id: AgentId) => void;
  setLabUnits: (units: LabUnits) => void;
  setTempUnit: (unit: TempUnit) => void;
  loadSample: (id: string) => void;
  reset: () => void;
}

function clone(c: CaseInput): CaseInput {
  return structuredClone(c);
}

export const useCaseStore = create<CaseState>()((set) => ({
  c: emptyCase(),
  version: 0,
  tempUnit: "F",
  sampleId: null,
  update: (fn) =>
    set((s) => {
      const next = clone(s.c);
      fn(next);
      return { c: next };
    }),
  toggleFinding: (id) =>
    set((s) => {
      const next = clone(s.c);
      next.findings[id] = !next.findings[id];
      return { c: next };
    }),
  toggleAgent: (id) =>
    set((s) => {
      const next = clone(s.c);
      next.agents = next.agents.includes(id)
        ? next.agents.filter((a) => a !== id)
        : [...next.agents, id];
      return { c: next };
    }),
  // Switching units clears entered lab values: silently reinterpreting 90 mg/dL as 90 mmol/L
  // would be dangerous.
  setLabUnits: (units) =>
    set((s) => {
      if (s.c.labs.units === units) return {};
      const next = clone(s.c);
      next.labs = {
        ...emptyCase().labs,
        units,
        ph: s.c.labs.ph,
        na: s.c.labs.na,
        cl: s.c.labs.cl,
        hco3: s.c.labs.hco3,
        measuredOsm: s.c.labs.measuredOsm,
        lactate: s.c.labs.lactate,
        metHbPct: s.c.labs.metHbPct,
        coHbPct: s.c.labs.coHbPct,
      };
      return { c: next, version: s.version + 1 };
    }),
  setTempUnit: (unit) => set((s) => ({ tempUnit: unit, version: s.version + 1 })),
  loadSample: (id) => {
    const sample = getSample(id);
    if (!sample) return;
    set((s) => ({ c: sample.build(), version: s.version + 1, sampleId: id }));
  },
  reset: () => set((s) => ({ c: emptyCase(), version: s.version + 1, sampleId: null })),
}));
