import { BRAND } from "@/lib/config/site";

/**
 * The AntidoteLens mark: a small ball-and-stick molecule under a lens ring. Part of the owner's
 * "Lens" family, in AntidoteLens's own tox-lab palette (ink, antidote green, lime, coral).
 */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="11" fill="rgb(var(--c-navy-deep))" />
      <circle cx="18" cy="18" r="11" fill="none" stroke="rgb(var(--c-sun))" strokeWidth="3" />
      <path d="M13 21 L18 14 L23 20" fill="none" stroke="#ffffff" strokeWidth="2" />
      <circle cx="13" cy="21" r="3" fill="rgb(var(--c-brand))" />
      <circle cx="18" cy="14" r="3.2" fill="rgb(var(--c-pop))" />
      <circle cx="23" cy="20" r="2.6" fill="rgb(var(--c-brand))" />
      <rect
        x="26.5"
        y="27"
        width="4"
        height="9"
        rx="2"
        transform="rotate(-45 28.5 31.5)"
        fill="rgb(var(--c-pop))"
      />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      {!compact && (
        <span className="font-display text-[19px] font-extrabold tracking-[-0.03em] text-ink">
          Antidote<span className="text-primary">Lens</span>
          <span className="sr-only"> ({BRAND.tagline})</span>
        </span>
      )}
    </span>
  );
}
