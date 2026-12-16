import { describe, expect, it } from "vitest";
import { loadPocket, presentable } from "../core";
import raw from "../pockets/hypertension/pocket.json";
import { POCKETS } from "../ui/pockets";

/*
 * Present mode is the lecture surface. Anything that survives into it is said
 * to a room, so what it drops and what it keeps are both safety properties.
 *
 * The defect behind this file: presentable() filtered rules by their cutoffs
 * tag and never touched cantMiss, so a can't-miss item whose only detecting
 * rule had been stripped still printed, with nothing that could raise it. In
 * the cardiorenal pocket that was cardiogenic shock and hyperkalemia, two of
 * three, and cm-shock carried a U tag of its own besides. An alert that cannot
 * fire is worse than no alert, because a teacher reads it as cover.
 *
 * Every assertion here walks the whole registry. The next pocket is where the
 * next one of these will be.
 */
describe("Present mode", () => {
  for (const pocket of POCKETS) {
    const shown = presentable(pocket);
    const live = new Set(shown.rules.map((r) => r.id));

    it(`${pocket.id}: every can't-miss item can still be raised`, () => {
      for (const cm of shown.cantMiss) {
        const reachable = cm.detectedBy.filter((id) => live.has(id));
        expect(reachable, `${cm.id} survives Present mode but no rule can fire it`).not.toHaveLength(0);
      }
    });

    /*
     * Named three fields and so had the same hole as a gate that names one
     * pocket: cells, derived values, couples, curves and mosaic factors all
     * carry a source tag too, and none of them was read here. It walks the
     * whole tree now, so a tag on a kind of thing nobody has thought of yet
     * still fails the build.
     */
    it(`${pocket.id}: nothing tagged U reaches the room, anywhere in the pocket`, () => {
      const found: string[] = [];
      const walk = (x: unknown, path: string) => {
        if (Array.isArray(x)) return x.forEach((v, i) => walk(v, `${path}[${i}]`));
        if (x === null || typeof x !== "object") return;
        const o = x as Record<string, unknown>;
        const at = typeof o.id === "string" ? `${path} (${o.id})` : path;
        if (o.src === "U" || o.cutoffs === "U") found.push(at);
        for (const [k, v] of Object.entries(o)) walk(v, `${path}.${k}`);
      };
      walk(shown, pocket.id);
      expect(found, `U tags survived into Present mode at ${found.join(", ")}`).toEqual([]);
    });

    it(`${pocket.id}: every end-organ bed can still be raised`, () => {
      for (const bed of shown.damage ?? []) {
        const reachable = shown.rules.some((r) => r.shift.some((sh) => sh.damage === bed.id));
        expect(reachable, `${bed.id} prints in Present mode and no surviving rule can raise it`).toBe(true);
      }
    });

    it(`${pocket.id}: an alert that survives still has words`, () => {
      for (const cm of shown.cantMiss) {
        for (const id of cm.detectedBy.filter((i) => live.has(i))) {
          const rule = shown.rules.find((r) => r.id === id)!;
          expect(rule.alert, `${cm.id} is detected by ${id}, which raises no alert`).toBeTruthy();
        }
      }
    });

    /*
     * Not a pass or fail, a reading. When a pocket loses can't-miss items on
     * the way into Present mode, the content is not ready to teach, and the
     * number should be in front of whoever runs the suite rather than buried.
     */
    it(`${pocket.id}: report what Present mode costs`, () => {
      const lost = pocket.cantMiss.length - shown.cantMiss.length;
      if (lost > 0) {
        console.warn(
          `  ${pocket.id}: ${lost} of ${pocket.cantMiss.length} can't-miss items are not teachable in Present mode yet. Card their thresholds.`,
        );
      }
      expect(shown.cantMiss.length).toBeLessThanOrEqual(pocket.cantMiss.length);
    });
  }
});

/*
 * Present mode keeps the owner's rule by removing the thing, so a U tag is
 * only honest where the thing can go. A grid map must be full and a derived
 * value is read by rules that would quietly evaluate false without it, so
 * those tags are refused at load instead of worked around on the surface.
 * Refusing them is what makes the walk above a guarantee rather than a hope.
 */
describe("where a U tag may sit", () => {
  const clone = () => JSON.parse(JSON.stringify(raw)) as Record<string, never>;

  it("refuses a node tagged U, and says to mark it vacant instead", () => {
    const r = clone() as never as { map: { cells: { src?: string }[] } };
    r.map.cells[0].src = "U";
    expect(() => loadPocket(r)).toThrow(/tagged U.*vacant/s);
  });

  it("refuses a derived value tagged U", () => {
    const r = clone() as never as { derived: { src?: string }[] };
    r.derived[0].src = "U";
    expect(() => loadPocket(r)).toThrow(/derived .*tagged U/);
  });

  it("refuses a couple tagged U, because the sliders would cross without it", () => {
    const r = clone() as never as { couples: { src?: string }[] };
    r.couples[0].src = "U";
    expect(() => loadPocket(r)).toThrow(/couple .*tagged U/);
  });

  /*
   * A mosaic factor has no source tag of its own, and the first version of the
   * loader check tested one regardless, which parsed away silently and could
   * never have fired. The tag lives on the causes behind the factor, where
   * Present mode can take it off without the factor going anywhere.
   */
  it("takes a U tag on a cause behind a mosaic factor and strips it", () => {
    const r = clone() as never as { mosaic: { factors: { causes: { src?: string }[] }[] } };
    r.mosaic.factors[0].causes[0].src = "U";
    const loaded = loadPocket(r);
    expect(loaded.mosaic!.factors[0].causes.some((c) => c.src === "U")).toBe(true);
    expect(presentable(loaded).mosaic!.factors[0].causes.some((c) => c.src === "U")).toBe(false);
  });

  it("refuses an end-organ bed that only a stripped rule could raise", () => {
    const r = clone() as never as { rules: { id: string; cutoffs?: string; shift: { damage?: string }[] }[] };
    for (const rule of r.rules) if (rule.shift.some((s) => s.damage === "dm-kidney")) rule.cutoffs = "U";
    expect(() => loadPocket(r)).toThrow(/dm-kidney: no rule that survives Present mode/);
  });
});
