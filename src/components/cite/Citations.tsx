import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { SOURCES, type SourceId } from "@/data/sources";
import { DATA_VERIFIED_ON } from "@/lib/config/site";
import { cn } from "@/lib/utils/cn";

/** Source + section + link for each cited rule, always next to the result it supports. */
export function Citations({
  ids,
  className,
  title = "Sources",
}: {
  ids: readonly SourceId[];
  className?: string;
  title?: string;
}) {
  const unique = [...new Set(ids)];
  if (unique.length === 0) return null;
  return (
    <div className={cn("text-[13px] leading-snug", className)} data-testid="citations">
      <p className="font-mono text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
        {title}
      </p>
      <ul className="mt-1 space-y-1">
        {unique.map((id) => {
          const s = SOURCES[id];
          return (
            <li key={id}>
              <a href={s.url} target="_blank" rel="noreferrer" className="font-bold">
                {s.source}
                <ExternalLink aria-hidden className="ml-1 inline size-3" strokeWidth={2.5} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span className="text-muted"> · {s.section}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** "Rules data verified on <date>" with a link to confirm against the official source. */
export function VerifiedStamp({
  href,
  label = "official source",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <p className="num text-xs text-muted" data-testid="verified-stamp">
      Rules data verified on {DATA_VERIFIED_ON}.{" "}
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">
          Confirm against the {label}
        </a>
      ) : (
        <Link href="/coverage">See coverage and sources</Link>
      )}
      .
    </p>
  );
}
