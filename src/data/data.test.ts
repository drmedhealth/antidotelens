import { describe, expect, it } from "vitest";

import { AGENT_LABELS } from "./agents";
import { ANTIDOTES } from "./antidotes";
import { AntidoteSchema, CitationSchema, AGENT_IDS } from "./schema";
import { SOURCES } from "./sources";
import { TOXIDROMES } from "./toxidromes";

describe("rules data: citations", () => {
  it("every source has source, section, official https URL and an ISO verifiedOn", () => {
    for (const [key, s] of Object.entries(SOURCES)) {
      const parsed = CitationSchema.safeParse(s);
      expect(parsed.success, `${key}: ${parsed.error?.message ?? ""}`).toBe(true);
      expect(s.id).toBe(key);
    }
  });

  it("every antidote card validates (label or cited off-label source, verifiedOn)", () => {
    for (const a of ANTIDOTES) {
      const parsed = AntidoteSchema.safeParse(a);
      expect(parsed.success, `${a.id}: ${parsed.error?.message ?? ""}`).toBe(true);
    }
  });

  it("antidote ids are unique", () => {
    const ids = ANTIDOTES.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("covers the core antidote list", () => {
    expect(ANTIDOTES.length).toBeGreaterThanOrEqual(20);
  });

  it("off-label products never show a label dose as if it treated the poisoning", () => {
    for (const a of ANTIDOTES.filter((x) => x.status === "off-label")) {
      if (a.label?.dosingQuote) expect(a.label.dosingContext, a.id).toBeTruthy();
    }
  });

  it("a withdrawn product shows no dose", () => {
    for (const a of ANTIDOTES.filter((x) => x.market?.status === "withdrawn")) {
      expect(a.label?.dosingQuote ?? null).toBeNull();
    }
  });

  it("cyproheptadine shows no dose (only secondary sources give one) but keeps its citations", () => {
    const c = ANTIDOTES.find((x) => x.id === "cyproheptadine");
    expect(c?.label?.dosingQuote ?? null).toBeNull();
    expect(c?.offLabel.length).toBeGreaterThan(0);
    for (const o of c?.offLabel ?? []) {
      expect(o.doseText).toBeNull();
      expect(o.url).toMatch(/^https:/);
      expect(`${o.summary} ${o.doseText ?? ""}`).not.toMatch(/\d+\s*mg/);
    }
    const andexanet = ANTIDOTES.find((x) => x.id === "andexanet-alfa");
    expect(andexanet?.market?.status).toBe("withdrawn");
    expect(andexanet?.market?.url).toMatch(/^https:\/\/www\.fda\.gov\//);
  });

  it("every toxidrome feature cites a known source and links to real antidote cards", () => {
    const ids = new Set(ANTIDOTES.map((a) => a.id));
    for (const t of TOXIDROMES) {
      expect(t.sources.length).toBeGreaterThan(0);
      for (const s of t.sources) expect(SOURCES[s], `${t.id}/${s}`).toBeDefined();
      for (const f of t.features) expect(SOURCES[f.source], `${t.id}.${f.id}`).toBeDefined();
      for (const id of t.antidoteIds) expect(ids.has(id), `${t.id} -> ${id}`).toBe(true);
      if (t.pointer) expect(SOURCES[t.pointer.source]).toBeDefined();
    }
  });

  it("toxidrome and feature ids are unique", () => {
    expect(new Set(TOXIDROMES.map((t) => t.id)).size).toBe(TOXIDROMES.length);
    for (const t of TOXIDROMES) {
      expect(new Set(t.features.map((f) => f.id)).size, t.id).toBe(t.features.length);
    }
  });

  it("every agent id has a label", () => {
    for (const id of AGENT_IDS) expect(AGENT_LABELS[id]).toBeTruthy();
  });
});
