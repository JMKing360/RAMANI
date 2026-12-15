import { describe, it, expect } from "vitest";
import { computeProfile } from "../core/profile";
import { POCKETS } from "../ui/pockets";

const htn = POCKETS.find((p) => p.id === "hypertension")!;
const run = (v: object) => computeProfile(htn, v as never);
const alerts = (v: object) => run(v).alerts.map((a) => a.id);
const says = (v: object) => run(v).alerts.map((a) => a.alert ?? "").join(" | ");

/*
 * Every defect below was found by an outside review that re-implemented the
 * engine and ran patients through it. The suite was green through all four, so
 * these are not regression tests for a fix; they are the tests that should have
 * existed before the rules were written.
 */
describe("the engine does not over-call an emergency", () => {
  it("does not call a catecholamine crisis at a normal pressure", () => {
    // Episodic headache and sweating, ibuprofen on the list, 120 over 70.
    const p = run({ sbp: 120, dbp: 70, paroxysms: true, substances: true });
    expect(p.fired.map((r) => r.id)).not.toContain("crisis.pheo");
    expect(says(p.values)).not.toMatch(/catecholamine crisis/i);
  });

  it("still calls it when the pressure is severe", () => {
    expect(alerts({ sbp: 214, dbp: 118, paroxysms: true })).toContain("crisis.pheo");
  });
});

describe("the engine does not contradict its own teaching", () => {
  const onBb = { sbp: 150, dbp: 92, bb: true };
  const q = /what the beta blocker is doing here/i;

  it("questions a beta blocker with no indication", () => {
    expect(says(onBb)).toMatch(q);
  });

  for (const [who, v] of [
    ["thyrotoxicosis, where it treats the rate", { tsh: "overt hyperthyroidism", hr: 104 }],
    ["pregnancy, where this pocket tells you to give labetalol", { pregnant: true }],
    ["a catecholamine crisis, where it follows alpha blockade", { paroxysms: true, sbp: 214, dbp: 118 }],
    ["an acute aortic syndrome, where it comes first", { aortic_pain: true, sbp: 198, dbp: 104 }],
  ] as const)
    it(`but not in ${who}`, () => {
      expect(says({ ...onBb, ...v })).not.toMatch(q);
    });
});

describe("the engine does not prescribe against itself", () => {
  it("never offers a RAS blocker to a pregnant patient with proteinuria", () => {
    const said = says({ sbp: 150, dbp: 95, pregnant: true, uacr: 400 });
    expect(said).toMatch(/Avoid ACE inhibitors, ARBs and MRAs|no ACE inhibitor/i);
    expect(said).not.toMatch(/RAS blocker ahead|RAS-blocker indication/i);
  });

  it("still offers it outside pregnancy", () => {
    expect(says({ sbp: 150, dbp: 95, uacr: 400 })).toMatch(/RAS-blocker indication/i);
  });
});

describe("apparent resistance is not resistance", () => {
  const four = { sbp: 160, dbp: 96, drugs: 4, diuretic: true };

  it("does not reach the resistant row when the patient is not taking the drugs", () => {
    const p = run({ ...four, adherence: "not taking" });
    expect(p.activeRows).not.toContain("resistant");
    expect(p.top[0]?.id).not.toBe("resistant.volume");
  });

  it("reaches it when adherence is not the explanation", () => {
    expect(run({ ...four, adherence: "taking as prescribed" }).activeRows).toContain("resistant");
  });
});
