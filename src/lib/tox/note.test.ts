import { describe, expect, it } from "vitest";

import { getSample } from "@/data/samples";

import { assess } from "./engine";
import { buildNote } from "./note";
import { emptyCase } from "./types";

describe("copy as note", () => {
  it("summarises the ranking with citations, the verification date and the poison center", () => {
    const c = getSample("opioid")?.build() ?? emptyCase();
    const note = buildNote(c, assess(c), "F");
    expect(note).toMatch(/1\. Opioid: Strong match/);
    expect(note).toMatch(/CHEMM Toxidrome Card: Opioid/);
    expect(note).toMatch(/https:\/\//);
    expect(note).toMatch(/Rules data verified on \d{4}-\d{2}-\d{2}/);
    expect(note).toMatch(/1-800-222-1222/);
    expect(note).toMatch(/Naloxone hydrochloride \(FDA label\)/);
    expect(note).toMatch(/T 96\.4 °F/);
  });

  it("reports temperature in °C when chosen", () => {
    const c = getSample("opioid")?.build() ?? emptyCase();
    expect(buildNote(c, assess(c), "C")).toMatch(/T 35\.8 °C/);
  });

  it("says when nothing is supported", () => {
    const c = emptyCase();
    expect(buildNote(c, assess(c))).toMatch(/No pattern supported/);
  });
});
