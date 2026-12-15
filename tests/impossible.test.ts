import { describe, it, expect } from "vitest";
import { computeProfile } from "../core/profile";
import { POCKETS } from "../ui/pockets";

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
