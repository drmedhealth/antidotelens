"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/utils/cn";

/**
 * Numeric input that keeps the clinician's own text while typing ("37." stays "37.") and
 * reports a number or null. Out-of-range values are flagged but never silently changed.
 * Remount it (via `key`) to load a new value from outside.
 */
export function NumberField({
  label,
  unit,
  value,
  onChange,
  min,
  max,
  step = "any",
  variant = "field",
  testId,
  hint,
  inputClassName,
}: {
  label: string;
  unit?: string;
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number | "any";
  variant?: "tile" | "field";
  testId?: string;
  hint?: string;
  /** Extra classes for the input, e.g. a minimum width so 3-digit values are never clipped. */
  inputClassName?: string;
}) {
  const id = useId();
  const [text, setText] = useState(value === null ? "" : String(value));
  const n = text.trim() === "" ? null : Number(text);
  const invalid =
    n !== null &&
    (!Number.isFinite(n) || (min !== undefined && n < min) || (max !== undefined && n > max));

  const tile = variant === "tile";
  return (
    <div className={cn(tile ? "tile" : "", "min-w-0")}>
      <label
        htmlFor={id}
        className={cn(
          "block font-bold",
          tile ? "font-mono text-[11px] tracking-[0.12em] text-muted uppercase" : "label",
        )}
      >
        {label}
      </label>
      <div className="flex items-baseline gap-1.5">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          value={text}
          data-testid={testId}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid || hint ? `${id}-msg` : undefined}
          onChange={(e) => {
            setText(e.target.value);
            const raw = e.target.value.trim();
            const next = raw === "" ? null : Number(raw);
            onChange(next !== null && Number.isFinite(next) ? next : null);
          }}
          className={cn(
            "num w-full min-w-0 rounded-lg border bg-surface text-ink focus:ring-3 focus:ring-primary/25 focus:outline-none",
            invalid ? "border-danger" : "border-line/60 focus:border-primary",
            tile ? "mt-1 px-2 py-1 text-[28px] leading-none font-bold" : "px-3 py-2 text-base",
            inputClassName,
          )}
        />
        {unit && <span className="num shrink-0 text-sm font-bold text-muted">{unit}</span>}
      </div>
      {(invalid || hint) && (
        <p
          id={`${id}-msg`}
          className={cn("mt-1 text-xs", invalid ? "font-bold text-danger" : "text-muted")}
        >
          {invalid
            ? `Check value${min !== undefined && max !== undefined ? ` (${min} to ${max})` : ""}`
            : hint}
        </p>
      )}
    </div>
  );
}
