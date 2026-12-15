import { describe, expect, it } from "vitest";
import { presentable } from "../core";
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

    it(`${pocket.id}: nothing tagged U reaches the room`, () => {
      expect(shown.cantMiss.filter((c) => c.src === "U")).toHaveLength(0);
      expect(shown.rules.filter((r) => r.cutoffs === "U")).toHaveLength(0);
      expect((shown.pearls ?? []).filter((p) => p.src === "U")).toHaveLength(0);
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
