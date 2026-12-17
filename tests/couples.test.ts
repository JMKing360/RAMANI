import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { applyCouples, combineTopics, computeProfile, loadPocket, type Pocket } from "../core";
import { POCKETS, initialValues } from "../ui/pockets";
import rawHtn from "../pockets/hypertension/pocket.json";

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
    const down = applyCouples(htn, { sbp: 86, dbp: 90 }, "sbp");
    expect(down.sbp).toBe(86);
    expect(down.dbp).toBe(84);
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
    const bad = computeProfile(cr, { sbp: 85, dbp: 120 });
    expect(num(bad.values.pp), "the unguarded pair is still negative when nothing guards it").toBeLessThan(0);
    const fixed = computeProfile(cr, applyCouples(cr, { sbp: 85, dbp: 120 }, "dbp"));
    expect(num(fixed.values.pp)).toBeGreaterThan(0);
    expect(num(fixed.values.pp_prop)).toBeGreaterThan(0);
  });
});

describe("what the constraint must not forbid", () => {
  it("still reaches a genuinely narrow pulse", () => {
    const cr = POCKETS[1];
    const out = applyCouples(cr, { ...initialValues(cr), lvef: "reduced", sbp: 85, dbp: 70 }, "dbp");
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
    const below = computeProfile(cr, applyCouples(cr, { ...initialValues(cr), lvef: "reduced", sbp: 100, dbp: 80 }, "dbp"));
    const above = computeProfile(cr, applyCouples(cr, { ...initialValues(cr), lvef: "reduced", sbp: 100, dbp: 60 }, "dbp"));
    expect(below.fired.map((r) => r.id)).toContain("r-low-pp");
    expect(above.fired.map((r) => r.id)).not.toContain("r-low-pp");
  });
});

/*
 * The couple was enforced where a hand moves a slider and on a run's stops, and
 * on nothing else. A preset, a topic and a link each set the patient directly,
 * so the guarantee held for one of four ways in, and the one way that was
 * public, a link, was among the three it did not cover. Two things close it.
 * Every path lays the patient through the same function, and the content is
 * legal as written, so that function never has anything to correct: a value
 * rewritten on the way in with nothing said is a patient the author did not
 * write.
 */
describe("no way in sets an impossible pair", () => {
  const legal = (p: Pocket, v: Record<string, unknown>) => JSON.stringify(applyCouples(p, v as never)) === JSON.stringify(v);

  it("every preset and every topic is legal as written, over the defaults", () => {
    for (const p of withCouples) {
      expect(legal(p, initialValues(p)), `${p.id} defaults`).toBe(true);
      for (const x of p.presets ?? []) expect(legal(p, { ...initialValues(p), ...x.values }), `${p.id} preset ${x.id}`).toBe(true);
      for (const t of p.topics ?? []) expect(legal(p, { ...initialValues(p), ...t.values }), `${p.id} topic ${t.id}`).toBe(true);
    }
  });

  it("every pair of topics combines into a legal patient, with nothing corrected", () => {
    for (const p of withCouples) {
      const ids = (p.topics ?? []).map((t) => t.id);
      for (const a of ids) for (const b of ids) {
        if (a >= b) continue;
        expect(legal(p, { ...initialValues(p), ...combineTopics(p, [a, b]) }), `${p.id} ${a} + ${b}`).toBe(true);
      }
    }
  });

  it("every run walks legal patients, stop by stop, with nothing corrected", () => {
    for (const p of withCouples) {
      for (const run of p.runs ?? []) {
        let v: Record<string, unknown> = initialValues(p);
        for (const [i, s] of run.stops.entries()) {
          if (s.topics) v = { ...initialValues(p), ...combineTopics(p, s.topics), ...(s.values ?? {}) };
          else if (s.values) v = { ...v, ...s.values };
          expect(legal(p, v), `${p.id} run ${run.id} stop ${i + 1}`).toBe(true);
        }
      }
    }
  });

  it("refuses at load a topic that sets one of the pair past the other's default", () => {
    const r = JSON.parse(JSON.stringify(rawHtn)) as { topics: { values: Record<string, unknown> }[]; findings: { id: string; initial: unknown }[] };
    const sbp = r.findings.find((f) => f.id === "sbp")!.initial as number;
    delete r.topics[0].values.sbp;
    r.topics[0].values.dbp = sbp + 10;
    expect(() => loadPocket(r)).toThrow(/break bp-apart/);
  });

  it("App sets the patient through the couple on every path, not on the two someone thought of", () => {
    const src = readFileSync(join(__dirname, "..", "ui", "App.tsx"), "utf8");
    const calls = src.split("\n").filter((l) => /\bsetValues\(/.test(l) && !/useState/.test(l));
    expect(calls.length).toBeGreaterThan(4);
    const bare = calls.filter((l) => !/setValues\((\(\w+\) => )?(applyCouples|lay)\(/.test(l)).map((l) => l.trim());
    expect(bare).toEqual([]);
  });
});

/*
 * A slider stops where a patient stops (owner ruling, 17 Dec 2026: a systolic
 * sliding to 20 is a black hole; hold the systolic at 85 and the diastolic at
 * 50, and anything lower needs explicit evaluation). The hypertension sliders
 * step in twos, so its floor is 86, the first recorded value at or above 85.
 */
describe("a pressure has a floor on every way in", () => {
  const htn = POCKETS.find((p) => p.id === "hypertension")!;
  const cr = POCKETS.find((p) => p.id === "cardiorenal")!;
  const pockets = [htn, cr];
  it("holds the systolic at 85 or above and the diastolic at 50 or above, and says so at the floor", () => {
    for (const p of pockets) {
      const f = new Map(p.findings.map((x) => [x.id, x]));
      expect(f.get("sbp")!.min, p.id).toBeGreaterThanOrEqual(85);
      expect(f.get("sbp")!.min, p.id).toBeLessThanOrEqual(86);
      expect(f.get("dbp")!.min, p.id).toBe(50);
      expect(f.get("sbp")!.atFloor, p.id).toMatch(/evaluat/);
      expect(f.get("dbp")!.atFloor, p.id).toMatch(/evaluat/);
    }
  });

  it("declares no patient below a floor, in any preset, topic or stop", () => {
    for (const p of pockets) {
      const f = new Map(p.findings.map((x) => [x.id, x]));
      const patches = [...p.presets.map((x) => x.values), ...(p.topics ?? []).map((x) => x.values), ...(p.runs ?? []).flatMap((r) => r.stops.map((s) => s.values ?? {}))];
      for (const patch of patches)
        for (const [id, v] of Object.entries(patch ?? {})) {
          const x = f.get(id);
          if (!x || x.kind !== "number" || typeof v !== "number") continue;
          expect(v, `${p.id} ${id}`).toBeGreaterThanOrEqual(x.min!);
          if (x.floor !== undefined && v !== x.min) expect(v, `${p.id} ${id}`).toBeGreaterThanOrEqual(x.floor);
        }
    }
  });

  it("lets no ambulatory pressure sit between not recorded and its floor", () => {
    for (const id of ["home_sbp", "abpm_sbp", "night_sbp", "nadir_sbp", "peak_sbp"]) {
      expect(applyCouples(htn, { [id]: 20 }, id)[id], id).toBe(0);
      expect(applyCouples(htn, { [id]: 60 }, id)[id], id).toBe(86);
      expect(applyCouples(htn, { [id]: 124 }, id)[id], id).toBe(124);
      expect(applyCouples(htn, { [id]: 0 }, id)[id], id).toBe(0);
    }
  });
});
