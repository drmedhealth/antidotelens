"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { Citations, VerifiedStamp } from "@/components/cite/Citations";
import { NumberField } from "@/components/ui/NumberField";
import { Segmented } from "@/components/ui/Segmented";
import { SOURCES, type SourceId } from "@/data/sources";
import {
  ANION_GAP_HIGH,
  NOMOGRAM_END_H,
  NOMOGRAM_START_H,
  OSMOLAL_GAP_HIGH,
  anionGap,
  evaluateNomogram,
  osmolalGap,
  qtc,
  round,
  treatmentLine,
  type EthanolFactor,
} from "@/lib/tox/calculators";
import type { LabUnits } from "@/lib/tox/types";
import { cn } from "@/lib/utils/cn";

function Card({
  id,
  title,
  formula,
  sources,
  children,
  edge = "border-primary",
}: {
  id: string;
  title: string;
  formula: string;
  sources: SourceId[];
  children: ReactNode;
  edge?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "edge rounded-xl border-y border-r border-y-line/40 border-r-line/40 bg-surface p-4",
        edge,
      )}
      data-testid={`calc-${id}`}
    >
      <h2 id={`${id}-title`} className="text-2xl">
        {title}
      </h2>
      <p className="num mt-1 rounded-md bg-surface-2 px-2 py-1 text-sm">{formula}</p>
      <div className="mt-3">{children}</div>
      <Citations className="mt-3" ids={sources} />
    </section>
  );
}

function Result({
  label,
  value,
  unit,
  note,
}: {
  label: string;
  value: string;
  unit?: string;
  note?: ReactNode;
}) {
  return (
    <div className="mt-3 rounded-lg bg-surface-2 p-3" aria-live="polite">
      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {label}
      </p>
      <p className="num text-4xl font-bold">
        {value}
        {unit && <span className="ml-1 text-base text-muted">{unit}</span>}
      </p>
      {note && <p className="mt-1 text-sm font-bold">{note}</p>}
    </div>
  );
}

function AnionGapCard() {
  const [na, setNa] = useState<number | null>(null);
  const [cl, setCl] = useState<number | null>(null);
  const [hco3, setHco3] = useState<number | null>(null);
  const r = na !== null && cl !== null && hco3 !== null ? anionGap(na, cl, hco3) : null;
  return (
    <Card
      id="anion-gap"
      title="Anion gap"
      formula="AG = Na - (Cl + HCO3)   [mmol/L]"
      sources={["krautAnionGap"]}
    >
      <div className="grid grid-cols-3 gap-2">
        <NumberField
          label="Na"
          unit="mmol/L"
          value={na}
          onChange={setNa}
          min={80}
          max={200}
          testId="ag-na"
        />
        <NumberField
          label="Cl"
          unit="mmol/L"
          value={cl}
          onChange={setCl}
          min={50}
          max={160}
          testId="ag-cl"
        />
        <NumberField
          label="HCO3"
          unit="mmol/L"
          value={hco3}
          onChange={setHco3}
          min={1}
          max={60}
          testId="ag-hco3"
        />
      </div>
      {r && (
        <Result
          label="Anion gap"
          value={String(round(r.value, 1))}
          unit="mmol/L"
          note={
            r.elevated
              ? `Above ${ANION_GAP_HIGH} (AntidoteLens flag). The normal range varies by lab method.`
              : `Not above ${ANION_GAP_HIGH}. The normal range varies by lab method.`
          }
        />
      )}
    </Card>
  );
}

function OsmolalGapCard() {
  const [units, setUnits] = useState<LabUnits>("conventional");
  const [factor, setFactor] = useState<EthanolFactor>("purssell");
  const [v, setV] = useState({
    osm: null as number | null,
    na: null as number | null,
    glu: null as number | null,
    bun: null as number | null,
    etoh: null as number | null,
  });
  const si = units === "si";
  const r =
    v.osm !== null && v.na !== null && v.glu !== null && v.bun !== null
      ? osmolalGap({
          units,
          measuredOsm: v.osm,
          na: v.na,
          glucose: v.glu,
          bun: v.bun,
          ethanol: v.etoh,
          ethanolFactor: factor,
        })
      : null;
  const set = (k: keyof typeof v) => (n: number | null) => setV((s) => ({ ...s, [k]: n }));
  return (
    <Card
      id="osmolal-gap"
      title="Osmolal gap (with ethanol)"
      formula={
        si
          ? `Calc = 2 Na + glucose + urea + ${factor === "purssell" ? "1.25" : "1.0"} x ethanol   [mmol/L]`
          : `Calc = 2 Na + glucose/18 + BUN/2.8 + ethanol/${factor === "purssell" ? "3.7" : "4.6"}   [mg/dL]`
      }
      sources={
        si
          ? ["choyOsmolal", "purssell", "nguyenEthanol", "lyndOsmolal"]
          : ["purssell", "nguyenEthanol", "lyndOsmolal"]
      }
    >
      <div className="flex flex-wrap gap-2">
        <Segmented
          label="Units"
          size="sm"
          value={units}
          onChange={(u) => {
            setUnits(u);
            setV((s) => ({ ...s, glu: null, bun: null, etoh: null }));
          }}
          options={[
            { value: "conventional", label: "mg/dL" },
            { value: "si", label: "mmol/L" },
          ]}
        />
        <Segmented
          label="Ethanol factor"
          size="sm"
          value={factor}
          onChange={setFactor}
          options={[
            { value: "purssell", label: si ? "x 1.25 (Purssell)" : "/ 3.7 (Purssell)" },
            { value: "molar", label: si ? "x 1.0 (molar)" : "/ 4.6 (molar)" },
          ]}
        />
      </div>
      <div key={units} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <NumberField
          label="Measured osm"
          unit="mOsm/kg"
          value={v.osm}
          onChange={set("osm")}
          min={200}
          max={500}
          testId="og-osm"
        />
        <NumberField
          label="Na"
          unit="mmol/L"
          value={v.na}
          onChange={set("na")}
          min={80}
          max={200}
          testId="og-na"
        />
        <NumberField
          label="Glucose"
          unit={si ? "mmol/L" : "mg/dL"}
          value={v.glu}
          onChange={set("glu")}
          min={0}
          testId="og-glu"
        />
        <NumberField
          label={si ? "Urea" : "BUN"}
          unit={si ? "mmol/L" : "mg/dL"}
          value={v.bun}
          onChange={set("bun")}
          min={0}
          testId="og-bun"
        />
        <NumberField
          label="Ethanol"
          unit={si ? "mmol/L" : "mg/dL"}
          value={v.etoh}
          onChange={set("etoh")}
          min={0}
          testId="og-etoh"
          hint="Leave blank if none or unknown"
        />
      </div>
      {r && (
        <Result
          label="Osmolal gap"
          value={String(round(r.gap, 1))}
          note={
            <>
              Calculated osmolality {round(r.calculated, 1)} (ethanol term {round(r.ethanolTerm, 1)}
              {r.ethanolIncluded ? "" : ", no ethanol entered"}).{" "}
              {r.elevated ? `Above ${OSMOLAL_GAP_HIGH}` : `Not above ${OSMOLAL_GAP_HIGH}`} (Lynd
              2008 screening threshold). A normal gap does not exclude a toxic alcohol late after
              ingestion.
            </>
          }
        />
      )}
    </Card>
  );
}

function QtcCard() {
  const [qt, setQt] = useState<number | null>(null);
  const [hr, setHr] = useState<number | null>(null);
  const r = qt !== null && hr !== null && hr > 0 ? qtc(qt, hr) : null;
  return (
    <Card
      id="qtc"
      title="QTc (Bazett and Fridericia)"
      formula="RR = 60/HR s;  Bazett = QT/RR^(1/2);  Fridericia = QT/RR^(1/3)"
      sources={["bazett", "fridericia", "vandenberk"]}
    >
      <div className="grid grid-cols-2 gap-2">
        <NumberField
          label="QT"
          unit="ms"
          value={qt}
          onChange={setQt}
          min={150}
          max={800}
          testId="qtc-qt"
        />
        <NumberField
          label="Heart rate"
          unit="/min"
          value={hr}
          onChange={setHr}
          min={20}
          max={300}
          testId="qtc-hr"
        />
      </div>
      {r && (
        <div className="grid grid-cols-2 gap-2">
          <Result label="Bazett" value={String(round(r.bazett))} unit="ms" />
          <Result label="Fridericia" value={String(round(r.fridericia))} unit="ms" />
        </div>
      )}
      <p className="mt-2 text-sm text-muted">
        Bazett over-corrects at fast heart rates; Vandenberk 2016 found Fridericia (and Framingham)
        corrected better for QT monitoring.
      </p>
    </Card>
  );
}

/** Log-scale plot of the 150 treatment line drawn from its equation (not a copied figure). */
function NomogramPlot({ hours, level }: { hours: number | null; level: number | null }) {
  const W = 320;
  const H = 220;
  const pad = { l: 40, r: 10, t: 10, b: 28 };
  const yMin = 1;
  const yMax = 1000;
  const x = (h: number) => pad.l + ((h - 0) / 28) * (W - pad.l - pad.r);
  const y = (v: number) => {
    const t =
      (Math.log10(Math.max(v, yMin)) - Math.log10(yMin)) / (Math.log10(yMax) - Math.log10(yMin));
    return H - pad.b - t * (H - pad.t - pad.b);
  };
  const pts: string[] = [];
  for (let h = NOMOGRAM_START_H; h <= NOMOGRAM_END_H; h += 0.5)
    pts.push(`${x(h).toFixed(1)},${y(treatmentLine(h)).toFixed(1)}`);
  const plotted =
    hours !== null &&
    level !== null &&
    hours >= NOMOGRAM_START_H &&
    hours <= NOMOGRAM_END_H &&
    level > 0;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="mt-3 w-full max-w-md rounded-lg bg-surface-2"
      role="img"
      aria-label="Treatment line from 150 mcg/mL at 4 hours, halving every 4 hours to 24 hours, on a log scale."
    >
      {[1, 10, 100, 1000].map((v) => (
        <g key={v}>
          <line
            x1={pad.l}
            x2={W - pad.r}
            y1={y(v)}
            y2={y(v)}
            stroke="rgb(var(--c-line))"
            strokeOpacity="0.5"
          />
          <text
            x={pad.l - 4}
            y={y(v) + 4}
            textAnchor="end"
            fontSize="10"
            fill="rgb(var(--c-muted))"
            className="num"
          >
            {v}
          </text>
        </g>
      ))}
      {[0, 4, 8, 12, 16, 20, 24, 28].map((h) => (
        <text
          key={h}
          x={x(h)}
          y={H - 10}
          textAnchor="middle"
          fontSize="10"
          fill="rgb(var(--c-muted))"
          className="num"
        >
          {h}
        </text>
      ))}
      <text x={W - pad.r} y={H - 0} textAnchor="end" fontSize="9" fill="rgb(var(--c-muted))">
        hours after ingestion
      </text>
      <polyline points={pts.join(" ")} fill="none" stroke="rgb(var(--c-pop))" strokeWidth="3" />
      <text
        x={x(NOMOGRAM_START_H) + 4}
        y={y(150) - 6}
        fontSize="10"
        fontWeight="700"
        fill="rgb(var(--c-ink))"
      >
        150 treatment line
      </text>
      {plotted && (
        <circle
          cx={x(hours)}
          cy={y(level)}
          r="6"
          fill="rgb(var(--c-primary))"
          stroke="rgb(var(--c-surface))"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

function NomogramCard() {
  const [hours, setHours] = useState<number | null>(null);
  const [level, setLevel] = useState<number | null>(null);
  const [flags, setFlags] = useState({
    timeUnknown: false,
    staggered: false,
    extendedRelease: false,
  });
  const r = evaluateNomogram({ hours, level, ...flags });
  const toggle = (k: keyof typeof flags) => setFlags((f) => ({ ...f, [k]: !f[k] }));
  const label = SOURCES.acetadoteLabel;
  return (
    <Card
      id="acetaminophen"
      title="Acetaminophen: single acute ingestion nomogram check"
      formula="Treatment line(t) = 150 x 0.5^((t - 4)/4) mcg/mL, for 4 h <= t <= 24 h"
      sources={["acetadoteLabel", "acetylcysteineGenericLabel", "dart2023", "rumackMatthew"]}
      edge="border-pop"
    >
      <div className="rounded-lg border-l-4 border-danger bg-danger-soft p-3 text-sm" role="note">
        <p className="font-bold">
          Use only for a single acute ingestion with a known time, level drawn 4 to 24 h after it.
        </p>
        <p>
          Not for unknown time of ingestion, staggered or repeated supratherapeutic ingestion, or
          after 24 h. With extended-release products a single point may underestimate risk: repeat
          the level and consult the poison center. The label notes risk may be underestimated with
          chronic alcohol use, malnutrition or CYP2E1 inducers.
        </p>
      </div>
      <fieldset className="mt-3">
        <legend className="text-sm font-bold">Does any limit apply?</legend>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {(
            [
              ["timeUnknown", "Time of ingestion unknown"],
              ["staggered", "Staggered / repeated ingestion"],
              ["extendedRelease", "Extended-release product"],
            ] as const
          ).map(([k, text]) => (
            <button
              key={k}
              type="button"
              aria-pressed={flags[k]}
              onClick={() => toggle(k)}
              className={cn("chip", flags[k] && "chip-active")}
              data-testid={`apap-${k}`}
            >
              {text}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <NumberField
          label="Hours since ingestion"
          unit="h"
          value={hours}
          onChange={setHours}
          min={0}
          max={48}
          testId="apap-hours"
        />
        <NumberField
          label="APAP level"
          unit="mcg/mL"
          value={level}
          onChange={setLevel}
          min={0}
          max={2000}
          testId="apap-level"
          hint="mcg/mL = mg/L"
        />
      </div>
      <div aria-live="polite" data-testid="apap-result">
        {r.status === "above" && r.threshold !== null && (
          <Result
            label="Result"
            value={`${round(level ?? 0)} ≥ ${round(r.threshold, 1)}`}
            unit="mcg/mL"
            note="At or above the treatment line. The Acetadote label (2.2) directs a loading dose for levels at or above the line. Check the acetylcysteine card and call your poison center."
          />
        )}
        {r.status === "below" && r.threshold !== null && (
          <Result
            label="Result"
            value={`${round(level ?? 0)} < ${round(r.threshold, 1)}`}
            unit="mcg/mL"
            note="Below the treatment line. The label (2.2) says not to give acetylcysteine for a level below the line when the time is known and the level was drawn after 4 h; clinical judgement and poison center advice still apply."
          />
        )}
        {(r.status === "not-applicable" || r.status === "too-early" || r.reasons.length > 0) && (
          <ul className="mt-3 space-y-1 rounded-lg bg-warn-soft p-3 text-sm font-bold">
            {r.status === "not-applicable" && <li>The nomogram does not apply.</li>}
            {r.reasons.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </div>
      <NomogramPlot hours={hours} level={level} />
      <p className="mt-2 text-xs text-muted">
        Line drawn from its equation: 150 mcg/mL at 4 h through 37.5 mcg/mL at 12 h, as stated in
        the FDA acetylcysteine label, ending at 24 h as in the{" "}
        <a href={label.url} target="_blank" rel="noreferrer">
          Acetadote label
        </a>{" "}
        Figure 1. The published nomogram figure is not reproduced.
      </p>
    </Card>
  );
}

export function CalculatorsView() {
  return (
    <div className="container-page space-y-4 py-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <AnionGapCard />
        <QtcCard />
      </div>
      <OsmolalGapCard />
      <NomogramCard />
      <VerifiedStamp />
    </div>
  );
}
