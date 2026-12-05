import type { Metadata } from "next";

import { PageHeader, PageShell } from "@/components/layout/PageShell";
import { CLINICIAN_NOTICE, POISON_CENTER, SITE } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms of use for AntidoteLens, open-source toxicology decision support for clinicians.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell>
      <PageHeader eyebrow="Terms" title="Terms of use" lead={CLINICIAN_NOTICE} />
      <div className="container-page py-10">
        <article className="prose-page">
          <h2>Who it is for</h2>
          <p>
            {SITE.name} is for licensed clinicians and trainees (emergency physicians, intensivists,
            toxicology and emergency medicine residents, pharmacists) using it for professional
            decision support. It is not for patients or the public. If you are not a clinician and
            someone may be poisoned, call {POISON_CENTER.display} (US) or emergency services.
          </p>

          <h2>What it does and does not do</h2>
          <ul>
            <li>
              It ranks toxidrome patterns from the findings you enter using fixed, published rules,
              runs calculators, and shows antidote reference cards that quote FDA labels and cite
              guidelines. It does not examine a patient, establish a diagnosis or order treatment.
            </li>
            <li>
              It is not a substitute for a poison center, a medical toxicologist or the current
              official label. Labels and guidance change; always confirm against the source shown.
            </li>
            <li>
              Off-label uses are marked as such. Where no dose could be verified from an official
              label or cited guideline, the card says &ldquo;See label / consult poison
              center&rdquo; rather than give a number.
            </li>
            <li>
              The optional AI explanation can be wrong. It never changes the ranking and is told
              never to give doses.
            </li>
          </ul>

          <h2>Your responsibilities</h2>
          <ul>
            <li>Enter no patient identifiers.</li>
            <li>
              Your use of an AI provider is governed by your agreement with that provider, including
              costs and whether your organisation permits sending clinical data to it.
            </li>
            <li>Clinical decisions, and their consequences, remain yours.</li>
          </ul>

          <h2>No affiliation</h2>
          <p>
            {SITE.name} is independent and is not affiliated with or endorsed by the FDA, CDC,
            ATSDR, HHS, NLM, HRSA, America&apos;s Poison Centers or any poison center.
          </p>

          <h2>Open source licence</h2>
          <p>
            The software is released under the MIT License and provided &ldquo;as is&rdquo;, without
            warranty of any kind. In no event shall the authors be liable for any claim, damages or
            other liability arising from its use. See the{" "}
            <a href={`${SITE.repoUrl}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
              LICENSE
            </a>{" "}
            file.
          </p>
          <p className="text-sm text-muted">Last updated 5 December 2026.</p>
        </article>
      </div>
    </PageShell>
  );
}
