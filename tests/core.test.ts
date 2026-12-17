import { describe, expect, it } from "vitest";
import { MULTI_SEP, REACH_SCALE, STEP_FLOOR, applyCouples, cellCauses, chosen, combineTopics, computeProfile, evaluate, loadPocket, mosaicActivity, presentable, readouts, toggled } from "../core";

const tiny = {
  id: "tiny",
  title: "Tiny",
  status: "review-pending",
  disclaimer: "test",
  map: {
    kind: "grid",
    prior: 0.1,
    rows: [{ id: "r1", label: "R1", axes: ["volume"] }, { id: "r2", label: "R2", axes: ["pump"] }],
    cols: [{ id: "c1", label: "C1", axes: ["tone"] }, { id: "c2", label: "C2", axes: ["rate"] }],
    cells: [
      { id: "r1.c1", row: "r1", col: "c1", name: "a", entity: "A", kind: "primary", teach: "t", cards: [] },
      { id: "r1.c2", row: "r1", col: "c2", name: "b", entity: "A", kind: "primary", teach: "t", cards: [] },
      { id: "r2.c1", row: "r2", col: "c1", name: "c", entity: "A", kind: "primary", teach: "t", cards: [] },
      { id: "r2.c2", row: "r2", col: "c2", name: "d", kind: "primary", vacant: true, teach: "vacant on purpose for the test", cards: [] },
    ],
  },
  findings: [
    { id: "x", label: "x", group: "g", kind: "number", initial: 0 },
    { id: "y", label: "y", group: "g", kind: "number", initial: 0 },
    { id: "flag", label: "flag", group: "g", kind: "toggle", initial: false },
  ],
  derived: [{ id: "d", label: "x minus y", op: "sub", args: ["x", "y"] }],
  rules: [
    { id: "row", when: { f: "x", op: ">=", v: 10 }, shift: [{ row: "r1", delta: 2 }], grade: "E", because: "row rule fires", cards: ["c"], cutoffs: "V" },
    { id: "col", when: { f: "flag", is: true }, shift: [{ col: "c2", delta: 1 }], grade: "P", because: "col rule fires", cards: ["c"] },
    { id: "der", when: { f: "d", op: ">", v: 5 }, shift: [{ node: "r2.c1", delta: 4 }], grade: "C", because: "derived rule fires", cards: ["c"], alert: "a", cutoffs: "U" },
  ],
  presets: [],
  cantMiss: [],
};

describe("conditions", () => {
  const v = { n: 5, t: true, s: "low" };
  it("compares numbers and treats missing numbers as false", () => {
    expect(evaluate({ f: "n", op: ">=", v: 5 }, v)).toBe(true);
    expect(evaluate({ f: "n", op: ">", v: 5 }, v)).toBe(false);
    expect(evaluate({ f: "missing", op: "<", v: 100 }, v)).toBe(false);
  });
  it("handles toggles, choices and logic", () => {
    expect(evaluate({ all: [{ f: "t", is: true }, { f: "s", eq: "low" }] }, v)).toBe(true);
    expect(evaluate({ any: [{ f: "t", is: false }, { f: "s", in: ["high", "low"] }] }, v)).toBe(true);
    expect(evaluate({ not: { f: "t", is: true } }, v)).toBe(false);
  });
});

describe("pocket loading", () => {
  it("accepts a valid pocket", () => {
    expect(() => loadPocket(tiny)).not.toThrow();
  });
  it("rejects a rule that targets an unknown node", () => {
    const bad = structuredClone(tiny);
    bad.rules[0].shift = [{ node: "nope", delta: 1 } as never];
    expect(() => loadPocket(bad)).toThrow(/unknown node nope/);
  });
  it("rejects a rule without a grade", () => {
    const bad = structuredClone(tiny) as { rules: Record<string, unknown>[] };
    delete bad.rules[0].grade;
    expect(() => loadPocket(bad)).toThrow();
  });
  it("rejects a grid with a hole in it", () => {
    const bad = structuredClone(tiny);
    bad.map.cells[1].col = "c1";
    expect(() => loadPocket(bad)).toThrow(/no node at/);
  });
  it("rejects a node no rule can ever light", () => {
    const bad = structuredClone(tiny) as typeof tiny & { map: { requireClue?: boolean } };
    bad.map.requireClue = true;
    expect(() => loadPocket(bad)).toThrow(/no rule can light it/);
  });
  it("rejects a pocket that projects onto fewer than three axes", () => {
    const bad = structuredClone(tiny);
    for (const l of [...bad.map.rows, ...bad.map.cols]) l.axes = ["volume"];
    expect(() => loadPocket(bad)).toThrow(/at least 3/);
  });
});

describe("profile computation", () => {
  const p = loadPocket(tiny);

  it("is uniform over non-open cells with no findings", () => {
    const r = computeProfile(p, {});
    const w = r.cells.map((c) => +c.weight.toFixed(4));
    expect(w).toEqual([0.3333, 0.3333, 0.3333, 0]);
    expect(r.top).toEqual([]);
  });

  it("sums to one and never gives weight to an open slot", () => {
    const r = computeProfile(p, { x: 20, y: 1, flag: true });
    const total = r.cells.reduce((t, c) => t + c.weight, 0);
    expect(total).toBeCloseTo(1, 10);
    expect(r.cells.find((c) => c.id === "r2.c2")!.weight).toBe(0);
  });

  it("applies row, column, cell and derived rules and traces each contribution", () => {
    const r = computeProfile(p, { x: 20, y: 1, flag: true });
    expect(r.fired.map((f) => f.id)).toEqual(["row", "col", "der"]);
    const b = r.cells.find((c) => c.id === "r1.c2")!;
    expect(b.contributions.map((c) => [c.rule.id, c.via])).toEqual([["row", "row"], ["col", "col"]]);
    expect(r.alerts.map((a) => a.id)).toEqual(["der"]);
    expect(r.top[0].id).toBe("r2.c1");
  });

  it("is deterministic", () => {
    const a = computeProfile(p, { x: 12, y: 3, flag: true });
    const b = computeProfile(p, { x: 12, y: 3, flag: true });
    expect(a.cells.map((c) => c.weight)).toEqual(b.cells.map((c) => c.weight));
  });
});

/*
 * A safety detector must not be withheld because of a node it happens to move.
 *
 * `moot` reads the entities a rule concerns off its shift targets, which is a
 * fair default and the wrong inference for an alert whose subject is something
 * else. An emergency rule that nudges one entity-specific clue node, and
 * nothing else, disappeared whole the moment that entity became impossible,
 * taking its alert and its can't-miss item with it, on a condition that never
 * mentioned the fact doing the excluding. Nothing in either pocket authored
 * that pattern, which is why nobody saw it, and the engine accepted it.
 *
 * A rule that detects a can't-miss item the patient can still have is now
 * never withheld. A detector whose own item is impossible still goes, which is
 * what withdraws a pregnancy emergency from a man, and that comes from the
 * item's own declaration rather than from whichever node the rule moves.
 */
describe("a detector is not withheld by a node it happens to move", () => {
  const guarded = () => {
    const p = structuredClone(tiny) as never as {
      map: { cells: { id: string; impossibleWhen?: unknown }[] };
      rules: unknown[];
      cantMiss: unknown[];
    };
    p.map.cells[0].impossibleWhen = { f: "flag", is: true };
    p.rules.push({
      id: "guard",
      when: { f: "y", op: ">=", v: 1 },
      shift: [{ node: "r1.c1", delta: 3 }],
      grade: "E",
      because: "the emergency fires on y alone and has nothing to do with the flag",
      cards: ["c"],
      alert: "Can't miss: the emergency.",
      station: 2,
      priority: 1,
      cutoffs: "V",
    });
    p.cantMiss.push({
      id: "cm-guard",
      label: "The emergency",
      window: "today",
      cue: "y at or above one",
      detectedBy: ["guard"],
      src: "V",
      cards: ["c"],
    });
    return loadPocket(p as never);
  };

  it("fires the detector when the clue node it moves is impossible", () => {
    const p = computeProfile(guarded(), { y: 2, flag: true });
    expect(p.fired.map((r) => r.id)).toContain("guard");
    expect(p.alerts.map((a) => a.alert)).toContain("Can't miss: the emergency.");
  });

  it("still gives the clue node no weight, because the patient cannot have it", () => {
    const p = computeProfile(guarded(), { y: 2, flag: true });
    expect(p.cells.find((c) => c.id === "r1.c1")!.weight).toBe(0);
    expect(p.ruledOut.map((r) => r.id)).toContain("r1.c1");
  });

  it("withdraws the detector when its own can't-miss item is impossible", () => {
    const base = guarded();
    const p = structuredClone(base) as never as { cantMiss: { impossibleWhen?: unknown }[] };
    p.cantMiss[0].impossibleWhen = { f: "flag", is: true };
    const profile = computeProfile(p as never, { y: 2, flag: true });
    expect(profile.fired.map((r) => r.id)).not.toContain("guard");
    expect(profile.alerts.map((a) => a.alert ?? "")).not.toContain("Can't miss: the emergency.");
  });
});

/*
 * A multi finding: several facts under one label. It exists because a patient
 * takes drugs of two classes at once and the left panel may not grow a row per
 * class. One set has one spelling, so two orders of clicking cannot make two
 * values a rule would read differently.
 */
describe("a multi finding records several facts in one row", () => {
  const withMulti = () => {
    const p = structuredClone(tiny) as Record<string, any>;
    p.findings.push({ id: "m", label: "m", group: "g", kind: "multi", options: ["a", "b: one, two", "c"], initial: "" });
    p.rules.push({ id: "has.b", when: { f: "m", has: "b: one, two" }, shift: [{ col: "c2", delta: 1 }], grade: "P", because: "fires on the second option", cards: ["c"] });
    p.topics = [
      { id: "t1", label: "t1", values: { m: "a" }, boards: { blueprint: "b", task: "Diagnosis", card: "c" } },
      { id: "t2", label: "t2", values: { m: "c" }, boards: { blueprint: "b", task: "Diagnosis", card: "c" } },
    ];
    return p;
  };
  const opts = ["a", "b: one, two", "c"];

  it("reads one option with has, whatever else is chosen beside it", () => {
    expect(evaluate({ f: "m", has: "b: one, two" }, { m: "" })).toBe(false);
    expect(evaluate({ f: "m", has: "b: one, two" }, { m: "b: one, two" })).toBe(true);
    expect(evaluate({ f: "m", has: "b: one, two" }, { m: ["a", "b: one, two"].join(MULTI_SEP) })).toBe(true);
    expect(evaluate({ f: "m", has: "a" }, { m: "b: one, two" })).toBe(false);
    // A finding nobody set holds nothing.
    expect(evaluate({ f: "m", has: "a" }, {})).toBe(false);
  });

  it("gives one set one spelling, in the order the finding declares", () => {
    const ac = toggled(opts, toggled(opts, "", "c"), "a");
    expect(ac).toBe(toggled(opts, toggled(opts, "", "a"), "c"));
    expect(chosen(ac)).toEqual(["a", "c"]);
    expect(toggled(opts, ac, "a")).toBe("c");
    expect(toggled(opts, "c", "c")).toBe("");
  });

  it("fires its rule in a profile and stays quiet at rest", () => {
    const p = loadPocket(withMulti());
    expect(computeProfile(p, { m: "" }).fired.map((r) => r.id)).not.toContain("has.b");
    expect(computeProfile(p, { m: `a${MULTI_SEP}b: one, two` }).fired.map((r) => r.id)).toContain("has.b");
  });

  it("unions two topics that each record something under it", () => {
    const p = loadPocket(withMulti());
    expect(combineTopics(p, ["t2", "t1"]).m).toBe(`a${MULTI_SEP}c`);
  });

  it("refuses a rule that reads an option the control cannot produce, in a multi or a choice", () => {
    const bad = withMulti();
    bad.rules[bad.rules.length - 1].when = { f: "m", has: "b" };
    expect(() => loadPocket(bad)).toThrow(/"b" is not an option of m/);
    const eq = withMulti();
    eq.rules[eq.rules.length - 1].when = { f: "m", eq: "a" };
    expect(() => loadPocket(eq)).toThrow(/multi finding and is read with has/);
    const choice = withMulti();
    choice.findings.push({ id: "ch", label: "ch", group: "g", kind: "choice", options: ["x", "y"], initial: "x" });
    choice.rules.push({ id: "stale", when: { f: "ch", in: ["y", "renamed"] }, shift: [{ col: "c2", delta: 1 }], grade: "P", because: "reads a spelling the control lost", cards: ["c"] });
    expect(() => loadPocket(choice)).toThrow(/"renamed" is not an option of ch/);
  });

  it("refuses a multi that does not start empty, and a declared patient who sets an option it lacks", () => {
    const started = withMulti();
    started.findings[started.findings.length - 1].initial = "a";
    expect(() => loadPocket(started)).toThrow();
    const topic = withMulti();
    topic.topics[0].values.m = "z";
    expect(() => loadPocket(topic)).toThrow(/"z" is not an option of m/);
  });

  it("lets a confounder name the on position of a toggle", () => {
    const p = withMulti();
    p.findings[2].confoundedBy = [{ id: "flag.explained", when: { f: "m", has: "a" }, values: ["true"], weight: 0.5, text: "explained by a", cards: ["c"] }];
    expect(() => loadPocket(p)).not.toThrow();
    const r = computeProfile(loadPocket(p), { flag: true, m: "a" });
    expect(r.discounted.col).toBe(0.5);
    expect(computeProfile(loadPocket(p), { flag: true, m: "" }).discounted.col).toBeUndefined();
  });
});

/*
 * A footprint is a lent share, never an authored shift (mechanisms seat, 17 Dec
 * 2026). An etiology is filed in one cell and its physiology reaches others. As
 * a shift on the recording rule every reached cell read Leading, because the
 * first clue a cell receives also admits its row's lane weight. So the reached
 * cell is lent a share of the filed cell's own weight at an ordinal tier: the
 * larger of its own and the lent one and never the sum, one hop, only in a row
 * the patient is in, only on a recorded fact, and never on an emergency.
 */
describe("a footprint is a lent share", () => {
  const cause = (over: Record<string, unknown> = {}) => ({
    id: "x", label: "Etiology X", overlay: "ov", recordedBy: ["rec"], src: "V",
    reach: { from: ["r1.filed", "r2.filed"], tier: "obligate", grade: "E", because: "X holds sodium, so its physiology reaches this cell." },
    cards: ["c"], ...over,
  });
  const arch = (id: string) => ({ id, label: `Archetype ${id}`, cards: ["c"] });
  const make = (edit?: (p: Record<string, any>) => void) => {
    const p: Record<string, any> = {
      id: "reach", title: "Reach", status: "review-pending", disclaimer: "test",
      map: {
        kind: "grid", prior: 0.1, requireClue: true, open: 0.4,
        rows: [{ id: "r1", label: "R1", axes: ["volume"], gated: true }, { id: "r2", label: "R2", axes: ["pump"], gated: true }],
        cols: [
          { id: "filed", label: "Filed", axes: ["tone"] }, { id: "reached", label: "Reached", axes: ["rate"] },
          { id: "second", label: "Second", axes: ["kidney"] }, { id: "urgent", label: "Urgent", axes: ["delivery"] },
        ],
        cells: [
          { id: "r1.filed", row: "r1", col: "filed", name: "filed one", entity: "A", kind: "secondary", teach: "t", cards: [] },
          { id: "r1.reached", row: "r1", col: "reached", name: "reached one", entity: "A", kind: "primary", teach: "t", cards: [], causes: [arch("a1"), cause()] },
          { id: "r1.second", row: "r1", col: "second", name: "second hop", entity: "A", kind: "primary", teach: "t", cards: [], causes: [arch("a2"), cause({ reach: { from: ["r1.reached"], tier: "obligate", grade: "P", because: "Lent from a cell that was itself only lent to." } })] },
          { id: "r1.urgent", row: "r1", col: "urgent", name: "urgent one", entity: "A", kind: "emergency", teach: "t", cards: [] },
          { id: "r2.filed", row: "r2", col: "filed", name: "filed two", entity: "A", kind: "secondary", teach: "t", cards: [] },
          { id: "r2.reached", row: "r2", col: "reached", name: "reached two", entity: "A", kind: "primary", teach: "t", cards: [], causes: [arch("a3"), cause({ reach: { from: ["r1.filed"], tier: "conditional", grade: "C", because: "A contested reach, lent from the other row's filed cell." } })] },
          { id: "r2.second", row: "r2", col: "second", name: "second two", entity: "A", kind: "primary", teach: "t", cards: [] },
          { id: "r2.urgent", row: "r2", col: "urgent", name: "urgent two", entity: "A", kind: "emergency", teach: "t", cards: [] },
        ],
      },
      overlays: [{ id: "ov", label: "Etiology X", teach: "t", cards: ["c"], impossibleWhen: { f: "out", is: true } }],
      mosaic: {
        hub: "Hub", sub: "sub", cite: "cite", cards: ["c"],
        factors: [
          { id: "fa", label: "FA", profiles: ["r1.filed", "r2.filed"], causes: [] },
          { id: "fb", label: "FB", profiles: ["r1.reached", "r2.reached"], causes: [] },
          { id: "fc", label: "FC", profiles: ["r1.second", "r2.second"], causes: [] },
        ],
      },
      findings: ["in1", "in2", "etiology", "own", "out", "u1", "u2", "clue"].map((id) => ({ id, label: id, group: "g", kind: "toggle", initial: false })),
      derived: [],
      rules: [
        { id: "row1", when: { f: "in1", is: true }, shift: [{ row: "r1", delta: 3 }], grade: "E", because: "the patient is in the first row", cards: ["c"] },
        { id: "row2", when: { f: "in2", is: true }, shift: [{ row: "r2", delta: 3 }], grade: "E", because: "the patient is in the second row", cards: ["c"] },
        { id: "rec", when: { f: "etiology", is: true }, shift: [{ node: "r1.filed", delta: 3 }, { node: "r2.filed", delta: 2 }, { overlay: "ov", delta: 3 }], grade: "E", because: "the etiology is on record", cards: ["c"] },
        { id: "own", when: { f: "own", is: true }, shift: [{ node: "r1.reached", delta: 4 }], grade: "P", because: "the reached cell has a clue of its own", cards: ["c"] },
        { id: "clue", when: { f: "clue", is: true }, shift: [{ col: "reached", delta: 1 }, { col: "second", delta: 1 }], grade: "P", because: "a column clue so every cell can be lit", cards: ["c"] },
        { id: "urgent1", when: { f: "u1", is: true }, shift: [{ row: "r1", delta: 3 }, { node: "r1.urgent", delta: 5 }], grade: "E", because: "an emergency in the first row", cards: ["c"], alert: "a" },
        { id: "urgent2", when: { f: "u2", is: true }, shift: [{ row: "r2", delta: 3 }, { node: "r2.urgent", delta: 5 }], grade: "E", because: "an emergency in the second row", cards: ["c"], alert: "a" },
      ],
      presets: [], cantMiss: [],
    };
    edit?.(p);
    return p;
  };
  const pocket = loadPocket(make());
  const at = (v: Record<string, boolean>, p = pocket) => computeProfile(p, { in1: false, in2: false, etiology: false, own: false, out: false, u1: false, u2: false, clue: false, ...v });
  const cell = (r: ReturnType<typeof at>, id: string) => r.cells.find((c) => c.id === id)!;

  it("lends the reached cell a share of the filed cell's own weight, and marks it", () => {
    const r = at({ in1: true, etiology: true });
    const filed = cell(r, "r1.filed"), reached = cell(r, "r1.reached");
    expect(filed.raw).toBeCloseTo(0.1 + 3 + 3, 10);
    expect(reached.raw).toBeCloseTo(filed.raw * REACH_SCALE.obligate, 10);
    expect(reached.reached).toEqual([{ by: "x", tier: "obligate", grade: "E" }]);
    // It was held open and is lit now, and what it held of its own is kept apart.
    expect(reached.open).toBeUndefined();
    expect(reached.ownRaw).toBeCloseTo(0.4 * 0.25, 10);
    expect(filed.step).toBe("leading");
    expect(reached.step).toBe("supported");
    // Lent weight is never a leading profile in the reading rail.
    expect(r.top.map((c) => c.id)).toEqual(["r1.filed"]);
  });

  it("keeps the tiers inside the floors they were chosen against, so an obligate reach is never Leading and a conditional one is Weak", () => {
    expect(REACH_SCALE.obligate).toBeLessThan(STEP_FLOOR.leading);
    expect(REACH_SCALE.obligate).toBeGreaterThanOrEqual(STEP_FLOOR.supported);
    expect(REACH_SCALE.conditional).toBeLessThan(STEP_FLOOR.supported);
    expect(REACH_SCALE.conditional).toBeGreaterThan(0);
  });

  it("reads the strongest filed cell, and a cell carried off its row counts", () => {
    // An etiology whose rule names only the first row's filed cell, in a patient in the second row.
    const oneRow = loadPocket(make((p) => {
      p.rules[2].shift = [{ node: "r1.filed", delta: 3 }, { overlay: "ov", delta: 3 }];
      p.rules.push({ id: "other", when: { f: "clue", is: true }, shift: [{ node: "r2.filed", delta: 1 }], grade: "P", because: "keeps the second filed cell reachable", cards: ["c"] });
    }));
    const r = at({ in2: true, etiology: true }, oneRow);
    // The first row's filed cell is carried: 3, by name, with no lane weight.
    expect(cell(r, "r1.filed").offRow).toBe(true);
    expect(cell(r, "r1.filed").raw).toBeCloseTo(3, 10);
    const reached = cell(r, "r2.reached");
    expect(reached.raw).toBeCloseTo(Math.max(3 * REACH_SCALE.conditional, 0.4 * 0.25), 10);
    expect(reached.step).toBe("weak");
    expect(reached.reached).toEqual([{ by: "x", tier: "conditional", grade: "C" }]);
    // Where the rule names a filed cell in the patient's own row, that one lends and nothing is carried.
    const both = at({ in2: true, etiology: true });
    expect(cell(both, "r1.filed").offRow).toBeUndefined();
    expect(cell(both, "r2.reached").reached).toBeUndefined();
  });

  it("lights a reach only in a row the patient is in, and never carries it off its row", () => {
    const r = at({ in2: true, etiology: true });
    expect(cell(r, "r1.reached").raw).toBe(0);
    expect(cell(r, "r1.reached").reached).toBeUndefined();
    expect(cell(r, "r1.reached").offRow).toBeUndefined();
  });

  it("takes the larger of its own weight and the lent one, never the sum, and still names the etiology", () => {
    const r = at({ in1: true, etiology: true, own: true });
    const reached = cell(r, "r1.reached");
    expect(reached.raw).toBeCloseTo(0.1 + 3 + 4, 10);
    expect(reached.ownRaw).toBeCloseTo(reached.raw, 10);
    expect(reached.reached?.map((x) => x.by)).toEqual(["x"]);
    const two = loadPocket(make((p) => p.map.cells[1].causes.push(cause({ id: "y", label: "Etiology Y", overlay: undefined }))));
    const both = cell(at({ in1: true, etiology: true }, two), "r1.reached");
    expect(both.raw).toBeCloseTo((0.1 + 3 + 3) * REACH_SCALE.obligate, 10);
    expect(both.reached?.map((x) => x.by)).toEqual(["x", "y"]);
  });

  it("carries the loan one hop: a lent share is not lent on", () => {
    const r = at({ in1: true, etiology: true });
    expect(cell(r, "r1.reached").reached).toBeDefined();
    expect(cell(r, "r1.second").reached).toBeUndefined();
    expect(cell(r, "r1.second").open).toBe(true);
    // With a clue of its own the middle cell lends what is its own, and no more.
    const own = at({ in1: true, etiology: true, own: true });
    expect(cell(own, "r1.second").raw).toBeCloseTo((0.1 + 3 + 4) * REACH_SCALE.obligate, 10);
  });

  it("never lowers a cell: one held open above the loan is lit at its open weight", () => {
    const high = loadPocket(make((p) => { p.map.open = 12; }));
    const r = at({ in1: true, etiology: true }, high);
    const reached = cell(r, "r1.reached");
    expect(reached.raw).toBeCloseTo(12 * 0.25, 10);
    expect(reached.open).toBeUndefined();
    expect(reached.reached).toBeDefined();
  });

  it("lends nothing without the recorded fact, and nothing for an entity that is ruled out", () => {
    expect(cell(at({ in1: true }), "r1.reached").reached).toBeUndefined();
    expect(cell(at({ in1: true }), "r1.reached").open).toBe(true);
    const out = at({ in1: true, etiology: true, out: true });
    expect(out.ruledOut.map((x) => x.id)).toContain("ov");
    expect(cell(out, "r1.reached").reached).toBeUndefined();
  });

  it("keeps a lent share out of the mosaic factor's disc", () => {
    const r = at({ in1: true, etiology: true });
    const total = r.cells.reduce((t, c) => t + c.raw, 0);
    const fb = mosaicActivity(pocket, r).find((f) => f.id === "fb")!;
    expect(fb.direct).toBeCloseTo(cell(r, "r1.reached").ownRaw! / total, 10);
    expect(fb.direct).toBeLessThan(cell(r, "r1.reached").weight);
    const fa = mosaicActivity(pocket, r).find((f) => f.id === "fa")!;
    expect(fa.direct).toBeCloseTo(cell(r, "r1.filed").weight, 10);
  });

  it("marks the cause as reached, with its mechanism and grade, and not as filed", () => {
    const k = cellCauses(pocket, at({ in1: true, etiology: true }), "r1.reached").find((c) => c.id === "x")!;
    expect(k.here).toBe("reached");
    expect(k.reach).toEqual({ tier: "obligate", grade: "E", because: "X holds sodium, so its physiology reaches this cell." });
    // In a row the patient is not in, nothing is reached and nothing is claimed.
    expect(cellCauses(pocket, at({ in2: true, etiology: true }), "r1.reached").find((c) => c.id === "x")!.here).toBeUndefined();
    expect(cellCauses(pocket, at({ in1: true, etiology: true, out: true }), "r1.reached").find((c) => c.id === "x")!.here).toBe("ruled out");
  });

  it("refuses at load a reach that rests on anything but a recorded fact", () => {
    expect(() => loadPocket(make((p) => { delete p.map.cells[1].causes[1].recordedBy; }))).toThrow(/r1\.reached, cause x: a reach lights only on a recorded fact/);
    expect(() => loadPocket(make((p) => { p.map.cells[1].causes[1].recordedBy = []; }))).toThrow(/a reach lights only on a recorded fact/);
    expect(() => loadPocket(make((p) => { p.map.cells[1].causes[1].suspectedBy = ["own"]; }))).toThrow(/a reach never rests on a suspicion/);
  });

  it("refuses a reach from the cell itself, from a cell nobody declared, and on an emergency", () => {
    expect(() => loadPocket(make((p) => { p.map.cells[1].causes[1].reach.from = ["r1.reached"]; }))).toThrow(/a cell does not reach itself/);
    expect(() => loadPocket(make((p) => { p.map.cells[1].causes[1].reach.from = ["nowhere"]; }))).toThrow(/reaches from unknown node nowhere/);
    expect(() => loadPocket(make((p) => { p.map.cells[3].causes = [arch("e1"), cause()]; }))).toThrow(/r1\.urgent, cause x: an emergency is defined by what it has injured/);
  });

  it("is taken away by Present mode with its U tag, and with the rule that records it", () => {
    const doubted = loadPocket(make((p) => { p.map.cells[1].causes[1].src = "U"; }));
    expect(presentable(doubted).map.cells[1].causes!.map((k) => k.id)).toEqual(["a1"]);
    const stripped = loadPocket(make((p) => {
      p.findings.push({ id: "n", label: "n", group: "g", kind: "number", min: 0, max: 10, step: 1, initial: 0 });
      p.rules[2].when = { all: [{ f: "etiology", is: true }, { f: "n", op: ">=", v: 0 }] };
      p.rules[2].cutoffs = "U";
      p.rules.push({ id: "keep", when: { f: "etiology", is: true }, shift: [{ node: "r1.filed", delta: 1 }, { node: "r2.filed", delta: 1 }, { overlay: "ov", delta: 1 }], grade: "E", because: "keeps the filed cells reachable in Present mode", cards: ["c"] });
    }));
    const shown = presentable(stripped);
    expect(shown.rules.map((r) => r.id)).not.toContain("rec");
    // A reach nothing can record is a bed nothing can raise, so it goes with the rule.
    expect(shown.map.cells[1].causes!.map((k) => k.id)).toEqual(["a1"]);
    expect(cell(computeProfile(shown, { in1: true, etiology: true, n: 1 }), "r1.reached").reached).toBeUndefined();
  });
});

/*
 * A number nobody measured is not a normal number (renal and cardiorenal seat,
 * P8, 17 Dec 2026). A number finding had to start somewhere, so it started at a
 * plausible value, and every rule that read it read a result: an untouched
 * cardiorenal patient fired its urine sodium rule on a default of 60 and lit
 * six cells, and the up-titration rule read four defaults as four of
 * STRONG-HF's indicators met. A slider that runs through zero cannot use its
 * minimum as a sentinel, so the state has to be real: a number may start with
 * no value, a leaf can ask whether it was recorded, nothing is printed from it,
 * and a pressure is recorded as a pair by one gesture.
 */
describe("a number nobody measured", () => {
  const make = (edit?: (p: any) => void) => {
    const p: any = structuredClone(tiny);
    p.findings = [
      { id: "hi", label: "hi", group: "g", kind: "number", min: 80, max: 200, step: 5, start: 110 },
      { id: "lo", label: "lo", group: "g", kind: "number", min: 50, max: 120, step: 5, start: 70 },
      { id: "lab", label: "lab", group: "g", kind: "number", min: -2, max: 2, step: 0.1 },
      { id: "flag", label: "flag", group: "g", kind: "toggle", initial: false },
    ];
    p.derived = [{ id: "gap", label: "hi minus lo", unit: "u", op: "sub", args: ["hi", "lo"], readout: true }];
    p.couples = [{ id: "apart", upper: "hi", lower: "lo", gap: 5, label: "apart", because: "two readings and not one", src: "V", cards: ["c"] }];
    p.rules = [
      { id: "low", when: { f: "lab", op: "<", v: 1 }, shift: [{ row: "r1", delta: 1 }, { col: "c1", delta: 1 }], grade: "E", because: "reads the lab below one", cards: ["c"], cutoffs: "V" },
      { id: "ask", when: { all: [{ f: "flag", is: true }, { f: "lab", recorded: false }] }, shift: [], alert: "measure the lab", grade: "P", because: "asks for the lab where it used to assume one", cards: ["c"] },
      { id: "has", when: { f: "lab", recorded: true }, shift: [{ col: "c2", delta: 1 }], grade: "P", because: "fires once the lab is on record", cards: ["c"] },
    ];
    edit?.(p);
    return p;
  };
  const fired = (v: Record<string, unknown>) => computeProfile(loadPocket(make()), v as never).fired.map((r) => r.id);

  it("may start with no value, and only a number may", () => {
    expect(() => loadPocket(make())).not.toThrow();
    expect(() => loadPocket(make((p) => { delete p.findings[3].initial; }))).toThrow();
  });

  it("fires no rule that compares it, in either direction, and does once it is recorded", () => {
    expect(fired({ flag: false })).toEqual([]);
    expect(fired({ flag: false, lab: 0 })).toEqual(["low", "has"]);
    expect(fired({ flag: false, lab: 1.5 })).toEqual(["has"]);
  });

  it("can be asked for by a leaf that reads whether it was recorded", () => {
    expect(evaluate({ f: "lab", recorded: false }, {})).toBe(true);
    expect(evaluate({ f: "lab", recorded: true }, {})).toBe(false);
    expect(evaluate({ f: "lab", recorded: true }, { lab: 0 })).toBe(true);
    expect(fired({ flag: true })).toEqual(["ask"]);
    expect(fired({ flag: true, lab: 0 })).toEqual(["low", "has"]);
  });

  it("refuses the leaf on a finding that always holds a value, which nothing could make false", () => {
    expect(() => loadPocket(make((p) => { p.rules[1].when = { f: "flag", recorded: false }; }))).toThrow(/always holds a value/);
  });

  it("prints nothing from it", () => {
    const p = loadPocket(make());
    expect(readouts(p, computeProfile(p, { flag: false } as never).values)).toEqual([]);
    expect(readouts(p, computeProfile(p, { flag: false, hi: 120, lo: 80 } as never).values).map((r) => r.text)).toEqual(["40 u"]);
  });

  it("records a coupled pair by one gesture on either member, and clears it by one", () => {
    const p = loadPocket(make());
    expect(applyCouples(p, { hi: 150 }, "hi")).toEqual({ hi: 150, lo: 70 });
    expect(applyCouples(p, { lo: 90 }, "lo")).toEqual({ hi: 110, lo: 90 });
    // The partner lands at its start and then gives way, as it does under a hand.
    expect(applyCouples(p, { hi: 80 }, "hi")).toEqual({ hi: 80, lo: 70 });
    expect(applyCouples(p, { lo: 120 }, "lo")).toEqual({ hi: 125, lo: 120 });
    const cleared = applyCouples(p, { hi: undefined, lo: 90 }, "hi");
    expect(cleared.hi).toBeUndefined();
    expect(cleared.lo).toBeUndefined();
  });

  it("leaves a pair with neither member recorded alone, and rewrites nothing that arrives whole", () => {
    const p = loadPocket(make());
    expect(applyCouples(p, {})).toEqual({});
    expect(applyCouples(p, { hi: 130, lo: 80 })).toEqual({ hi: 130, lo: 80 });
  });

  it("refuses a couple one of whose members can be unrecorded and the other cannot, or that has nowhere to land", () => {
    expect(() => loadPocket(make((p) => { p.findings[1].initial = 70; }))).toThrow(/recorded as a pair/);
    expect(() => loadPocket(make((p) => { delete p.findings[1].start; }))).toThrow(/where it lands/);
    expect(() => loadPocket(make((p) => { p.findings[1].start = 110; }))).toThrow(/starts break apart/);
  });

  it("refuses a declared patient that records one member of the pair without the other", () => {
    expect(() => loadPocket(make((p) => { p.presets = [{ id: "half", label: "half", values: { hi: 150 } }]; }))).toThrow(/preset half: records hi without lo/);
    expect(() => loadPocket(make((p) => { p.presets = [{ id: "whole", label: "whole", values: { hi: 150, lo: 90 } }]; }))).not.toThrow();
  });

  it("does not let a floor and no initial value say not recorded twice", () => {
    expect(() => loadPocket(make((p) => { p.findings[2].floor = 0; }))).toThrow(/floor/);
  });
});
