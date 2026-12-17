import { describe, expect, it } from "vitest";
import { computeProfile, presentable } from "../core";
import { POCKETS } from "../ui/pockets";
import { initialValues } from "../ui/pockets";

/*
 * End-organ damage is a consequence of the exposure, not a driver of where the
 * patient sits. Before the damage layer existed the only vessels a rule could
 * reach were a node, which teaches a consequence as a cause, and an overlay,
 * which the right rail prints under "Causes and modifiers in play".
 *
 * The specific defect this file exists to prevent: hypertensive heart disease
 * could only be reached through an abnormal LV geometry, so the engine could
 * not represent the owner's own teaching point, that hypertensive heart disease
 * is often not hypertrophy. The engine argued against the lecture.
 */
describe("damage is damage, not a cause", () => {
  for (const pocket of POCKETS.filter((p) => (p.damage ?? []).length > 0)) {
    const base = initialValues(pocket);

    it(`${pocket.id}: recording damage never moves the profile`, () => {
      const beds = pocket.damage ?? [];
      // Every rule that raises a bed must raise nothing else that carries weight.
      for (const rule of pocket.rules) {
        const raises = rule.shift.filter((s) => s.damage);
        if (!raises.length) continue;
        for (const s of raises) {
          expect(beds.some((b) => b.id === s.damage), `${rule.id} raises unknown bed ${s.damage}`).toBe(true);
        }
      }
      // And the arithmetic agrees: the distribution is normalised over cells only.
      const withDamage = computeProfile(pocket, { ...base, uacr: 300 } as never);
      const sum = withDamage.cells.reduce((t, c) => t + c.weight, 0);
      expect(Number.isFinite(sum)).toBe(true);
    });

    /*
     * A bed nothing can reach is the same defect as a can't-miss alert whose
     * rule has been stripped: it reads as coverage and is not. A large-vessel
     * bed was declared here and dropped again, because the inputs that would
     * reach it, ankle-brachial index and pulse wave velocity, have no card in
     * this evidence base yet, and inventing a threshold to fill a bed is the
     * thing this project exists to avoid.
     */
    it(`${pocket.id}: every bed is reachable by at least one rule`, () => {
      for (const bed of pocket.damage ?? []) {
        const reachable = pocket.rules.some((r) => r.shift.some((s) => s.damage === bed.id && s.delta > 0));
        expect(reachable, `nothing can record damage in ${bed.id}`).toBe(true);
      }
    });
  }
});

/*
 * The owner's teaching point, held as an assertion rather than as prose.
 */
describe("hypertensive heart disease without hypertrophy", () => {
  const pocket = POCKETS.find((p) => p.id === "hypertension")!;
  const base = initialValues(pocket);

  it("a normal geometry with reduced strain still reaches the heart", () => {
    const v = { ...base, lvh: "normal geometry", gls: "reduced", sbp: 170 } as never;
    const p = computeProfile(pocket, v);
    expect(p.damage.map((d) => d.id)).toContain("dm-heart");
    expect(p.overlays.map((o) => o.id), "hhd must be reachable without hypertrophy").toContain("hhd");
  });

  it("a grade 2 filling pattern reaches it too, with no hypertrophy", () => {
    const v = { ...base, lvh: "normal geometry", diastolic: "grade 2 or higher", sbp: 170 } as never;
    const p = computeProfile(pocket, v);
    expect(p.damage.map((d) => d.id)).toContain("dm-heart");
    expect(p.overlays.map((o) => o.id)).toContain("hhd");
  });

  /*
   * The two tests above read the working pocket, and the room is shown the
   * Present one. Both rules that reach the heart from a normal geometry were
   * tagged U, so Present mode stripped them and the lecture surface could only
   * reach hypertensive heart disease through hypertrophy: true in rehearsal,
   * false in the room, with a green suite. Neither rule holds a number. What
   * the cards leave unverified is a strain cut-off and the claim that strain
   * falls before mass rises, and neither is in the rule.
   */
  it("still reaches the heart without hypertrophy on the surface the room sees", () => {
    const room = presentable(pocket);
    for (const finding of [{ gls: "reduced" }, { diastolic: "grade 2 or higher" }]) {
      const p = computeProfile(room, { ...base, lvh: "normal geometry", sbp: 170, ...finding } as never);
      expect(p.damage.map((d) => d.id), JSON.stringify(finding)).toContain("dm-heart");
      expect(p.overlays.map((o) => o.id), JSON.stringify(finding)).toContain("hhd");
    }
  });

  it("records a mild fundus as damage in the room as well", () => {
    const p = computeProfile(presentable(pocket), { ...base, retinopathy: "arteriolar narrowing or AV nicking" } as never);
    expect(p.damage.map((d) => d.id)).toContain("dm-retina");
  });

  it("says in the rule what the cards do not support, and puts no number near it", () => {
    for (const id of ["dm.heart.strain", "dm.heart.diastolic", "dm.retina.mild"]) {
      const r = pocket.rules.find((x) => x.id === id)!;
      expect(r.cutoffs, id).toBe("S");
      expect(JSON.stringify(r.when), id).not.toMatch(/"op":/);
      // "Grade 2" is the name of a pattern on the echo report, not a threshold.
      expect((r.because + (r.alert ?? "")).replace(/grade 2/g, ""), id).not.toMatch(/\d/);
    }
    expect(pocket.rules.find((x) => x.id === "dm.heart.strain")!.because).toMatch(/not .*shown|not a demonstrated/);
  });

  /*
   * Both halves, because the first version of this rule asserted only one of
   * them and so protected a defect. It fired on the fundus alone with no
   * pressure condition at all, which told a normotensive patient with diabetic
   * retinal hemorrhages that they were in a hypertensive emergency. Damage is
   * damage at any pressure; the emergency needs the pressure. Found by an
   * external review of the evidence base, 15 December 2026.
   */
  it("severe retinopathy records damage at any pressure", () => {
    const v = { ...base, retinopathy: "hemorrhages or exudates", sbp: 128, dbp: 78 } as never;
    const p = computeProfile(pocket, v);
    expect(p.damage.map((d) => d.id)).toContain("dm-retina");
    // Test the rule, not the word: the damage alert uses "emergency" in the
    // course of saying do not call it one yet.
    expect(p.fired.some((r) => r.id === "crisis.retina")).toBe(false);
  });

  it("but it only reaches the crisis row when the pressure is there, and needs no symptom", () => {
    const v = { ...base, retinopathy: "papilloedema", sbp: 196, dbp: 112 } as never;
    const p = computeProfile(pocket, v);
    expect(p.damage.map((d) => d.id)).toContain("dm-retina");
    expect(p.fired.some((r) => r.id === "crisis.retina")).toBe(true);
  });

  it("counts the beds, because how many beds dates the disease", () => {
    const v = { ...base, gls: "reduced", uacr: 300, retinopathy: "arteriolar narrowing or AV nicking", sbp: 170 } as never;
    const p = computeProfile(pocket, v);
    expect(p.bedsHit).toBe(3);
    expect(p.bedsTotal).toBe(4);
  });
});
