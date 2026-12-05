"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { NumberField } from "@/components/ui/NumberField";
import { Segmented, type SegmentOption } from "@/components/ui/Segmented";
import { AGENT_GROUPS, AGENT_LABELS } from "@/data/agents";
import { cToF, fToC, round } from "@/lib/tox/calculators";
import { FINDING_GROUPS, FINDING_LABELS } from "@/lib/tox/labels";
import type { CaseInput } from "@/lib/tox/types";
import { cn } from "@/lib/utils/cn";
import { useCaseStore } from "@/stores/caseStore";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="rounded-xl border border-line/40 bg-surface p-3 sm:p-4"
    >
      <h2 id={id} className="font-mono text-xs font-bold tracking-[0.14em] text-muted uppercase">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Chip({
  on,
  onToggle,
  children,
  testId,
}: {
  on: boolean;
  onToggle: () => void;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onToggle}
      data-testid={testId}
      className={cn("chip text-left", on && "chip-active")}
    >
      {on && <Check aria-hidden className="size-4 shrink-0" strokeWidth={3} />}
      {children}
    </button>
  );
}

type Key = "mental" | "pupils" | "skin" | "bowel" | "tone" | "reflexes";
const EXAM: { key: Key; label: string; options: SegmentOption<string>[] }[] = [
  {
    key: "mental",
    label: "Mental status",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "agitated", label: "Agitated" },
      { value: "delirium", label: "Delirium" },
      { value: "depressed", label: "Depressed" },
      { value: "coma", label: "Coma" },
    ],
  },
  {
    key: "pupils",
    label: "Pupils",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "miosis", label: "Miosis" },
      { value: "mydriasis", label: "Mydriasis" },
    ],
  },
  {
    key: "skin",
    label: "Skin",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "dry", label: "Dry" },
      { value: "diaphoretic", label: "Diaphoretic" },
    ],
  },
  {
    key: "bowel",
    label: "Bowel sounds",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "decreased", label: "Decreased" },
      { value: "increased", label: "Increased" },
    ],
  },
  {
    key: "tone",
    label: "Muscle tone",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "increased", label: "Rigid / hypertonic" },
    ],
  },
  {
    key: "reflexes",
    label: "Reflexes",
    options: [
      { value: "unknown", label: "Not assessed" },
      { value: "normal", label: "Normal" },
      { value: "hyperreflexia", label: "Hyperreflexia" },
      { value: "decreased", label: "Decreased" },
    ],
  },
];

export function CaseForm() {
  const c = useCaseStore((s) => s.c);
  const version = useCaseStore((s) => s.version);
  const tempUnit = useCaseStore((s) => s.tempUnit);
  const update = useCaseStore((s) => s.update);
  const toggleFinding = useCaseStore((s) => s.toggleFinding);
  const toggleAgent = useCaseStore((s) => s.toggleAgent);
  const setLabUnits = useCaseStore((s) => s.setLabUnits);
  const setTempUnit = useCaseStore((s) => s.setTempUnit);

  const si = c.labs.units === "si";
  const v = c.vitals;
  const setVital = (k: keyof CaseInput["vitals"]) => (n: number | null) =>
    update((d) => {
      d.vitals[k] = n;
    });
  const setLab = (k: Exclude<keyof CaseInput["labs"], "units">) => (n: number | null) =>
    update((d) => {
      d.labs[k] = n;
    });
  const tempShown =
    v.tempC === null ? null : tempUnit === "F" ? round(cToF(v.tempC), 1) : round(v.tempC, 1);

  return (
    <div className="space-y-3" data-testid="case-form">
      <Section id="vitals-title" title="Vital signs">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <NumberField
            key={`hr${version}`}
            variant="tile"
            label="HR"
            unit="/min"
            value={v.hr}
            onChange={setVital("hr")}
            min={0}
            max={350}
            testId="hr"
          />
          <div className="tile col-span-2 min-w-0">
            <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
              BP
            </p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              <NumberField
                key={`sbp${version}`}
                label="Systolic"
                value={v.sbp}
                onChange={setVital("sbp")}
                min={0}
                max={350}
                testId="sbp"
                inputClassName="min-w-[5ch] px-2 text-xl font-bold"
              />
              <NumberField
                key={`dbp${version}`}
                label="Diastolic"
                value={v.dbp}
                onChange={setVital("dbp")}
                min={0}
                max={250}
                testId="dbp"
                inputClassName="min-w-[5ch] px-2 text-xl font-bold"
              />
            </div>
          </div>
          <NumberField
            key={`rr${version}`}
            variant="tile"
            label="RR"
            unit="/min"
            value={v.rr}
            onChange={setVital("rr")}
            min={0}
            max={80}
            testId="rr"
          />
          <div className="tile min-w-0">
            <NumberField
              key={`t${version}`}
              label={`Temp °${tempUnit}`}
              unit={`°${tempUnit}`}
              value={tempShown}
              onChange={(n) =>
                update((d) => {
                  d.vitals.tempC = n === null ? null : tempUnit === "F" ? fToC(n) : n;
                })
              }
              min={tempUnit === "F" ? 77 : 25}
              max={tempUnit === "F" ? 113 : 45}
              testId="temp"
            />
            <Segmented
              label="Temperature unit"
              size="sm"
              className="mt-2"
              value={tempUnit}
              onChange={setTempUnit}
              options={[
                { value: "F", label: "°F" },
                { value: "C", label: "°C" },
              ]}
            />
          </div>
          <NumberField
            key={`spo2${version}`}
            variant="tile"
            label="SpO2"
            unit="%"
            value={v.spo2}
            onChange={setVital("spo2")}
            min={0}
            max={100}
            testId="spo2"
          />
        </div>
      </Section>

      <Section id="exam-title" title="Examination">
        <div className="space-y-3">
          {EXAM.map((row) => (
            <div key={row.key}>
              <p className="mb-1 text-sm font-bold">{row.label}</p>
              <Segmented
                label={row.label}
                size="sm"
                value={c[row.key]}
                onChange={(val) =>
                  update((d) => {
                    // The option lists above are exactly the union types for each key.
                    (d as unknown as Record<Key, string>)[row.key] = val;
                  })
                }
                options={row.options}
                testId={`exam-${row.key}`}
              />
            </div>
          ))}
        </div>
      </Section>

      <Section id="findings-title" title="Other findings (tap all present)">
        <div className="space-y-3">
          {FINDING_GROUPS.map((g) => (
            <div key={g.label}>
              <p className="mb-1 text-sm font-bold">{g.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {g.ids.map((id) => (
                  <Chip
                    key={id}
                    on={Boolean(c.findings[id])}
                    onToggle={() => toggleFinding(id)}
                    testId={`finding-${id}`}
                  >
                    {FINDING_LABELS[id]}
                  </Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="ecg-title" title="ECG and labs (if available)">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <NumberField
            key={`qrs${version}`}
            label="QRS"
            unit="ms"
            value={c.ecg.qrsMs}
            onChange={(n) => update((d) => void (d.ecg.qrsMs = n))}
            min={40}
            max={300}
            testId="qrs"
          />
          <NumberField
            key={`qt${version}`}
            label="QT (uncorrected)"
            unit="ms"
            value={c.ecg.qtMs}
            onChange={(n) => update((d) => void (d.ecg.qtMs = n))}
            min={150}
            max={800}
            testId="qt"
            hint="QTc uses the HR above"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold">Lab units</span>
          <Segmented
            label="Lab units"
            size="sm"
            value={c.labs.units}
            onChange={setLabUnits}
            options={[
              { value: "conventional", label: "mg/dL" },
              { value: "si", label: "mmol/L" },
            ]}
            testId="lab-units"
          />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          <NumberField
            key={`na${version}`}
            label="Na"
            unit="mmol/L"
            value={c.labs.na}
            onChange={setLab("na")}
            min={80}
            max={200}
            testId="na"
          />
          <NumberField
            key={`cl${version}`}
            label="Cl"
            unit="mmol/L"
            value={c.labs.cl}
            onChange={setLab("cl")}
            min={50}
            max={160}
            testId="cl"
          />
          <NumberField
            key={`hco3${version}`}
            label="HCO3"
            unit="mmol/L"
            value={c.labs.hco3}
            onChange={setLab("hco3")}
            min={1}
            max={60}
            testId="hco3"
          />
          <NumberField
            key={`ph${version}`}
            label="pH"
            value={c.labs.ph}
            onChange={setLab("ph")}
            min={6.5}
            max={8}
            testId="ph"
          />
          <NumberField
            key={`glu${version}`}
            label="Glucose"
            unit={si ? "mmol/L" : "mg/dL"}
            value={c.labs.glucose}
            onChange={setLab("glucose")}
            min={0}
            max={si ? 120 : 2000}
            testId="glucose"
          />
          <NumberField
            key={`bun${version}`}
            label={si ? "Urea" : "BUN"}
            unit={si ? "mmol/L" : "mg/dL"}
            value={c.labs.bun}
            onChange={setLab("bun")}
            min={0}
            max={si ? 100 : 300}
            testId="bun"
          />
          <NumberField
            key={`etoh${version}`}
            label="Ethanol"
            unit={si ? "mmol/L" : "mg/dL"}
            value={c.labs.ethanol}
            onChange={setLab("ethanol")}
            min={0}
            max={si ? 200 : 900}
            testId="ethanol"
          />
          <NumberField
            key={`osm${version}`}
            label="Measured osm"
            unit="mOsm/kg"
            value={c.labs.measuredOsm}
            onChange={setLab("measuredOsm")}
            min={200}
            max={500}
            testId="osm"
          />
          <NumberField
            key={`lac${version}`}
            label="Lactate"
            unit="mmol/L"
            value={c.labs.lactate}
            onChange={setLab("lactate")}
            min={0}
            max={40}
            testId="lactate"
          />
          <NumberField
            key={`met${version}`}
            label="MetHb"
            unit="%"
            value={c.labs.metHbPct}
            onChange={setLab("metHbPct")}
            min={0}
            max={100}
            testId="methb"
          />
          <NumberField
            key={`co${version}`}
            label="COHb"
            unit="%"
            value={c.labs.coHbPct}
            onChange={setLab("coHbPct")}
            min={0}
            max={100}
            testId="cohb"
          />
          <NumberField
            key={`sal${version}`}
            label="Salicylate"
            unit={si ? "mmol/L" : "mg/dL"}
            value={c.labs.salicylate}
            onChange={setLab("salicylate")}
            min={0}
            max={si ? 20 : 250}
            testId="salicylate"
          />
        </div>
      </Section>

      <Section id="agents-title" title="Suspected agent (optional)">
        <div className="space-y-3">
          {AGENT_GROUPS.map((g) => (
            <div key={g.label}>
              <p className="mb-1 text-sm font-bold">{g.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {g.ids.map((id) => (
                  <Chip
                    key={id}
                    on={c.agents.includes(id)}
                    onToggle={() => toggleAgent(id)}
                    testId={`agent-${id}`}
                  >
                    {AGENT_LABELS[id]}
                  </Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
