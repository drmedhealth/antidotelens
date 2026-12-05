import { cn } from "@/lib/utils/cn";

/** One repeating P-QRS-T complex, tiled. Decorative only. */
const BEAT = "l18 0 l4 -4 l4 4 l8 0 l3 5 l5 -22 l5 26 l3 -9 l10 0 l6 -6 l6 6 l18 0";

function path(beats: number): string {
  return `M0 14 ${Array.from({ length: beats }, () => BEAT).join(" ")}`;
}

/**
 * A subtle monitor trace under the header and in the hero. The faint base line is static; a
 * brighter dash sweeps along it (CSS, transform-free, stilled under reduced motion).
 */
export function EcgTrace({ className, beats = 12 }: { className?: string; beats?: number }) {
  const d = path(beats);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${beats * 90} 30`}
      preserveAspectRatio="none"
      className={cn("block h-[14px] w-full", className)}
    >
      <path d={d} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        className="ecg-sweep"
      />
    </svg>
  );
}
