import { describe, expect, it } from "vitest";
import { applyCouples, computeProfile, type Pocket } from "../core";
import { POCKETS } from "../ui/pockets";

/*
 * Two numbers that must stay apart.
 *
 * The defect: nothing stopped the diastolic going above the systolic. That is
 * not merely an ugly reading. At 60 over 120 the cardiorenal pocket computed a
 * proportional pulse pressure of minus one, fired the low output rule, and put
 * 39 percent on cardiogenic shock, which is the same profile it gives for a
 * real narrow pulse at 85 over 72. An impossible patient taught a confident
 * answer, and nothing on screen said which was which.
 *
 * The gap is the measurement increment, not a physiological floor. No minimum
 * pulse pressure in humans has been published, and a floor in mmHg would encode
 * the wrong physiology: 25 mmHg is 12 percent of a systolic of 200 and 29
 * percent of a systolic of 85. There is deliberately no upper bound, because the
 * widest pulse pressures belong to the patients the engine exists to teach.
 */

const withCouples = POCKETS.filter((p) => (p.couples ?? []).length > 0);
const num = (v: unknown) => (typeof v === "number" ? v : NaN);

describe("the pair cannot be put in an impossible place", () => {
  it("is declared by every pocket that takes a systolic and a diastolic", () => {
    for (const p of POCKETS) {
      const ids = new Set(p.findings.map((f) => f.id));
      if (ids.has("sbp") && ids.has("dbp")) {
        expect((p.couples ?? []).some((c) => c.upper === "sbp" && c.lower === "dbp"), p.id).toBe(true);
      }
    }
    expect(withCouples.length).toBeGreaterThan(0);
  });

  it("holds the gap wherever either slider is dragged, across its whole range", () => {
    for (const p of withCouples) {
      for (const c of p.couples ?? []) {
        const hi = p.findings.find((f) => f.id === c.upper)!;
        const lo = p.findings.find((f) => f.id === c.lower)!;
        const step = Math.max(hi.step ?? 1, lo.step ?? 1);
        const start = { [c.upper]: hi.initial, [c.lower]: lo.initial };
        for (let v = lo.min!; v <= lo.max!; v += step) {
          const out = applyCouples(p, { ...start, [c.lower]: v }, c.lower);
          expect(num(out[c.upper]) - num(out[c.lower]), `${p.id} ${c.lower}=${v}`).toBeGreaterThanOrEqual(c.gap);
        }
        for (let v = hi.min!; v <= hi.max!; v += step) {
          const out = applyCouples(p, { ...start, [c.upper]: v }, c.upper);
          expect(num(out[c.upper]) - num(out[c.lower]), `${p.id} ${c.upper}=${v}`).toBeGreaterThanOrEqual(c.gap);
        }
      }
    }
  });

  it("moves the slider the hand is not on", () => {
    const htn = POCKETS[0];
    // Dragging the diastolic up: the diastolic lands where it was put.
    const up = applyCouples(htn, { sbp: 140, dbp: 150 }, "dbp");
    expect(up.dbp).toBe(150);
    expect(up.sbp).toBe(152);
    // Dragging the systolic down: the systolic lands where it was put.
    const down = applyCouples(htn, { sbp: 80, dbp: 90 }, "sbp");
    expect(down.sbp).toBe(80);
    expect(down.dbp).toBe(78);
  });

  it("keeps both numbers on the step grid their sliders use", () => {
    for (const p of withCouples) {
      for (const c of p.couples ?? []) {
        const hi = p.findings.find((f) => f.id === c.upper)!;
        const lo = p.findings.find((f) => f.id === c.lower)!;
        const out = applyCouples(p, { [c.upper]: hi.min, [c.lower]: lo.max }, c.lower);
        expect(num(out[c.upper]) % (hi.step ?? 1)).toBe(0);
        expect(num(out[c.lower]) % (lo.step ?? 1)).toBe(0);
        expect(num(out[c.upper])).toBeLessThanOrEqual(hi.max!);
        expect(num(out[c.lower])).toBeGreaterThanOrEqual(lo.min!);
      }
    }
  });

  it("never produces a negative or zero pulse pressure, which is what broke the profile", () => {
    const cr = POCKETS[1];
    const bad = computeProfile(cr, { sbp: 60, dbp: 120 });
    expect(num(bad.values.pp), "the unguarded pair is still negative when nothing guards it").toBeLessThan(0);
    const fixed = computeProfile(cr, applyCouples(cr, { sbp: 60, dbp: 120 }, "dbp"));
    expect(num(fixed.values.pp)).toBeGreaterThan(0);
    expect(num(fixed.values.pp_prop)).toBeGreaterThan(0);
  });
});

describe("what the constraint must not forbid", () => {
  it("still reaches a genuinely narrow pulse", () => {
    const cr = POCKETS[1];
    const out = applyCouples(cr, { sbp: 85, dbp: 70 }, "dbp");
    const p = computeProfile(cr, out);
    expect(num(p.values.pp)).toBe(15);
    expect(num(p.values.pp_prop)).toBeLessThan(0.25);
    expect(p.fired.map((r) => r.id)).toContain("r-low-pp");
  });

  it("puts no ceiling on how wide the pair can go", () => {
    const htn = POCKETS[0];
    const hi = htn.findings.find((f) => f.id === "sbp")!;
    const lo = htn.findings.find((f) => f.id === "dbp")!;
    const out = applyCouples(htn, { sbp: hi.max, dbp: lo.min }, "sbp");
    expect(out.sbp).toBe(hi.max);
    expect(out.dbp).toBe(lo.min);
    expect(num(computeProfile(htn, out).values.pp)).toBe((hi.max as number) - (lo.min as number));
  });
});

describe("the threshold the engine reads out instead of capping", () => {
  const card = "cardiorenal/02-physiology-electrolytes/1989-proportional-pulse-pressure";

  it("cites Stevenson for the proportional reading and its rule", () => {
    const cr = POCKETS[1] as Pocket;
    expect(cr.derived.find((d) => d.id === "pp_prop")?.cards).toContain(card);
    const rule = cr.rules.find((r) => r.id === "r-low-pp")!;
    expect(rule.cards).toContain(card);
    expect(rule.cutoffs, "the 25 percent cut-off is carded now, so it survives Present mode").toBe("V");
  });

  it("fires at 25 percent, the one threshold with a sensitivity behind it", () => {
    const cr = POCKETS[1];
    const below = computeProfile(cr, applyCouples(cr, { sbp: 100, dbp: 80 }, "dbp"));
    const above = computeProfile(cr, applyCouples(cr, { sbp: 100, dbp: 60 }, "dbp"));
    expect(below.fired.map((r) => r.id)).toContain("r-low-pp");
    expect(above.fired.map((r) => r.id)).not.toContain("r-low-pp");
  });
});
