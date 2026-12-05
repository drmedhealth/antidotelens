import { describe, expect, it } from "vitest";

import { SAMPLES } from "@/data/samples";

import { assess, evaluateHunter, rankToxidromes, strengthOf } from "./engine";
import { emptyCase, type CaseInput } from "./types";

function make(patch: (c: CaseInput) => void): CaseInput {
  const c = emptyCase();
  patch(c);
  return c;
}

describe("toxidrome ranking", () => {
  it.each(SAMPLES.map((s) => [s.id, s]))("synthetic sample %s ranks its pattern first", (_, s) => {
    const ranked = rankToxidromes(s.build());
    expect(ranked[0]?.id).toBe(s.expectedTop);
    expect(ranked[0]?.strength).toBe("strong");
  });

  it("an empty case supports nothing and lists what to assess", () => {
    const a = assess(emptyCase());
    expect(a.hasInput).toBe(false);
    expect(a.ranked.every((r) => r.strength === "unsupported")).toBe(true);
    expect(a.ranked[0]?.notAssessed.length).toBeGreaterThan(0);
    expect(a.antidotes).toEqual([]);
  });

  it("findings that argue against a pattern subtract their weight", () => {
    const dry = make((c) => {
      c.vitals.hr = 130;
      c.pupils = "mydriasis";
      c.skin = "diaphoretic";
    });
    const r = rankToxidromes(dry);
    const anti = r.find((x) => x.id === "anticholinergic");
    const symp = r.find((x) => x.id === "sympathomimetic");
    expect(anti?.against.map((f) => f.id)).toContain("sweat");
    expect((symp?.score ?? 0) > (anti?.score ?? 0)).toBe(true);
  });

  it("missing values never count for or against", () => {
    const r = rankToxidromes(make((c) => (c.pupils = "miosis")));
    const opioid = r.find((x) => x.id === "opioid");
    expect(opioid?.score).toBe(3);
    expect(opioid?.against).toEqual([]);
  });

  it("a narrow QRS argues against sodium-channel blockade", () => {
    const r = rankToxidromes(make((c) => (c.ecg.qrsMs = 88)));
    expect(r.find((x) => x.id === "sodium-channel")?.score).toBe(-2);
  });

  it("toxic alcohol uses the derived anion and osmolal gaps", () => {
    const r = rankToxidromes(
      make((c) => {
        c.labs = {
          ...c.labs,
          na: 140,
          cl: 100,
          hco3: 8,
          glucose: 90,
          bun: 14,
          measuredOsm: 320,
          ethanol: 0,
        };
      }),
    );
    const t = r.find((x) => x.id === "toxic-alcohol");
    expect(t?.supporting.map((f) => f.id).sort()).toEqual(["ag", "og"]);
  });

  it("CO threshold depends on smoking status", () => {
    const nonSmoker = rankToxidromes(make((c) => (c.labs.coHbPct = 6)));
    const smoker = rankToxidromes(
      make((c) => {
        c.labs.coHbPct = 6;
        c.findings.smoker = true;
      }),
    );
    expect(nonSmoker.find((x) => x.id === "carbon-monoxide")?.score).toBe(3);
    expect(smoker.find((x) => x.id === "carbon-monoxide")?.score).toBe(0);
  });

  it("salicylate in mmol/L is converted with the EXTRIP ratio", () => {
    const r = rankToxidromes(
      make((c) => {
        c.labs.units = "si";
        c.labs.salicylate = 3; // about 41.7 mg/dL
      }),
    );
    expect(r.find((x) => x.id === "salicylate")?.supporting.map((f) => f.id)).toContain("level");
  });

  it("strength bands", () => {
    expect(strengthOf(7, 3)).toBe("strong");
    expect(strengthOf(7, 2)).toBe("possible");
    expect(strengthOf(4, 1)).toBe("possible");
    expect(strengthOf(1, 1)).toBe("weak");
    expect(strengthOf(0, 0)).toBe("unsupported");
  });
});

describe("Hunter serotonin toxicity criteria", () => {
  const withAgent = (patch: (c: CaseInput) => void) =>
    make((c) => {
      c.agents = ["serotonergic"];
      patch(c);
    });

  it("requires a serotonergic agent", () => {
    const h = evaluateHunter(make((c) => (c.findings.spontaneousClonus = true)));
    expect(h.met).toBe(false);
    expect(h.rulesMet).toEqual(["Spontaneous clonus"]);
  });
  it("rule 1: spontaneous clonus", () => {
    expect(evaluateHunter(withAgent((c) => (c.findings.spontaneousClonus = true))).met).toBe(true);
  });
  it("rule 2: inducible clonus needs agitation or diaphoresis", () => {
    expect(evaluateHunter(withAgent((c) => (c.findings.inducibleClonus = true))).met).toBe(false);
    expect(
      evaluateHunter(
        withAgent((c) => {
          c.findings.inducibleClonus = true;
          c.skin = "diaphoretic";
        }),
      ).met,
    ).toBe(true);
  });
  it("rule 3: ocular clonus with agitation", () => {
    expect(
      evaluateHunter(
        withAgent((c) => {
          c.findings.ocularClonus = true;
          c.mental = "agitated";
        }),
      ).rulesMet,
    ).toContain("Ocular clonus + agitation or diaphoresis");
  });
  it("rule 4: tremor with hyperreflexia", () => {
    expect(
      evaluateHunter(
        withAgent((c) => {
          c.findings.tremor = true;
          c.reflexes = "hyperreflexia";
        }),
      ).met,
    ).toBe(true);
  });
  it("rule 5: hypertonia, temperature > 38 °C and ocular or inducible clonus", () => {
    const base = (t: number) =>
      evaluateHunter(
        withAgent((c) => {
          c.tone = "increased";
          c.vitals.tempC = t;
          c.findings.ocularClonus = true;
        }),
      ).rulesMet;
    expect(base(38.5)).toContain("Hypertonia + temperature > 38 °C + ocular or inducible clonus");
    expect(base(38)).not.toContain("Hypertonia + temperature > 38 °C + ocular or inducible clonus");
  });
});

describe("antidote suggestions", () => {
  it("lists cards from suspected agents and from strong or possible patterns", () => {
    const s = SAMPLES.find((x) => x.id === "opioid");
    const a = assess(s?.build() ?? emptyCase());
    expect(a.antidotes.map((x) => x.antidote.id)).toContain("naloxone");
  });
  it("acetaminophen as a suspected agent points to acetylcysteine", () => {
    const a = assess(make((c) => (c.agents = ["acetaminophen"])));
    expect(a.antidotes.map((x) => x.antidote.id)).toEqual(["acetylcysteine"]);
  });
});
