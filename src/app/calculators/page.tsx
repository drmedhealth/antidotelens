import type { Metadata } from "next";

import { PageHeader, PageShell } from "@/components/layout/PageShell";
import { CalculatorsView } from "@/features/calculators/CalculatorsView";

export const metadata: Metadata = {
  title: "Toxicology calculators",
  description:
    "Anion gap, osmolal gap with ethanol, QTc (Bazett and Fridericia) and an acetaminophen single acute ingestion nomogram check, each with its source.",
  alternates: { canonical: "/calculators" },
};

export default function CalculatorsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Calculators"
        title="Toxicology calculators"
        lead="Each shows its formula and source. Numbers you type stay in this tab."
      />
      <CalculatorsView />
    </PageShell>
  );
}
