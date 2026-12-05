import { ArrowRight, KeyRound } from "lucide-react";
import Link from "next/link";

/** Shown when the active provider has no key. Everything else in the app works without one. */
export function KeyNeededCard() {
  return (
    <div
      role="note"
      aria-labelledby="key-needed-title"
      data-testid="key-needed"
      className="edge rounded-xl border-sun bg-sun-soft p-4 text-ink"
    >
      <h3 id="key-needed-title" className="flex items-center gap-2 text-lg">
        <KeyRound aria-hidden className="size-5" strokeWidth={2.5} /> Optional: add an AI key
      </h3>
      <p className="mt-1 text-sm leading-relaxed">
        The explanation is optional. Ranking, calculators and antidote cards all work without a key.
        Keys are encrypted on this device and sent only to the provider you pick.
      </p>
      <Link href="/settings" className="btn-primary mt-3 btn-sm" data-testid="add-key">
        Add key in Settings <ArrowRight aria-hidden className="size-4" />
      </Link>
    </div>
  );
}
