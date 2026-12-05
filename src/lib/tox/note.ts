import { AGENT_LABELS } from "@/data/agents";
import { SOURCES, type SourceId } from "@/data/sources";
import { CLINICIAN_NOTICE, DATA_VERIFIED_ON, POISON_CENTER, SITE } from "@/lib/config/site";

import { cToF, round } from "./calculators";
import { STRENGTH_LABEL, type Assessment } from "./engine";
import { FINDING_LABELS } from "./labels";
import type { CaseInput } from "./types";

export type TempUnit = "F" | "C";

/** Plain-text case summary with citations, for pasting into a note. No identifiers. */
export function buildNote(c: CaseInput, a: Assessment, tempUnit: TempUnit = "F"): string {
  const lines: string[] = [];
  const cited = new Set<SourceId>();
  lines.push("AntidoteLens decision-support summary (synthetic or de-identified case data)");
  lines.push("");

  const v = c.vitals;
  const temp =
    v.tempC === null
      ? null
      : tempUnit === "F"
        ? `${round(cToF(v.tempC), 1)} °F`
        : `${round(v.tempC, 1)} °C`;
  const vitals = [
    v.hr !== null && `HR ${v.hr}`,
    v.sbp !== null && v.dbp !== null ? `BP ${v.sbp}/${v.dbp}` : v.sbp !== null && `SBP ${v.sbp}`,
    v.rr !== null && `RR ${v.rr}`,
    temp && `T ${temp}`,
    v.spo2 !== null && `SpO2 ${v.spo2}%`,
  ].filter(Boolean);
  lines.push(`Vitals: ${vitals.length ? vitals.join(", ") : "not entered"}`);
  const exam = [
    c.mental !== "unknown" && `mental status ${c.mental}`,
    c.pupils !== "unknown" && `pupils ${c.pupils}`,
    c.skin !== "unknown" && `skin ${c.skin}`,
    c.bowel !== "unknown" && `bowel sounds ${c.bowel}`,
    c.tone !== "unknown" && `tone ${c.tone}`,
    c.reflexes !== "unknown" && `reflexes ${c.reflexes}`,
    ...Object.entries(c.findings)
      .filter(([, on]) => on)
      .map(([id]) => FINDING_LABELS[id as keyof typeof FINDING_LABELS].toLowerCase()),
  ].filter(Boolean);
  lines.push(`Exam: ${exam.length ? exam.join("; ") : "not entered"}`);
  if (c.agents.length)
    lines.push(`Suspected agents: ${c.agents.map((id) => AGENT_LABELS[id]).join("; ")}`);
  const d = a.derived;
  const calc = [
    d.anionGap !== null && `anion gap ${round(d.anionGap, 1)}`,
    d.osmolalGap !== null && `osmolal gap ${round(d.osmolalGap, 1)}`,
    c.ecg.qrsMs !== null && `QRS ${c.ecg.qrsMs} ms`,
    d.qtcBazett !== null && `QTc Bazett ${round(d.qtcBazett)} ms`,
    d.qtcFridericia !== null && `QTc Fridericia ${round(d.qtcFridericia)} ms`,
  ].filter(Boolean);
  if (calc.length) {
    lines.push(`Calculated: ${calc.join(", ")}`);
    if (d.anionGap !== null) cited.add("krautAnionGap");
    if (d.osmolalGap !== null) cited.add("purssell");
    if (d.qtcBazett !== null) {
      cited.add("bazett");
      cited.add("fridericia");
    }
  }
  lines.push("");

  lines.push("Toxidrome ranking (deterministic score = supporting - conflicting finding weights):");
  const shown = a.ranked.filter((r) => r.strength !== "unsupported");
  if (shown.length === 0) lines.push("- No pattern supported by the findings entered.");
  shown.forEach((r, i) => {
    lines.push(
      `${i + 1}. ${r.name}: ${STRENGTH_LABEL[r.strength]} (score ${r.score} of ${r.maxScore})`,
    );
    if (r.supporting.length)
      lines.push(`   For: ${r.supporting.map((f) => f.label.toLowerCase()).join(", ")}`);
    if (r.against.length)
      lines.push(`   Against: ${r.against.map((f) => f.label.toLowerCase()).join(", ")}`);
    r.sources.forEach((s) => cited.add(s));
  });
  lines.push("");
  const h = a.hunter;
  lines.push(
    `Hunter serotonin toxicity criteria: ${
      h.met
        ? `met (${h.rulesMet.join("; ")})`
        : h.serotonergicAgent
          ? "not met with the findings entered"
          : "not applicable (no serotonergic agent recorded)"
    }`,
  );
  cited.add("hunter");

  if (a.antidotes.length) {
    lines.push("");
    lines.push("Antidote reference cards reviewed (label text quoted on screen; not an order):");
    for (const s of a.antidotes) {
      const an = s.antidote;
      const status =
        an.market?.status === "withdrawn"
          ? "withdrawn from the US market"
          : an.status === "label"
            ? "FDA label"
            : an.status === "mixed"
              ? "FDA label + off-label use"
              : "off-label, cited guidance";
      lines.push(`- ${an.name} (${status}). ${s.reasons.join("; ")}.`);
      if (an.label) lines.push(`  Label: ${an.label.title}. ${an.label.url}`);
      for (const o of an.offLabel) lines.push(`  Off-label source: ${o.citation} ${o.url}`);
    }
  }

  lines.push("");
  lines.push("Sources:");
  for (const id of cited) {
    const s = SOURCES[id];
    lines.push(`- ${s.source} ${s.section}. ${s.url}`);
  }
  lines.push("");
  lines.push(`Rules data verified on ${DATA_VERIFIED_ON}. ${SITE.url}`);
  lines.push(`${CLINICIAN_NOTICE}`);
  lines.push(`Poison Center (US): ${POISON_CENTER.display}. Consult a medical toxicologist.`);
  return lines.join("\n");
}
