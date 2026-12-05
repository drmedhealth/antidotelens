import { describe, expect, it } from "vitest";

import {
  anionGap,
  cToF,
  evaluateNomogram,
  fToC,
  osmolalGap,
  qtc,
  treatmentLine,
} from "./calculators";

describe("anion gap", () => {
  it("is Na - (Cl + HCO3)", () => {
    expect(anionGap(140, 100, 24).value).toBe(16);
    expect(anionGap(140, 100, 24).elevated).toBe(true);
    expect(anionGap(140, 104, 26).elevated).toBe(false);
  });
});

describe("osmolal gap", () => {
  it("uses 2Na + glucose/18 + BUN/2.8 + ethanol/3.7 in mg/dL by default", () => {
    const r = osmolalGap({
      units: "conventional",
      measuredOsm: 320,
      na: 140,
      glucose: 90,
      bun: 14,
      ethanol: 37,
    });
    expect(r.calculated).toBeCloseTo(280 + 5 + 5 + 10, 5);
    expect(r.gap).toBeCloseTo(20, 5);
    expect(r.elevated).toBe(true);
  });
  it("offers the molar ethanol divisor 4.6", () => {
    const r = osmolalGap({
      units: "conventional",
      measuredOsm: 300,
      na: 140,
      glucose: 0,
      bun: 0,
      ethanol: 46,
      ethanolFactor: "molar",
    });
    expect(r.ethanolTerm).toBeCloseTo(10, 5);
  });
  it("uses 2Na + glucose + urea + 1.25 x ethanol in mmol/L", () => {
    const r = osmolalGap({
      units: "si",
      measuredOsm: 300,
      na: 140,
      glucose: 5,
      bun: 5,
      ethanol: 8,
    });
    expect(r.calculated).toBeCloseTo(300, 5);
    expect(r.gap).toBeCloseTo(0, 5);
    expect(r.elevated).toBe(false);
  });
  it("treats a missing ethanol as zero and says so", () => {
    const r = osmolalGap({
      units: "si",
      measuredOsm: 300,
      na: 140,
      glucose: 5,
      bun: 5,
      ethanol: null,
    });
    expect(r.ethanolIncluded).toBe(false);
  });
});

describe("QTc", () => {
  it("equals QT at 60 bpm for both formulas", () => {
    const r = qtc(400, 60);
    expect(r.bazett).toBeCloseTo(400, 5);
    expect(r.fridericia).toBeCloseTo(400, 5);
  });
  it("Bazett corrects more than Fridericia at fast rates", () => {
    const r = qtc(360, 120);
    expect(r.bazett).toBeCloseTo(360 / Math.sqrt(0.5), 5);
    expect(r.fridericia).toBeCloseTo(360 / Math.cbrt(0.5), 5);
    expect(r.bazett).toBeGreaterThan(r.fridericia);
  });
});

describe("acetaminophen treatment line", () => {
  it("runs 150 at 4 h through 37.5 at 12 h (label) and halves every 4 h", () => {
    expect(treatmentLine(4)).toBeCloseTo(150, 5);
    expect(treatmentLine(8)).toBeCloseTo(75, 5);
    expect(treatmentLine(12)).toBeCloseTo(37.5, 5);
    expect(treatmentLine(24)).toBeCloseTo(4.6875, 4);
  });
  it("classifies at-or-above and below", () => {
    expect(
      evaluateNomogram({
        hours: 4,
        level: 150,
        timeUnknown: false,
        staggered: false,
        extendedRelease: false,
      }).status,
    ).toBe("above");
    expect(
      evaluateNomogram({
        hours: 8,
        level: 60,
        timeUnknown: false,
        staggered: false,
        extendedRelease: false,
      }).status,
    ).toBe("below");
  });
  it("refuses unknown time, staggered ingestion, and > 24 h", () => {
    const base = {
      hours: 6,
      level: 100,
      timeUnknown: false,
      staggered: false,
      extendedRelease: false,
    };
    expect(evaluateNomogram({ ...base, timeUnknown: true }).status).toBe("not-applicable");
    expect(evaluateNomogram({ ...base, staggered: true }).status).toBe("not-applicable");
    expect(evaluateNomogram({ ...base, hours: 26 }).status).toBe("not-applicable");
  });
  it("will not plot before 4 h", () => {
    const r = evaluateNomogram({
      hours: 2,
      level: 200,
      timeUnknown: false,
      staggered: false,
      extendedRelease: false,
    });
    expect(r.status).toBe("too-early");
    expect(r.threshold).toBeNull();
  });
  it("adds the extended-release repeat-level caveat", () => {
    const r = evaluateNomogram({
      hours: 4,
      level: 100,
      timeUnknown: false,
      staggered: false,
      extendedRelease: true,
    });
    expect(r.status).toBe("below");
    const text = r.reasons.join(" ");
    expect(text).toMatch(/8 to 10 h/);
    expect(text).toMatch(/single nomogram point may underestimate risk/);
    expect(text).toMatch(/Poison Center/);
  });
  it("is incomplete without both values", () => {
    expect(
      evaluateNomogram({
        hours: null,
        level: 100,
        timeUnknown: false,
        staggered: false,
        extendedRelease: false,
      }).status,
    ).toBe("incomplete");
  });
});

describe("temperature", () => {
  it("converts both ways", () => {
    expect(fToC(98.6)).toBeCloseTo(37, 5);
    expect(cToF(38)).toBeCloseTo(100.4, 5);
  });
});
