import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, PageShell } from "@/components/layout/PageShell";
import { ANTIDOTES } from "@/data/antidotes";
import { SOURCES } from "@/data/sources";
import { TOXIDROMES } from "@/data/toxidromes";
import { DATA_VERIFIED_ON, SITE } from "@/lib/config/site";
import { ANION_GAP_HIGH, OSMOLAL_GAP_HIGH } from "@/lib/tox/calculators";
import { THRESHOLDS } from "@/lib/tox/derive";
import { STRENGTH_RULES } from "@/lib/tox/engine";

export const metadata: Metadata = {
  title: "Coverage, sources and gaps",
  description:
    "What AntidoteLens covers, what it does not, every source with its verification date, the scoring conventions, and how to report a rules error.",
  alternates: { canonical: "/coverage" },
};

const NOT_COVERED = [
  "Corrected calcium: the commonly used 0.8 x albumin formula is a later modification of Payne 1973 and performs poorly in low albumin (Kenny 2021); measure ionized calcium instead. Not implemented.",
  "Pediatric-specific toxidrome thresholds: vital-sign cut-offs are adult conventions.",
  "Staggered, repeated supratherapeutic or unknown-time acetaminophen ingestion risk assessment (the nomogram does not apply; the app says so).",
  "Cyproheptadine dosing for serotonin toxicity: only secondary sources give a regimen, so the card shows no dose (consult the poison center).",
  "Extended-release acetaminophen: the app warns that a single nomogram point may underestimate risk and advises a repeat level, but does not model delayed absorption.",
  "Acetaminophen levels in µmol/L (enter mcg/mL, which equals mg/L).",
  "Hallucinogen, withdrawal (alcohol, sedative, opioid), serotonin-vs-NMS differentiation beyond the listed features, and many single-agent syndromes (lithium, valproate, beta-blocker or calcium channel blocker shock patterns, sulfonylurea hypoglycemia, isoniazid seizures).",
  "Glucagon dosing for beta-blocker poisoning from the 2023 AHA focused update (full text could not be fetched; the card cites a review instead).",
  "High-dose insulin for beta-blocker poisoning (only the calcium channel blocker consensus was verified).",
  "Calcium for beta-blocker poisoning, protamine for low-molecular-weight heparin, prolonged vitamin K for long-acting anticoagulant rodenticides, cyanide nitrite/thiosulfate kits, DuoDote/ATNAA combination auto-injectors, calcium chloride, edetate calcium disodium, Prussian blue, botulism antitoxin and antivenoms.",
  "Current product availability and shortages (for example physostigmine import, dimercaprol). Check your pharmacy.",
  "Dose calculation of any kind. Doses are only quoted from the label or the cited guidance.",
];

export default function CoveragePage() {
  const labelled = ANTIDOTES.filter((a) => a.status === "label").length;
  const mixed = ANTIDOTES.filter((a) => a.status === "mixed").length;
  const off = ANTIDOTES.filter((a) => a.status === "off-label").length;
  const features = TOXIDROMES.reduce((n, t) => n + t.features.length, 0);
  return (
    <PageShell>
      <PageHeader
        eyebrow="Coverage"
        title="What the rules cover, and what they do not"
        lead={`Rules data verified on ${DATA_VERIFIED_ON}. Every rule names its source, section and official link. Confirm anything that matters against the source, your poison center or a medical toxicologist.`}
      />
      <div className="container-page prose-page space-y-8 py-8">
        <section>
          <h2>Covered in v1.0.0</h2>
          <ul>
            <li>
              <strong>{TOXIDROMES.length} toxidrome patterns</strong> with {features} cited features:{" "}
              {TOXIDROMES.map((t) => t.name).join(", ")}.
            </li>
            <li>
              <strong>Hunter Serotonin Toxicity Criteria</strong> as a separate rule checklist (Dunkley
              2003).
            </li>
            <li>
              <strong>Calculators:</strong> anion gap, osmolal gap with an ethanol term (choice of
              divisor), QTc by Bazett and Fridericia, and an acetaminophen single acute ingestion
              nomogram check.
            </li>
            <li>
              <strong>{ANTIDOTES.length} antidote cards:</strong> {labelled} with the toxicology use
              in the FDA label, {mixed} with both labeled and off-label toxicology uses, and {off}{" "}
              off-label (guideline-supported) uses.
            </li>
          </ul>
        </section>

        <section>
          <h2>How the ranking is scored</h2>
          <p>
            Each pattern lists features from its cited source. A feature present adds its weight (1
            minor, 2 typical, 3 characteristic); a conflicting finding subtracts its weight; a
            finding not assessed counts for nothing. The weights are an AntidoteLens convention
            chosen to be transparent, not a validated clinical score.
          </p>
          <ul>
            <li>
              Strong match: score {STRENGTH_RULES.strong.minScore} or more with at least{" "}
              {STRENGTH_RULES.strong.minSupporting} supporting findings. Possible match: score{" "}
              {STRENGTH_RULES.possible.minScore} or more. Weak: above 0.
            </li>
            <li>
              Vital-sign conventions: tachycardia HR &gt; {THRESHOLDS.tachycardia}, bradycardia HR
              &lt; {THRESHOLDS.bradycardia}, hypertension SBP ≥ {THRESHOLDS.hypertensionSbp},
              hypotension SBP &lt; {THRESHOLDS.hypotensionSbp}, tachypnea RR &gt;{" "}
              {THRESHOLDS.tachypnea}, bradypnea RR &lt; {THRESHOLDS.bradypnea}, hypothermia &lt;{" "}
              {THRESHOLDS.hypothermiaC} °C, low SpO2 &lt; {THRESHOLDS.lowSpo2}%.
            </li>
            <li>
              Cut-offs taken from sources: temperature &gt; {THRESHOLDS.hyperthermiaC} °C (Hunter,
              Gurrera), QRS ≥ {THRESHOLDS.qrsWide} ms (Boehnert 1985), terminal R in aVR ≥ 3 mm
              (Liebelt 1995), lactate ≥ {THRESHOLDS.lactateCyanide} mmol/L (Baud 2002), MetHb ≥{" "}
              {THRESHOLDS.metHbCyanosis}% (ATSDR), salicylate above{" "}
              {THRESHOLDS.salicylateAboveTherapeutic} mg/dL (Sidlak 2025), COHb above{" "}
              {THRESHOLDS.coHbNonSmoker}% non-smoker or {THRESHOLDS.coHbSmoker}% smoker (CDC),
              osmolal gap above {OSMOLAL_GAP_HIGH} (Lynd 2008).
            </li>
            <li>
              Anion gap acidosis: anion gap above {ANION_GAP_HIGH} with HCO3 under{" "}
              {THRESHOLDS.acidosisHco3} or pH under {THRESHOLDS.acidosisPh} (AntidoteLens convention;
              reference ranges vary by laboratory).
            </li>
          </ul>
        </section>

        <section>
          <h2>Not covered (coverage gaps)</h2>
          <ul>
            {NOT_COVERED.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Antidote label versions</h2>
          <div className="not-prose overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-surface-2">
                <tr>
                  <th className="p-2">Antidote</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">FDA label used</th>
                  <th className="p-2">Verified</th>
                </tr>
              </thead>
              <tbody>
                {ANTIDOTES.map((a) => (
                  <tr key={a.id} className="border-t border-line/40 align-top">
                    <td className="p-2 font-bold">
                      <Link href={`/antidotes#${a.id}`}>{a.name}</Link>
                    </td>
                    <td className="p-2">{a.market ? "withdrawn (US)" : a.status}</td>
                    <td className="p-2">
                      {a.label ? (
                        <a href={a.label.url} target="_blank" rel="noreferrer">
                          {a.label.title}
                        </a>
                      ) : (
                        "none"
                      )}
                      {a.label && <span className="block text-xs text-muted">{a.label.labelDate}</span>}
                    </td>
                    <td className="num p-2">{a.verifiedOn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>All rule and calculator sources</h2>
          <ul>
            {Object.values(SOURCES).map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.source}
                </a>{" "}
                ({s.publisher}). Section used: {s.section}. Verified {s.verifiedOn}.
              </li>
            ))}
          </ul>
          <p>
            Published criteria (Hunter, Gurrera, the Rumack-Matthew nomogram) are cited by reference
            and summarised in our own words; no copyrighted figure is reproduced. AntidoteLens does
            not use Poisindex, Lexicomp, UpToDate, LITFL or Goldfrank&apos;s content.
          </p>
        </section>

        <section>
          <h2>Report a rules error</h2>
          <p>
            Found a wrong threshold, an outdated label or a missing caution? Open a{" "}
            <a href={`${SITE.repoUrl}/issues/new?template=rules_correction.yml`} target="_blank" rel="noreferrer">
              Rules correction
            </a>{" "}
            issue with the official source, the section and the date you checked it. Corrections
            without a citation cannot be merged.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
