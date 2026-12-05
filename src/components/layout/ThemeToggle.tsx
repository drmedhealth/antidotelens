"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { useIsClient } from "@/hooks/useIsClient";

const ORDER = ["system", "light", "dark"] as const;
type Mode = (typeof ORDER)[number];
const LABEL: Record<Mode, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

/**
 * Cycles system, light and dark. The choice (not clinical data) is kept by next-themes in
 * localStorage. The button names the current mode and what a click will switch to.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();
  const current: Mode = isClient && (theme === "light" || theme === "dark") ? theme : "system";
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length] ?? "system";
  const Icon = current === "dark" ? Moon : current === "light" ? Sun : Monitor;
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      data-testid="theme-toggle"
      data-mode={current}
      className="inline-flex size-10 items-center justify-center rounded-[10px] border border-line/60 bg-surface text-ink transition-colors duration-150 hover:border-primary hover:text-primary"
      aria-label={`${LABEL[current]}. Switch to ${LABEL[next].toLowerCase()}`}
      title={`${LABEL[current]} (click for ${LABEL[next].toLowerCase()})`}
    >
      <Icon aria-hidden className="size-[18px]" strokeWidth={2.5} />
    </button>
  );
}
