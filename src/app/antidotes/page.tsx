import type { Metadata } from "next";

import { PageHeader, PageShell } from "@/components/layout/PageShell";
import { AntidotesView } from "@/features/antidotes/AntidotesView";

export const metadata: Metadata = {
  title: "Antidote reference",
  description:
    "Core antidotes with indications, key cautions and label dosing quoted from the FDA label (with section and SPL set ID). Off-label uses are marked and cited.",
  alternates: { canonical: "/antidotes" },
};

export default function AntidotesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Antidote reference"
        title="Antidote reference cards"
        lead="Label dosing is quoted as written in the FDA label, with section and SPL set ID. Off-label uses are marked and cite their guideline. Where no official dose could be verified, the card says so instead of giving a number."
      />
      <AntidotesView />
    </PageShell>
  );
}
