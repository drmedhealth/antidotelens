import Link from "next/link";

import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="container-page flex flex-col items-center py-20 text-center">
        <p className="num text-7xl font-bold text-primary">404</p>
        <h1 className="mt-4 text-3xl">Page not found</h1>
        <p className="mt-2 max-w-md text-muted">It may have moved, or the link has a typo.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/assess" className="btn-primary">
            Start an assessment
          </Link>
          <Link href="/antidotes" className="btn-outline">
            Antidote cards
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
