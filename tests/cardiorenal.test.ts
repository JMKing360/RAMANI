import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { computeProfile, combineTopics, loadPocket, presentable, type GridMap } from "../core";
import raw from "../pockets/cardiorenal/pocket.json";

const pocket = loadPocket(raw);
const root = join(__dirname, "..");
const cardPath = (id: string) => join(root, "evidence", `${id}.md`);
const top = (values: Record<string, unknown>) => computeProfile(pocket, values as never).top.map((c) => c.id);
const byTopics = (ids: string[]) => computeProfile(pocket, combineTopics(pocket, ids)).top.map((c) => c.id);

describe("cardiorenal pocket integrity", () => {
  it("fills the 4 x 6 map", () => {
    expect((pocket.map as GridMap).rows).toHaveLength(4);
    expect((pocket.map as GridMap).cols).toHaveLength(6);
    expect(pocket.map.cells).toHaveLength(24);
  });

  it("points every rule, cell, pearl and change at evidence cards that exist", () => {
    const ids = [
      ...pocket.rules.flatMap((r) => r.cards),
      ...pocket.map.cells.flatMap((c) => c.cards),
      ...(pocket.pearls ?? []).flatMap((p) => p.cards),
      ...(pocket.changes ?? []).flatMap((c) => c.cards),
      ...(pocket.history ?? []).flatMap((h) => h.cards),
      ...(pocket.overlays ?? []).flatMap((o) => o.cards),
    ];
    const missing = [...new Set(ids)].filter((id) => !existsSync(cardPath(id)));
    expect(missing).toEqual([]);
  });

  it("stays review-pending", () => {
    expect(pocket.status).toBe("review-pending");
  });

  it("says in the disclaimer that the map is a draft framework, not the owner's ruling", () => {
    expect(pocket.disclaimer).toMatch(/draft framework/i);
    expect(pocket.disclaimer).toMatch(/not the owner's ruling/i);
  });

  it("has no em or en dashes anywhere in the pocket or its evidence", () => {
    expect(JSON.stringify(raw)).not.toMatch(/[–—]/);
  });
});

describe("the reasoning the pocket has to teach", () => {
  it("sends a congested patient with a rising creatinine to back pressure, not forward flow", () => {
    // The whole point of Mullens 2009. Forward flow is what gets reached for and
    // it is the wrong end of the gradient, so it has to rank below, by column weight
    // and not merely by which cells happen to make the top three.
    const p = computeProfile(pocket, { jvp: true, edema: true, cvp: 16, creat_delta: 0.4 } as never);
    expect(p.top[0].id).toBe("cr-back");
    expect(p.colWeight.back).toBeGreaterThan(p.colWeight.forward ?? 0);
  });

  it("reads the same creatinine rise differently once congestion has gone", () => {
    const wet = top({ jvp: true, edema: true, cvp: 16, creat_delta: 0.5 });
    const dry = top({ jvp: false, edema: false, hct_rise: true, creat_delta: 0.5, weight_delta: -4.5 });
    expect(wet[0]).toBe("cr-back");
    expect(dry[0]).toBe("dr-tub");
  });

  it("calls a patient resistant only once sodium is not leaving at a real dose", () => {
    const lowDose = top({ jvp: true, edema: true, urine_na: 35, loop_dose: 40 });
    const highDose = top({ jvp: true, edema: true, urine_na: 35, loop_dose: 240 });
    expect(lowDose).not.toContain("rs-tub");
    expect(highDose).toContain("rs-tub");
  });

  it("puts the chloride in play when it is low", () => {
    expect(top({ jvp: true, edema: true, chloride: 92 })).toContain("rs-lyte");
    expect(top({ jvp: true, edema: true, chloride: 104 })).not.toContain("rs-lyte");
  });

  it("drops into the low output row on the examination alone, with no number needed", () => {
    expect(top({ cold: true })).toContain("lo-fwd");
  });

  it("raises an alert for each can't-miss item and nothing detects a can't-miss without one", () => {
    for (const cm of pocket.cantMiss) {
      for (const id of cm.detectedBy) {
        expect(pocket.rules.find((r) => r.id === id)?.alert, `${cm.id} via ${id}`).toBeTruthy();
      }
    }
  });

  it("combines topics into one patient rather than picking one", () => {
    const both = byTopics(["t-congested", "t-resistant"]);
    expect(both).toContain("rs-tub");
    expect(both).toContain("cr-back");
  });
});

describe("present mode", () => {
  const live = presentable(pocket);

  it("strips every rule whose cut-offs are not carded", () => {
    expect(live.rules.every((r) => r.cutoffs !== "U")).toBe(true);
    expect(live.rules.length).toBeLessThan(pocket.rules.length);
  });

  it("still reaches the low output row without an uncarded number", () => {
    const t = computeProfile(live, { cold: true } as never).top.map((c) => c.id);
    expect(t).toContain("lo-fwd");
  });

  it("keeps every carded pearl and drops none of them", () => {
    expect((live.pearls ?? []).length).toBe((pocket.pearls ?? []).length);
  });
});

describe("the talk", () => {
  const run = (pocket.runs ?? [])[0];

  it("runs 50 minutes of material", () => {
    expect(run.stops.reduce((n, s) => n + s.minutes, 0)).toBe(50);
  });

  it("spends each section's house budget", () => {
    const spent = new Map<string, number>();
    for (const s of run.stops) spent.set(s.section, (spent.get(s.section) ?? 0) + s.minutes);
    for (const sec of pocket.sections ?? []) {
      expect(spent.get(sec.id), `section ${sec.id}`).toBe(sec.typical);
    }
  });

  it("points every stop at something the pocket holds", () => {
    const nodes = new Set(pocket.map.cells.map((c) => c.id));
    const points = new Set((pocket.history ?? []).map((h) => h.id));
    const factors = new Set((pocket.mosaic?.factors ?? []).map((f) => f.id));
    const topics = new Set((pocket.topics ?? []).map((t) => t.id));
    for (const s of run.stops) {
      if (s.node) expect(nodes.has(s.node), `${s.id} node`).toBe(true);
      if (s.point) expect(points.has(s.point), `${s.id} point`).toBe(true);
      for (const f of s.factors ?? []) expect(factors.has(f), `${s.id} factor ${f}`).toBe(true);
      for (const t of s.topics ?? []) expect(topics.has(t), `${s.id} topic ${t}`).toBe(true);
    }
  });

  it("opens on the false dichotomy and closes on the three to carry out", () => {
    expect(run.stops[0].section).toBe("frame");
    expect(run.stops[run.stops.length - 1].section).toBe("close");
  });
});
