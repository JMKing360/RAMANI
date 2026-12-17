import { describe, expect, it } from "vitest";
import { MULTI_SEP, chosen, combineTopics, computeProfile, evaluate, loadPocket, toggled } from "../core";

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
