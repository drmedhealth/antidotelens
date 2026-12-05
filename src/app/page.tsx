import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/features/home/Hero";
import { HowItWorks, SafetyBand } from "@/features/home/Sections";

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <HowItWorks />
      <SafetyBand />
    </PageShell>
  );
}
