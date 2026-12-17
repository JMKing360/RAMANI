import { readFileSync } from "node:fs";
import { join } from "node:path";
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
    const p = run({ sbp: 120, dbp: 70, paroxysms: true, substances: "sodium-retaining: NSAID, licorice" });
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
    ["an acute aortic syndrome, where it comes first", { chest_pain: "tearing or interscapular, with pulse deficit", sbp: 198, dbp: 104 }],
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

/*
 * Owner ruling, 15 Dec 2026: the most recently published guidance that actually
 * addresses the question wins. AHA/ACC 2025 is newer than ESC 2024 and ESH 2023,
 * and its Table 7 was read in the primary text on 14 Dec, so the out-of-office
 * thresholds are its. ESC stays as a recorded divergence, not as the rule.
 */
describe("the newest guidance that addresses the question leads", () => {
  it("catches the masked patient the old pairing missed", () => {
    // Office 128, home 132: above the 2025 home threshold, below the old 135.
    expect(alerts({ sbp: 128, dbp: 80, home_sbp: 132 })).toContain("masked");
  });

  it("stops reassuring a patient whose home mean is above the 2025 threshold", () => {
    const p = run({ sbp: 132, dbp: 84, home_sbp: 134 });
    expect(p.alerts.map((a) => a.id)).not.toContain("whitecoat");
    expect(p.alerts.map((a) => a.id)).toContain("home.htn");
  });

  it("still names white coat when the home mean really is below it", () => {
    expect(alerts({ sbp: 142, dbp: 88, home_sbp: 122 })).toContain("whitecoat");
  });

  it("reads the 24-hour mean at the 2025 definition", () => {
    expect(alerts({ sbp: 134, dbp: 84, abpm_sbp: 127 })).toContain("abpm.htn");
    expect(alerts({ sbp: 134, dbp: 84, abpm_sbp: 122 })).not.toContain("abpm.htn");
  });

  // Reversed by the diagnosis seat's ruling 4 (17 Dec 2026). This held the figure out of the
  // alert as "in no card", and it is in two cards tagged V: the claim that it was missing was the
  // thing nobody had checked. It returns in one sentence that says what the number is, because a
  // figure followed by "percent" is heard as a hazard ratio or a probability unless it is stopped.
  it("quotes the night figure once, named for what it is, with every figure from a card", () => {
    const rule = run({ sbp: 134, dbp: 84, abpm_sbp: 127 }).alerts.find((a) => a.id === "abpm.htn")!;
    expect(rule.alert).toMatch(/relative informativeness 591 against 100/);
    expect(rule.alert).toMatch(/not a hazard ratio or a probability/);
    expect(rule.alert).not.toMatch(/591 percent|591%/);
    expect(rule.because).not.toMatch(/no card|cannot exist/);
    const card = readFileSync(join(__dirname, "..", "evidence", "hypertension", "01-measurement", "2023-SPANISH-ABPM-REGISTRY.md"), "utf8");
    for (const n of ["59,124", "591", "5.9", "1.41", "1.18"]) expect(card.includes(n), n).toBe(true);
    // One statement, one sentence: the figure lives in this alert and no other.
    const others = htn.rules.filter((r) => r.id !== "abpm.htn").map((r) => r.alert ?? "").join(" ");
    expect(others).not.toMatch(/591/);
  });
});

describe("a recorded non-suppressed renin excludes primary aldosteronism", () => {
  const hypok = { sbp: 160, dbp: 100, k: 3.1, hco3: 32, aldo: "10 or more" };

  for (const renin of ["not suppressed", "high"])
    it(`withdraws it when renin is recorded ${renin}`, () => {
      const p = run({ ...hypok, renin });
      expect(p.top.find((c) => c.id === "sdh.endocrine")?.weight ?? 0).toBe(0);
      expect(p.overlays.map((o) => o.id)).not.toContain("pa");
      expect(p.ruledOut.some((r) => /aldosteron/i.test(r.label))).toBe(true);
    });

  it("keeps it when renin is suppressed, and when it has not been measured", () => {
    for (const renin of ["suppressed", "not measured"])
      expect(run({ ...hypok, renin }).ruledOut.some((r) => /aldosteron/i.test(r.label))).toBe(false);
  });
});

describe("supine hypertension does not assume the pattern", () => {
  it("does not force the isolated systolic row at a recorded raised diastolic", () => {
    // Supine hypertension is defined at 140/90 or higher, so it includes this patient.
    const p = run({ sbp: 176, dbp: 108, supine_oh: true });
    expect(p.top[0]?.id).not.toBe("ish.neuro");
    expect(p.fired.map((r) => r.id)).not.toContain("supine.oh");
  });

  it("still reaches it when the pattern really is isolated systolic", () => {
    expect(run({ sbp: 170, dbp: 85, supine_oh: true }).top[0]?.id).toBe("ish.neuro");
  });
});

/*
 * Therapeutics seat, ruling 2 (17 Dec 2026). The word emergency stays above
 * 180 or 120, which is the newest definition that addresses it, and a recorded
 * injury or intoxication below it still speaks. It speaks from the can't-miss
 * band and lights nothing in the crisis row: over-calling the row was the
 * defect this file opened with.
 */
describe("below 180 over 120 an injury is evaluated, and the crisis row stays closed", () => {
  const below = { sbp: 170, dbp: 110 };
  for (const [who, v, rule] of [
    ["encephalopathic features", { neuro_sx: "encephalopathic: confusion, seizure, visual loss" }, "neuro.below.severe"],
    ["a focal deficit", { neuro_sx: "focal deficit" }, "neuro.below.severe"],
    ["AKI or hemolysis", { aki_hemolysis: true }, "tma.below.severe"],
    ["an intoxication", { intoxication: true }, "toxic.below.severe"],
  ] as const)
    it(`${who}: the alert fires and no crisis cell is lit`, () => {
      const p = run({ ...below, ...v });
      expect(p.alerts.map((a) => a.id)).toContain(rule);
      expect(p.activeRows).not.toContain("crisis");
      expect(p.cells.filter((c) => c.id.startsWith("crisis.") && c.weight > 0)).toEqual([]);
    });

  it("falls silent above the threshold, where the emergency rule speaks in its place", () => {
    const p = run({ sbp: 196, dbp: 124, neuro_sx: "focal deficit", aki_hemolysis: true, intoxication: true });
    const ids = p.alerts.map((a) => a.id);
    for (const id of ["neuro.below.severe", "tma.below.severe", "toxic.below.severe"]) expect(ids).not.toContain(id);
    for (const id of ["crisis.stroke", "crisis.renal", "crisis.toxic"]) expect(ids).toContain(id);
  });

  it("does not read a systemic sclerosis crisis as a pressure that explains nothing", () => {
    // Scleroderma renal crisis is an emergency at any pressure and has its own rule.
    const p = run({ ...below, aki_hemolysis: true, scleroderma: true });
    expect(p.alerts.map((a) => a.id)).toContain("crisis.renal");
    expect(p.alerts.map((a) => a.id)).not.toContain("tma.below.severe");
  });
});
