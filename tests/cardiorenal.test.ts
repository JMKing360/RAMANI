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

  it("says in the disclaimer that the map is a draft framework, not the owner's ruling", () => {
    expect(pocket.disclaimer).toMatch(/draft framework/i);
    expect(pocket.disclaimer).toMatch(/not the owner's ruling/i);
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

  it("spends each section's house budget", () => {
    const spent = new Map<string, number>();
    for (const s of run.stops) spent.set(s.section, (spent.get(s.section) ?? 0) + s.minutes);
    for (const sec of pocket.sections ?? []) {
      expect(spent.get(sec.id), `section ${sec.id}`).toBe(sec.typical);
    }
  });

  it("opens on the false dichotomy and closes on the three to carry out", () => {
    expect(run.stops[0].section).toBe("frame");
    expect(run.stops[run.stops.length - 1].section).toBe("close");
  });
});

/*
 * The up-titration holds, and whose numbers they are.
 *
 * The rule claimed to reproduce STRONG-HF and held the potassium at 5.5, which
 * is not STRONG-HF's number: it is the higher of two heart failure cohorts'
 * definitions of hyperkalaemia, borrowed from a card that answers a different
 * question, which is the level at which mortality rises rather than the level
 * at which the trial stopped titrating. The trial's protocol-specified safety
 * indicators are eGFR below 30, potassium above 5.0, systolic below 95, heart
 * rate below 55 and NT-proBNP more than 10 percent above the predischarge
 * value, and the eGFR indicator was missing from the rule altogether. So a
 * patient at a potassium of 5.2 with an eGFR of 25 was up-titrated by an engine
 * citing the trial that would have held them twice.
 */
describe("up-titration holds on STRONG-HF's own indicators", () => {
  const settled = { creat_delta: 0.1, jvp: false, edema: false, potassium: 4.0, egfr: 75 };
  const fires = (v: Record<string, unknown>) => computeProfile(pocket, v as never).fired.map((r) => r.id);

  it("up-titrates the patient the trial would have up-titrated", () => {
    expect(fires(settled)).toContain("r-uptitrate");
  });

  it("holds above a potassium of 5.0, which is the trial's number and not 5.5", () => {
    expect(fires({ ...settled, potassium: 5.2 })).not.toContain("r-uptitrate");
    // and the mortality flag, which is a different question, still waits for 5.5
    expect(fires({ ...settled, potassium: 5.2 })).not.toContain("r-hyperkalemia");
    expect(fires({ ...settled, potassium: 5.6 })).toContain("r-hyperkalemia");
  });

  it("holds below an eGFR of 30", () => {
    expect(fires({ ...settled, egfr: 25 })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, egfr: 30 })).toContain("r-uptitrate");
  });

  it("still holds on worsening renal function and on congestion", () => {
    expect(fires({ ...settled, creat_delta: 0.4 })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, jvp: true })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, edema: true })).not.toContain("r-uptitrate");
  });

  /*
   * Hypokalaemia was not one of the trial's safety indicators, so it does not
   * go into a rule that cites the trial. It gets its own, because in this
   * base's own cohort a potassium below 3.5 carried an adjusted hazard ratio of
   * 2.35 against normokalaemia, higher than hyperkalaemia's 1.55, and an engine
   * that says nothing at 2.5 while lighting the up-titration node is teaching
   * the opposite of what its own cards hold.
   */
  it("says something at a potassium of 2.5", () => {
    const p = computeProfile(pocket, { ...settled, potassium: 2.5 } as never);
    expect(p.alerts.map((a) => a.alert ?? "").join(" | ")).toMatch(/2\.35/);
    expect(p.alerts.some((a) => (a.station ?? 9) <= 2)).toBe(true);
  });

  it("keeps the trial's claim and the cohort's claim in separate rules", () => {
    const uptitrate = pocket.rules.find((r) => r.id === "r-uptitrate")!;
    const hypok = pocket.rules.find((r) => r.id === "r-hypokalemia")!;
    expect(uptitrate.because).not.toMatch(/hypokal/i);
    expect(hypok.because).toMatch(/STRONG-HF/);
    expect(hypok.grade).toBe("P");
  });
});
