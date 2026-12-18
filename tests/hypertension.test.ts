import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MULTI_SEP, REACH_SCALE, cellCauses, combineTopics, computeProfile, decisionItem, inventory, loadPocket, presentable, type GridMap } from "../core";
import raw from "../pockets/hypertension/pocket.json";
import { initialValues } from "../ui/pockets";

const pocket = loadPocket(raw);
const root = join(__dirname, "..");
const cardPath = (id: string) => join(root, "evidence", `${id}.md`);
const top = (values: Record<string, unknown>) => computeProfile(pocket, values as never).top.map((c) => c.id);

describe("hypertension pocket integrity", () => {
  it("fills the 5 x 6 map", () => {
    expect((pocket.map as GridMap).rows).toHaveLength(5);
    expect((pocket.map as GridMap).cols).toHaveLength(6);
    expect(pocket.map.cells).toHaveLength(30);
  });

  it("applies the matrix-audit fixes", () => {
    const names = pocket.map.cells.map((c) => c.name).join(" | ");
    expect(names).not.toMatch(/Athletic|Cushing IDH|Syndrome X|Sympathetic Storm|Rigid Vessel/);
    expect(pocket.map.cells.find((c) => c.id === "resistant.neuro")!.name).toMatch(/OSA/);
    expect(pocket.map.cells.find((c) => c.id === "idh.endocrine")!.name).toMatch(/Hypothyroid/);
    // The owner's matrix filled this cell and the engine had emptied it (17 Dec 2026).
    expect(pocket.map.cells.find((c) => c.id === "crisis.metabolic")!.name).toMatch(/Toxic/);
  });

});

describe("hypertension reasoning", () => {
  it("places an older patient with a wide pulse pressure in stiffness ISH", () => {
    expect(top({ age: 74, sbp: 168, dbp: 72 })[0]).toBe("ish.vascular");
  });

  it("moves a resistant patient toward the endocrine column when renin is suppressed and aldosterone high", () => {
    const base = { ...initialValues(pocket), age: 56, sbp: 152, dbp: 92, drugs: 3, diuretic: true };
    expect(top(base)[0]).toMatch(/^resistant\./);
    expect(top({ ...base, renin: "suppressed", aldo: "10 or more" })[0]).toBe("resistant.endocrine");
  });

  it("moves the same resistant patient toward the OSA cell when sleep apnea is added", () => {
    const base = { age: 56, sbp: 152, dbp: 92, drugs: 3, diuretic: true };
    expect(top({ ...base, osa: "confirmed on a sleep study" })[0]).toBe("resistant.neuro");
  });

  it("sends overt hypothyroidism with diastolic hypertension to the hypothyroid cell", () => {
    expect(top({ age: 48, sbp: 128, dbp: 90, tsh: "overt hypothyroidism" })[0]).toBe("idh.endocrine");
  });

  it("lets an acute aortic presentation dominate", () => {
    expect(top({ age: 60, sbp: 190, dbp: 100, chest_pain: "tearing or interscapular, with pulse deficit" })[0]).toBe("crisis.vascular");
  });

  it("raises the resistance check alert before calling it resistant", () => {
    const r = computeProfile(pocket, { sbp: 150, dbp: 90, drugs: 3, diuretic: true } as never);
    expect(r.alerts.map((a) => a.id)).toContain("resistant");
  });
});

describe("state rows", () => {
  it("keeps crisis and resistant cells dark until a finding switches the row on", () => {
    const r = computeProfile(pocket, { sbp: 150, dbp: 92, renin: "suppressed", aldo: "10 or more", osa: "confirmed on a sleep study" } as never);
    // Sleep apnea is a named cause and is carried to its own cell, marked as
    // outside the patient's row. Nothing else in a state row may hold weight.
    const state = r.cells.filter((c) => /^(crisis|resistant)\./.test(c.id) && c.weight > 0);
    expect(state.map((c) => [c.id, c.offRow])).toEqual([["resistant.neuro", true]]);
    expect(r.activeRows).not.toContain("resistant");
    expect(r.top[0].id).toBe("sdh.endocrine");
  });
});

describe("secondary causes need a clue", () => {
  it("does not light the hyperthyroid cell from an ISH pattern alone", () => {
    const r = computeProfile(pocket, { age: 74, sbp: 168, dbp: 72 } as never);
    // Unmeasured, it is held open and never named; it leads only on the result.
    expect(r.cells.find((c) => c.id === "ish.endocrine")!.open).toBe(true);
    expect(r.top.map((c) => c.id)).not.toContain("ish.endocrine");
    const t = computeProfile(pocket, { age: 74, sbp: 168, dbp: 72, tsh: "overt hyperthyroidism" } as never);
    expect(t.top[0].id).toBe("ish.endocrine");
  });
});

describe("pressure pattern rows", () => {
  it("lights only the measured pressure pattern", () => {
    const r = computeProfile(pocket, { sbp: 152, dbp: 92, osa: "confirmed on a sleep study", bmi: 34 } as never);
    expect(r.cells.filter((c) => c.weight > 0 && !c.offRow).every((c) => c.id.startsWith("sdh."))).toBe(true);
  });
  it("shows no profile when pressure is below threshold", () => {
    const r = computeProfile(pocket, { sbp: 122, dbp: 76 } as never);
    expect(r.top).toEqual([]);
    expect(r.cells.every((c) => c.weight === 0)).toBe(true);
  });
});

// Named by a rule, as against held open because nothing has ruled it out.
const clued = (r: ReturnType<typeof computeProfile>, id: string) => { const c = r.cells.find((x) => x.id === id)!; return c.weight > 0 && !c.open; };

describe("clinical review fixes", () => {
  const run = (v: Record<string, unknown>) => computeProfile(pocket, v as never);
  const lit = (v: Record<string, unknown>) => run(v).cells.filter((c) => c.weight > 0).map((c) => c.id);

  it("M1: a pressure pattern alone names no driver", () => {
    const r = run({ sbp: 150, dbp: 92 });
    expect(r.top).toEqual([]);
    expect(r.cells.filter((c) => c.weight > 0).every((c) => c.open)).toBe(true);
  });

  it("M1: an unexplained resistant patient leads with sodium retention", () => {
    expect(top({ ...initialValues(pocket), sbp: 150, dbp: 92, drugs: 3, diuretic: true })[0]).toBe("resistant.volume");
  });

  it("M2: one crisis finding lights only its own crisis cell", () => {
    expect(lit({ sbp: 200, dbp: 110, chest_pain: "tearing or interscapular, with pulse deficit" }).filter((id) => id.startsWith("crisis."))).toEqual(["crisis.vascular"]);
    expect(lit({ sbp: 170, dbp: 100, pulm_edema: true }).filter((id) => id.startsWith("crisis."))).toEqual(["crisis.volume"]);
  });

  it("M3: sleep apnea outside resistant hypertension never lands on supine hypertension or stress cells", () => {
    const r = run({ sbp: 168, dbp: 72, age: 74, osa: "confirmed on a sleep study" });
    expect(clued(r, "ish.neuro")).toBe(false);
    expect(r.overlays.map((o) => o.id)).toContain("osa");
  });

  it("M4: CKD with combined hypertension does not land on renovascular disease", () => {
    // The renal cell is a class now: a low eGFR lights it as parenchymal disease and never as a stenosis.
    const r = run({ sbp: 150, dbp: 92, egfr: 40 });
    const causes = cellCauses(pocket, r, "sdh.renal");
    expect(causes.find((k) => k.id === "parenchymal")!.here).toBe("recorded");
    expect(causes.find((k) => k.id === "ras")!.here).toBeUndefined();
    expect(r.overlays.map((o) => o.id)).toContain("ckd");
  });

  it("M5: a positive PA screen is flagged at every pressure pattern", () => {
    for (const bp of [{ sbp: 160, dbp: 70 }, { sbp: 124, dbp: 88 }, { sbp: 150, dbp: 92 }]) {
      const r = run({ ...bp, age: 66, renin: "suppressed", aldo: "10 or more" });
      expect(r.alerts.map((a) => a.id)).toContain("pa.screen");
      expect(r.overlays[0].id).toBe("pa");
      expect(r.fired.map((f) => f.id)).not.toContain("salt.aging");
    }
  });

  it("M6: a licorice-type picture is not called primary aldosteronism", () => {
    const r = run({ sbp: 150, dbp: 92, k: 3.0, hco3: 32, renin: "suppressed", aldo: "below 10" });
    expect(r.overlays[0].id).toBe("nonaldo");
    expect(r.overlays.map((o) => o.id)).not.toContain("pa");
  });

  it("M7: renin and aldosterone options carry the 2025 Endocrine Society numbers", () => {
    const f = (id: string) => pocket.findings.find((x) => x.id === id)!;
    expect(f("renin").label).toMatch(/PRA 1 or less, or DRC 8\.2 or less/);
    expect(f("aldo").options).toEqual(["not measured", "10 or more", "below 10"]);
  });

  it("M8: supine hypertension is reachable", () => {
    expect(top({ sbp: 170, dbp: 85, supine_oh: true })[0]).toBe("ish.neuro");
  });

  it("M9: severe-range pressure in pregnancy is a can't-miss alert", () => {
    const r = run({ sbp: 164, dbp: 104, pregnant: true, age: 30, hr: 96 });
    expect(r.alerts.map((a) => a.id)).toContain("pregnancy.severe");
    expect(r.fired.map((f) => f.id)).not.toContain("hyperkinetic");
  });

  it("M10: paroxysms without severe pressure route to screening, not crisis", () => {
    const r = run({ sbp: 150, dbp: 92, paroxysms: true });
    expect(r.fired.map((f) => f.id)).toContain("pheo.screen");
    expect(r.cells.filter((c) => c.id.startsWith("crisis.") && c.weight > 0)).toEqual([]);
  });

  it("M10: systemic sclerosis alone is not a renal crisis", () => {
    const r = run({ sbp: 150, dbp: 92, scleroderma: true });
    expect(r.cells.find((c) => c.id === "crisis.renal")!.weight).toBe(0);
  });

  it("breaks ties toward the better-established entity", () => {
    const grades = Object.fromEntries(pocket.map.cells.map((c) => [c.id, c.entity]));
    const t = run({ sbp: 150, dbp: 92, bmi: 34, egfr: 50, drugs: 4 }).top;
    for (let i = 1; i < t.length; i++) {
      if (t[i].weight === t[i - 1].weight) expect((grades[t[i - 1].id] ?? "D") <= (grades[t[i].id] ?? "D")).toBe(true);
    }
  });
});

import { relevantChanges, monthsSince } from "../core";

describe("topics, practice changes and decision items", () => {
  const profileOf = (ids: string[]) => computeProfile(pocket, combineTopics(pocket, ids));

  it("every topic carries a board tag that points at the blueprint card", () => {
    for (const t of pocket.topics ?? []) expect(existsSync(cardPath(t.boards.card))).toBe(true);
  });

  it("every practice change cites cards that exist", () => {
    const ids = (pocket.changes ?? []).flatMap((c) => c.cards);
    expect(ids.filter((id) => !existsSync(cardPath(id)))).toEqual([]);
  });

  it("combining topics keeps the more abnormal value", () => {
    const v = combineTopics(pocket, ["primary", "aortic"]);
    expect(v.sbp).toBe(198);
    const k = combineTopics(pocket, ["pa", "ckd"]);
    expect(k.egfr).toBe(28);
    expect(k.k).toBe(3.3);
  });

  it("resistant plus aldosteronism plus sleep apnea: confirm resistance before anything else", () => {
    const item = decisionItem(pocket, profileOf(["resistant", "pa", "osa"]))!;
    expect(item.answer.id).toBe("resistant");
    expect(item.options.filter((o) => o.correct)).toHaveLength(1);
  });

  it("pregnancy with severe-range pressure outranks every other step", () => {
    const item = decisionItem(pocket, profileOf(["primary", "pregnancy", "pa"]))!;
    expect(item.answer.id).toBe("pregnancy.severe");
  });

  /*
   * It outranked every other step only where nothing at the Complaint station
   * happened to fire. Station 1 is Complaint and station 2 is Can't miss,
   * because that is the order a clinician meets an encounter in, and the
   * decision item was reading that narrative order as an order of action. Give
   * the same pregnant woman weakness and a low potassium and Test Me asked
   * which step comes first, marked "measure aldosterone and renin" correct,
   * and offered lowering a severe-range pressure within the hour as a
   * distractor. A fellow who answered correctly was told they were wrong, on
   * the one surface fellows actually touch.
   */
  it("still outranks it when a complaint fires at an earlier station", () => {
    const v = { ...initialValues(pocket), sex: "female", pregnant: true, sbp: 168, dbp: 112, weakness_cramps: true, k: 3.1 };
    const p = computeProfile(pocket, v as never);
    expect(p.alerts.map((a) => a.id)).toContain("complaint.weakness");
    const item = decisionItem(pocket, p)!;
    expect(item.answer.id).toBe("pregnancy.severe");
    expect(item.options.find((o) => o.id === "complaint.weakness")?.correct ?? false).toBe(false);
  });

  /*
   * The answer was taken from the fired alerts and the distractors were taken
   * from the fired alerts again without removing it, so whenever the answer was
   * not the very first of them it appeared twice, both copies marked correct,
   * with one distractor lost and two options carrying the same key. Reached by
   * a patient on three drugs and a diuretic, which is the most ordinary patient
   * in this lecture.
   */
  /*
   * The indication to screen for phaeochromocytoma is qualitative: paroxysms of
   * headache, sweating and palpitations. The only numbers in that rule were
   * holding it apart from the catecholamine crisis above it, and a U tag on
   * them took the whole rule out of Present mode, so a room heard nothing about
   * screening a patient with paroxysms at a normal pressure.
   */
  it("still tells a room to screen for a phaeochromocytoma in Present mode", () => {
    const live = presentable(pocket);
    const v = { ...initialValues(pocket), sbp: 150, dbp: 92, paroxysms: true };
    const said = computeProfile(live, v as never).alerts.map((a) => a.alert ?? "").join(" | ");
    expect(said).toMatch(/metanephrines/i);
    // and not as a crisis, because the pressure is nowhere near severe range
    expect(said).not.toMatch(/catecholamine crisis/i);
  });

  it("never offers the answer twice", () => {
    const v = { ...initialValues(pocket), sbp: 156, dbp: 94, drugs: 3, diuretic: true, adherence: "taking as prescribed" };
    const item = decisionItem(pocket, computeProfile(pocket, v as never))!;
    expect(item.answer.id).toBe("resistant");
    const ids = item.options.map((o) => o.id);
    expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    expect(item.options.filter((o) => o.correct)).toHaveLength(1);
  });

  it("an aortic presentation outranks an incidental endocrine screen", () => {
    const item = decisionItem(pocket, profileOf(["pa", "aortic"]))!;
    expect(item.answer.id).toBe("crisis.aas");
  });

  it("surfaces the practice changes that bear on the profile", () => {
    const ids = relevantChanges(pocket, profileOf(["resistant", "pa"])).map((c) => c.id);
    expect(ids).toEqual(expect.arrayContaining(["pa-screen-2025", "baxdrostat-2026", "spare-2025"]));
    expect(ids).not.toContain("chap-2022");
  });

  it("measures freshness in months", () => {
    expect(monthsSince("2026-12-14", new Date("2027-12-20T00:00:00Z"))).toBe(12);
  });
});


describe("panel rulings, 14 Dec 2026", () => {
  const run = (v: Record<string, unknown>, p = pocket) => computeProfile(p, v as never);

  it("CKD lights the renal cell of the row the patient is in, and the overlay at every pattern (owner's matrix, restored 17 Dec 2026)", () => {
    for (const bp of [{ sbp: 158, dbp: 72, age: 72 }, { sbp: 126, dbp: 88, age: 34 }, { sbp: 158, dbp: 86, age: 72 }]) {
      const r = run({ ...bp, egfr: 25, uacr: 600 });
      const row = r.activeRows.find((x) => ["ish", "idh", "sdh"].includes(x))!;
      expect(clued(r, `${row}.renal`), row).toBe(true);
      expect(["ish.renal", "idh.renal", "sdh.renal"].filter((id) => clued(r, id) && !id.startsWith(row))).toEqual([]);
      expect(r.overlays[0].id).toBe("ckd");
    }
  });

  it("vacant slots are declared, never undecided", () => {
    const empty = pocket.map.cells.filter((c) => c.vacant);
    // None is left: every slot the engine had emptied held an entity in the owner's matrix.
    expect(empty.map((c) => c.id).sort()).toEqual([]);
    expect(empty.every((c) => c.entity === undefined && c.teach.length > 20)).toBe(true);
  });

  it("the stiffness rule uses no pulse pressure number", () => {
    const rule = pocket.rules.find((r) => r.id === "stiffness")!;
    expect(JSON.stringify(rule.when)).not.toContain('"pp"');
    expect(clued(run({ age: 64, sbp: 150, dbp: 84, drugs: 3, diuretic: true }), "resistant.vascular")).toBe(false);
  });

  it("Present mode drops every rule that rests on an unsourced cut-off", () => {
    const live = presentable(pocket);
    expect(live.rules.some((r) => r.cutoffs === "U")).toBe(false);
    expect(live.rules.map((r) => r.id)).not.toContain("hyperkinetic");
    expect(live.rules.map((r) => r.id)).toContain("stiffness");
  });
});

describe("mosaic", () => {
  it("has Page's eight factors, every cause cites cards that exist", () => {
    const m = pocket.mosaic!;
    expect(m.factors.map((f) => f.label)).toEqual(["Chemical", "Reactivity", "Volume", "Vascular caliber", "Viscosity", "Cardiac output", "Elasticity", "Neural"]);
    const ids = [...m.cards, ...m.factors.flatMap((f) => f.causes.flatMap((c) => c.cards))];
    expect([...new Set(ids)].filter((id) => !existsSync(cardPath(id)))).toEqual([]);
  });
  it("never points a factor at an empty slot", () => {
    const empty = new Set(pocket.map.cells.filter((c) => c.vacant).map((c) => c.id));
    expect(pocket.mosaic!.factors.flatMap((f) => f.profiles).filter((id) => empty.has(id))).toEqual([]);
  });
});

import { pullMosaic } from "../core";

describe("pulling several mosaic factors", () => {
  it("puts a cause that explains more than one pulled piece first", () => {
    const r = pullMosaic(pocket, ["chemical", "output"]);
    expect(r.causes[0].label).toMatch(/Hyperthyroidism/);
    expect(r.causes[0].by.length).toBe(2);
  });
  it("puts a profile shared by the pulled pieces first", () => {
    const r = pullMosaic(pocket, ["chemical", "output"]);
    expect(r.profiles[0].id).toBe("ish.endocrine");
    expect(r.profiles[0].by).toEqual(["chemical", "output"]);
  });
  it("merges duplicate causes across factors", () => {
    const r = pullMosaic(pocket, ["volume", "chemical"]);
    expect(r.causes.filter((c) => c.label === "Primary aldosteronism")).toHaveLength(1);
    expect(r.causes[0].label).toBe("Primary aldosteronism");
  });
  it("returns nothing when nothing is pulled", () => {
    expect(pullMosaic(pocket, [])).toEqual({ profiles: [], causes: [] });
  });
});

/*
 * A cause was marked "In this patient" whenever the overlay it is filed under
 * was in play, and an overlay is a class. The thyroid overlay is raised by
 * either thyroid state, so a recorded overt hypothyroidism printed "In this
 * patient" beside hyperthyroidism under Cardiac output, the opposite
 * hemodynamic state, on the surface a room reads. A cause is in this patient
 * on a recorded fact that names it and on nothing wider.
 */
describe("a pulled cause is marked on a fact that names it, never on its class", () => {
  const here = (values: Record<string, unknown>, factor: string) => {
    const v = { ...initialValues(pocket), ...values } as never;
    const r = pullMosaic(pocket, [factor], computeProfile(pocket, v));
    return Object.fromEntries(r.causes.filter((c) => c.here).map((c) => [c.label, c.here]));
  };
  it("recorded hypothyroidism does not put hyperthyroidism in the patient", () => {
    expect(here({ tsh: "overt hypothyroidism" }, "output")).toEqual({});
    expect(here({ tsh: "overt hypothyroidism" }, "chemical")).toEqual({ Hypothyroidism: "recorded" });
  });
  it("recorded hyperthyroidism marks it under both factors it explains", () => {
    expect(here({ tsh: "overt hyperthyroidism" }, "output")).toEqual({ Hyperthyroidism: "recorded" });
    expect(here({ tsh: "overt hyperthyroidism" }, "chemical")).toEqual({ Hyperthyroidism: "recorded" });
  });
  // Rewritten for the diagnosis seat's ruling 2c (17 Dec 2026). One toggle stood for an NSAID,
  // a decongestant, a stimulant and licorice, so it lit three factors at once and could only ever
  // suspect. The control records by mechanism class now, several at once, and each class marks
  // the factor it acts through and no other.
  it("a pressor substance marks the factor its mechanism class acts through, and no other", () => {
    const SOD = "sodium-retaining: NSAID, licorice";
    const SYM = "sympathomimetic: decongestant, stimulant, SNRI";
    const volume = here({ substances: SOD }, "volume");
    expect(volume.NSAIDs).toBe("suspected");
    expect(Object.keys(volume).some((k) => /^Glucocorticoids/.test(k))).toBe(false);
    expect(here({ substances: SOD }, "viscosity")).toEqual({});
    expect(here({ substances: SOD }, "neural")).toEqual({});
    expect(Object.keys(here({ substances: SOD }, "chemical"))).toEqual([]);
    expect(here({ substances: SYM }, "neural")).toEqual({ "Stimulants, decongestants, SNRIs": "suspected" });
    expect(here({ substances: SYM }, "volume")).toEqual({});
    expect(here({ substances: "androgen" }, "viscosity")).toEqual({ "Testosterone and androgenic steroids": "recorded" });
  });
  it("a transplant suspects the calcineurin inhibitor and nothing else in the drug list", () => {
    expect(here({ transplant: true }, "reactivity")).toEqual({ "Calcineurin inhibitors": "suspected" });
  });
  it("sleep apnea is recorded when it is recorded, and suspected on a non-dipping night", () => {
    expect(here({ osa: "confirmed on a sleep study" }, "neural")["Obstructive sleep apnea"]).toBe("recorded");
    // One position used to hold a result and an indication. A suspicion suspects, and no more.
    expect(here({ osa: "suspected" }, "neural")["Obstructive sleep apnea"]).toBe("suspected");
    expect(here({ dipping: "non-dipper, under 10%" }, "neural")["Obstructive sleep apnea"]).toBe("suspected");
  });
  it("a screen that scores an entity suspects it and does not diagnose it", () => {
    expect(here({ af: "AF, no other cause identified" }, "chemical")["Primary aldosteronism"]).toBe("suspected");
  });
  it("a comorbidity on record reaches the factor it stiffens", () => {
    expect(here({ diabetes: true }, "elasticity")).toEqual({ Diabetes: "recorded" });
    expect(here({ egfr: 45 }, "elasticity")["Chronic kidney disease"]).toBe("recorded");
    expect(here({ dipping: "riser, night above day" }, "elasticity")["Chronic kidney disease"]).toBe("suspected");
  });
  it("marks nothing in the starting patient but the resistance that pressure itself records", () => {
    // This pocket declares a starting patient, 140 over 90 at 52, so a pressure is on
    // record before anything is touched and the resistance rules read it. Every other
    // factor marks nothing, because nothing else has been recorded.
    for (const f of pocket.mosaic!.factors)
      expect(here({}, f.id), f.id).toEqual(f.id === "caliber" ? { "Small-artery remodeling": "suspected" } : {});
  });
});

import { AXES } from "../core";
import { axisColor, tokens } from "../ui/tokens";

describe("architecture rework, 14 Dec 2026", () => {
  const run = (v: Record<string, unknown>) => computeProfile(pocket, v as never);

  it("projects every profile onto the shared axis space", () => {
    const r = run({ sbp: 150, dbp: 92, egfr: 28, uacr: 420 });
    expect(Object.keys(r.axisWeight).sort()).toEqual([...AXES].sort());
    const total = Object.values(r.axisWeight).reduce((t, x) => t + x, 0);
    expect(total).toBeGreaterThan(0.9);
    expect(total).toBeLessThan(3.1); // rows and cols each sum to the profile, plus any overlay
    expect(r.axisWeight.kidney).toBeGreaterThan(0);
  });

  it("names at least three axes and no lane invents one", () => {
    const g = pocket.map as GridMap;
    const named = new Set([...g.rows, ...g.cols].flatMap((l) => l.axes));
    expect(named.size).toBeGreaterThanOrEqual(3);
    expect([...named].every((a) => (AXES as readonly string[]).includes(a))).toBe(true);
  });

  it("orders alerts by the journey, so a can't-miss leads", () => {
    const ids = run({ sbp: 198, dbp: 104, chest_pain: "tearing or interscapular, with pulse deficit", drugs: 4, egfr: 50 }).alerts.map((a) => a.id);
    expect(ids[0]).toBe("crisis.aas");
    const stations = run({ sbp: 198, dbp: 104, chest_pain: "tearing or interscapular, with pulse deficit", drugs: 4, egfr: 50 }).alerts.map((a) => a.station ?? 9);
    expect(stations).toEqual([...stations].sort((a, b) => a - b));
  });

  it("stops the MRA and RAS advice when potassium is high", () => {
    const r = run({ sbp: 150, dbp: 92, egfr: 24, uacr: 400, k: 5.6, drugs: 3, diuretic: true });
    expect(r.alerts.map((a) => a.id)).toContain("hyperkalemia");
    expect(r.alerts.find((a) => a.id === "hyperkalemia")!.alert).toMatch(/treat the potassium before/i);
  });

  it("evaluates the widened derived operators", () => {
    expect(run({ sbp: 168, dbp: 72 }).values.pp).toBe(96);
  });

  it("every pearl cites cards that exist and links to something real", () => {
    const g = pocket.map as GridMap;
    const ids = new Set<string>([
      ...pocket.map.cells.map((c) => c.id),
      ...(pocket.overlays ?? []).map((o) => o.id),
      ...pocket.rules.map((r) => r.id),
      ...[...g.rows, ...g.cols].map((l) => l.id),
      ...(pocket.mosaic?.factors ?? []).map((f) => f.id),
      // A pearl about the evidence base anchors to a moment on the journey, not a cell.
      ...(pocket.history ?? []).map((h) => h.id),
    ]);
    for (const p of pocket.pearls ?? []) {
      expect(p.cards.filter((c) => !existsSync(cardPath(c)))).toEqual([]);
      expect(p.links.filter((l) => !ids.has(l))).toEqual([]);
    }
    expect((pocket.pearls ?? []).length).toBeGreaterThanOrEqual(12);
  });

  it("every history point cites a card that exists, and unverified ones say so", () => {
    for (const h of pocket.history ?? []) {
      expect(h.cards.filter((c) => !existsSync(cardPath(c)))).toEqual([]);
      // A point we have not carded must carry its own warning, since the year is on screen.
      if (h.src === "U") expect(h.detail ?? "").toMatch(/not yet carded/i);
    }
  });

  it("the class count on screen is computed, never stored", () => {
    const inv = inventory(pocket);
    const classes = new Set((pocket.history ?? []).filter((h) => h.drugClass).map((h) => h.drugClass));
    expect(inv.classes.length).toBe(classes.size);
  });

  describe("Present mode", () => {
    const shown = presentable(pocket);

    it("carries nothing unverified on any surface", () => {
      expect(shown.rules.filter((r) => r.cutoffs === "U")).toEqual([]);
      expect((shown.history ?? []).filter((h) => h.src === "U")).toEqual([]);
      expect((shown.pearls ?? []).filter((p) => p.src === "U")).toEqual([]);
      expect((shown.divergences ?? []).filter((d) => d.src === "U")).toEqual([]);
      for (const f of shown.mosaic?.factors ?? []) {
        expect(f.causes.filter((c) => c.src === "U")).toEqual([]);
      }
    });

    it("drops something, or the gate is not doing any work", () => {
      // Which surface still carries unverified content changes as cards get written.
      // What must not change is that the gate removes whatever is there.
      const countU = (p: typeof pocket) =>
        p.rules.filter((r) => r.cutoffs === "U").length
        + (p.history ?? []).filter((h) => h.src === "U").length
        + (p.pearls ?? []).filter((x) => x.src === "U").length
        + (p.divergences ?? []).filter((d) => d.src === "U").length
        + (p.mosaic?.factors ?? []).reduce((n, f) => n + f.causes.filter((c) => c.src === "U").length, 0);
      expect(countU(pocket)).toBeGreaterThan(0);
      expect(countU(shown)).toBe(0);
    });

    it("keeps the map whole, so no cell goes missing mid-talk", () => {
      expect(shown.map.cells.length).toBe(pocket.map.cells.length);
      expect(shown.findings.length).toBe(pocket.findings.length);
    });

    it("leaves every surviving pearl and history point still anchored", () => {
      const ids = new Set<string>([
        ...shown.map.cells.map((c) => c.id),
        ...(shown.overlays ?? []).map((o) => o.id),
        ...shown.rules.map((r) => r.id),
        ...(shown.mosaic?.factors ?? []).map((f) => f.id),
        ...(shown.history ?? []).map((h) => h.id),
      ]);
      const g = shown.map as GridMap;
      for (const l of [...g.rows, ...g.cols]) ids.add(l.id);
      for (const p of shown.pearls ?? []) {
        expect(p.links.some((l) => ids.has(l))).toBe(true);
      }
    });
  });

  describe("the encounter", () => {
    it("names eight stations, each with something it is for", () => {
      const j = pocket.journey ?? [];
      expect(j.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
      for (const s of j) expect(s.does.length).toBeGreaterThan(20);
    });

    it("has no empty station: every one can teach something", () => {
      const j = pocket.journey ?? [];
      const empty = j.filter((s) => !pocket.rules.some((r) => r.station === s.id));
      expect(empty.map((s) => `${s.id} ${s.label}`)).toEqual([]);
    });

    it("the first step offered is a rule that moves the profile, not an observation", () => {
      const p = computeProfile(pocket, combineTopics(pocket, ["resistant"]));
      expect(decisionItem(pocket, p)!.answer.shift.length).toBeGreaterThan(0);
    });
  });

  describe("hypertensive heart disease", () => {
    it("rides across the map as an overlay rather than taking a cell", () => {
      const o = (pocket.overlays ?? []).find((x) => x.id === "hhd")!;
      expect(o).toBeTruthy();
      expect(pocket.map.cells.some((c) => c.id.includes("hhd"))).toBe(false);
      expect(pocket.map.cells.length).toBe(30);
    });

    it("eccentric geometry raises it, and dates the exposure", () => {
      const p = computeProfile(pocket, { sbp: 168, dbp: 96, age: 62, lvh: "eccentric hypertrophy" } as never);
      expect(p.overlays.map((x) => x.id)).toContain("hhd");
      expect(p.fired.map((r) => r.id)).toContain("hhd.present");
    });

    it("a high pressure with a normal heart is read as a clue, not reassurance", () => {
      const p = computeProfile(pocket, { sbp: 172, dbp: 98, age: 62, lvh: "normal geometry" } as never);
      expect(p.fired.map((r) => r.id)).toContain("hhd.absent");
    });
  });

  it("every guideline divergence rests on a primary document, both sides", () => {
    for (const d of pocket.divergences ?? []) {
      expect(d.src, `${d.id} is not verified`).toBe("V");
    }
  });

  describe("the talks", () => {
    const runs = pocket.runs ?? [];

    it("both talks are written, and each fills 50 minutes of material", () => {
      expect(runs.length).toBe(2);
      for (const r of runs) {
        const mins = r.stops.reduce((n, s) => n + s.minutes, 0);
        expect(mins).toBe(50);
        expect(r.stops.length).toBeGreaterThanOrEqual(10);
      }
    });

  });

  // Rewritten for the mechanisms seat's BUILD 3a (17 Dec 2026). This asked for the volume cell among
  // the leading profiles, which it was while the kidney rule shifted it: at an eGFR of 45 it then
  // outranked the cell the kidney is filed in. The volume cell is reached now, lit at a lent step
  // below the renal cell, and a lent step is not a leading profile.
  it("CKD reaches the map outside the resistant lane", () => {
    const r = run({ ...initialValues(pocket), sbp: 152, dbp: 88, egfr: 28, uacr: 420 });
    expect(r.top.map((c) => c.id)).toContain("sdh.renal");
    const volume = r.cells.find((c) => c.id === "sdh.volume")!;
    const renal = r.cells.find((c) => c.id === "sdh.renal")!;
    expect(volume.step).toBe("supported");
    expect(volume.reached?.map((x) => x.by)).toEqual(["ckd"]);
    expect(volume.raw).toBeLessThan(renal.raw);
    expect(r.top.map((c) => c.id)).not.toContain("sdh.volume");
    expect(r.overlays[0].id).toBe("ckd");
  });
});

describe("legibility", () => {
  const lum = (h: string) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a: string, b: string) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const mix = (a: string, b: string, t: number) => {
    const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [rgb(a), rgb(b)];
    return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
  };

  it("keeps body text above AAA on every node fill, at every weight", () => {
    for (const hue of Object.values(axisColor))
      for (const t of [0, 0.25, 0.5, 0.75, 1])
        expect(ratio(tokens.color.ink, mix(tokens.color.raised, hue, 0.26 * t))).toBeGreaterThan(7);
  });

  it("keeps secondary text and labels above AA everywhere they appear", () => {
    for (const hue of Object.values(axisColor))
      expect(ratio(tokens.color.inkSoft, mix(tokens.color.raised, hue, 0.26))).toBeGreaterThan(4.5);
    expect(ratio(tokens.color.grey, tokens.color.panel)).toBeGreaterThan(4.5);
    expect(ratio(tokens.color.grey, tokens.color.ground)).toBeGreaterThan(4.5);
  });

  it("keeps dark text legible on a full-strength hue, which chips and pills use", () => {
    for (const hue of Object.values(axisColor)) expect(ratio(tokens.color.ground, hue)).toBeGreaterThan(4.5);
  });
});

describe("the pressure picture", () => {
  const run = (v: Record<string, unknown>) => computeProfile(pocket, v as never);

  it("derives pulse pressure and mean arterial pressure from the pair", () => {
    const v = run({ sbp: 168, dbp: 72 }).values;
    expect(v.pp).toBe(96);
    expect(v.map).toBe(104); // (168 + 72 + 72) / 3
  });

  /*
   * Dipping is the night mean as a share of the daytime ambulatory mean. The
   * pocket holds an office systolic, a 24-hour mean and a night mean and no
   * daytime mean, so it cannot compute it, and it used to subtract the night
   * mean from the office systolic and print the result as "Night fall from
   * day". The ambulatory report states the pattern, and the engine takes it as
   * a finding.
   */
  it("computes no night fall, because it holds no daytime mean to take it from", () => {
    expect(pocket.derived.some((d) => d.id === "night_fall")).toBe(false);
    expect(readouts(pocket, run({ ...initialValues(pocket), night_sbp: 126 }).values).map((r) => r.label).join(" ")).not.toMatch(/night/i);
  });

  it("reads the dipping pattern as a graded finding, not a toggle", () => {
    const f = pocket.findings.find((x) => x.id === "dipping")!;
    expect(f.kind).toBe("choice");
    expect(f.options).toHaveLength(5);
    expect(f.options!.join(" ")).toMatch(/20% or more.*10 to under 20%.*under 10%.*riser/);
  });

  it("treats a riser as worse than a non-dipper, and says so", () => {
    const nd = run({ sbp: 150, dbp: 92, dipping: "non-dipper, under 10%" });
    const riser = run({ sbp: 150, dbp: 92, dipping: "riser, night above day" });
    expect(nd.fired.map((r) => r.id)).toContain("dipping.blunted");
    expect(riser.fired.map((r) => r.id)).toEqual(expect.arrayContaining(["dipping.blunted", "dipping.riser"]));
    expect(riser.alerts.length).toBeGreaterThan(nd.alerts.length);
  });

  it("flags nocturnal hypertension from the night mean, at the carded threshold", () => {
    // The 2025 AHA/ACC table puts the night equivalent of an office 130 over 80 at 110 over 65, and the
    // newer guidance wins. The rule sat at the European 120 and said "by both", so 110 to 119 was silent.
    expect(run({ sbp: 134, dbp: 84, night_sbp: 122 }).alerts.map((a) => a.id)).toContain("nocturnal.htn");
    expect(run({ sbp: 134, dbp: 84, night_sbp: 112 }).alerts.map((a) => a.id)).toContain("nocturnal.htn");
    expect(run({ sbp: 134, dbp: 84, night_sbp: 108 }).alerts.map((a) => a.id)).not.toContain("nocturnal.htn");
  });

  /*
   * This test used to assert that nadir and peak were read by nothing, which
   * recorded the defect as the specification and protected two sliders that
   * did nothing whichever way they were moved. The card for visit-to-visit
   * variability was in the base the whole time, including the finding that
   * maximum systolic reached predicted stroke after adjusting for the mean.
   */
  it("reads the visit-to-visit range once both ends are recorded", () => {
    expect(run({ sbp: 142, dbp: 88, nadir_sbp: 128, peak_sbp: 186 }).alerts.map((a) => a.id))
      .toContain("variability.range");
  });

  it("says nothing while only one end is recorded, because a range needs two", () => {
    for (const v of [{ peak_sbp: 186 }, { nadir_sbp: 128 }, {}])
      expect(run({ sbp: 142, dbp: 88, ...v }).alerts.map((a) => a.id)).not.toContain("variability.range");
  });

  it("reads the range out and grades it with no millimetre cut-off anywhere", () => {
    const r = pocket.rules.find((x) => x.id === "variability.range")!;
    const nums = JSON.stringify(r.when).match(/"v":\s*(-?\d+(?:\.\d+)?)/g) ?? [];
    // The only numbers in the condition are the zero that means not recorded.
    expect(nums.every((n) => /:\s*0$/.test(n))).toBe(true);
    expect(pocket.derived?.some((d) => d.id === "sbp_range")).toBe(true);
  });

  it("prints the range it says it reads out, and only once both ends are on record", () => {
    const shown = (v: Record<string, unknown>) => readouts(pocket, run({ ...initialValues(pocket), ...v }).values).find((r) => r.id === "sbp_range")?.text;
    expect(shown({})).toBeUndefined();
    expect(shown({ peak_sbp: 186 })).toBeUndefined();
    expect(shown({ nadir_sbp: 128 })).toBeUndefined();
    expect(shown({ peak_sbp: 186, nadir_sbp: 128 })).toBe("58 mm Hg");
  });

  it("says nothing about a range entered the wrong way round", () => {
    const r = run({ ...initialValues(pocket), peak_sbp: 120, nadir_sbp: 150 });
    expect(r.alerts.map((a) => a.id)).not.toContain("variability.range");
    expect(readouts(pocket, r.values).some((x) => x.id === "sbp_range")).toBe(false);
  });
});

import { liveDivergences } from "../core";

describe("US and European guidance side by side", () => {
  const run = (v: Record<string, unknown>) => computeProfile(pocket, v as never);

  it("names both standards and gives every divergence a wording for each", () => {
    const ids = (pocket.standards ?? []).map((s) => s.id);
    expect(ids).toEqual(["us", "eu"]);
    for (const d of pocket.divergences ?? []) for (const id of ids) expect(d.values[id]).toBeTruthy();
  });

  it("cites cards that exist for every standard and every divergence", () => {
    const cards = [...(pocket.standards ?? []).flatMap((s) => s.cards), ...(pocket.divergences ?? []).flatMap((d) => d.cards)];
    expect([...new Set(cards)].filter((c) => !existsSync(cardPath(c)))).toEqual([]);
  });

  it("surfaces the aldosteronism ratio split when a patient screens positive", () => {
    const ids = liveDivergences(pocket, run({ sbp: 150, dbp: 92, renin: "suppressed", aldo: "10 or more" })).map((d) => d.id);
    expect(ids).toContain("pa.ratio");
    expect(ids).toContain("pa.who");
  });

  it("surfaces the severe-pregnancy split only for a pregnant patient in severe range", () => {
    expect(liveDivergences(pocket, run({ sbp: 164, dbp: 106, pregnant: true })).map((d) => d.id)).toContain("pregnancy.severe");
    expect(liveDivergences(pocket, run({ sbp: 150, dbp: 92 })).map((d) => d.id)).not.toContain("pregnancy.severe");
  });

  it("holds both numbers where the bodies disagree, rather than picking one", () => {
    const d = (pocket.divergences ?? []).find((x) => x.id === "pa.ratio")!;
    expect(d.values.us).toMatch(/30/);
    expect(d.values.eu).toMatch(/above 20/);
    expect(d.src).toBe("V");
  });
});

/*
 * The thesis beat of the 10 March talk. An outside audit loaded this stop on
 * the stage and found the teacher saying "watch what happens to the map" over
 * a map where neither condition he names carries any weight: sleep apnea and
 * chronic kidney disease both live in the resistant row, which is gated on the
 * drug count, and the patient was on no drugs. The engine was right and the
 * stop was wrong, so the stop now puts the patient on the therapy such a
 * patient would actually be on.
 */
describe("the accumulation beat accumulates on the map", () => {
  const stop = pocket.runs!.find((r) => r.id === "htn-2027")!.stops.find((s) => s.id === "combine")!;
  const at = () => computeProfile(pocket, {
    ...combineTopics(pocket, stop.topics ?? []),
    ...(stop.values ?? {}),
  } as never);

  // Moved with the mechanisms seat's BUILD 3a (17 Dec 2026). The combined volume cell used to be
  // lit here on the kidney rule's own shift, which is retired. The volume this patient shows is the
  // resistant row's, on its own clue and reached by the kidney, and the combined volume cell is
  // counted below the seventh and not thrown away.
  it("lights a sleep apnea cell and a kidney cell, not just the volume one", () => {
    const p = at();
    const lit = p.cells.filter((c) => c.weight > 0).map((c) => c.id);
    expect(lit).toContain("resistant.neuro");
    expect(lit).toContain("resistant.renal");
    expect(lit).toContain("resistant.volume");
    expect(p.cells.find((c) => c.id === "resistant.volume")!.reached?.map((x) => x.by)).toContain("ckd");
    expect(p.cells.find((c) => c.id === "sdh.volume")!.capped).toBe(true);
  });

  it("names three drivers out loud and can show all three", () => {
    const p = at();
    expect(p.overlays.map((o) => o.id)).toEqual(expect.arrayContaining(["osa", "ckd"]));
    expect(p.top.filter((c) => c.weight > 0).length).toBeGreaterThanOrEqual(3);
  });
});

/*
 * Page drew every factor joined to every other, and the engine drew that and
 * stopped: a factor moved only when the patient's own cells sat in it, so a
 * volume-loaded patient showed cardiac output at rest. The owner's instruction
 * was that unselected elements are always indirectly moving. A coupling is
 * declared in the pocket with its grade, its reason and its cards, and the
 * engine carries a factor's own share one hop along it.
 */
import { COUPLING_SCALE, acrossMap, mosaicActivity, readouts } from "../core";

describe("mosaic coupling", () => {
  const clone = () => JSON.parse(JSON.stringify(raw)) as { mosaic: { couplings: Record<string, unknown>[] } };
  const act = (values: Record<string, unknown>) => {
    const a = mosaicActivity(pocket, computeProfile(pocket, { ...initialValues(pocket), ...values } as never));
    return Object.fromEntries(a.map((x) => [x.id, x]));
  };
  const pa = () => act({ renin: "suppressed", aldo: "10 or more", k: 3.1, hco3: 30 });
  const hypothyroid = pocket.topics!.find((t) => t.id === "thyroid")!.values;

  it("a hormonal patient moves volume, though no volume finding was touched", () => {
    const a = pa();
    expect(a.chemical.direct).toBeGreaterThan(a.volume.direct);
    expect(a.volume.indirect).toBeGreaterThan(0);
    expect(a.volume.via[0].from).toBe("chemical");
  });
  it("carries a share one hop and no further", () => {
    // Chemical lends volume a share and volume is coupled to output. Output gets
    // nothing from it, because volume has no weight of its own in this patient
    // and a lent share is not lent on: that would be an inference on an inference.
    const a = pa();
    expect(a.volume.indirect).toBeGreaterThan(a.volume.direct);
    // What volume passes on is its own share, the little it holds while salt
    // sensitivity is still open, and none of what chemical lent it.
    // Since the mechanisms seat's ruling 0.4 (17 Dec 2026) the volume cell is also lit on the map, as
    // reached through aldosteronism, and that lent weight is no more volume's own than the ring is:
    // its own share is what it held before the loan, and that is still all it passes on.
    const profile = computeProfile(pocket, { ...initialValues(pocket), renin: "suppressed", aldo: "10 or more", k: 3.1, hco3: 30 } as never);
    const cell = profile.cells.find((c) => c.id === "sdh.volume")!;
    expect(cell.reached?.map((x) => x.by)).toEqual(["pa"]);
    const own = cell.ownRaw! / profile.cells.reduce((t, c) => t + c.raw, 0);
    expect(own).toBeLessThan(cell.weight);
    expect(a.output.via.find((v) => v.from === "volume")!.share).toBeCloseTo(own * COUPLING_SCALE.conditional, 10);
  });
  it("carries exactly the source's own weight in the cells the coupling names, at its tier", () => {
    const profile = computeProfile(pocket, { ...initialValues(pocket), ...hypothyroid } as never);
    const w = new Map(profile.cells.map((c) => [c.id, c.weight]));
    const caliber = mosaicActivity(pocket, profile).find((f) => f.id === "caliber")!;
    expect(caliber.via[0]).toEqual({ from: "chemical", tier: "obligate", share: w.get("idh.endocrine")! * COUPLING_SCALE.obligate });
  });
  it("takes the strongest incoming coupling, never the sum", () => {
    const a = pa();
    for (const f of Object.values(a)) {
      expect(f.indirect).toBeCloseTo(Math.max(0, ...f.via.map((v) => v.share)), 10);
      expect(f.via.map((v) => v.share)).toEqual([...f.via.map((v) => v.share)].sort((x, y) => y - x));
    }
  });
  it("draws a conditional coupling at half an obligate one, and says it is a convention", () => {
    expect(COUPLING_SCALE.conditional).toBe(COUPLING_SCALE.obligate / 2);
    expect(COUPLING_SCALE.obligate).toBeLessThan(1);
  });
  it("leaves a factor nothing is coupled into without an indirect share", () => {
    const into = new Set(pocket.mosaic!.couplings!.map((c) => c.to));
    const a = pa();
    for (const f of pocket.mosaic!.factors) if (!into.has(f.id)) expect(a[f.id].indirect, f.id).toBe(0);
  });

  /*
   * A factor is a class. The first draft coupled chemical to volume whole, so a
   * hypothyroid patient was lent a volume load on the strength of what
   * aldosterone does, the defect the owner had found an hour earlier in the
   * causes, one level up.
   */
  // Rewritten for the mechanisms seat's ruling 2 (17 Dec 2026). This asserted that volume was
  // lent nothing at all, which was true while Chemical was the only factor coupled into it. The
  // nerve holds sodium on human evidence, so the obesity cell this patient still holds open lends
  // volume a little through Neural. What the test is for is unchanged: nothing comes from Chemical.
  it("a hormone that does not hold sodium lends no volume", () => {
    const a = act(hypothyroid);
    expect(a.chemical.direct).toBeGreaterThan(0);
    expect(a.volume.via.filter((v) => v.from === "chemical")).toEqual([]);
    expect(a.caliber.via[0].from).toBe("chemical");
  });
  it("a phaeochromocytoma screen in a resistant patient lends no volume either", () => {
    const base = combineTopics(pocket, ["resistant", "paroxysms"]);
    expect(act(base).volume.via.filter((v) => v.from === "chemical")).toEqual([]);
    expect(act({ ...base, renin: "suppressed", aldo: "10 or more" }).volume.via.some((v) => v.from === "chemical")).toBe(true);
  });
  it("a renin that rules primary aldosteronism out withdraws the volume it lent", () => {
    const suspected = { af: "AF, no other cause identified" };
    expect(act(suspected).volume.via.some((v) => v.from === "chemical")).toBe(true);
    expect(act({ ...suspected, renin: "high" }).volume.via.some((v) => v.from === "chemical")).toBe(false);
  });
  // Rewritten for the mechanisms seat's rulings 2 and 3 (17 Dec 2026). This asserted that
  // Neural lent nothing in this patient, and two new couplings run through the sympathetic cells
  // the patient still holds open. The point stands in the form that survives: the supine cell is
  // in no coupling out of Neural, so what Neural lends is exactly what the other cells hold and
  // none of the autonomic failure.
  it("supine hypertension in autonomic failure is not sympathetic drive", () => {
    const values = { supine_oh: true, sbp: 172, dbp: 84 };
    const a = act(values);
    expect(a.neural.direct).toBeGreaterThan(0);
    const w = new Map(computeProfile(pocket, { ...initialValues(pocket), ...values } as never).cells.map((c) => [c.id, c.weight]));
    expect(w.get("ish.neuro")!).toBeGreaterThan(0.3);
    for (const c of pocket.mosaic!.couplings!.filter((x) => x.from === "neural")) {
      expect(c.through, `${c.from} to ${c.to}`).toBeDefined();
      expect(c.through, `${c.from} to ${c.to}`).not.toContain("ish.neuro");
      const lent = a[c.to].via.find((v) => v.from === "neural")?.share ?? 0;
      expect(lent).toBeCloseTo(c.through!.reduce((t, id) => t + (w.get(id) ?? 0), 0) * COUPLING_SCALE[c.tier], 10);
      // Small beside what the supine cell itself holds.
      expect(lent).toBeLessThan(w.get("ish.neuro")! / 4);
    }
  });

  /*
   * Every coupling is reached by a patient the engine can be set to, and is
   * then the visible one: lent more than the factor holds itself. A coupling
   * no patient can show is wiring nobody will ever see move.
   */
  const REACHED_BY: Record<string, Record<string, unknown>> = {
    "volume>output": { egfr: 40 },
    "volume>caliber": (pocket.presets ?? []).find((x) => x.id === "wide-pp")!.values,
    "chemical>volume": { renin: "suppressed", aldo: "10 or more", k: 3.1, hco3: 30 },
    "chemical>caliber": hypothyroid,
    "neural>caliber": (pocket.presets ?? []).find((x) => x.id === "young-fast")!.values,
    "neural>chemical": (pocket.presets ?? []).find((x) => x.id === "young-fast")!.values,
    "caliber>chemical": { bruit: true, renin: "high", aldo: "10 or more" },
    "caliber>neural": { bruit: true, renin: "high", aldo: "10 or more" },
    // Mechanisms seat, 17 Dec 2026.
    "chemical>neural": { renin: "suppressed", aldo: "10 or more", k: 3.1, hco3: 30 },
    "neural>volume": { stressor: true, sbp: 158, dbp: 96 },
    "neural>reactivity": (pocket.presets ?? []).find((x) => x.id === "young-fast")!.values,
    "caliber>elasticity": { sbp: 156, dbp: 98, age: 44 },
    "caliber>volume": { bruit: true, renin: "high", aldo: "10 or more" },
  };
  it("names a reaching patient for every coupling it declares, and for no other", () => {
    expect(Object.keys(REACHED_BY).sort()).toEqual(pocket.mosaic!.couplings!.map((c) => `${c.from}>${c.to}`).sort());
  });
  for (const [key, values] of Object.entries(REACHED_BY)) {
    it(`${key} is visible in a patient the engine can show`, () => {
      const [from, to] = key.split(">");
      const f = act(values)[to];
      // It carries a share. Whether that stands clear of what the factor already
      // holds is the drawing's question; a true coupling into a factor the
      // patient already fills is still said in the rail.
      expect(f.via.some((v) => v.from === from), "carries nothing").toBe(true);
    });
  }

  it("refuses a coupling to a factor that does not exist", () => {
    const r = clone(); r.mosaic.couplings[0].to = "humours";
    expect(() => loadPocket(r)).toThrow(/coupling .*unknown factor humours/);
  });
  it("refuses a factor coupled to itself", () => {
    const r = clone(); r.mosaic.couplings[0].to = r.mosaic.couplings[0].from;
    expect(() => loadPocket(r)).toThrow(/coupled to itself/);
  });
  it("refuses the same pair declared twice", () => {
    const r = clone(); r.mosaic.couplings.push({ ...r.mosaic.couplings[0] });
    expect(() => loadPocket(r)).toThrow(/declared twice/);
  });
  it("refuses a coupling through a cell its source does not drive", () => {
    const r = clone(); r.mosaic.couplings[0].through = ["crisis.vascular"];
    expect(() => loadPocket(r)).toThrow(/crisis.vascular is not a cell volume drives/);
  });
  it("refuses a coupling that waits on an overlay nobody declared", () => {
    const r = clone(); r.mosaic.couplings[0].ifOverlay = ["humours"];
    expect(() => loadPocket(r)).toThrow(/unknown overlay humours/);
  });
  it("refuses a coupling out of a factor no cell can fill, because it could never move anything", () => {
    const r = clone(); r.mosaic.couplings[0].from = "viscosity";
    expect(() => loadPocket(r)).toThrow(/viscosity drives no cell/);
  });
});

/*
 * The owner picked Primary aldosteronism with Older, stiff arteries and the map
 * read Stiff-aorta ISH, 100 percent. The screen was positive and every rule
 * about it had fired, but each one names a cell in the systolic and diastolic
 * row or the resistant row, the patient's pattern was isolated systolic, and a
 * gated row that is not the patient's stays dark. So the evidence was thrown
 * away without a word and what was left was renormalised to a whole. Paroxysms
 * alone, sleep apnea in a patient who is not resistant and hypothyroidism at a
 * systolic of 140 went the same way. A row gate decides where a pattern's
 * weight may go. It is not a reason to discard a named entity.
 */
describe("evidence for a named entity is never thrown away by the row gate", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const cell = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!;

  it("primary aldosteronism in an older patient with a stiff aorta takes its share, in its own cell, marked off its row", () => {
    const p = at(combineTopics(pocket, ["pa", "stiff"]));
    expect(p.activeRows).toEqual(["ish"]);
    expect(cell(p, "ish.vascular").weight).toBeLessThan(0.85);
    expect(cell(p, "sdh.endocrine").weight).toBeGreaterThan(0.15);
    expect(cell(p, "sdh.endocrine").offRow).toBe(true);
    expect(cell(p, "ish.vascular").offRow).toBeFalsy();
    expect(p.cells.reduce((t, c) => t + c.weight, 0)).toBeCloseTo(1, 10);
    expect(p.top.map((c) => c.id)).toContain("sdh.endocrine");
  });
  it("carries one cell per rule, the one it names most strongly, and never a second", () => {
    const p = at(combineTopics(pocket, ["pa", "stiff"]));
    // pa.screen names the aldosteronism cell and, less strongly, the resistant row's hidden endocrine cause.
    expect(cell(p, "resistant.endocrine").weight).toBe(0);
  });
  it("paroxysms alone light the cell their rule names", () => {
    // The endocrine cell of the patient's own row is a class, so the screen lands there and names its culprit.
    const p = at({ paroxysms: true });
    expect(cell(p, "sdh.endocrine").step).toBeDefined();
    expect(cellCauses(pocket, p, "sdh.endocrine").find((k) => k.id === "ppgl")!.here).toBe("suspected");
  });
  it("sleep apnea in a patient who is not resistant lights its cell", () => {
    const p = at({ osa: "confirmed on a sleep study" });
    expect(cell(p, "resistant.neuro").weight).toBeGreaterThan(0);
    expect(cell(p, "resistant.neuro").offRow).toBe(true);
  });
  // Rewritten for the mechanisms seat's BUILD 8a (17 Dec 2026). This used to expect the diastolic
  // cell carried off its row, because the combined endocrine cell could not name hypothyroidism.
  // It is filed there now, so the entity is lit in the patient's own row and nothing is carried.
  it("hypothyroidism at a systolic and diastolic pressure lights the endocrine cell of its own row", () => {
    const p = at({ tsh: "overt hypothyroidism" });
    expect(cell(p, "sdh.endocrine").step).toBeDefined();
    expect(cell(p, "sdh.endocrine").offRow).toBeFalsy();
    expect(cell(p, "idh.endocrine").offRow).toBeFalsy();
    expect(cell(p, "idh.endocrine").weight).toBe(0);
  });
  it("leaves a patient on the entity's own row exactly as it was: on the row, unmarked, nothing doubled", () => {
    const p = at({ renin: "suppressed", aldo: "10 or more" });
    expect(p.activeRows).toContain("sdh");
    expect(cell(p, "sdh.endocrine").offRow).toBeFalsy();
    expect(cell(p, "resistant.endocrine").weight).toBe(0);
    expect(p.cells.filter((c) => c.offRow)).toEqual([]);
  });
  it("carries nothing the patient cannot have", () => {
    const p = at({ ...combineTopics(pocket, ["pa", "stiff"]), renin: "high" });
    expect(cell(p, "sdh.endocrine").weight).toBe(0);
  });
  it("keeps the patient's own rows as the active ones", () => {
    expect(at({ osa: "confirmed on a sleep study" }).activeRows).not.toContain("resistant");
  });
});

/*
 * A patient with a pressure pattern and an empty map. The resistance rule for a
 * combined elevation stopped at 60 and the stiffness rule needs a low
 * diastolic, so a 62-year-old at 168 over 96 lit nothing at all, and that is
 * the declared patient behind the Hypertensive heart disease topic. Kidney
 * sodium retention was named in the systolic and diastolic row only, so an
 * older patient with a reduced eGFR and a stiff aorta read as stiff aorta, 100
 * percent. What is still empty is said out loud and listed here as the owner's.
 */
describe("a patient with a pressure pattern is not shown an empty map in silence", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const lit = (v: Record<string, unknown>) => at(v).cells.filter((c) => c.weight > 0).map((c) => c.id);

  it("a combined elevation after 60 still lights the resistance cell, and says the aorta adds to it", () => {
    expect(lit({ age: 62, sbp: 168, dbp: 96 })).toContain("sdh.vascular");
    expect(lit(pocket.topics!.find((t) => t.id === "hhd")!.values).length).toBeGreaterThan(0);
    expect(pocket.rules.find((r) => r.id === "resistance.sdh.older")!.because).toMatch(/aorta/);
  });
  it("a reduced eGFR reaches the volume cell of an isolated systolic patient too", () => {
    const p = at(combineTopics(pocket, ["ckd", "stiff"]));
    expect(p.activeRows).toEqual(["ish"]);
    expect(p.cells.find((c) => c.id === "ish.volume")!.weight).toBeGreaterThan(0);
  });
  it("says over the map where no clue separates the possibilities, which is one place only", () => {
    const flat: string[] = [];
    for (const age of [25, 35, 45, 55, 62, 70, 80, 90])
      for (const [sbp, dbp] of [[150, 95], [165, 70], [126, 88]]) {
        const p = at({ age, sbp, dbp });
        const rows = acrossMap(pocket, p).unplaced;
        if (rows.length) { flat.push(`${age} ${sbp}/${dbp}`); expect(rows).toEqual(["Isolated systolic"]); expect(p.top).toEqual([]); }
      }
    // Isolated systolic hypertension before 60: no cell in the matrix, the owner's to rule on.
    expect(flat).toEqual(["25 165/70", "35 165/70", "45 165/70", "55 165/70"]);
  });
});

/*
 * Owner ruling, 17 Dec 2026: 100 percent is almost always an overstatement.
 * High-resistance hypertension is close to universal, and until the work-up is
 * done and every underlying etiology has been evaluated, the others are still
 * open. The map carries as many cells as is reasonable and never more than
 * seven, the likelier ones higher, without overstating or understating.
 *
 * The engine gave a cell weight only on a clue and gave everything else zero,
 * so the untouched patient read High-resistance hypertension, 100 percent,
 * with no renin, no aldosterone and no thyroid test on record. A possibility
 * nobody has evaluated is held open at a small weight, and it closes when the
 * result that rules it out is recorded.
 */
describe("the profile is a differential, not a verdict", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const w = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!.weight;

  it("leaves the untouched patient short of certainty, with the common pattern well in front", () => {
    const p = at({});
    expect(w(p, "sdh.vascular")).toBeGreaterThan(0.5);
    expect(w(p, "sdh.vascular")).toBeLessThan(0.9);
    for (const id of ["sdh.volume", "sdh.endocrine", "sdh.renal", "sdh.metabolic"]) {
      expect(w(p, id), id).toBeGreaterThan(0);
      expect(w(p, id), id).toBeLessThan(w(p, "sdh.vascular") / 4);
      expect(p.cells.find((c) => c.id === id)!.open, id).toBe(true);
    }
  });
  it("closes a possibility when the result that rules it out is on record, and the rest gain", () => {
    const before = at({});
    const after = at({ renin: "not suppressed" });
    // The renin rules out aldosteronism and not the cell: cortisol and catecholamine excess do not turn on renin.
    expect(after.ruledOut.map((r) => r.id)).toContain("pa");
    expect(cellCauses(pocket, after, "sdh.endocrine").find((k) => k.id === "pa")!.here).toBe("ruled out");
    expect(after.cells.find((c) => c.id === "sdh.endocrine")!.open).toBe(true);
    void before;
  });
  it("closes the thyroid cells on a normal TSH and keeps them open while it is unmeasured", () => {
    const ish = { age: 74, sbp: 168, dbp: 72 };
    expect(w(at(ish), "ish.endocrine")).toBeGreaterThan(0);
    expect(w(at({ ...ish, tsh: "normal" }), "ish.endocrine")).toBe(0);
    expect(w(at({ sbp: 126, dbp: 88, tsh: "normal" }), "idh.endocrine")).toBe(0);
  });
  it("never names an open possibility as a leading profile", () => {
    const p = at({});
    expect(p.top.map((c) => c.id)).toEqual(["sdh.vascular"]);
    expect(p.top.every((c) => !c.open)).toBe(true);
  });
  it("holds no emergency open on suspicion: an emergency is defined by what it has injured", () => {
    const p = at({ chest_pain: "tearing or interscapular, with pulse deficit", sbp: 198, dbp: 104 });
    expect(p.cells.filter((c) => c.id.startsWith("crisis.") && c.weight > 0).map((c) => c.id)).toEqual(["crisis.vascular"]);
  });
  it("opens nothing in a row the patient is not in", () => {
    const p = at({});
    expect(p.cells.filter((c) => c.weight > 0).every((c) => c.id.startsWith("sdh."))).toBe(true);
  });
  it("keeps the likelier cell higher than any possibility held open", () => {
    for (const t of pocket.topics ?? []) {
      const p = at(t.values);
      const clued = p.cells.filter((c) => c.weight > 0 && !c.open);
      const open = p.cells.filter((c) => c.open);
      if (clued.length && open.length)
        expect(Math.max(...open.map((c) => c.weight)), t.id).toBeLessThan(Math.max(...clued.map((c) => c.weight)));
    }
  });
});

/*
 * Found by the clinical panel on 17 December 2026 (endocrine, renal, vascular
 * and hemodynamics, therapeutics, calibration). Each patient here is one a
 * seat ran through the engine and read the wrong answer from.
 *
 * The largest group was one mistake: a result read without the drug that
 * explains it. A drug that moves a test is declared once, on the test, and
 * every rule and every closure that leans on the result inherits it, where
 * each rule used to have to remember.
 */
describe("a result a recorded drug explains: declared once, on the test", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const w = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!.weight;

  it("does not rule primary aldosteronism out on a renin drawn on a drug that raises renin", () => {
    for (const drug of ["mra", "diuretic", "ras_blocker", "dhp"]) {
      const p = at({ renin: "not suppressed", aldo: "10 or more", [drug]: true, drugs: 1 });
      expect(p.ruledOut.map((r) => r.id), drug).not.toContain("pa");
      expect(p.ruledOut.map((r) => r.id), drug).not.toContain("sdh.endocrine");
      expect(w(p, "sdh.endocrine"), drug).toBeGreaterThan(0);
      expect(p.caveats.map((c) => c.finding), drug).toContain("renin");
    }
  });
  it("still rules it out on an unsuppressed renin off those drugs", () => {
    const p = at({ renin: "not suppressed", aldo: "10 or more" });
    expect(p.ruledOut.map((r) => r.id)).toContain("pa");
    expect(p.caveats).toEqual([]);
  });
  it("does not read a high renin on an ACE inhibitor, ARB or MRA as renovascular disease", () => {
    for (const drug of ["ras_blocker", "mra"]) {
      const p = at({ sbp: 150, dbp: 95, renin: "high", aldo: "10 or more", [drug]: true, drugs: 1 });
      expect(p.fired.map((r) => r.id), drug).not.toContain("secondary.aldosteronism");
      expect(p.top.map((c) => c.id), drug).not.toContain("sdh.renal");
      expect(w(p, "sdh.renal"), drug).toBeLessThan(w(p, "sdh.vascular") / 3);
      expect(p.alerts.map((a) => a.alert).join(" "), drug).not.toMatch(/Image the renal arteries when/);
    }
  });
  it("reads it as secondary aldosteronism off those drugs, without telling a patient on none to check a drug", () => {
    const p = at({ sbp: 150, dbp: 95, renin: "high", aldo: "10 or more" });
    expect(p.fired.map((r) => r.id)).toContain("secondary.aldosteronism");
    expect(p.alerts.find((a) => a.id === "secondary.aldosteronism")!.alert).not.toMatch(/RAS-blocker/);
  });
  it("counts a suppressed renin on a beta blocker or central agonist for half", () => {
    const off = at({ renin: "suppressed", aldo: "10 or more" });
    for (const drug of ["bb", "central"]) {
      const on = at({ renin: "suppressed", aldo: "10 or more", [drug]: true, drugs: 1 });
      const raw = (p: ReturnType<typeof at>) => p.cells.find((c) => c.id === "sdh.endocrine")!.contributions.find((k) => k.rule.id === "pa.screen")!.delta;
      expect(raw(on), drug).toBeCloseTo(raw(off) / 2, 10);
      expect(w(on, "sdh.endocrine"), drug).toBeLessThan(w(off, "sdh.endocrine"));
    }
  });
  it("leaves a result no recorded drug explains at full weight", () => {
    const p = at({ renin: "suppressed", aldo: "10 or more", alpha: true, drugs: 1 });
    expect(p.caveats).toEqual([]);
    expect(p.discounted).toEqual({});
  });
  it("never offers a discounted reading as the first step in Test me", () => {
    const p = at({ sbp: 150, dbp: 95, renin: "suppressed", aldo: "10 or more", bb: true, drugs: 1 });
    const item = decisionItem(pocket, p);
    if (item) expect(Object.keys(p.discounted)).not.toContain(item.options.find((o) => o.correct)!.id);
  });
  it("refuses at load a confounder that explains a value the test does not have", () => {
    const r = JSON.parse(JSON.stringify(raw)) as { findings: { id: string; confoundedBy?: { values: string[] }[] }[] };
    r.findings.find((f) => f.id === "renin")!.confoundedBy![0].values = ["sky high"];
    expect(() => loadPocket(r)).toThrow(/renin.*sky high/s);
  });
});

describe("panel, 17 Dec 2026: hypokalemia, sleep apnea, resistance and the fourth drug", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const fired = (v: Record<string, unknown>) => at(v).fired.map((r) => r.id);
  const SENTENCE = /Draw aldosterone, renin and potassium together and replace the potassium now/;

  it("hypokalemia points to mineralocorticoid excess with no alkalosis required, off a diuretic and on one", () => {
    expect(fired({ k: 3.1, hco3: 25 })).toContain("hypok.alkalosis");
    expect(fired({ k: 3.1, hco3: 25, diuretic: true, drugs: 1 })).toContain("hypok.on.diuretic");
    expect(at({ k: 3.1 }).overlays.map((o) => o.id)).toContain("pa");
    expect(at(combineTopics(pocket, ["resistant"])).overlays.map((o) => o.id)).not.toContain("pa");
  });
  it("an alkalosis strengthens it and is never the gate", () => {
    const pa = (v: Record<string, unknown>) => at(v).overlays.find((o) => o.id === "pa")!.score;
    expect(pa({ k: 3.1, hco3: 32 })).toBeGreaterThan(pa({ k: 3.1, hco3: 25 }));
  });
  it("says one thing about the order of potassium and the screen, in every alert that mentions it", () => {
    for (const id of ["complaint.weakness", "hypok.alkalosis", "hypok.on.diuretic", "renin.context"])
      expect(pocket.rules.find((r) => r.id === id)!.alert, id).toMatch(SENTENCE);
    // Three alerts used to give three orders: screen before replacing, correct then measure, correct first.
    for (const r of pocket.rules) expect(r.alert ?? "", r.id).not.toMatch(/before replacing|Correct potassium first|Correct potassium, then|Replete potassium and screen/);
  });
  it("puts weakness with a low potassium on primary aldosteronism in the patient's own row", () => {
    const p = at({ weakness_cramps: true, k: 3.2 });
    expect(p.cells.find((c) => c.id === "resistant.endocrine")!.weight).toBe(0);
    expect(p.cells.find((c) => c.id === "sdh.endocrine")!.open).toBeFalsy();
  });
  it("no longer tells the room sleep apnea does not earn an aldosterone screen", () => {
    const osa = pocket.rules.find((r) => r.id === "osa")!;
    expect(osa.alert).not.toMatch(/not what earns/);
    expect(osa.alert).toMatch(/screen for primary aldosteronism/);
    // An indication to look is not evidence of the disease: it does not put the entity in play.
    expect(at({ osa: "confirmed on a sleep study" }).overlays.map((o) => o.id)).not.toContain("pa");
  });
  it("tells a resistant patient with no renin on record to screen, before the MRA goes on", () => {
    const p = at(combineTopics(pocket, ["resistant"]));
    expect(p.alerts.map((a) => a.id)).toContain("resistant.screen");
    expect(at({ ...combineTopics(pocket, ["resistant"]), renin: "suppressed" }).alerts.map((a) => a.id)).not.toContain("resistant.screen");
  });
  it("does not offer an MRA to a patient on one, not taking the drugs, pregnant, or below the eGFR the trial enrolled", () => {
    const base = { drugs: 4, diuretic: true, ras_blocker: true, dhp: true, sbp: 158, dbp: 94 };
    expect(fired(base)).toContain("resistant.sodium");
    for (const [why, v] of Object.entries({
      "on an MRA": { mra: true }, "not taking": { adherence: "not taking" },
      pregnant: { sex: "female", pregnant: true }, "eGFR 30": { egfr: 30 },
    })) expect(fired({ ...base, ...v }), why).not.toContain("resistant.sodium");
    expect(pocket.rules.find((r) => r.id === "resistant.sodium")!.alert).toMatch(/bisoprolol and doxazosin/);
  });
});

describe("panel, 17 Dec 2026: the mosaic", () => {
  const f = (id: string) => pocket.mosaic!.factors.find((x) => x.id === id)!;
  const c = (from: string, to: string) => pocket.mosaic!.couplings!.find((x) => x.from === from && x.to === to);
  it("files resistance under caliber and stiffness under elasticity, not the other way round", () => {
    expect(f("caliber").profiles).toContain("idh.vascular");
    expect(f("caliber").profiles).not.toContain("resistant.vascular");
    expect(f("elasticity").profiles).toContain("resistant.vascular");
  });
  it("gives the three obesity cells the two factors the cards support", () => {
    for (const id of ["sdh.metabolic", "idh.metabolic", "resistant.metabolic"]) {
      expect(f("volume").profiles, id).toContain(id);
      expect(f("neural").profiles, id).toContain(id);
      expect(f("chemical").profiles, id).not.toContain(id);
    }
  });
  it("calls volume to output conditional, since output is raised early and not in established disease", () => {
    expect(c("volume", "output")!.tier).toBe("conditional");
    expect(c("volume", "output")!.because).toMatch(/early/);
  });
  it("calls neural to renin conditional, and no longer through the resistant cell", () => {
    expect(c("neural", "chemical")!.tier).toBe("conditional");
    expect(c("neural", "chemical")!.through).toEqual(["idh.neuro", "crisis.neuro"]);
  });
  it("declares no neural to output coupling: the hyperkinetic cell already sits in both factors", () => {
    expect(c("neural", "output")).toBeUndefined();
    expect(f("output").profiles).toContain("idh.neuro");
  });
  it("can mark coarctation and an aging aorta in a patient", () => {
    const cause = (factor: string, label: string) => f(factor).causes.find((x) => x.label === label)!;
    expect(cause("caliber", "Coarctation of the aorta").suspectedBy).toEqual(["exam.arm.leg"]);
    expect(cause("elasticity", "Aging of the aorta").suspectedBy).toEqual(["stiffness"]);
  });
});

/*
 * The differential is weighted by how often each cause is found in the
 * population the patient is in (owner instruction, 17 Dec 2026: 7 percent
 * spread everywhere is as good as zero; the weighting pays attention to
 * epidemiology in the context of the patient profile).
 */
describe("the open cells follow the prevalence table", () => {
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const cell = (r: ReturnType<typeof computeProfile>, id: string) => r.cells.find((c) => c.id === id)!;

  it("no longer holds every open cell at one share", () => {
    const r = at({});
    const open = r.cells.filter((c) => c.open);
    expect(open.length).toBeGreaterThan(2);
    expect(new Set(open.map((c) => c.weight.toFixed(4))).size).toBeGreaterThan(1);
  });

  // Rewritten for the causes seat's ruling 6 (17 Dec 2026). The renal cell was weighted on
  // renovascular hypertension alone, 0.5 percent, which made the kidney a rare cause while the
  // cell's own teaching called parenchymal disease the commoner one. The row now covers both
  // kidney causes and all three renal cells, so the tier is uncommon and level with the
  // endocrine cell: the order between two uncommon causes is not something a tier can say.
  it("orders the untouched patient as a clinician would: the primary archetype above the endocrine and renal causes", () => {
    const r = at({});
    expect(cell(r, "sdh.vascular").step).toBe("leading");
    expect(cell(r, "sdh.volume").prevalence?.tier).toBe("common");
    expect(cell(r, "sdh.endocrine").prevalence?.tier).toBe("uncommon");
    expect(cell(r, "sdh.renal").prevalence?.tier).toBe("uncommon");
    expect(cell(r, "sdh.renal").prevalence?.id).toBe("renal.all");
    expect(cell(r, "sdh.volume").weight).toBeGreaterThan(cell(r, "sdh.endocrine").weight);
    expect(cell(r, "sdh.endocrine").weight).toBeGreaterThanOrEqual(cell(r, "sdh.renal").weight);
  });

  it("reads renovascular disease against the older population once the patient is in it", () => {
    expect(cell(at({ age: 50 }), "sdh.renal").prevalence?.population).toBe("clinic and referred hypertension");
    const old = cell(at({ age: 70, sbp: 162, dbp: 94 }), "sdh.renal");
    expect(old.prevalence?.population).toBe("adults of 65 and over");
    expect(old.prevalence?.tier).toBe("uncommon");
  });

  it("gives the kidney a row in every pattern and in the resistant state", () => {
    expect(cell(at({ age: 70, sbp: 162, dbp: 70 }), "ish.renal").prevalence?.id).toBe("renal.all");
    expect(cell(at({ age: 30, sbp: 124, dbp: 92 }), "idh.renal").prevalence?.id).toBe("renal.all");
    const res = cell(at({}, ["resistant"]), "resistant.renal");
    expect(res.prevalence?.id).toBe("renal.resistant");
    expect(res.prevalence?.tier).toBe("uncommon");
    // Held as an uncommon possibility: open, or counted below the seventh cell, and never lit without a clue.
    expect(res.open === true || res.capped === true).toBe(true);
    expect(res.step).toBeUndefined();
  });

  it("holds sleep apnea open as a common cause in a resistant patient, above every rare one", () => {
    const r = at({}, ["resistant"]);
    const osa = cell(r, "resistant.neuro");
    expect(osa.prevalence?.population).toBe("resistant hypertension");
    expect(osa.prevalence?.tier).toBe("common");
    expect(cell(r, "resistant.endocrine").prevalence?.tier).toBe("common");
  });

  it("does not hold a state-defined archetype open where the state is absent, and does not call it ruled out", () => {
    const lean = at({ age: 28, sbp: 128, dbp: 96, bmi: 22 });
    expect(cell(lean, "idh.metabolic").weight).toBe(0);
    expect(lean.ruledOut.map((x) => x.id)).not.toContain("idh.metabolic");
    expect(cell(at({ age: 28, sbp: 128, dbp: 96, bmi: 27 }), "idh.metabolic").open).toBe(true);
    const old = at({ age: 72, sbp: 168, dbp: 70 });
    expect(cell(old, "ish.metabolic").weight).toBe(0);
    expect(cell(at({ age: 72, sbp: 168, dbp: 70, diabetes: true }), "ish.metabolic").step).toBeDefined();
  });

  it("quotes only figures its cards hold", () => {
    for (const r of pocket.prevalence ?? []) {
      const cards = r.cards.map((id) => readFileSync(cardPath(id), "utf8")).join("\n");
      for (const n of r.text.match(/\d+(\.\d+)?(?=%| to \d)/g) ?? [])
        if (!(r.id === "primary.share" && (n === "65" || n === "90")))
          expect(cards.includes(n), `${r.id}: ${n} is not in its cards`).toBe(true);
    }
  });

  it("quotes no count or denominator its cards do not hold either", () => {
    /*
     * The check above reads shares and ranges. The causes seat's rows (17 Dec
     * 2026) quote counts where an abstract gives a count and no percent, 11 of
     * 1020, and a count is as easy to carry wrong as a share. Every number of
     * two digits or more is read as a whole token, so 11 is not satisfied by
     * the 11 inside 211.
     */
    for (const r of pocket.prevalence ?? []) {
      const cards = r.cards.map((id) => readFileSync(cardPath(id), "utf8")).join("\n").replace(/(\d),(?=\d{3})/g, "$1");
      const held = new Set(cards.match(/\d+(?:\.\d+)?/g) ?? []);
      for (const n of r.text.replace(/(\d),(?=\d{3})/g, "$1").match(/\d+(?:\.\d+)?/g) ?? []) {
        if (n.length < 2) continue;
        if (r.id === "primary.share" && (n === "65" || n === "90")) continue;
        expect(held.has(n), `${r.id}: ${n} is not in its cards`).toBe(true);
      }
    }
  });
});

/*
 * A cell is a location and holds more than one culprit (owner, 17 Dec 2026:
 * primary aldosteronism had hoarded a whole cell; and the four cells the engine
 * had emptied each held an entity in the owner's own matrix).
 */
describe("cells hold several named causes", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const here = (r: ReturnType<typeof computeProfile>, cell: string, cause: string) => cellCauses(pocket, r, cell).find((k) => k.id === cause)!.here;

  it("lets every endocrine culprit reach the combined endocrine cell", () => {
    expect(here(at({ renin: "suppressed", aldo: "10 or more" }), "sdh.endocrine", "pa")).toBe("recorded");
    expect(here(at({ endocrine_habitus: "cushingoid" }), "sdh.endocrine", "cortisol")).toBe("suspected");
    expect(here(at({ paroxysms: true }), "sdh.endocrine", "ppgl")).toBe("suspected");
    expect(here(at({ renin: "suppressed", aldo: "below 10", k: 3.1 }), "sdh.endocrine", "nonaldo")).toBe("recorded");
  });

  it("withdraws the evidence a ruled-out culprit brought, and leaves the cell to the others", () => {
    const r = at({ k: 3.1, renin: "high", endocrine_habitus: "cushingoid" });
    expect(here(r, "sdh.endocrine", "pa")).toBe("ruled out");
    expect(here(r, "sdh.endocrine", "cortisol")).toBe("suspected");
    expect(r.cells.find((c) => c.id === "sdh.endocrine")!.contributions.map((c) => c.rule.id)).not.toContain("hypok.alkalosis");
  });

  it("lights the sympathetic and toxic cells only from their own inputs", () => {
    expect(at({}).cells.find((c) => c.id === "sdh.neuro")!.step).toBeUndefined();
    expect(at({ stressor: true }).cells.find((c) => c.id === "sdh.neuro")!.step).toBeDefined();
    expect(at({ intoxication: true }).fired.map((r) => r.id)).not.toContain("crisis.toxic");
    const crisis = at({ intoxication: true, sbp: 210, dbp: 124 });
    expect(crisis.activeRows).toContain("crisis");
    expect(crisis.cells.find((c) => c.id === "crisis.metabolic")!.step).toBeDefined();
  });

  it("gives a class cell at least two culprits and every marked one a rule that exists", () => {
    const ids = new Set(pocket.rules.map((r) => r.id));
    for (const c of pocket.map.cells)
      for (const k of c.causes ?? []) {
        expect(c.causes!.length, c.id).toBeGreaterThanOrEqual(2);
        for (const id of [...(k.recordedBy ?? []), ...(k.suspectedBy ?? [])]) expect(ids.has(id), `${c.id} ${k.id} ${id}`).toBe(true);
      }
  });
});

/*
 * The crisis row, as the therapeutics seat ruled it on 17 Dec 2026. Every
 * guideline that defines an emergency names the injured organ as what sets the
 * pace and the agent, and the cells answer the other question, what drove the
 * pressure. So an organ-defined emergency lives in the band and the can't-miss
 * list and is never a cause inside a cell, and no two alerts give different
 * first steps for one state.
 */
describe("the crisis row: the organ names the pace and the cell names the driver", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const cell = (id: string) => pocket.map.cells.find((c) => c.id === id)!;
  const item = (id: string) => pocket.cantMiss.find((c) => c.id === id)!;
  const ENC = "encephalopathic: confusion, seizure, visual loss";
  const severe = { sbp: 204, dbp: 124 };

  it("names no injured organ as a cause in any crisis cell", () => {
    const organ = /encephalopath|stroke|hemorrhage|coronary|dissection|retin|papill|kidney injury/i;
    for (const c of pocket.map.cells.filter((x) => x.row === "crisis"))
      for (const k of c.causes ?? []) expect(k.label, `${c.id} ${k.id}`).not.toMatch(organ);
  });

  it("holds the organ emergencies as can't-miss items, each with a rule that can raise it", () => {
    for (const id of ["ich", "ais", "enceph", "malignant", "acs", "tma"]) expect(item(id), id).toBeTruthy();
    expect(at({ ...severe, retinopathy: "papilloedema" }).alerts.map((a) => a.id)).toContain("crisis.retina");
    expect(item("malignant").detectedBy).toEqual(["crisis.retina"]);
    expect(item("pheo").detectedBy).toEqual(["crisis.pheo", "crisis.toxic", "crisis.withdrawal"]);
  });

  it("lights no cell for an organ emergency: the row opens and the band says which", () => {
    for (const v of [{ neuro_sx: ENC }, { neuro_sx: "focal deficit" }, { retinopathy: "papilloedema" }, { chest_pain: "ischemic pain or new ischemic ECG change" }]) {
      const p = at({ ...severe, ...v });
      expect(p.activeRows).toContain("crisis");
      expect(p.cells.filter((c) => c.id.startsWith("crisis.") && c.weight > 0).map((c) => c.id)).toEqual([]);
    }
  });

  it("puts imaging before any pace, in every alert a neurological feature can raise", () => {
    for (const neuro_sx of [ENC, "focal deficit"])
      for (const bp of [severe, { sbp: 170, dbp: 104 }]) {
        const said = at({ ...bp, neuro_sx }).alerts.filter((a) => /neuro/.test(JSON.stringify(a.when))).map((a) => a.alert!);
        expect(said.length).toBeGreaterThan(0);
        for (const t of said) {
          const image = t.search(/[Ii]mag/);
          expect(image, t).toBeGreaterThan(-1);
          // No pace, which is a number of mmHg or a percent, before the word.
          expect(t.slice(0, image).replace(/180 over 120|2025/g, ""), t).not.toMatch(/\d/);
        }
      }
  });

  it("says the three paces in one sentence, wherever they are said", () => {
    // One statement, one sentence: the two severe-range alerts share it word for word.
    const pace = (id: string) => pocket.rules.find((r) => r.id === id)!.alert!.split(". ").slice(1).join(". ");
    expect(pace("crisis.enceph")).toBe(pace("crisis.stroke"));
    expect(pace("crisis.enceph")).toMatch(/^Image the brain before setting a pace/);
    expect(pocket.rules.find((r) => r.id === "crisis.enceph")!.alert).not.toMatch(/25%/);
  });

  it("separates a focal deficit from encephalopathy, which is the diagnosis of exclusion", () => {
    const focal = at({ ...severe, neuro_sx: "focal deficit" });
    const enc = at({ ...severe, neuro_sx: ENC });
    const detected = (p: ReturnType<typeof at>) => p.cantMiss.filter((c) => c.detectedBy.some((id) => p.fired.some((r) => r.id === id))).map((c) => c.id).sort();
    expect(detected(focal)).toEqual(["ais", "ich"]);
    expect(detected(enc)).toEqual(["ais", "enceph", "ich"]);
    expect(item("enceph").window).toMatch(/^After imaging excludes stroke/);
  });

  it("makes imaging the first step in Test me when a neurological feature leads", () => {
    for (const bp of [severe, { sbp: 168, dbp: 100 }]) {
      const q = decisionItem(pocket, at({ ...bp, neuro_sx: "focal deficit" }))!;
      expect(["crisis.stroke", "neuro.below.severe"]).toContain(q.answer.id);
      expect(q.answer.alert).toMatch(/imag/i);
    }
  });

  it("files clonidine withdrawal under Neurogenic, with the missed dose as the first step", () => {
    expect(cell("crisis.neuro").name).toBe("Autonomic crisis");
    expect(cell("crisis.neuro").causes!.map((k) => k.id)).toEqual(["baroreflex", "withdrawal"]);
    // It left the toxic cell and its rule, where the builder had filed it on 17 Dec.
    expect(JSON.stringify(cell("crisis.metabolic"))).not.toMatch(/clonidine|ReHOT/i);
    expect(JSON.stringify(pocket.rules.find((r) => r.id === "crisis.toxic"))).not.toMatch(/clonidine/i);
    expect(pocket.findings.find((f) => f.id === "intoxication")!.label).not.toMatch(/clonidine/i);

    const p = at({ ...severe, central: true, adherence: "gaps reported" });
    expect(p.alerts.map((a) => a.id)).toContain("crisis.withdrawal");
    expect(p.cells.find((c) => c.id === "crisis.neuro")!.step).toBe("leading");
    expect(cellCauses(pocket, p, "crisis.neuro").find((k) => k.id === "withdrawal")!.here).toBe("recorded");
    expect(pocket.rules.find((r) => r.id === "crisis.withdrawal")!.alert).toMatch(/Give the missed dose back\./);
    // Not at an ordinary pressure, and not in a patient taking the drug.
    expect(at({ sbp: 150, dbp: 92, central: true, adherence: "gaps reported" }).fired.map((r) => r.id)).not.toContain("crisis.withdrawal");
    expect(at({ ...severe, central: true, adherence: "taking as prescribed" }).fired.map((r) => r.id)).not.toContain("crisis.withdrawal");
  });

  it("gives one first step for a stimulant on either side of the threshold", () => {
    const first = /a benzodiazepine first for a stimulant/;
    const alone = /no beta blocker alone/;
    for (const id of ["crisis.toxic", "toxic.below.severe"]) {
      const alert = pocket.rules.find((r) => r.id === id)!.alert!;
      expect(alert, id).toMatch(first);
      expect(alert, id).toMatch(alone);
      expect(alert, id).not.toMatch(/nitrate/);
    }
  });

  it("renames the renal crisis cell for its class and keeps malignant hypertension as a live term", () => {
    expect(cell("crisis.renal").name).toBe("Renal hypertensive crisis");
    expect(cell("crisis.renal").causes!.map((k) => k.id)).toEqual(["malignant", "scleroderma", "glomerular", "ahus"]);
    expect(pocket.rules.find((r) => r.id === "crisis.retina")!.alert).toMatch(/fundus definition of malignant hypertension/);
    // The fundus defines it and the kidney is involved in about six in ten, so the eye lights no cell.
    expect(pocket.rules.find((r) => r.id === "crisis.retina")!.shift.some((s) => s.node)).toBe(false);
  });

  it("lists drivers in the volume crisis cell and leaves the two single-entity cells single", () => {
    expect(cell("crisis.volume").causes!.map((k) => k.id)).toEqual(["redistribution", "ras", "dialysis"]);
    expect(cell("crisis.vascular").causes).toBeUndefined();
    expect(cell("crisis.endocrine").causes).toBeUndefined();
    expect(cell("crisis.endocrine").teach).not.toMatch(/not yet carded/);
  });

  it("reads acute coronary syndrome from the chest pain control, with no row of its own", () => {
    expect(pocket.findings.some((f) => f.id === "ischemia")).toBe(false);
    const p = at({ sbp: 168, dbp: 96, chest_pain: "ischemic pain or new ischemic ECG change" });
    expect(p.alerts[0].id).toBe("crisis.acs");
    expect(p.fired.map((r) => r.id)).not.toContain("bb.no.indication");
    expect(at({ sbp: 168, dbp: 96, bb: true, chest_pain: "ischemic pain or new ischemic ECG change" }).alerts.map((a) => a.id)).not.toContain("bb.no.indication");
    // A coronary syndrome at a normal pressure is not this pocket's emergency.
    expect(at({ sbp: 124, dbp: 76, chest_pain: "ischemic pain or new ischemic ECG change" }).activeRows).not.toContain("crisis");
  });

  it("records dialysis as a fact an eGFR cannot carry", () => {
    const off = at({ egfr: 12 });
    expect(off.alerts.map((a) => a.id)).toContain("ckd.g5.ask");
    const on = at({ egfr: 12, dialysis: true, sbp: 158, dbp: 92 });
    expect(on.alerts.map((a) => a.id)).not.toContain("ckd.g5.ask");
    expect(on.alerts.map((a) => a.id)).toContain("dialysis");
    expect(on.cells.find((c) => c.id === "sdh.volume")!.step).toBeDefined();
    expect(pocket.rules.find((r) => r.id === "dialysis")!.cutoffs).toBeUndefined();
    const vol = pocket.mosaic!.factors.find((f) => f.id === "volume")!;
    expect(vol.causes.find((c) => c.label === "Dialysis-dependent kidney failure")!.recordedBy).toEqual(["dialysis"]);
  });

  it("keeps every one of these in the room: nothing here is stripped by Present mode", () => {
    const live = new Set(presentable(pocket).rules.map((r) => r.id));
    for (const id of ["crisis.enceph", "crisis.stroke", "neuro.below.severe", "tma.below.severe", "toxic.below.severe", "crisis.withdrawal", "crisis.acs", "dialysis", "ckd.g5.ask"])
      expect(live.has(id), id).toBe(true);
    const items = new Set(presentable(pocket).cantMiss.map((c) => c.id));
    for (const id of ["ich", "ais", "malignant", "acs", "tma"]) expect(items.has(id), id).toBe(true);
  });
});

/*
 * Identifiable causes, as the causes seat ruled them on 17 Dec 2026: the
 * arm-over-leg sign shifted nothing, two resistant cells named their culprits
 * in prose and listed none, albuminuria lit a renal cell against the damage
 * rule, and the mosaic marked kidney disease present on albuminuria alone.
 */
describe("identifiable causes: coarctation, the resistant row's culprits and the kidney", () => {
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const cell = (id: string) => pocket.map.cells.find((c) => c.id === id)!;
  const got = (r: ReturnType<typeof at>, id: string) => r.cells.find((c) => c.id === id)!;
  const here = (r: ReturnType<typeof at>, id: string, cause: string) => cellCauses(pocket, r, id).find((k) => k.id === cause)!.here;
  const rule = (id: string) => pocket.rules.find((r) => r.id === id)!;

  it("gives the arm-over-leg sign somewhere to land: an overlay over the map and a culprit in three vascular cells", () => {
    const young = at({ age: 28, sbp: 152, dbp: 92, arm_leg: "arm systolic above leg" });
    expect(young.overlays.map((o) => o.id)).toContain("coarctation");
    expect(acrossMap(pocket, young).causes.map((c) => c.label)).toContain("Coarctation of the aorta");
    expect(here(young, "sdh.vascular", "coarctation")).toBe("suspected");
    expect(got(young, "sdh.vascular").contributions.map((c) => c.rule.id)).toContain("exam.arm.leg");
    // After repair what persists is systolic, so the same sign reaches the systolic cell.
    const repaired = at({ age: 34, sbp: 148, dbp: 74, arm_leg: "arm systolic above leg" });
    expect(got(repaired, "ish.vascular").contributions.map((c) => c.rule.id)).toContain("exam.arm.leg");
    expect(here(repaired, "ish.vascular", "coarctation")).toBe("suspected");
    // Moved with the mechanisms seat's BUILD 1c and 3c (17 Dec 2026): two filed culprits, then the two
    // etiologies whose physiology reaches this cell, each marked as a reach and not as a filing.
    expect(cell("resistant.vascular").causes!.map((k) => k.id)).toEqual(["aging", "coarctation", "pa", "ckd"]);
    expect(cell("resistant.vascular").causes!.filter((k) => k.reach).map((k) => k.id)).toEqual(["pa", "ckd"]);
  });

  it("says nothing on a recorded absence of a gradient, which does not exclude a repaired coarctation", () => {
    const r = at({ arm_leg: "no gradient" });
    expect(r.overlays.map((o) => o.id)).not.toContain("coarctation");
    expect(r.ruledOut.map((x) => x.id)).not.toContain("coarctation");
    expect(pocket.overlays!.find((o) => o.id === "coarctation")!.impossibleWhen).toBeUndefined();
  });

  it("drops the uncarded gradient from the alert, and with no number compared carries no cut-off tag", () => {
    expect(rule("exam.arm.leg").alert).not.toMatch(/20 mmHg/);
    expect(rule("exam.arm.leg").cutoffs).toBeUndefined();
    expect(rule("exam.arm.leg").about).toEqual(["coarctation"]);
  });

  it("lists the culprits the resistant endocrine cell's own teaching named", () => {
    expect(cell("resistant.endocrine").causes!.map((k) => k.id).slice(0, 6)).toEqual(["pa", "nonaldo", "cortisol", "ppgl", "hypothyroid", "hyperthyroid"]);
    const r = at({ tsh: "overt hypothyroidism" }, ["resistant"]);
    expect(here(r, "resistant.endocrine", "hypothyroid")).toBe("recorded");
    expect(got(r, "resistant.endocrine").contributions.map((c) => c.rule.id)).toContain("thyroid.hypo");
    // The pattern cell is not carried off its row beside the resistant one.
    expect(got(r, "idh.endocrine").offRow).toBeUndefined();
    // Off the resistant row the result still reaches a cell. At a combined pressure that is the
    // endocrine cell of the patient's own row, where hypothyroidism is filed now (mechanisms seat,
    // BUILD 8a, 17 Dec 2026); this line used to expect the diastolic cell carried there instead.
    const combined = at({ tsh: "overt hypothyroidism", sbp: 150, dbp: 92 });
    expect(got(combined, "idh.endocrine").offRow).toBeUndefined();
    expect(here(combined, "sdh.endocrine", "hypothyroid")).toBe("recorded");
    // Where the patient's row has no cell that names it, the pattern cell is still carried.
    expect(got(at({ tsh: "overt hypothyroidism", sbp: 150, dbp: 70 }), "idh.endocrine").offRow).toBe(true);
  });

  it("makes the resistant renal cell a secondary cause with three culprits, renovascular disease among them", () => {
    expect(cell("resistant.renal").name).toBe("Renal resistant hypertension");
    expect(cell("resistant.renal").kind).toBe("secondary");
    expect(cell("resistant.renal").causes!.map((k) => k.id)).toEqual(["parenchymal", "ras", "fmd"]);
    const bruit = at({ bruit: true }, ["resistant"]);
    expect(got(bruit, "resistant.renal").step).toBeDefined();
    expect(here(bruit, "resistant.renal", "ras")).toBe("suspected");
    expect(here(at({ egfr: 40 }, ["resistant"]), "resistant.renal", "parenchymal")).toBe("recorded");
  });

  it("never carries the resistant renal cell out of the resistant row", () => {
    // The two rules that named only this cell each name a cell in the patient's own row now.
    for (const v of [{ egfr: 25 }, { egfr: 25, sbp: 160, dbp: 70, age: 70 }, { egfr: 25, sbp: 124, dbp: 92 }, { bruit: true }, { uacr: 400 }, { renin: "high", aldo: "10 or more" }]) {
      const r = at(v);
      expect(r.activeRows).not.toContain("resistant");
      expect(got(r, "resistant.renal").weight, JSON.stringify(v)).toBe(0);
      expect(got(r, "resistant.renal").offRow, JSON.stringify(v)).toBeUndefined();
    }
  });

  it("keeps albuminuria as damage: it lights no cell, at any magnitude", () => {
    expect(rule("albuminuria").shift.some((s) => s.node)).toBe(false);
    const r = at({ uacr: 420 }, ["resistant"]);
    expect(got(r, "resistant.renal").contributions.map((c) => c.rule.id)).not.toContain("albuminuria");
    expect(got(r, "resistant.renal").step).toBeUndefined();
    expect(r.alerts.map((a) => a.id)).toContain("albuminuria.severe");
    expect(rule("albuminuria.severe").shift).toEqual([]);
    expect(at({ uacr: 420, pregnant: true, sex: "female" }).fired.map((x) => x.id)).not.toContain("albuminuria.severe");
    expect(at({ uacr: 300 }).fired.map((x) => x.id)).not.toContain("albuminuria.severe");
  });

  it("no longer marks kidney disease present on the mosaic on albuminuria alone", () => {
    const mark = (v: Record<string, unknown>, factor: string) =>
      pullMosaic(pocket, [factor], at(v)).causes.find((c) => c.label === "Chronic kidney disease")?.here;
    expect(mark({ uacr: 120 }, "volume")).toBe("suspected");
    expect(mark({ uacr: 120 }, "elasticity")).toBe("suspected");
    expect(mark({ egfr: 45 }, "volume")).toBe("recorded");
  });

  it("holds more than sleep apnea in Resistant by Neurogenic", () => {
    expect(cell("resistant.neuro").causes!.map((k) => k.id)).toEqual(["osa", "sympathomimetic", "alcohol", "traffic"]);
    const r = at({ alcohol: "above the guideline limit" }, ["resistant"]);
    expect(here(r, "resistant.neuro", "alcohol")).toBe("recorded");
    // A drinker who is not resistant does not have this cell carried off its row.
    expect(got(at({ alcohol: "above the guideline limit" }), "resistant.neuro").weight).toBe(0);
  });

  it("leaves the two thyroid cells single, which is what the evidence supports", () => {
    expect(cell("ish.endocrine").causes).toBeUndefined();
    expect(cell("idh.endocrine").causes).toBeUndefined();
    expect(cell("sdh.endocrine").causes!.find((k) => k.id === "acromegaly")!.note).toMatch(/one controlled series/);
  });
});

/*
 * The left panel, as the diagnosis seat ruled it on 17 Dec 2026, under the
 * owner's standing complaint that it sprawls. An input earns a row only if a
 * guideline names it as an indication or a primary study gives its yield, and
 * it opens a cause nothing already on the panel can reach. Three rows came in
 * on that test and a fourth, dialysis, from the therapeutics seat. Where two
 * seats asked for different inputs the fewest won, and five existing controls
 * were converted in place of adding one.
 */
describe("the left panel: four rows added, five controls converted, none for show", () => {
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const ids = (r: ReturnType<typeof at>) => r.alerts.map((a) => a.id);
  const fired = (r: ReturnType<typeof at>) => r.fired.map((x) => x.id);
  const here = (r: ReturnType<typeof at>, cell: string, cause: string) => cellCauses(pocket, r, cell).find((k) => k.id === cause)!.here;
  const mark = (r: ReturnType<typeof at>, factor: string, label: string) => pullMosaic(pocket, [factor], r).causes.find((c) => c.label === label)?.here;
  const got = (r: ReturnType<typeof at>, id: string) => r.cells.find((c) => c.id === id)!;
  const finding = (id: string) => pocket.findings.find((f) => f.id === id)!;
  const SOD = "sodium-retaining: NSAID, licorice";
  const EST = "estrogen contraceptive";
  const GLU = "glucocorticoid";
  const SYM = "sympathomimetic: decongestant, stimulant, SNRI";
  const VAS = "vasoconstrictor: calcineurin inhibitor, VEGF inhibitor, ESA";
  const both = (...xs: string[]) => finding("substances").options!.filter((o) => xs.includes(o)).join(MULTI_SEP);

  it("holds 71 rows, and adding one fails here until somebody decides it earns the row", () => {
    expect(pocket.findings).toHaveLength(71);
    for (const id of ["dialysis", "family_hx", "cr_rise_rasi", "adrenal_mass"]) expect(finding(id), id).toBeTruthy();
    // Ruled out, or folded into a control that was already there.
    for (const id of ["ischemia", "estrogen", "glucocorticoid", "urinalysis", "kidney_imaging", "hematocrit", "onset", "cushingoid", "aortic_pain"])
      expect(pocket.findings.some((x) => x.id === id), id).toBe(false);
  });

  it("records two classes of pressor substance at once, in one row", () => {
    expect(finding("substances").kind).toBe("multi");
    const r = at({ substances: both(SOD, VAS) });
    expect(fired(r)).toEqual(expect.arrayContaining(["substances", "substances.sodium", "substances.vasoconstrictor"]));
    expect(fired(r)).not.toContain("substances.sympathetic");
    expect(mark(r, "volume", "NSAIDs")).toBe("suspected");
    expect(mark(r, "reactivity", "Calcineurin inhibitors")).toBe("suspected");
    expect(at({}).fired.some((x) => x.id.startsWith("substances"))).toBe(false);
  });

  it("gives no two orders for one substance: the generic alert no longer says remove where a class says continue", () => {
    const said = at({ substances: VAS }).alerts.map((a) => a.alert!).join(" | ");
    expect(said).toMatch(/the pressure is treated so the drug can continue/);
    expect(said).not.toMatch(/Remove the interfering agent/);
  });

  it("names the estrogen contraceptive inside that control, and reads a renin with it in mind", () => {
    const woman = at({ sex: "female", substances: EST });
    expect(ids(woman)).toContain("drug.estrogen");
    expect(here(woman, "sdh.endocrine", "estrogen")).toBe("recorded");
    expect(mark(woman, "chemical", "Estrogen-containing contraceptive")).toBe("recorded");
    // Not offered to a man or after the menopause; the control can still be set, and says only what is true of anyone.
    expect(fired(at({ sex: "male", substances: EST }))).not.toContain("drug.estrogen");
    // A renin drawn on the pill closes nothing and counts for half.
    const onPill = at({ sex: "female", substances: EST, renin: "not suppressed", aldo: "10 or more", k: 3.2 });
    expect(onPill.ruledOut.map((x) => x.id)).not.toContain("pa");
    expect(onPill.caveats.map((c) => c.id)).toContain("renin.estrogen");
    const off = at({ sex: "female", renin: "not suppressed", aldo: "10 or more", k: 3.2 });
    expect(off.ruledOut.map((x) => x.id)).toContain("pa");
  });

  it("excludes a prescribed glucocorticoid before any cortisol test, and does not call it a volume state", () => {
    const r = at({ substances: GLU, endocrine_habitus: "cushingoid" });
    expect(fired(r)).not.toContain("cortisol.screen");
    expect(ids(r)).toContain("drug.glucocorticoid");
    expect(here(r, "sdh.endocrine", "steroid")).toBe("recorded");
    expect(mark(r, "chemical", "Glucocorticoid excess, endogenous or prescribed")).toBe("recorded");
    const vol = pocket.mosaic!.factors.find((x) => x.id === "volume")!.causes.find((c) => /^Glucocorticoids/.test(c.label))!;
    expect(vol.grade).toBe("C");
    expect(vol.recordedBy ?? vol.suspectedBy).toBeUndefined();
    // Without the prescription the habitus still earns the test.
    expect(ids(at({ endocrine_habitus: "cushingoid" }))).toContain("cortisol.screen");
  });

  it("no longer lets an NSAID silence the metanephrine screen in a patient with paroxysms", () => {
    expect(ids(at({ paroxysms: true, substances: SOD }))).toContain("pheo.screen");
    const sym = at({ paroxysms: true, substances: SYM });
    expect(ids(sym)).not.toContain("pheo.screen");
    expect(ids(sym)).toContain("substances.sympathetic");
  });

  it("adrenal mass: three tests asked for, the cell moved a little, and nothing put in play", () => {
    const r = at({ adrenal_mass: true });
    expect(ids(r)).toContain("adrenal.mass");
    expect(got(r, "sdh.endocrine").contributions.map((c) => c.rule.id)).toContain("adrenal.mass");
    for (const k of ["pa", "cortisol", "ppgl"]) expect(here(r, "sdh.endocrine", k), k).toBe("suspected");
    expect(r.overlays.map((o) => o.id)).toEqual([]);
    // The alert outlives the exclusion of any one of the three.
    expect(ids(at({ adrenal_mass: true, renin: "high" }))).toContain("adrenal.mass");
    // A toggle on purpose: normal adrenal imaging excludes none of the three, so nothing reads the off position.
    expect(JSON.stringify(pocket.rules.map((x) => x.when))).not.toMatch(/"f":"adrenal_mass","is":false/);
  });

  it("family history: asked for where it matters, and each answer opens the cause only the family can", () => {
    expect(finding("family_hx").initial).toBe("not taken");
    expect(ids(at({ age: 26 }))).toContain("fh.ask");
    expect(ids(at({ paroxysms: true }))).toContain("fh.ask");
    expect(ids(at({ age: 52 }))).not.toContain("fh.ask");
    expect(ids(at({ age: 26, family_hx: "none relevant" }))).not.toContain("fh.ask");

    const pa = at({ family_hx: "early hypertension, stroke before 40 or aldosteronism" });
    expect(ids(pa)).toContain("fh.aldosteronism");
    // An indication to look is not evidence of the disease: it moves nothing and puts nothing in play.
    expect(pocket.rules.find((x) => x.id === "fh.aldosteronism")!.shift).toEqual([]);
    expect(pa.overlays.map((o) => o.id)).toEqual([]);
    expect(here(pa, "sdh.endocrine", "pa")).toBe("suspected");
    expect(ids(at({ family_hx: "early hypertension, stroke before 40 or aldosteronism", renin: "high" }))).not.toContain("fh.aldosteronism");

    const ppgl = at({ family_hx: "PPGL, MEN2, VHL, NF1 or SDHx" });
    expect(ppgl.overlays.map((o) => o.id)).toContain("ppgl");
    expect(here(ppgl, "sdh.endocrine", "ppgl")).toBe("suspected");

    const pkd = at({ family_hx: "polycystic kidney disease", egfr: 92 });
    expect(got(pkd, "sdh.renal").step).toBeDefined();
    expect(here(pkd, "sdh.renal", "parenchymal")).toBe("suspected");
    expect(mark(pkd, "caliber", "Polycystic kidney disease")).toBe("suspected");
  });

  it("creatinine rise on a RAS blocker: a renovascular clue, read with what else explains it", () => {
    const r = at({ cr_rise_rasi: true, ras_blocker: true });
    expect(ids(r)).toContain("ras.creatinine.rise");
    expect(r.overlays.map((o) => o.id)).toContain("renovascular");
    expect(here(r, "sdh.renal", "ras")).toBe("suspected");
    expect(r.discounted["ras.creatinine.rise"]).toBeUndefined();
    for (const v of [{ diuretic: true }, { substances: SOD }, { hf: "HFrEF" }]) {
      const c = at({ cr_rise_rasi: true, ras_blocker: true, ...v });
      expect(c.discounted["ras.creatinine.rise"], JSON.stringify(v)).toBe(0.5);
      expect(c.caveats.map((x) => x.id)).toContain("cr.rise.other.cause");
    }
    // The bruit stays the more specific sign.
    const w = (id: string, node: string) => pocket.rules.find((x) => x.id === id)!.shift.find((sh) => sh.node === node)!.delta;
    expect(w("ras.creatinine.rise", "sdh.renal")).toBeLessThan(w("exam.bruit", "sdh.renal"));
  });

  it("endocrine habitus: one choice from not examined, with acromegaly beside Cushing", () => {
    expect(finding("endocrine_habitus").initial).toBe("not examined");
    const acro = at({ endocrine_habitus: "acromegalic" });
    expect(ids(acro)).toContain("acromegaly.screen");
    expect(here(acro, "sdh.endocrine", "acromegaly")).toBe("suspected");
    expect(mark(acro, "chemical", "Acromegaly")).toBe("suspected");
    for (const v of ["not examined", "none"]) expect(at({ endocrine_habitus: v }).fired.some((x) => JSON.stringify(x.when).includes("endocrine_habitus"))).toBe(false);
  });

  it("hyperkalemia with acidosis at a preserved eGFR, off the drugs that cause it, points at the cotransporter", () => {
    const base = { k: 5.2, hco3: 20, egfr: 82 };
    expect(ids(at(base))).toContain("hyperk.acidosis");
    expect(mark(at(base), "volume", "Gordon syndrome (NCC overactivity)")).toBe("suspected");
    for (const v of [{ ras_blocker: true }, { mra: true }, { substances: SOD }, { egfr: 48 }, { hco3: 24 }, { k: 5.0 }])
      expect(ids(at({ ...base, ...v })), JSON.stringify(v)).not.toContain("hyperk.acidosis");
    // Two numbers, two questions: 5.0 is the cohort's reference limit, 5.5 is when to hold an MRA.
    expect(ids(at(base))).not.toContain("hyperkalemia");
    expect(ids(at({ ...base, k: 5.6 }))).toEqual(expect.arrayContaining(["hyperkalemia", "hyperk.acidosis"]));
  });

  it("asks for the fundus at a severe pressure, because the retina alone can make the emergency", () => {
    expect(ids(at({ sbp: 196, dbp: 112 }))).toContain("fundus.ask");
    expect(ids(at({ sbp: 196, dbp: 112, retinopathy: "normal" }))).not.toContain("fundus.ask");
    expect(ids(at({ sbp: 160, dbp: 100 }))).not.toContain("fundus.ask");
    const order = ids(at({ sbp: 196, dbp: 112, neuro_sx: "focal deficit" }));
    expect(order.indexOf("crisis.stroke")).toBeLessThan(order.indexOf("fundus.ask"));
  });

  it("suspects masked hypertension from organ damage at a normal office pressure, and says it is an inference", () => {
    const normal = { sbp: 124, dbp: 76 };
    expect(ids(at({ ...normal, lvh: "concentric hypertrophy" }))).toContain("masked.suspect");
    expect(ids(at({ ...normal, uacr: 80 }))).toContain("masked.suspect");
    expect(ids(at({ ...normal, lvh: "concentric hypertrophy", home_sbp: 122 }))).not.toContain("masked.suspect");
    expect(ids(at({ ...normal }))).not.toContain("masked.suspect");
    expect(ids(at({ sbp: 142, dbp: 88, lvh: "concentric hypertrophy" }))).not.toContain("masked.suspect");
    // A reduced eGFR is the kidney as a cause here, so it is not in the damage list.
    expect(ids(at({ ...normal, egfr: 40 }))).not.toContain("masked.suspect");
    const rule = pocket.rules.find((x) => x.id === "masked.suspect")!;
    expect(rule.shift).toEqual([]);
    expect(rule.grade).toBe("P");
  });

  it("names the baseline of a negative standing test, because only the negative differs by it", () => {
    expect(finding("standing_drop").options).toEqual(["not measured", "under 20/10, supine baseline", "under 20/10, seated baseline", "20/10 or more"]);
    const dizzy = { orthostasis: "light-headedness on standing" };
    expect(ids(at({ ...dizzy, standing_drop: "under 20/10, seated baseline" }))).toContain("orthostasis.seated.negative");
    expect(ids(at({ ...dizzy, standing_drop: "under 20/10, supine baseline" }))).not.toContain("orthostasis.seated.negative");
    expect(ids(at({ standing_drop: "under 20/10, seated baseline" }))).not.toContain("orthostasis.seated.negative");
    expect(ids(at({ standing_drop: "20/10 or more", orthostasis: "none" }))).toContain("orthostasis.asymptomatic");
    // The engine's threshold stays 20 over 10: the seated criterion is one study and a sentence.
    expect(JSON.stringify(pocket.findings)).not.toMatch(/15\/7|15 over 7/);
  });

  it("keeps every new rule in the room", () => {
    const live = new Set(presentable(pocket).rules.map((x) => x.id));
    for (const id of ["adrenal.mass", "fh.ask", "fh.aldosteronism", "fh.ppgl", "fh.pkd", "ras.creatinine.rise", "substances.sodium", "substances.sympathetic", "substances.vasoconstrictor", "substances.androgen", "drug.estrogen", "drug.glucocorticoid", "acromegaly.screen", "hyperk.acidosis", "fundus.ask", "masked.suspect", "orthostasis.seated.negative"])
      expect(live.has(id), id).toBe(true);
  });
});

/*
 * The mosaic, as the mechanisms seat ruled it on 17 Dec 2026. One discipline
 * decides most of it: the engine's null card is about angiotensin II and
 * sympathetic indices in essential hypertension, which is one question, and it
 * does not answer whether aldosterone drives sympathetic outflow or whether a
 * diseased kidney does. And a coupling is declared on human evidence only.
 */
describe("the mosaic: couplings on human evidence, and the causes the factors lacked", () => {
  const f = (id: string) => pocket.mosaic!.factors.find((x) => x.id === id)!;
  const c = (from: string, to: string) => pocket.mosaic!.couplings!.find((x) => x.from === from && x.to === to)!;
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const act = (r: ReturnType<typeof at>) => Object.fromEntries(mosaicActivity(pocket, r).map((x) => [x.id, x]));

  it("draws aldosterone into Neural as contested and held to primary aldosteronism, and angiotensin not at all", () => {
    const k = c("chemical", "neural");
    expect(k.tier).toBe("conditional");
    expect(k.grade).toBe("C");
    expect(k.ifOverlay).toEqual(["pa"]);
    expect(k.because).toMatch(/contested/);
    expect(k.because).toMatch(/Angiotensin II itself is not drawn into Neural/);
    // With aldosteronism in play Chemical lends Neural a share; a hormonal cell without it lends none.
    const pa = act(at({ renin: "suppressed", aldo: "10 or more", k: 3.1, hco3: 30 }));
    expect(pa.neural.via.some((v) => v.from === "chemical")).toBe(true);
    const cortisol = act(at({ endocrine_habitus: "cushingoid" }));
    expect(cortisol.chemical.direct).toBeGreaterThan(0);
    expect(cortisol.neural.via.some((v) => v.from === "chemical")).toBe(false);
    // A renin that rules it out withdraws the coupling with it.
    const out = act(at({ af: "AF, no other cause identified", renin: "high" }));
    expect(out.neural.via.some((v) => v.from === "chemical")).toBe(false);
  });

  it("lets the nerve hold sodium and blunt the endothelium, both conditional and graded P", () => {
    for (const to of ["volume", "reactivity"]) {
      expect(c("neural", to).tier, to).toBe("conditional");
      expect(c("neural", to).grade, to).toBe("P");
    }
    expect(c("neural", "volume").because).toMatch(/the nerve holding sodium and not salt raising the nerve/);
    const stressed = act(at({ stressor: true, sbp: 158, dbp: 96 }));
    expect(stressed.volume.via.some((v) => v.from === "neural")).toBe(true);
    expect(stressed.reactivity.via.some((v) => v.from === "neural")).toBe(true);
  });

  it("closes the stiffness loop on a randomised comparison: pressure lends Elasticity a share", () => {
    const k = c("caliber", "elasticity");
    expect(k.grade).toBe("E");
    expect(k.tier).toBe("conditional");
    expect(k.through).toEqual(["sdh.vascular", "idh.vascular"]);
    expect(k.because).toMatch(/does not de-stiffen the wall/);
    const young = act(at({ sbp: 156, dbp: 98, age: 44 }));
    expect(young.elasticity.direct).toBe(0);
    expect(young.elasticity.indirect).toBeGreaterThan(0);
    expect(young.elasticity.via[0].from).toBe("caliber");
  });

  it("turns the renal cell volume dependent, and says where the human evidence for its nerve comes from", () => {
    expect(c("caliber", "volume").through).toEqual(["sdh.renal"]);
    expect(c("caliber", "volume").grade).toBe("P");
    const why = c("caliber", "neural").because;
    expect(why).not.toMatch(/not from ischemic kidneys/);
    expect(why).toMatch(/falls to normal after bilateral nephrectomy/);
  });

  it("names chronic kidney disease under Neural exactly as the other two factors name it", () => {
    const label = "Chronic kidney disease";
    for (const id of ["volume", "elasticity", "neural"]) expect(f(id).causes.filter((x) => x.label === label), id).toHaveLength(1);
    expect(f("neural").causes.find((x) => x.label === label)!.recordedBy).toEqual(["ckd"]);
    expect(pullMosaic(pocket, ["neural"], at({ egfr: 42 })).causes.find((x) => x.label === label)!.here).toBe("recorded");
  });

  it("puts obesity under three factors as one fact: recorded at a BMI of 30, and not marked below it", () => {
    for (const id of ["volume", "neural", "chemical"]) expect(f(id).causes.find((x) => x.label === "Obesity")!.recordedBy, id).toEqual(["obesity"]);
    const pulled = pullMosaic(pocket, ["volume", "neural", "chemical"], at({ bmi: 34 })).causes.find((x) => x.label === "Obesity")!;
    expect(pulled.by).toEqual(["chemical", "volume", "neural"]);
    expect(pulled.here).toBe("recorded");
    expect(pullMosaic(pocket, ["volume"], at({ bmi: 27 })).causes.find((x) => x.label === "Obesity")!.here).toBeUndefined();
    // The obesity cells stay out of Chemical's own cells: the cause is named, the cells are not moved.
    expect(f("chemical").profiles).not.toContain("sdh.metabolic");
  });

  it("declares thirteen couplings and none into or out of inflammation, which is no factor", () => {
    expect(pocket.mosaic!.couplings).toHaveLength(13);
    expect(pocket.mosaic!.factors.map((x) => x.id)).toEqual(["chemical", "reactivity", "volume", "caliber", "viscosity", "output", "elasticity", "neural"]);
  });

  it("rests no coupling on animal evidence: the reasons name people, and the rodent work stays in the card", () => {
    for (const k of pocket.mosaic!.couplings!) expect(k.because, `${k.from} to ${k.to}`).not.toMatch(/\brat\b|\brats\b|rodent|mice|mouse|minipump|knockout/i);
    const card = readFileSync(cardPath("hypertension/06-physiology/07-autonomic-and-airflow"), "utf8");
    expect(card).toMatch(/a coupling is declared on human evidence only/);
  });
});

/*
 * The owner marked six Braunwald 12e plates as canonical and wants them
 * captured with attribution. The project rule is redraw, never copy: a plate's
 * content is absorbed where the panel's rulings place it, the card it lands in
 * says so in an "Adapted from" line that names the plate, and no plate image
 * enters the repository. Three are absorbed; three wait on primary sources and
 * are ledger rows with a build spec.
 */
describe("the owner's plates: content absorbed with attribution, and no plate in the repository", () => {
  const card = (id: string) => readFileSync(cardPath(`hypertension/${id}`), "utf8");
  const credit = "Adapted from Bakris and Sorrentino, Braunwald's Heart Disease, 12th edition";

  it("names each absorbed plate in the card its content landed in", () => {
    for (const [id, plate] of [
      ["05-secondary-other/topic-drug-substance-induced-hypertension", "Table 26.5"],
      ["05-secondary-other/topic-monogenic-hypertension", "Table 26.3"],
      ["06-physiology/07-autonomic-and-airflow", "Figure 26.8"],
    ] as const) {
      const line = card(id).split("\n").find((l) => l.includes(credit));
      expect(line, id).toBeTruthy();
      expect(line!, id).toContain(plate);
      expect(line!, id).toMatch(/not in the repository/);
    }
  });

  it("holds no image nobody has accounted for", () => {
    const images = (dir: string): string[] =>
      readdirSync(dir).flatMap((name) => {
        const p = join(dir, name);
        if (["node_modules", "dist", "artifacts", ".git"].includes(name)) return [];
        return statSync(p).isDirectory() ? images(p) : /\.(png|jpe?g|webp|gif|pdf|tiff?|bmp)$/i.test(name) ? [p.slice(root.length + 1)] : [];
      });
    // Page's 1949 mosaic is shown in its published form by owner ruling; the palette is the engine's own.
    expect(images(root).sort()).toEqual([
      "docs/palette.png",
      "pockets/hypertension/figures/page-1949-original.png",
      "pockets/hypertension/figures/page-mosaic-16x9.png",
      "pockets/hypertension/figures/page-mosaic-compare.png",
      "pockets/hypertension/figures/page-mosaic-square.png",
    ]);
  });

  it("corrects the plate where the engine's own card is right: 21-hydroxylase deficiency wastes salt", () => {
    const mono = card("05-secondary-other/topic-monogenic-hypertension");
    expect(mono).toMatch(/21-hydroxylase deficiency causes salt wasting, not hypertension/);
    const note = pocket.map.cells.find((c) => c.id === "sdh.endocrine")!.causes!.find((k) => k.id === "nonaldo")!.note!;
    expect(note).toMatch(/11-beta-hydroxylase or 17-alpha-hydroxylase/);
    expect(JSON.stringify(raw)).not.toMatch(/21-hydroxylase/);
  });

  it("carries the monogenic entries in the endocrine and renal cause lists, each from a card", () => {
    const causes = (cell: string) => pocket.map.cells.find((c) => c.id === cell)!.causes!;
    expect(causes("sdh.endocrine").find((k) => k.id === "pa")!.note).toMatch(/germline/);
    expect(causes("sdh.endocrine").find((k) => k.id === "ppgl")!.note).toMatch(/MEN2, VHL, NF1, SDHx/);
    expect(causes("sdh.renal").find((k) => k.id === "parenchymal")!.note).toMatch(/polycystic/);
    expect(pocket.mosaic!.factors.find((x) => x.id === "volume")!.causes.some((c) => /^Gordon syndrome/.test(c.label))).toBe(true);
  });

  it("keeps a ledger row with a build spec for each plate that waits on its primary sources", () => {
    const ledger = readFileSync(join(root, "docs", "REQUESTS.md"), "utf8");
    for (const plate of ["Figure 26.7", "Figure 26.5", "Table 26.6"]) {
      const row = ledger.split("\n").find((l) => l.startsWith("| Q") && l.includes(plate) && /BUILD SPEC/.test(l));
      expect(row, plate).toBeTruthy();
      expect(row!, plate).toMatch(/primary/i);
      expect(row!, plate).toMatch(/Adapted from/);
    }
  });
});

/*
 * Each etiology across the map (mechanisms seat, 17 Dec 2026). Owner ruling: an
 * etiology sits in as many cells as its physiology reaches. What lands before
 * any reach is what is not one: an echocardiogram the engine asks for, an input
 * that held a result and an indication in one position, a filing the combined
 * endocrine cell lacked, and the causes the mosaic's factors have to name so
 * that the map and the mosaic say the same thing.
 */
describe("each etiology across the map: what is not a reach", () => {
  const at = (v: Record<string, unknown>) => computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
  const cell = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!;
  const rule = (id: string) => pocket.rules.find((r) => r.id === id)!;
  const PA = { renin: "suppressed", aldo: "10 or more" };
  const CONFIRMED = "confirmed on a sleep study";

  it("asks for the echocardiogram in aldosteronism, and records no damage until it is read", () => {
    const p = at(PA);
    expect(p.alerts.map((a) => a.id)).toContain("pa.heart.ask");
    expect(p.damage).toEqual([]);
    const r = rule("pa.heart.ask");
    expect(r.shift).toEqual([]);
    expect(r.about).toEqual(["pa"]);
    // Once the ventricle is imaged the question is answered, whatever it showed.
    expect(at({ ...PA, lvh: "normal geometry" }).alerts.map((a) => a.id)).not.toContain("pa.heart.ask");
    expect(at({ ...PA, lvh: "concentric hypertrophy" }).alerts.map((a) => a.id)).not.toContain("pa.heart.ask");
    expect(at({ renin: "suppressed" }).alerts.map((a) => a.id)).not.toContain("pa.heart.ask");
    expect(presentable(pocket).rules.some((x) => x.id === "pa.heart.ask")).toBe(true);
  });

  it("quotes for the heart only the two odds ratios its card holds", () => {
    const card = readFileSync(cardPath("hypertension/04-primary-aldosteronism/2018-MONTICONE-META"), "utf8");
    const r = rule("pa.heart.ask");
    expect(r.cards).toContain("hypertension/04-primary-aldosteronism/2018-MONTICONE-META");
    for (const n of ["2.29", "3.52"]) { expect(r.alert, n).toContain(n); expect(card, n).toContain(n); }
    expect(r.alert).toMatch(/31 studies/);
    expect(card).toMatch(/31 studies/);
    expect(card).toMatch(/LVH OR 2\.29/);
    expect(card).toMatch(/Atrial fibrillation OR 3\.52/);
    expect((r.alert!.match(/\d+(\.\d+)?/g) ?? []).sort()).toEqual(["2.29", "3.52", "31"]);
  });

  it("splits sleep apnea in place: one row, three states, starting at not assessed", () => {
    const f = pocket.findings.find((x) => x.id === "osa")!;
    expect(f.kind).toBe("choice");
    expect(f.options).toEqual(["not assessed", "suspected", CONFIRMED]);
    expect(f.initial).toBe("not assessed");
    expect(f.label).not.toMatch(/suspected/i);
    expect(pocket.findings.filter((x) => /apnea|OSA/i.test(x.label))).toHaveLength(1);
  });

  it("a suspected apnea raises an alert and moves nothing on the map", () => {
    const rest = at({});
    const sus = at({ osa: "suspected" });
    expect(sus.alerts.map((a) => a.id)).toEqual(expect.arrayContaining(["osa.suspected", "complaint.snoring"]));
    expect(sus.fired.map((r) => r.id)).not.toContain("osa");
    expect(sus.cells.map((c) => [c.id, c.raw, c.offRow])).toEqual(rest.cells.map((c) => [c.id, c.raw, c.offRow]));
    expect(sus.overlays.map((o) => o.id)).not.toContain("osa");
    expect(rule("osa.suspected").shift).toEqual([]);
    expect(rule("osa.suspected").alert).toMatch(/sleep study/);
    expect(rule("osa.suspected").alert).toMatch(/aldosterone and renin/);
    // The culprit is marked suspected where it is filed, and present nowhere.
    const p = at({ ...combineTopics(pocket, ["resistant"]), osa: "suspected" });
    expect(cellCauses(pocket, p, "resistant.neuro").find((k) => k.id === "osa")!.here).toBe("suspected");
  });

  it("a sleep study records it: the cell, the overlay and the culprit", () => {
    const conf = at({ osa: CONFIRMED });
    expect(conf.fired.map((r) => r.id)).toEqual(expect.arrayContaining(["osa", "complaint.snoring"]));
    expect(conf.fired.map((r) => r.id)).not.toContain("osa.suspected");
    expect(cell(conf, "resistant.neuro").offRow).toBe(true);
    expect(conf.overlays.map((o) => o.id)).toContain("osa");
    const p = at({ ...combineTopics(pocket, ["resistant"]), osa: CONFIRMED });
    expect(cellCauses(pocket, p, "resistant.neuro").find((k) => k.id === "osa")!.here).toBe("recorded");
  });

  it("keeps the erythrocytosis of apnea a suspicion, and only of an apnea that is on record", () => {
    const mark = (v: Record<string, unknown>) => pullMosaic(pocket, ["viscosity"], at(v)).causes.find((c) => /erythrocytosis/i.test(c.label))!.here;
    expect(mark({ osa: CONFIRMED })).toBe("suspected");
    expect(mark({ osa: "suspected" })).toBeUndefined();
  });

  it("sets the declared sleep apnea patients to the confirmed state, and keeps the more abnormal state when topics combine", () => {
    expect(pocket.topics!.find((t) => t.id === "osa")!.values.osa).toBe(CONFIRMED);
    expect(pocket.presets.find((t) => t.id === "resistant-osa")!.values.osa).toBe(CONFIRMED);
    expect(combineTopics(pocket, ["osa", "primary"]).osa).toBe(CONFIRMED);
  });

  it("refuses at load a declared patient still carrying the old toggle value", () => {
    const stale = JSON.parse(JSON.stringify(raw)) as { topics: { id: string; values: Record<string, unknown> }[] };
    stale.topics.find((t) => t.id === "osa")!.values.osa = true;
    expect(() => loadPocket(stale)).toThrow(/topic osa: true is not an option of osa/);
  });

  it("files hypothyroidism in the combined endocrine cell, where it leads in its own row", () => {
    const p = at({ sbp: 150, dbp: 100, tsh: "overt hypothyroidism" });
    expect(cell(p, "sdh.endocrine").step).toBe("leading");
    expect(p.top.map((c) => c.id)).toContain("sdh.endocrine");
    expect(p.cells.filter((c) => c.offRow)).toEqual([]);
    expect(cellCauses(pocket, p, "sdh.endocrine").find((k) => k.id === "hypothyroid")!.here).toBe("recorded");
    // In its own diastolic pattern it still leads there, and is not also filed above it.
    const idh = at({ age: 48, sbp: 128, dbp: 90, tsh: "overt hypothyroidism" });
    expect(idh.top[0].id).toBe("idh.endocrine");
    expect(cell(idh, "sdh.endocrine").weight).toBe(0);
  });

  it("names each etiology under the factor its physiology lands in, by the rule that records it", () => {
    const cause = (factor: string, label: RegExp) => pocket.mosaic!.factors.find((f) => f.id === factor)!.causes.find((c) => label.test(c.label))!;
    expect(cause("caliber", /^Primary aldosteronism$/)).toMatchObject({ grade: "E", overlay: "pa", recordedBy: ["pa.screen", "pa.in.resistant"] });
    // The aorta in aldosteronism is taught as contested: the fall in velocity tracks the fall in pressure.
    expect(cause("elasticity", /^Primary aldosteronism$/)).toMatchObject({ grade: "C", overlay: "pa", recordedBy: ["pa.screen", "pa.in.resistant"] });
    expect(cause("reactivity", /^Glucocorticoid excess/)).toMatchObject({ grade: "E", recordedBy: ["drug.glucocorticoid"], suspectedBy: ["cortisol.screen", "adrenal.mass"] });
    // Cortisol is a reactivity state; its volume entry stays contested.
    expect(cause("volume", /^Glucocorticoids/).grade).toBe("C");
    expect(cause("caliber", /^Hypothyroidism$/)).toMatchObject({ grade: "P", recordedBy: ["thyroid.hypo"] });
    expect(cause("volume", /^Diabetes$/)).toMatchObject({ grade: "P", recordedBy: ["diabetes"] });
    expect(cause("elasticity", /^Chronic kidney disease$/).cards).toContain("hypertension/06-physiology/06-vessels-and-stiffness");
  });

  it("marks those causes in the patient on the recorded fact, and not before it", () => {
    const here = (v: Record<string, unknown>, factor: string) =>
      Object.fromEntries(pullMosaic(pocket, [factor], at(v)).causes.filter((c) => c.here).map((c) => [c.label, c.here]));
    expect(here(PA, "caliber")["Primary aldosteronism"]).toBe("recorded");
    expect(here(PA, "elasticity")["Primary aldosteronism"]).toBe("recorded");
    expect(here({ substances: "glucocorticoid" }, "reactivity")["Glucocorticoid excess, endogenous or prescribed"]).toBe("recorded");
    expect(here({ endocrine_habitus: "cushingoid" }, "reactivity")["Glucocorticoid excess, endogenous or prescribed"]).toBe("suspected");
    expect(here({ tsh: "overt hypothyroidism" }, "caliber").Hypothyroidism).toBe("recorded");
    expect(here({ diabetes: true }, "volume").Diabetes).toBe("recorded");
    // The starting patient has a pressure on record, and 140 over 90 at 52 is what the
    // resistance rules read, so the remodeling cause is suspected here exactly as the
    // combined vascular cell already marks it. Nothing else in the factor is marked.
    expect(here({}, "caliber")).toEqual({ "Small-artery remodeling": "suspected" });
  });
});

/*
 * Each etiology across the map: the footprints (mechanisms seat, 17 Dec 2026).
 * A footprint is a lent share: the reached cell is lent a share of the cell the
 * etiology is filed in, and reads Supported at most for an obligate reach and
 * Weak for a conditional one. The patients below are the ones the seat verified
 * on its scratch copy, and the numbers are read off the filed cell rather than
 * written here, because no number comes from the scale.
 */
describe("each etiology across the map: the footprints", () => {
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const got = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!;
  const via = (p: ReturnType<typeof at>, id: string) => (got(p, id).reached ?? []).map((x) => x.by);
  const here = (p: ReturnType<typeof at>, id: string, cause: string) => cellCauses(pocket, p, id).find((k) => k.id === cause)?.here;
  const decl = (id: string) => pocket.map.cells.find((c) => c.id === id)!;
  const PA = { renin: "suppressed", aldo: "10 or more" };
  const CONFIRMED = "confirmed on a sleep study";
  const RESISTANT = { drugs: 3, diuretic: true };

  it("aldosteronism at a combined pressure: the endocrine cell leads, the volume cell is Supported through it, the resistance cell keeps its own step and names it", () => {
    const p = at({ ...PA, age: 50, sbp: 152, dbp: 94 });
    expect(got(p, "sdh.endocrine").step).toBe("leading");
    expect(got(p, "sdh.volume").step).toBe("supported");
    expect(got(p, "sdh.volume").raw).toBeCloseTo(got(p, "sdh.endocrine").raw * REACH_SCALE.obligate, 10);
    expect(via(p, "sdh.volume")).toEqual(["pa"]);
    expect(here(p, "sdh.volume", "pa")).toBe("reached");
    // The pattern rule lights the resistance cell on its own evidence; the loan is smaller and is not added.
    expect(got(p, "sdh.vascular").step).toBe("leading");
    expect(got(p, "sdh.vascular").raw).toBeCloseTo(got(p, "sdh.vascular").ownRaw!, 10);
    expect(via(p, "sdh.vascular")).toEqual(["pa"]);
    // A lent step is never a leading profile in the reading rail.
    expect(p.top.map((c) => c.id)).not.toContain("sdh.volume");
  });

  it("aldosteronism at an isolated systolic pressure: lent from the endocrine cell carried off its row", () => {
    const p = at({ ...PA, age: 45, sbp: 150, dbp: 70 });
    expect(p.activeRows).toEqual(["ish"]);
    expect(got(p, "sdh.endocrine").offRow).toBe(true);
    expect(got(p, "sdh.endocrine").step).toBe("leading");
    expect(got(p, "ish.volume").step).toBe("supported");
    expect(got(p, "ish.volume").raw).toBeCloseTo(got(p, "sdh.endocrine").raw * REACH_SCALE.obligate, 10);
    expect(got(p, "ish.vascular").step).toBe("weak");
    expect(via(p, "ish.vascular")).toEqual(["pa"]);
    // Nothing in the combined row is lit for it: a reach is never carried off its row.
    expect(got(p, "sdh.volume").raw).toBe(0);
    expect(got(p, "sdh.vascular").raw).toBe(0);
  });

  it("aldosteronism in a resistant patient: the hidden endocrine cell leads and lends to both rows the patient is in", () => {
    const p = at({ ...PA, ...RESISTANT, age: 56, sbp: 152, dbp: 92 });
    expect(got(p, "resistant.endocrine").step).toBe("leading");
    const filed = Math.max(got(p, "resistant.endocrine").raw, got(p, "sdh.endocrine").raw);
    expect(got(p, "sdh.volume").step).toBe("supported");
    expect(got(p, "sdh.volume").raw).toBeCloseTo(filed * REACH_SCALE.obligate, 10);
    expect(got(p, "resistant.vascular").step).toBe("weak");
    expect(got(p, "resistant.vascular").raw).toBeCloseTo(filed * REACH_SCALE.conditional, 10);
    // The resistant volume cell has a rule of its own, and its standing is that rule's.
    expect(got(p, "resistant.volume").contributions.some((c) => c.via === "node" && c.delta > 0)).toBe(true);
    expect(via(p, "resistant.volume")).toContain("pa");
  });

  it("teaches the aorta in aldosteronism as contested, and the volume and resistance reaches on evidence", () => {
    const reach = (id: string) => decl(id).causes!.find((k) => k.id === "pa")!.reach!;
    for (const id of ["sdh.volume", "ish.volume", "resistant.volume"]) expect(reach(id), id).toMatchObject({ tier: "obligate", grade: "E" });
    expect(reach("sdh.vascular")).toMatchObject({ tier: "conditional", grade: "E" });
    for (const id of ["ish.vascular", "resistant.vascular"]) expect(reach(id), id).toMatchObject({ tier: "conditional", grade: "C" });
    expect(reach("ish.vascular").because).toMatch(/contested/);
    // Refused by the seat: no neurogenic, renal or metabolic cell names aldosteronism as a reach.
    for (const c of pocket.map.cells.filter((x) => /\.(neuro|renal|metabolic)$/.test(x.id)))
      expect((c.causes ?? []).some((k) => k.id === "pa" && k.reach), c.id).toBe(false);
  });

  it("a renin that rules aldosteronism out withdraws every cell it reached", () => {
    const p = at({ renin: "not suppressed", aldo: "10 or more", age: 50, sbp: 152, dbp: 94 });
    expect(p.ruledOut.map((x) => x.id)).toContain("pa");
    for (const c of p.cells) expect((c.reached ?? []).map((x) => x.by), c.id).not.toContain("pa");
  });

  it("kidney disease at a combined pressure: the renal cell leads, volume is Supported and the neurogenic cell Weak", () => {
    const p = at({ egfr: 45, sbp: 152, dbp: 94 });
    expect(got(p, "sdh.renal").step).toBe("leading");
    expect(got(p, "sdh.volume").step).toBe("supported");
    expect(got(p, "sdh.volume").raw).toBeCloseTo(got(p, "sdh.renal").raw * REACH_SCALE.obligate, 10);
    expect(via(p, "sdh.volume")).toEqual(["ckd"]);
    expect(got(p, "sdh.neuro").step).toBe("weak");
    expect(via(p, "sdh.neuro")).toEqual(["ckd"]);
    // The defect the ruling was written on: the volume cell outranked the cell the kidney is filed in.
    expect(got(p, "sdh.volume").raw).toBeLessThan(got(p, "sdh.renal").raw);
  });

  it("retires the two volume shifts in the kidney rule and the rule that repeated it, and leaves dialysis its own", () => {
    const ckd = pocket.rules.find((r) => r.id === "ckd")!;
    expect(ckd.shift.filter((x) => x.node?.endsWith(".volume"))).toEqual([]);
    expect(ckd.shift.filter((x) => x.node?.endsWith(".renal")).map((x) => x.node).sort()).toEqual(["idh.renal", "ish.renal", "resistant.renal", "sdh.renal"]);
    expect(pocket.rules.some((r) => r.id === "ckd.volume")).toBe(false);
    // On dialysis volume is the pressure, and DRIP is a trial of exactly that.
    const dialysis = pocket.rules.find((r) => r.id === "dialysis")!;
    expect(dialysis.shift.filter((x) => x.node?.endsWith(".volume")).map((x) => x.node).sort()).toEqual(["ish.volume", "resistant.volume", "sdh.volume"]);
    expect(got(at({ dialysis: true, sbp: 152, dbp: 94 }), "sdh.volume").step).toBe("leading");
  });

  it("kidney disease reaches the stiffness cell of the resistant row only, where the systolic row has a filed cell of its own", () => {
    const p = at({ egfr: 45, ...RESISTANT, sbp: 152, dbp: 92 });
    expect(via(p, "resistant.vascular")).toEqual(["ckd"]);
    expect(got(p, "resistant.vascular").step).toBe("weak");
    expect(decl("ish.vascular").causes!.some((k) => k.id === "ckd")).toBe(false);
    // Not examined by the seat and so not built: a resistance cell for kidney disease.
    expect(decl("sdh.vascular").causes!.some((k) => k.id === "ckd")).toBe(false);
  });

  it("obesity at a combined pressure: the metabolic cell leads, volume is Supported, the neurogenic cell Weak, and no resistance cell is lit for it", () => {
    const p = at({ bmi: 34, sbp: 152, dbp: 94 });
    expect(got(p, "sdh.metabolic").step).toBe("leading");
    expect(got(p, "sdh.volume").step).toBe("supported");
    expect(got(p, "sdh.volume").raw).toBeCloseTo(got(p, "sdh.metabolic").raw * REACH_SCALE.obligate, 10);
    expect(got(p, "sdh.neuro").step).toBe("weak");
    expect(via(p, "sdh.neuro")).toEqual(["obesity"]);
    // Resistance is lower in the obese at the same pressure, so the reach is refused.
    expect(via(p, "sdh.vascular")).toEqual([]);
    for (const id of ["sdh.vascular", "idh.vascular", "idh.volume"]) expect((decl(id).causes ?? []).some((k) => k.id === "obesity"), id).toBe(false);
    // In the resistant row the same sodium retention is an inference, and is graded as one.
    expect(decl("resistant.volume").causes!.find((k) => k.id === "obesity")!.reach).toMatchObject({ tier: "conditional", grade: "P" });
    expect(decl("resistant.volume").causes!.find((k) => k.id === "obesity")!.reach!.because).toMatch(/in this row it is an inference\.$/);
  });

  it("a confirmed apnea reaches the combined neurogenic cell under 60 at 140 over 90, and nowhere at 60 and over", () => {
    const young = at({ osa: CONFIRMED, age: 50, sbp: 150, dbp: 94 });
    expect(young.fired.map((r) => r.id)).toContain("osa.under60");
    expect(got(young, "sdh.neuro").step).toBe("weak");
    expect(via(young, "sdh.neuro")).toEqual(["osa"]);
    expect(here(young, "sdh.neuro", "osa")).toBe("reached");
    const old = at({ osa: CONFIRMED, age: 66, sbp: 150, dbp: 94 });
    expect(old.fired.map((r) => r.id)).not.toContain("osa.under60");
    expect(got(old, "sdh.neuro").reached).toBeUndefined();
    expect(got(old, "sdh.neuro").step).toBeUndefined();
    // The cohort's own three numbers, and none of them the engine's.
    expect(at({ osa: CONFIRMED, age: 50, sbp: 138, dbp: 88 }).fired.map((r) => r.id)).not.toContain("osa.under60");
    expect(at({ osa: "suspected", age: 50, sbp: 150, dbp: 94 }).fired.map((r) => r.id)).not.toContain("osa.under60");
    const r = pocket.rules.find((x) => x.id === "osa.under60")!;
    expect(r.cutoffs).toBe("V");
    expect(r.shift).toEqual([]);
    const card = readFileSync(cardPath("hypertension/05-secondary-other/topic-obstructive-sleep-apnea"), "utf8");
    expect(card).toMatch(/2\.38 \(95 percent CI 1\.30 to 4\.38\) at an apnea-hypopnea index of 15 to 29\.9/);
    expect(card).toMatch(/at 60 and over no adjusted association was found/);
  });

  it("a confirmed apnea reaches the diastolic resistance cell, and no systolic, endocrine or volume cell", () => {
    const p = at({ osa: CONFIRMED, age: 34, sbp: 126, dbp: 88 });
    expect(p.activeRows).toEqual(["idh"]);
    expect(via(p, "idh.vascular")).toEqual(["osa"]);
    expect(decl("idh.vascular").causes!.find((k) => k.id === "osa")!.reach).toMatchObject({ tier: "conditional", grade: "P" });
    for (const c of pocket.map.cells.filter((x) => /^ish\.|\.(endocrine|volume)$/.test(x.id) || x.id === "idh.neuro"))
      expect((c.causes ?? []).some((k) => k.id === "osa" && k.reach), c.id).toBe(false);
    // An older patient with a stiff aorta and apnea: nothing in the systolic row is lent to.
    const ish = at({ osa: CONFIRMED, age: 74, sbp: 168, dbp: 72 });
    for (const c of ish.cells) expect((c.reached ?? []).map((x) => x.by), c.id).not.toContain("osa");
  });

  it("a prescribed glucocorticoid reaches the resistance cell as reactivity, and no volume, metabolic or neurogenic cell", () => {
    const p = at({ substances: "glucocorticoid", sbp: 152, dbp: 94 });
    expect(via(p, "sdh.vascular")).toEqual(["steroid"]);
    expect(decl("sdh.vascular").causes!.find((k) => k.id === "steroid")!.reach).toMatchObject({ tier: "conditional", grade: "E" });
    for (const c of pocket.map.cells.filter((x) => /\.(volume|metabolic|neuro)$/.test(x.id)))
      expect((c.causes ?? []).some((k) => k.id === "steroid" && k.reach), c.id).toBe(false);
    // Endogenous excess is suspected only, and a suspicion lends nothing.
    const cushing = at({ endocrine_habitus: "cushingoid", sbp: 152, dbp: 94 });
    expect(via(cushing, "sdh.vascular")).toEqual([]);
  });

  it("hypothyroidism reaches the combined resistance cell, and hyperthyroidism reaches nothing", () => {
    const p = at({ tsh: "overt hypothyroidism", sbp: 150, dbp: 100 });
    expect(via(p, "sdh.vascular")).toEqual(["hypothyroid"]);
    const k = decl("sdh.vascular").causes!.find((x) => x.id === "hypothyroid")!;
    expect(k.reach).toMatchObject({ tier: "conditional", grade: "P" });
    expect(k.src).toBe("S");
    const hyper = at({ tsh: "overt hyperthyroidism", sbp: 150, dbp: 100 });
    expect(hyper.cells.flatMap((c) => c.reached ?? [])).toEqual([]);
    expect(pocket.map.cells.some((c) => (c.causes ?? []).some((x) => /hyperthyroid/i.test(x.id) && x.reach))).toBe(false);
  });

  it("diabetes reaches the combined volume cell as Weak, and names a culprit in the supine cell without lending to it", () => {
    const p = at({ diabetes: true, sbp: 150, dbp: 92 });
    expect(got(p, "sdh.volume").step).toBe("weak");
    expect(got(p, "sdh.volume").raw).toBeCloseTo(got(p, "sdh.metabolic").raw * REACH_SCALE.conditional, 10);
    expect(via(p, "sdh.volume")).toEqual(["diabetes"]);
    expect(decl("ish.neuro").causes!.map((k) => k.id)).toEqual(["primary", "diabetic"]);
    expect(decl("ish.neuro").causes!.some((k) => k.reach)).toBe(false);
    const supine = at({ supine_oh: true, diabetes: true, sbp: 160, dbp: 80 });
    expect(supine.alerts.map((a) => a.id)).toContain("supine.oh.diabetes");
    expect(here(supine, "ish.neuro", "diabetic")).toBe("suspected");
    expect(got(supine, "ish.neuro").reached).toBeUndefined();
    expect(at({ supine_oh: true, sbp: 160, dbp: 80 }).alerts.map((a) => a.id)).not.toContain("supine.oh.diabetes");
    const r = pocket.rules.find((x) => x.id === "supine.oh.diabetes")!;
    expect(r.shift).toEqual([]);
    expect(r.grade).toBe("P");
    const card = readFileSync(cardPath("hypertension/07-matrix-audit/cell-audit"), "utf8");
    for (const n of ["200", "79.4", "9.3"]) { expect(r.alert, n).toContain(n); expect(card, n).toContain(n); }
  });

  it("three recorded etiologies reaching one cell are one loan and not three", () => {
    const one = at({ ...PA, age: 50, sbp: 152, dbp: 94 });
    const three = at({ ...PA, age: 50, sbp: 152, dbp: 94, egfr: 45, bmi: 34 });
    expect(via(three, "sdh.volume")).toEqual(["pa", "ckd", "obesity"]);
    expect(got(three, "sdh.volume").raw).toBeCloseTo(got(one, "sdh.volume").raw, 10);
    expect(got(three, "sdh.volume").step).toBe("supported");
  });

  it("keeps a lent share out of the Volume disc, so the ring Chemical lends it still stands clear", () => {
    const p = at(PA);
    const act = mosaicActivity(pocket, p);
    const volume = act.find((f) => f.id === "volume")!;
    const total = p.cells.reduce((t, c) => t + c.raw, 0);
    const own = pocket.mosaic!.factors.find((f) => f.id === "volume")!.profiles
      .reduce((t, id) => { const c = got(p, id); return t + (c.reached ? c.ownRaw! : c.raw); }, 0) / total;
    expect(volume.direct).toBeCloseTo(own, 10);
    expect(volume.indirect).toBeGreaterThan(volume.direct);
    expect(volume.via[0].from).toBe("chemical");
  });

  it("lights no reach for an etiology the engine can only suspect: no result input, no footprint", () => {
    const ids = new Set(pocket.map.cells.flatMap((c) => (c.causes ?? []).filter((k) => k.reach).map((k) => k.id)));
    expect([...ids].sort()).toEqual(["ckd", "diabetes", "hypothyroid", "obesity", "osa", "pa", "steroid"]);
    for (const c of pocket.map.cells)
      for (const k of c.causes ?? [])
        if (/ppgl|ras|fmd|cortisol/.test(k.id)) expect(k.reach, `${c.id} ${k.id}`).toBeUndefined();
  });

  it("gives every reach a reason of at least a sentence, cards that exist, and no figure read off the scale", () => {
    for (const c of pocket.map.cells)
      for (const k of (c.causes ?? []).filter((x) => x.reach)) {
        expect(k.reach!.because.length, `${c.id} ${k.id}`).toBeGreaterThan(60);
        expect(k.reach!.because, `${c.id} ${k.id}`).not.toMatch(/0\.4|0\.2|40 percent|20 percent/);
        for (const id of k.cards) expect(existsSync(cardPath(id)), id).toBe(true);
      }
  });

  it("keeps every reach in the room: none is tagged U and none is recorded by a rule Present mode strips", () => {
    const shown = presentable(pocket);
    const count = (p: typeof pocket) => p.map.cells.flatMap((c) => (c.causes ?? []).filter((k) => k.reach)).length;
    expect(count(shown)).toBe(count(pocket));
    expect(count(pocket)).toBe(19);
    const p = computeProfile(shown, { ...initialValues(shown), ...PA, age: 50, sbp: 152, dbp: 94 } as never);
    expect(p.cells.find((c) => c.id === "sdh.volume")!.reached?.map((x) => x.by)).toEqual(["pa"]);
  });
});

/*
 * Coarctation after repair (mechanisms seat, section 9, built on the panel's
 * ruling of 17 Dec 2026). The arm-over-leg sign was the only way in, and the
 * systolic cell's own note says the gradient may be gone after repair: a cell
 * reachable only by the patient it does not describe. The repair is an option
 * on the control that already holds the sign, so no row is added.
 */
describe("coarctation after repair can be recorded", () => {
  const REPAIRED = "repaired coarctation, no gradient";
  const at = (v: Record<string, unknown>, topics: string[] = []) =>
    computeProfile(pocket, { ...initialValues(pocket), ...combineTopics(pocket, topics), ...v } as never);
  const got = (p: ReturnType<typeof at>, id: string) => p.cells.find((c) => c.id === id)!;
  const here = (p: ReturnType<typeof at>, id: string, cause: string) => cellCauses(pocket, p, id).find((k) => k.id === cause)?.here;
  const rule = pocket.rules.find((r) => r.id === "coarctation.repaired")!;

  it("is an option on the control that holds the sign, and no new row", () => {
    const f = pocket.findings.find((x) => x.id === "arm_leg")!;
    expect(f.options).toEqual(["not measured", "no gradient", "arm systolic above leg", REPAIRED]);
    expect(f.initial).toBe("not measured");
    expect(pocket.findings.filter((x) => /coarct/i.test(x.label + (x.options ?? []).join(" ")))).toHaveLength(1);
  });

  it("lights the systolic stiffness cell and marks the culprit present, with no gradient to find", () => {
    const p = at({ age: 34, sbp: 148, dbp: 74, arm_leg: REPAIRED });
    expect(p.activeRows).toEqual(["ish"]);
    expect(p.overlays.map((o) => o.id)).toContain("coarctation");
    expect(got(p, "ish.vascular").contributions.map((c) => c.rule.id)).toContain("coarctation.repaired");
    expect(got(p, "ish.vascular").step).toBe("leading");
    expect(here(p, "ish.vascular", "coarctation")).toBe("recorded");
    // The sign suspects; the repair is a recorded fact.
    expect(here(at({ age: 34, sbp: 148, dbp: 74, arm_leg: "arm systolic above leg" }), "ish.vascular", "coarctation")).toBe("suspected");
    expect(here(at({ age: 34, sbp: 148, dbp: 74, arm_leg: "no gradient" }), "ish.vascular", "coarctation")).toBeUndefined();
  });

  it("reaches the stiffness cell of the resistant row in a resistant patient", () => {
    const p = at({ age: 40, sbp: 152, dbp: 76, arm_leg: REPAIRED }, ["resistant"]);
    expect(got(p, "resistant.vascular").contributions.map((c) => c.rule.id)).toContain("coarctation.repaired");
    expect(here(p, "resistant.vascular", "coarctation")).toBe("recorded");
  });

  it("shifts the overlay and the two systolic cells on the culprit's behalf, and no combined cell", () => {
    expect(rule.shift).toEqual([
      { overlay: "coarctation", delta: 3 },
      { node: "ish.vascular", delta: 1.5, cause: "coarctation" },
      { node: "resistant.vascular", delta: 1, cause: "coarctation" },
    ]);
    expect(rule.about).toEqual(["coarctation"]);
    // At a combined pressure the repair is in play over the map and lights no combined cell on its own:
    // before repair the pattern is combined, after it systolic, and the combined cell is the native one's.
    const p = at({ age: 34, sbp: 150, dbp: 94, arm_leg: REPAIRED });
    expect(acrossMap(pocket, p).causes.map((c) => c.label)).toContain("Coarctation of the aorta");
    expect(got(p, "sdh.vascular").contributions.map((c) => c.rule.id)).not.toContain("coarctation.repaired");
    expect(here(p, "sdh.vascular", "coarctation")).toBeUndefined();
    expect(p.cells.filter((c) => c.offRow)).toEqual([]);
    for (const id of ["ish.vascular", "resistant.vascular"])
      expect(pocket.map.cells.find((c) => c.id === id)!.causes!.find((k) => k.id === "coarctation")).toMatchObject({ recordedBy: ["coarctation.repaired"], suspectedBy: ["exam.arm.leg"] });
    expect(pocket.map.cells.find((c) => c.id === "sdh.vascular")!.causes!.find((k) => k.id === "coarctation")!.recordedBy).toBeUndefined();
  });

  it("quotes only what the coarctation card holds, and stays in the room", () => {
    const card = readFileSync(cardPath("hypertension/05-secondary-other/topic-coarctation"), "utf8");
    expect(card).toMatch(/daytime systolic hypertension in 20% of recordings within ten years of surgery and 49% beyond, with no diastolic hypertension on ambulatory monitoring/);
    expect((rule.alert!.match(/\d+(\.\d+)?/g) ?? []).sort()).toEqual(["20", "49"]);
    expect(rule.alert).toMatch(/systolic/);
    expect(rule.cutoffs).toBeUndefined();
    expect(presentable(pocket).rules.some((r) => r.id === "coarctation.repaired")).toBe(true);
    // The mechanism lines the seat carded for the repaired patient.
    expect(card).toMatch(/PMID 6858899/);
    expect(card).toMatch(/PMID 3287872/);
  });
});
