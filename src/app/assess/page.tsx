import type { Metadata } from "next";

import { PageShell } from "@/components/layout/PageShell";
import { AssessView } from "@/features/assess/AssessView";

export const metadata: Metadata = {
  title: "Assess a suspected poisoning",
  description:
    "Enter vital signs and exam findings to rank matching toxidromes with the findings for and against each, with sources.",
  alternates: { canonical: "/assess" },
};

export default function AssessPage() {
  return (
    <PageShell>
      <h1 className="sr-only">Assess a suspected poisoning</h1>
      <AssessView />
    </PageShell>
  );
}
