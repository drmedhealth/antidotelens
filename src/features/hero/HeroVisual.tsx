"use client";

import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

import { useSettingsStore } from "@/stores/settingsStore";

import { StaticMolecule } from "./StaticMolecule";

// three.js stays out of the first-load bundle; the 2D molecule shows until it arrives.
const MoleculeScene = dynamic(() => import("./MoleculeScene"), {
  ssr: false,
  loading: () => <StaticMolecule />,
});

let webglCache: boolean | null = null;
function hasWebGL(): boolean {
  if (webglCache !== null) return webglCache;
  try {
    const canvas = document.createElement("canvas");
    webglCache = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    webglCache = false;
  }
  return webglCache;
}
const noop = () => () => {};

/** Decorative hero art. Reduced motion shows a still frame; no WebGL or "off" shows 2D. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const quality = useSettingsStore((s) => s.sceneQuality);
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const use3d = webgl && quality !== "off";
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]" aria-hidden="true">
      {use3d ? <MoleculeScene animate={!reduce} /> : <StaticMolecule />}
    </div>
  );
}
