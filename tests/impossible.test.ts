import { describe, it, expect } from "vitest";
import { computeProfile } from "../core/profile";
import type { GridMap } from "../core";
import { POCKETS, initialValues } from "../ui/pockets";

const htn = POCKETS.find((p) => p.id === "hypertension")!;
const base = { sbp: 168, dbp: 104, age: 34, hr: 76, k: 4.0 };

// Weight says how likely. Impossibility says whether the patient can have it at
// all. The can't-miss list is written per topic and was read per topic, so it
// offered preeclampsia to a man with no way for any input to withdraw it.
describe("what the patient cannot have", () => {
  const ids = (v: object) => computeProfile(htn, v as never).cantMiss.map((c) => c.id);

  it("offers preeclampsia when sex is not recorded, because nothing excludes it", () => {
    expect(ids(base)).toContain("preeclampsia");
  });

  it("withdraws it for a man", () => {
    expect(ids({ ...base, sex: "male" })).not.toContain("preeclampsia");
  });

  it("withdraws it for a postmenopausal woman", () => {
    expect(ids({ ...base, sex: "female, postmenopausal" })).not.toContain("preeclampsia");
  });

  it("keeps it for a woman, at every age the slider reaches", () => {
    for (const age of [18, 34, 48, 62, 80])
      expect(ids({ ...base, sex: "female", age })).toContain("preeclampsia");
  });

  it("names what it withdrew rather than quietly shortening the list", () => {
    const p = computeProfile(htn, { ...base, sex: "male" } as never);
    expect(p.ruledOut.some((r) => /preeclampsia/i.test(r.label))).toBe(true);
  });

  it("withdraws the pregnancy overlay too, even if the toggle says otherwise", () => {
    const p = computeProfile(htn, { ...base, sex: "male", pregnant: true } as never);
    expect(p.overlays.map((o) => o.id)).not.toContain("pregnancy");
    expect(computeProfile(htn, { ...base, sex: "female", pregnant: true } as never)
      .overlays.map((o) => o.id)).toContain("pregnancy");
  });

  it("every pocket's impossibleWhen reads findings that exist", () => {
    for (const pk of POCKETS) {
      const known = new Set([...pk.findings.map((f) => f.id), ...(pk.derived ?? []).map((d) => d.id)]);
      const read = (c: unknown): string[] => {
        if (!c || typeof c !== "object") return [];
        const o = c as Record<string, unknown>;
        if (Array.isArray(o.all)) return o.all.flatMap(read);
        if (Array.isArray(o.any)) return o.any.flatMap(read);
        if (o.not) return read(o.not);
        return typeof o.f === "string" ? [o.f] : [];
      };
      const all = [
        ...pk.map.cells.map((c) => c.impossibleWhen),
        ...(pk.overlays ?? []).map((o) => o.impossibleWhen),
        ...pk.cantMiss.map((c) => c.impossibleWhen),
      ];
      for (const w of all) for (const f of read(w)) expect(known, `${pk.id}: ${f}`).toContain(f);
    }
  });
});

/*
 * Impossibility reached cells, overlays and can't-miss items but not alerts, so
 * with sex recorded male the engine withdrew preeclampsia from the list and
 * printed "evaluate for preeclampsia and HELLP" on the same screen. A rule is
 * withheld when every entity it concerns is impossible, and never when only
 * some are, and the condition stays declared once, on the entity.
 */
describe("impossibility reaches the alerts too", () => {
  const run = (v: object) => computeProfile(htn, v as never);
  const said = (v: object) => run(v).alerts.map((a) => a.alert ?? "").join(" | ");

  it("says nothing about preeclampsia to a man, anywhere on the screen", () => {
    const v = { ...base, sex: "male", pregnant: true, sbp: 166, dbp: 112 };
    expect(said(v)).not.toMatch(/preeclampsia|HELLP|postpartum/i);
    expect(run(v).fired.map((r) => r.id)).not.toContain("pregnancy.severe");
  });

  it("still says it when the patient can be pregnant", () => {
    const v = { ...base, sex: "female", pregnant: true, sbp: 166, dbp: 112 };
    expect(said(v)).toMatch(/preeclampsia/i);
  });

  it("withholds a rule only when every entity it concerns is impossible", () => {
    // hypok.alkalosis concerns primary aldosteronism and other mineralocorticoid
    // excess; a non-suppressed renin excludes the first but not the second.
    const v = { ...base, renin: "high", aldo: "10 or more", k: 3.1, hco3: 32, sbp: 160, dbp: 100 };
    expect(run(v).fired.map((r) => r.id)).toContain("hypok.alkalosis");
  });
});

/*
 * Removal has to be complete, or the engine contradicts itself in the one place
 * the room is told the forces are read off. With a high renin, primary
 * aldosteronism was dropped from the cells, dropped from the overlay list and
 * named in ruledOut, and still paid 25 percent of the hormones axis and 25
 * percent of volume, because the overlay projection asked whether a rule had
 * shifted the overlay and never whether the patient could have it.
 */
describe("a ruled-out entity projects nothing", () => {
  // hypok.alkalosis fires here and shifts the primary-aldosteronism overlay;
  // the high renin is what makes that entity impossible.
  const v = { ...base, renin: "high", aldo: "10 or more", k: 3.1, hco3: 32, sbp: 160, dbp: 100 };

  it("names primary aldosteronism as ruled out", () => {
    expect(computeProfile(htn, v as never).ruledOut.map((r) => r.id)).toContain("pa");
  });

  it("keeps it off the axes it would otherwise drive", () => {
    const p = computeProfile(htn, v as never);
    const pa = htn.overlays!.find((o) => o.id === "pa")!;
    // The overlay carries hormones and volume. Nothing else in this patient
    // reaches hormones, so any hormones mass at all is the withdrawn entity.
    expect(pa.axes).toContain("hormones");
    // What the lanes put on hormones is the patient's own. The hidden endocrine
    // cause is still open after a high renin and is lit, so the axis is not
    // empty; the withdrawn overlay's half is what must not be on top of it.
    const lanes = [...(htn.map as GridMap).rows, ...(htn.map as GridMap).cols]
      .filter((l) => l.axes.includes("hormones"))
      .reduce((t, l) => t + (p.rowWeight[l.id] ?? p.colWeight[l.id] ?? 0) / l.axes.length, 0);
    expect(p.axisWeight.hormones).toBeCloseTo(lanes, 10);
  });

  it("still lets the entities the patient can have reach the axes", () => {
    // The same patient has secondary aldosteronism, which does reach the kidney.
    expect(computeProfile(htn, v as never).axisWeight.kidney).toBeGreaterThan(0);
  });
});

/*
 * An alert that orders a screen for an entity the engine has just withdrawn is
 * the retinopathy defect in another costume: the prose and the executable rule
 * disagree, and the room reads the prose. A rule is still withheld only when
 * every entity it concerns is impossible, because "hidden endocrine cause"
 * survives the exclusion of primary aldosteronism: cortisol excess and
 * pheochromocytoma do not turn on renin. So the rule fires and the alert does
 * not, and which of the two it is comes from `about`.
 */
describe("no alert orders a screen for what is ruled out", () => {
  const v = { ...base, renin: "high", af: "AF, no other cause identified", k: 3.1, sbp: 160, dbp: 100 };
  const said = (x: object) => computeProfile(htn, x as never).alerts.map((a) => a.alert ?? "").join(" | ");

  it("drops the aldosterone work-up from an unexplained AF once renin is high", () => {
    expect(said(v)).not.toMatch(/primary aldosteronism/i);
  });

  it("still orders it when renin leaves the entity open", () => {
    expect(said({ ...v, renin: "suppressed", aldo: "10 or more" })).toMatch(/primary aldosteronism/i);
  });

  it("keeps the rule's own weight on the entities that survive", () => {
    // af.unexplained also raises the hidden endocrine cause of the resistant
    // row, which the renin does not exclude.
    expect(computeProfile(htn, v as never).fired.map((r) => r.id)).toContain("af.unexplained");
  });

  it("does not silence an alert that is about more than the withdrawn entity", () => {
    const k = { ...base, renin: "high", aldo: "10 or more", k: 3.1, hco3: 32, sbp: 160, dbp: 100 };
    expect(said(k)).toMatch(/replace the potassium now/i);
  });
});

/*
 * A gate that names one pocket is a gate with a hole in it, and this defect
 * reached the lecture surface three times in one pocket: an alert ordering a
 * screen for a withdrawn entity, the same alert's twin, and the entity still
 * paying its axes. Whether an alert dies with its entity is a question only the
 * author can answer, so the gate makes them answer it rather than reading the
 * prose and guessing: a rule that carries an alert and shifts a withdrawable
 * entity declares `about`, empty if the alert outlives the entity.
 */
describe("every pocket declares what its alerts are about", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: no alert can speak for a withdrawn entity by accident`, () => {
      const withdrawable = new Set<string>([
        ...pocket.map.cells.filter((c) => c.impossibleWhen !== undefined).map((c) => c.id),
        ...(pocket.overlays ?? []).filter((o) => o.impossibleWhen !== undefined).map((o) => o.id),
        ...pocket.cantMiss.filter((c) => c.impossibleWhen !== undefined).map((c) => c.id),
      ]);
      const undeclared = pocket.rules
        .filter((r) => r.alert && r.about === undefined)
        .filter((r) => r.shift.some((s) => withdrawable.has(s.node ?? s.overlay ?? "")))
        .map((r) => r.id);
      expect(undeclared).toEqual([]);
    });
  }
});

/*
 * The axis vector has a scale and nothing said what it was, so a reviewer read
 * a total of 250 percent as an exclusion leaking mass. Rows carry one between
 * them and columns carry one between them, because every cell belongs to
 * exactly one of each, and a fired overlay adds a further half. The bar
 * normalises to its own maximum, so no total ever prints, but an unwritten
 * contract is one a change can break silently.
 */
describe("the axis vector's scale", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: lanes carry two, and each live overlay another half`, () => {
      const v = initialValues(pocket);
      const p = computeProfile(pocket, v as never);
      const carried = p.cells.reduce((t, c) => t + c.weight, 0);
      const sum = Object.values(p.axisWeight).reduce((t, w) => t + w, 0);
      if (carried === 0) {
        expect(sum).toBe(0);
        return;
      }
      expect(carried).toBeCloseTo(1, 10);
      const projecting = p.overlays.filter((o) => (pocket.overlays ?? []).find((d) => d.id === o.id)?.axes).length;
      expect(sum).toBeCloseTo(2 + 0.5 * projecting, 10);
    });
  }
});
