import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { computeProfile, loadPocket } from "../core";
import raw from "../pockets/hypertension/pocket.json";

const pocket = loadPocket(raw);
const root = join(__dirname, "..");
const cardPath = (id: string) => join(root, "evidence", `${id}.md`);
const top = (values: Record<string, unknown>) => computeProfile(pocket, values as never).top.map((c) => c.id);

describe("hypertension pocket integrity", () => {
  it("fills the 5 x 6 map", () => {
    expect(pocket.map.rows).toHaveLength(5);
    expect(pocket.map.cols).toHaveLength(6);
    expect(pocket.map.cells).toHaveLength(30);
  });

  it("points every rule and cell at evidence cards that exist", () => {
    const ids = [...pocket.rules.flatMap((r) => r.cards), ...pocket.map.cells.flatMap((c) => c.cards)];
    const missing = [...new Set(ids)].filter((id) => !existsSync(cardPath(id)));
    expect(missing).toEqual([]);
  });

  it("applies the matrix-audit fixes", () => {
    const names = pocket.map.cells.map((c) => c.name).join(" | ");
    expect(names).not.toMatch(/Athletic|Cushing IDH|Syndrome X|Sympathetic Storm|Rigid Vessel/);
    expect(pocket.map.cells.find((c) => c.id === "resistant.neuro")!.name).toMatch(/OSA/);
    expect(pocket.map.cells.find((c) => c.id === "idh.endocrine")!.name).toMatch(/Hypothyroid/);
    expect(pocket.map.cells.find((c) => c.id === "crisis.metabolic")!.kind).toBe("open");
  });

  it("starts every preset from findings the pocket knows", () => {
    for (const p of pocket.presets) expect(() => computeProfile(pocket, p.values as never)).not.toThrow();
  });
});

describe("hypertension reasoning", () => {
  it("places an older patient with a wide pulse pressure in stiffness ISH", () => {
    expect(top({ age: 74, sbp: 168, dbp: 72 })[0]).toBe("ish.vascular");
  });

  it("moves a resistant patient toward the endocrine column when renin is suppressed and aldosterone high", () => {
    const base = { age: 56, sbp: 152, dbp: 92, drugs: 3, diuretic: true };
    expect(top(base)[0]).toMatch(/^resistant\./);
    expect(top({ ...base, renin: "suppressed", aldo: "high" })[0]).toBe("resistant.endocrine");
  });

  it("moves the same resistant patient toward the OSA cell when sleep apnea is added", () => {
    const base = { age: 56, sbp: 152, dbp: 92, drugs: 3, diuretic: true };
    expect(top({ ...base, osa: true })[0]).toBe("resistant.neuro");
  });

  it("sends a high TSH with diastolic hypertension to the hypothyroid cell", () => {
    expect(top({ age: 48, sbp: 128, dbp: 90, tsh: "high" })[0]).toBe("idh.endocrine");
  });

  it("lets an acute aortic presentation dominate", () => {
    expect(top({ age: 60, sbp: 190, dbp: 100, aortic_pain: true })[0]).toBe("crisis.vascular");
  });

  it("raises the resistance check alert before calling it resistant", () => {
    const r = computeProfile(pocket, { sbp: 150, dbp: 90, drugs: 3, diuretic: true } as never);
    expect(r.alerts.map((a) => a.id)).toContain("resistant");
  });
});

describe("house rules", () => {
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? files(p) : [p];
    });
  it("has no em or en dashes in pockets, core or ui", () => {
    const offenders = ["pockets", "core", "ui"]
      .filter((d) => existsSync(join(root, d)))
      .flatMap((d) => files(join(root, d)))
      .filter((p) => /[–—]/.test(readFileSync(p, "utf8")));
    expect(offenders).toEqual([]);
  });
});

describe("state rows", () => {
  it("keeps crisis and resistant cells dark until a finding switches the row on", () => {
    const r = computeProfile(pocket, { sbp: 150, dbp: 92, renin: "suppressed", aldo: "high", osa: true } as never);
    const dark = r.cells.filter((c) => /^(crisis|resistant)\./.test(c.id));
    expect(dark.every((c) => c.weight === 0)).toBe(true);
    expect(r.top[0].id).toBe("sdh.endocrine");
  });
});

describe("secondary causes need a clue", () => {
  it("does not light the hyperthyroid cell from an ISH pattern alone", () => {
    const r = computeProfile(pocket, { age: 74, sbp: 168, dbp: 72 } as never);
    expect(r.cells.find((c) => c.id === "ish.endocrine")!.weight).toBe(0);
    const t = computeProfile(pocket, { age: 74, sbp: 168, dbp: 72, tsh: "low" } as never);
    expect(t.top[0].id).toBe("ish.endocrine");
  });
});

describe("pressure pattern rows", () => {
  it("lights only the measured pressure pattern", () => {
    const r = computeProfile(pocket, { sbp: 152, dbp: 92, osa: true, bmi: 34 } as never);
    expect(r.cells.filter((c) => c.weight > 0).every((c) => c.id.startsWith("sdh."))).toBe(true);
  });
  it("shows no profile when pressure is below threshold", () => {
    const r = computeProfile(pocket, { sbp: 122, dbp: 76 } as never);
    expect(r.top).toEqual([]);
    expect(r.cells.every((c) => c.weight === 0)).toBe(true);
  });
});
