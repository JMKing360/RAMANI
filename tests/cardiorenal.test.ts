import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { acrossMap, cellCauses, computeProfile, combineTopics, loadPocket, presentable, readouts, type GridMap } from "../core";
import raw from "../pockets/cardiorenal/pocket.json";

const pocket = loadPocket(raw);
const root = join(__dirname, "..");
const cardPath = (id: string) => join(root, "evidence", `${id}.md`);
// The app never shows a patient with a finding missing: every preset, topic and
// stop is laid over the pocket's defaults. A bare object here used to stand for
// "everything else normal", which worked only while absent and normal were the
// same thing, and the tests were measuring a patient no room could be shown.
const base = Object.fromEntries(pocket.findings.map((f) => [f.id, f.initial]));
const at = (values: Record<string, unknown>) => ({ ...base, ...values }) as never;
const top = (values: Record<string, unknown>) => computeProfile(pocket, at(values)).top.map((c) => c.id);
const byTopics = (ids: string[]) => computeProfile(pocket, at(combineTopics(pocket, ids))).top.map((c) => c.id);

describe("cardiorenal pocket integrity", () => {
  it("fills the 4 x 6 map", () => {
    expect((pocket.map as GridMap).rows).toHaveLength(4);
    expect((pocket.map as GridMap).cols).toHaveLength(6);
    expect(pocket.map.cells).toHaveLength(24);
  });

  it("says in the disclaimer that the map is a draft framework, not the owner's ruling", () => {
    expect(pocket.disclaimer).toMatch(/draft framework/i);
    expect(pocket.disclaimer).toMatch(/not the owner's ruling/i);
  });

});

describe("the reasoning the pocket has to teach", () => {
  it("sends a congested patient with a rising creatinine to back pressure, not forward flow", () => {
    // The whole point of Mullens 2009. Forward flow is what gets reached for and
    // it is the wrong end of the gradient, so it has to rank below, by column weight
    // and not merely by which cells happen to make the top three.
    const p = computeProfile(pocket, at({ jvp: "elevated", edema: "present", cvp: 16, creat_delta: 0.4 }));
    expect(p.top[0].id).toBe("cr-back");
    expect(p.colWeight.back).toBeGreaterThan(p.colWeight.forward ?? 0);
  });

  it("reads the same creatinine rise differently once congestion has gone", () => {
    const wet = top({ jvp: "elevated", edema: "present", cvp: 16, creat_delta: 0.5 });
    const dry = top({ jvp: "not elevated", edema: "absent", hct_rise: true, creat_delta: 0.5, weight_delta: -4.5 });
    expect(wet[0]).toBe("cr-back");
    expect(dry[0]).toBe("dr-tub");
  });

  /*
   * The dose that separates them is the ceiling the HFA 2019 statement gives,
   * 400 to 600 mg of furosemide a day, and not the 160 the engine invented.
   * 240 is the top of the usual chronic range, so that patient is still a
   * patient to give more loop to, and the distal nephron is not yet the answer.
   */
  it("calls a patient resistant only once sodium is not leaving at the loop ceiling", () => {
    const lowDose = top({ jvp: "elevated", edema: "present", urine_na: 35, loop_dose: 40 });
    const usualDose = top({ jvp: "elevated", edema: "present", urine_na: 35, loop_dose: 240 });
    const atCeiling = top({ jvp: "elevated", edema: "present", urine_na: 35, loop_dose: 480 });
    expect(lowDose).not.toContain("rs-tub");
    expect(usualDose).not.toContain("rs-tub");
    expect(atCeiling).toContain("rs-tub");
  });

  it("puts the chloride in play when it is low", () => {
    expect(top({ jvp: "elevated", edema: "present", chloride: 92 })).toContain("rs-lyte");
    expect(top({ jvp: "elevated", edema: "present", chloride: 104 })).not.toContain("rs-lyte");
  });

  it("drops into the low output row on the examination alone, with no number needed", () => {
    expect(top({ cold: "cool" })).toContain("lo-fwd");
  });

  it("combines topics into one patient rather than picking one", () => {
    const both = byTopics(["t-congested", "t-resistant"]);
    expect(both).toContain("rs-tub");
    expect(both).toContain("cr-back");
  });
});

describe("present mode", () => {
  const live = presentable(pocket);

  it("strips every rule whose cut-offs are not carded", () => {
    expect(live.rules.every((r) => r.cutoffs !== "U")).toBe(true);
    expect(live.rules.length).toBeLessThan(pocket.rules.length);
  });

  it("still reaches the low output row without an uncarded number", () => {
    const t = computeProfile(live, at({ cold: "cool" })).top.map((c) => c.id);
    expect(t).toContain("lo-fwd");
  });

  it("keeps every carded pearl and drops none of them", () => {
    expect((live.pearls ?? []).length).toBe((pocket.pearls ?? []).length);
  });
});

describe("the talk", () => {
  const run = (pocket.runs ?? [])[0];

  it("spends each section's house budget", () => {
    const spent = new Map<string, number>();
    for (const s of run.stops) spent.set(s.section, (spent.get(s.section) ?? 0) + s.minutes);
    for (const sec of pocket.sections ?? []) {
      expect(spent.get(sec.id), `section ${sec.id}`).toBe(sec.typical);
    }
  });

  it("opens on the false dichotomy and closes on the three to carry out", () => {
    expect(run.stops[0].section).toBe("frame");
    expect(run.stops[run.stops.length - 1].section).toBe("close");
  });
});

/*
 * The up-titration holds, and whose numbers they are.
 *
 * The rule claimed to reproduce STRONG-HF and held the potassium at 5.5, which
 * is not STRONG-HF's number: it is the higher of two heart failure cohorts'
 * definitions of hyperkalaemia, borrowed from a card that answers a different
 * question, which is the level at which mortality rises rather than the level
 * at which the trial stopped titrating. The trial's protocol-specified safety
 * indicators are eGFR below 30, potassium above 5.0, systolic below 95, heart
 * rate below 55 and NT-proBNP more than 10 percent above the predischarge
 * value, and the eGFR indicator was missing from the rule altogether. So a
 * patient at a potassium of 5.2 with an eGFR of 25 was up-titrated by an engine
 * citing the trial that would have held them twice.
 */
describe("up-titration holds on STRONG-HF's own indicators", () => {
  // The pressure is written out since P8: a systolic nobody took is not the trial's indicator met.
  const settled = { creat_delta: 0.1, jvp: "not elevated", edema: "absent", potassium: 4.0, egfr: 75, sbp: 110, dbp: 70 };
  const fires = (v: Record<string, unknown>) => computeProfile(pocket, at(v)).fired.map((r) => r.id);

  it("up-titrates the patient the trial would have up-titrated", () => {
    expect(fires(settled)).toContain("r-uptitrate");
  });

  it("holds above a potassium of 5.0, which is the trial's number and not 5.5", () => {
    expect(fires({ ...settled, potassium: 5.2 })).not.toContain("r-uptitrate");
    // and the mortality flag, which is a different question, still waits for 5.5
    expect(fires({ ...settled, potassium: 5.2 })).not.toContain("r-hyperkalemia");
    expect(fires({ ...settled, potassium: 5.6 })).toContain("r-hyperkalemia");
  });

  it("holds below an eGFR of 30", () => {
    expect(fires({ ...settled, egfr: 25 })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, egfr: 30 })).toContain("r-uptitrate");
  });

  it("still holds on worsening renal function and on congestion", () => {
    expect(fires({ ...settled, creat_delta: 0.4 })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, jvp: "elevated" })).not.toContain("r-uptitrate");
    expect(fires({ ...settled, edema: "present" })).not.toContain("r-uptitrate");
  });

  /*
   * Hypokalaemia was not one of the trial's safety indicators, so it does not
   * go into a rule that cites the trial. It gets its own, because in this
   * base's own cohort a potassium below 3.5 carried an adjusted hazard ratio of
   * 2.35 against normokalaemia, higher than hyperkalaemia's 1.55, and an engine
   * that says nothing at 2.5 while lighting the up-titration node is teaching
   * the opposite of what its own cards hold.
   */
  it("says something at a potassium of 2.5", () => {
    const p = computeProfile(pocket, at({ ...settled, potassium: 2.5 }));
    expect(p.alerts.map((a) => a.alert ?? "").join(" | ")).toMatch(/2\.35/);
    expect(p.alerts.some((a) => (a.station ?? 9) <= 2)).toBe(true);
  });

  it("keeps the trial's claim and the cohort's claim in separate rules", () => {
    const uptitrate = pocket.rules.find((r) => r.id === "r-uptitrate")!;
    const hypok = pocket.rules.find((r) => r.id === "r-hypokalemia")!;
    expect(uptitrate.because).not.toMatch(/hypokal/i);
    expect(hypok.because).toMatch(/STRONG-HF/);
    expect(hypok.grade).toBe("P");
  });
});

/*
 * An examination nobody performed is not a normal examination.
 *
 * The neck and the legs were toggles, and a toggle has two states where the
 * bedside has three: raised, not raised, and nobody looked. Three rules read
 * the off position as a finding, so a creatinine rise in a patient no one had
 * examined was filed under dry, the central teaching of this pocket, that the
 * congestion and not the creatinine tells hemoconcentration from
 * over-diuresis, was answered by default, and the same unexamined patient was
 * offered up-titration. A measured central venous pressure of 16 changed
 * nothing, because the dry rule never read it.
 */
describe("an examination nobody performed is not a normal examination", () => {
  const profile = (v: Record<string, unknown>) => computeProfile(pocket, at(v));
  const fired = (v: Record<string, unknown>) => profile(v).fired.map((r) => r.id);
  const said = (v: Record<string, unknown>) => profile(v).alerts.map((a) => a.alert ?? "").join(" | ");
  const dry = { jvp: "not elevated", edema: "absent" };

  it("does not call an unexamined patient dry, and says what is missing", () => {
    expect(fired({ creat_delta: 0.5 })).not.toContain("r-dry-rising");
    expect(said({ creat_delta: 0.5 })).toMatch(/not been examined/i);
  });

  it("calls the patient dry once the neck and the legs are both documented", () => {
    expect(fired({ creat_delta: 0.5, ...dry })).toContain("r-dry-rising");
    expect(said({ creat_delta: 0.5, ...dry })).not.toMatch(/not been examined/i);
  });

  it("needs both, because half an examination is not a dry patient", () => {
    expect(fired({ creat_delta: 0.5, jvp: "not elevated" })).not.toContain("r-dry-rising");
  });

  it("does not call a patient dry at a measured CVP of 16, whatever the examination says", () => {
    expect(fired({ creat_delta: 0.5, cvp: 16, ...dry })).not.toContain("r-dry-rising");
  });

  it("reads a CVP of 16 as congestion when nobody examined, and does not ask for the examination", () => {
    const p = profile({ creat_delta: 0.5, cvp: 16 });
    const rowOf = (id: string) => (pocket.map as GridMap).cells.find((c) => c.id === id)!.row;
    expect(rowOf(p.top[0].id)).toBe("congested-rising");
    expect(said({ creat_delta: 0.5, cvp: 16 })).not.toMatch(/not been examined/i);
  });

  it("does not up-titrate a patient nobody examined", () => {
    expect(fired({ creat_delta: 0.1, potassium: 4.0, egfr: 75, sbp: 110, dbp: 70 })).not.toContain("r-uptitrate");
    expect(fired({ creat_delta: 0.1, potassium: 4.0, egfr: 75, sbp: 110, dbp: 70, ...dry })).toContain("r-uptitrate");
  });

  /*
   * The pocket has held a systolic all along. The last correction to this rule
   * said it held no arterial pressure, repeating the card instead of reading
   * the findings, so the one STRONG-HF indicator it could have checked and did
   * not was written down as one it could not.
   */
  it("holds the up-titration at a systolic below 95, the trial's third indicator", () => {
    const settled = { creat_delta: 0.1, potassium: 4.0, egfr: 75, ...dry };
    expect(fired({ ...settled, sbp: 90, dbp: 60 })).not.toContain("r-uptitrate");
    expect(fired({ ...settled, sbp: 95, dbp: 60 })).toContain("r-uptitrate");
    expect(pocket.rules.find((r) => r.id === "r-uptitrate")!.because).not.toMatch(/no arterial pressure/);
  });

  it("lets the more abnormal examination win when two topics meet", () => {
    expect(combineTopics(pocket, ["t-congested", "t-hemoconcentrating"]).jvp).toBe("elevated");
    expect(combineTopics(pocket, ["t-hemoconcentrating", "t-congested"]).jvp).toBe("elevated");
  });

  /*
   * Hemoconcentration went with lower mortality in a post hoc analysis, and
   * the card says in its own limitations that this marks a patient who could
   * be decongested and is no proof that forcing it is safe. The rule and the
   * cell said it cut mortality and that the creatinine was therefore not a
   * reason to stop, which turns an association into an order.
   */
  it("reports hemoconcentration as an association and gives no diuretic order from it", () => {
    const rule = pocket.rules.find((r) => r.id === "r-hemoconcentration")!;
    const cell = (pocket.map as GridMap).cells.find((c) => c.id === "dr-tub")!;
    for (const text of [rule.because, cell.teach]) {
      expect(text).not.toMatch(/\bcut\b/);
      expect(text).not.toMatch(/not a reason to stop/);
      expect(text).toMatch(/went with|associated/);
    }
  });
});

/*
 * Shock needs the pressure its own definition needs.
 *
 * The shock rule fired on cool peripheries with a lactate of 2, at any
 * pressure, and quoted the 37 percent in-hospital mortality of a cohort whose
 * mean systolic was 78. Its own reasoning said the syndrome was severe
 * hypotension with hypoperfusion. A patient at 180 over 100, cold and clamped
 * down with a lactate of 2.6, was given the name and the mortality of a
 * syndrome whose first criterion they did not meet.
 */
describe("shock needs the pressure its own definition needs", () => {
  const profile = (v: Record<string, unknown>) => computeProfile(pocket, at(v));
  const fired = (v: Record<string, unknown>) => profile(v).fired.map((r) => r.id);
  const said = (v: Record<string, unknown>) => profile(v).alerts.map((a) => a.alert ?? "").join(" | ");

  it("does not give a hypertensive patient the shock syndrome or its mortality", () => {
    const v = { cold: "cool", lactate: 2.6, sbp: 180, dbp: 100 };
    expect(fired(v)).not.toContain("r-shock");
    expect(said(v)).not.toMatch(/37 percent/);
  });

  it("still does not let that patient pass unremarked", () => {
    const v = { cold: "cool", lactate: 2.6, sbp: 180, dbp: 100 };
    expect(fired(v)).toContain("r-hypoperfusion-signs");
    expect(said(v)).toMatch(/definition is not met/i);
    const guarding = new Set(profile(v).cantMiss.flatMap((c) => c.detectedBy));
    expect(guarding.has("r-hypoperfusion-signs")).toBe(true);
  });

  it("meets the definition at a systolic below 90 with either sign of hypoperfusion", () => {
    expect(fired({ sbp: 85, dbp: 60, cold: "cool" })).toContain("r-shock");
    expect(fired({ sbp: 85, dbp: 60, lactate: 2.4 })).toContain("r-shock");
    expect(fired({ sbp: 85, dbp: 60 })).not.toContain("r-shock");
    expect(fired({ sbp: 90, dbp: 60, cold: "cool", lactate: 3 })).not.toContain("r-shock");
  });

  it("reads the cohort's lactate as above 2 and not at 2", () => {
    expect(fired({ sbp: 85, dbp: 60, lactate: 2.0 })).not.toContain("r-shock");
    expect(fired({ sbp: 85, dbp: 60, lactate: 2.0 })).toContain("r-hypoperfusion");
  });

  it("says one thing at a time", () => {
    const three = ["r-shock", "r-hypoperfusion-signs", "r-hypotension"];
    for (const v of [
      { sbp: 85, dbp: 60, cold: "cool", lactate: 3 },
      { sbp: 180, dbp: 100, cold: "cool", lactate: 3 },
      { sbp: 85, dbp: 50 },
    ]) expect(fired(v).filter((id) => three.includes(id)), JSON.stringify(v)).toHaveLength(1);
  });

  /*
   * The low-pressure route. At 60 over 40 with a warm periphery and a normal
   * lactate nothing fired at all, and the perfusion index recorded that as a
   * deliberate gap. Two of the definition's four hypoperfusion signs are ones
   * this pocket cannot see, so the pressure alone is a reason to go and look.
   */
  /*
   * Owner ruling, 17 Dec 2026: it fires, in the can't-miss band, in every
   * setting, and it carries its differential, the atypical ones included. The
   * patient who lives at 85 is the reason for the caveat and not a reason to
   * stay silent, and the one in whom the number is not the pressure at all is
   * the patient on continuous-flow support.
   */
  it("fires for the patient who lives at 85, and says who that patient might be", () => {
    const v = { sbp: 85, dbp: 60 };
    const guarding = new Set(profile(v).cantMiss.flatMap((c) => c.detectedBy));
    expect(guarding.has("r-hypotension")).toBe(true);
    expect(said(v)).toMatch(/advanced heart failure/);
    expect(said(v)).toMatch(/autonomic failure/);
    expect(said(v)).toMatch(/LVAD/);
    const rule = pocket.rules.find((r) => r.id === "r-hypotension")!;
    expect(rule.because).toMatch(/baseline/);
    expect(rule.because).toMatch(/cause to remove/);
    expect(rule.because).toMatch(/Doppler opening pressure/);
    expect(rule.cards).toContain("cardiorenal/03-perfusion-and-shock/topic-pressure-under-continuous-flow-LVAD");
  });

  it("does not pass a systolic of 60 in silence because the two signs it can see are clear", () => {
    expect(fired({ sbp: 85, dbp: 50 })).toContain("r-hypotension");
    // Rewritten for the seat's ruling 2 (17 Dec 2026): the urine output is on the panel now, so the
    // alert names the mental state as the one sign the pocket cannot see and asks for the rest.
    expect(said({ sbp: 85, dbp: 50 })).toMatch(/look for the mental state, which this pocket cannot see/);
    expect(said({ sbp: 85, dbp: 50 })).not.toMatch(/urine output and mental state/);
    expect(said({ sbp: 85, dbp: 50 })).not.toMatch(/37 percent/);
  });
});

describe("the readout is the pocket's, figures included", () => {
  it("prints the proportional pulse pressure as a share and flags it below the carded threshold, with its population", () => {
    const at25 = readouts(pocket, computeProfile(pocket, at({ sbp: 100, dbp: 75 })).values).find((r) => r.id === "pp_prop")!;
    expect(at25.text).toBe("25%");
    expect(at25.flag).toBeUndefined();
    const low = readouts(pocket, computeProfile(pocket, at({ sbp: 85, dbp: 70 })).values).find((r) => r.id === "pp_prop")!;
    expect(low.text).toBe("18%");
    expect(low.flag).toMatch(/ejection fraction/);
  });
  it("prints the renal perfusion pressure, which was computed and shown nowhere", () => {
    const r = readouts(pocket, computeProfile(pocket, at({ sbp: 100, dbp: 70, cvp: 18 })).values).find((x) => x.id === "rpp")!;
    expect(r.text).toBe("62 mmHg");
  });
});

/*
 * A number nobody measured is not a normal number (renal and cardiorenal seat,
 * P8, 17 Dec 2026). The untouched patient fired `r-low-urine-na` on a default
 * urine sodium of 60 and lit six cells, three of them at the leading step; the
 * up-titration rule read a default creatinine change, potassium, eGFR and
 * systolic as four of STRONG-HF's indicators met; a weight change of zero read
 * as no weight lost; and a renal perfusion pressure of 77 was printed from a
 * blood pressure and a central venous pressure nobody had taken. Thirteen of
 * the fourteen numbers start not measured now. A rule reads nothing from one,
 * in either direction, and where the missing number is the lesson the engine
 * asks for it.
 */
describe("a number nobody measured is not a normal number", () => {
  const profile = (v: Record<string, unknown>) => computeProfile(pocket, at(v));
  const fired = (v: Record<string, unknown>) => profile(v).fired.map((r) => r.id);
  const said = (v: Record<string, unknown>) => profile(v).alerts.map((a) => a.alert ?? "").join(" | ");
  const wet = { jvp: "elevated", edema: "present" };
  const dry = { jvp: "not elevated", edema: "absent" };

  it("starts thirteen of the fourteen numbers not measured, and keeps the drug list whole", () => {
    const numbers = pocket.findings.filter((f) => f.kind === "number");
    expect(numbers).toHaveLength(14);
    expect(numbers.filter((f) => f.initial !== undefined).map((f) => f.id)).toEqual(["loop_dose"]);
  });

  it("fires nothing, lights nothing and prints nothing in the untouched patient", () => {
    const p = profile({});
    expect(p.fired.map((r) => r.id)).toEqual([]);
    expect(p.cells.filter((c) => c.weight > 0)).toEqual([]);
    expect(readouts(pocket, p.values)).toEqual([]);
  });

  it("reads a urine sodium only once one is measured", () => {
    expect(fired(wet)).not.toContain("r-low-urine-na");
    expect(fired({ ...wet, urine_na: 60 })).toContain("r-low-urine-na");
  });

  it("does not read no weight lost from a weight nobody took", () => {
    expect(fired({ ...wet, urine_na: 90 })).not.toContain("r-intake");
    expect(fired({ ...wet, urine_na: 90, weight_delta: 0 })).toContain("r-intake");
  });

  it("neither supports nor blocks on an unmeasured venous pressure, and a measured 8 still overrules a clear neck", () => {
    expect(fired({ creat_delta: 0.5, ...dry })).toContain("r-dry-rising");
    expect(fired({ creat_delta: 0.5, ...dry, cvp: 7 })).toContain("r-dry-rising");
    expect(fired({ creat_delta: 0.5, ...dry, cvp: 8 })).not.toContain("r-dry-rising");
    expect(fired({})).not.toContain("r-cvp-high");
  });

  it("cannot up-titrate with any one of STRONG-HF's four numbers missing, and asks for it", () => {
    const whole = { creat_delta: 0.1, potassium: 4.0, egfr: 75, sbp: 110, dbp: 70, ...dry };
    expect(fired(whole)).toContain("r-uptitrate");
    expect(fired(whole)).not.toContain("r-uptitrate-ask");
    for (const missing of ["creat_delta", "potassium", "egfr", "sbp"]) {
      const v: Record<string, unknown> = { ...whole };
      delete v[missing];
      if (missing === "sbp") delete v.dbp;
      expect(fired(v), missing).not.toContain("r-uptitrate");
      expect(fired(v), missing).toContain("r-uptitrate-ask");
    }
    expect(said(dry)).toMatch(/has not been recorded/);
    // A measured venous pressure of 8 or more is congestion, so there is nothing to ask about up-titration.
    expect(fired({ ...dry, cvp: 12 })).not.toContain("r-uptitrate-ask");
  });

  it("says of a pressure nobody took only what is true of it, and tells the reader to take one", () => {
    const v = { cold: "cool", lactate: 2.6 };
    expect(fired(v)).toContain("r-hypoperfusion-signs");
    expect(said(v)).toMatch(/no systolic below 90 on record/);
    expect(said(v)).toMatch(/take one/);
    expect(said(v)).not.toMatch(/still 90 or more/);
    expect(fired(v)).not.toContain("r-shock");
    expect(fired(v)).not.toContain("r-hypotension");
    expect(fired({ ...v, sbp: 85, dbp: 60 })).not.toContain("r-hypoperfusion-signs");
  });

  it("asks for the urine sodium in a congested patient on a loop diuretic, and stops once it is measured", () => {
    expect(fired(wet)).toContain("r-urine-na-ask");
    expect(said(wet)).toMatch(/no spot urine sodium/);
    expect(fired({ ...wet, urine_na: 90 })).not.toContain("r-urine-na-ask");
    expect(fired({ ...wet, loop_dose: 0 })).not.toContain("r-urine-na-ask");
    expect(fired({})).not.toContain("r-urine-na-ask");
  });

  it("asks for the creatinine and the potassium on the same patient, quoting no guideline class", () => {
    expect(fired(wet)).toContain("r-labs-ask");
    expect(fired({ ...wet, creat_delta: 0.1 })).toContain("r-labs-ask");
    expect(fired({ ...wet, creat_delta: 0.1, potassium: 4.2 })).not.toContain("r-labs-ask");
    const rule = pocket.rules.find((r) => r.id === "r-labs-ask")!;
    expect(rule.alert).not.toMatch(/\bclass\b|\bCOR\b|recommend/);
  });

  it("makes each ask rule a question and nothing else: grade P, no shift, a card behind the number it quotes", () => {
    for (const id of ["r-urine-na-ask", "r-labs-ask", "r-uptitrate-ask"]) {
      const r = pocket.rules.find((x) => x.id === id)!;
      expect(r.grade, id).toBe("P");
      expect(r.shift, id).toEqual([]);
      expect(r.alert, id).toBeTruthy();
      for (const c of r.cards) expect(existsSync(cardPath(c)), `${id} ${c}`).toBe(true);
    }
    expect(pocket.rules.find((r) => r.id === "r-urine-na-ask")!.cards).toContain("cardiorenal/01-decongestion-trials/2024-ENACT-HF");
  });

  it("records the pressure as a pair in every declared patient, or not at all", () => {
    const patches = [...pocket.presets.map((x) => x.values), ...(pocket.topics ?? []).map((t) => t.values), ...(pocket.runs ?? []).flatMap((r) => r.stops.map((s) => s.values ?? {}))];
    for (const v of patches) expect("sbp" in v, JSON.stringify(v)).toBe("dbp" in v);
  });
});

/*
 * Only the rule whose condition is the definition may say cardiogenic shock
 * (renal and cardiorenal seat, P9, 17 Dec 2026). A cold periphery with a
 * lactate of 2.6 at 170 over 100 led with a cell named Cardiogenic shock at
 * the strongest step while the alert beside it said the definition was not
 * met, a cold periphery alone did the same, Catecholamine-dependent circulation
 * came second with no catecholamine on record, and Congested with a low index
 * lit in a patient nobody had found congested. The cell is named for the
 * mechanism now, the emergency is named in the band by the rule that defines
 * it, and a row is opened before a column can light a cell in it.
 */
describe("shock is named by its definition, and the cell names the mechanism", () => {
  const profile = (v: Record<string, unknown>) => computeProfile(pocket, at(v));
  const cell = (id: string) => (pocket.map as GridMap).cells.find((c) => c.id === id)!;
  const lit = (v: Record<string, unknown>) => profile(v).cells.filter((c) => c.weight > 0).map((c) => c.id);
  const band = (v: Record<string, unknown>) => acrossMap(pocket, profile(v)).cantMiss.map((c) => c.label);
  const clamped = { cold: "cool", lactate: 2.6, sbp: 170, dbp: 100 };

  it("names the forward cell of the hypoperfused row for the mechanism, with shock as one culprit among three", () => {
    const c = cell("lo-fwd");
    expect(c.name).toBe("Forward failure");
    expect(c.kind).toBe("primary");
    expect(c.causes!.map((k) => k.recordedBy ?? k.suspectedBy)).toEqual([["r-shock"], ["r-hypoperfusion-signs"], ["r-low-pp"]]);
    expect(c.cards).toContain("cardiorenal/03-perfusion-and-shock/2000-nonhypotensive-shock-SHOCK-registry");
  });

  it("does not say cardiogenic shock of a clamped-down patient at 170 over 100, on the map or in the band", () => {
    const p = profile(clamped);
    expect(p.top[0].id).toBe("lo-fwd");
    expect(band(clamped).join(" ")).not.toMatch(/cardiogenic shock/i);
    expect(cellCauses(pocket, p, "lo-fwd").filter((k) => k.here).map((k) => k.id)).not.toContain("shock");
    expect(cellCauses(pocket, p, "lo-fwd").find((k) => k.here === "recorded")!.label).toMatch(/held pressure/);
    // and the patient is still in the can't-miss band, under what is on record
    expect(band(clamped).length).toBe(1);
  });

  it("says it in the band, and marks it in the cell, once the definition is met", () => {
    const v = { cold: "cool", lactate: 3.1, sbp: 85, dbp: 68 };
    expect(band(v)).toEqual(["Cardiogenic shock"]);
    expect(cellCauses(pocket, profile(v), "lo-fwd").find((k) => k.here === "recorded")!.label).toMatch(/Cardiogenic shock, definition met/);
  });

  it("gives the words to r-shock alone: no other rule detects the item or says them in an alert", () => {
    const item = pocket.cantMiss.find((c) => c.label === "Cardiogenic shock")!;
    expect(item.detectedBy).toEqual(["r-shock"]);
    for (const r of pocket.rules.filter((x) => x.id !== "r-shock"))
      expect(r.alert ?? "", r.id).not.toMatch(/cardiogenic shock/i);
    // The two halves stay in the can't-miss band, as the owner ruled for the systolic below 90.
    const guarding = new Set(pocket.cantMiss.flatMap((c) => c.detectedBy));
    expect(guarding.has("r-hypotension")).toBe(true);
    expect(guarding.has("r-hypoperfusion-signs")).toBe(true);
  });

  it("across pressure, periphery and lactate, says cardiogenic shock only where r-shock fired", () => {
    for (const sbp of [undefined, 85, 90, 110, 170])
      for (const cold of ["not assessed", "warm", "cool"])
        for (const lactate of [undefined, 1.2, 2.0, 2.6]) {
          const v: Record<string, unknown> = { cold, lvef: "reduced" };
          if (sbp !== undefined) { v.sbp = sbp; v.dbp = sbp - 15; }
          if (lactate !== undefined) v.lactate = lactate;
          const p = profile(v);
          const words = [
            ...acrossMap(pocket, p).cantMiss.map((c) => c.label),
            ...p.cells.filter((c) => c.weight > 0).map((c) => cell(c.id).name),
            ...p.cells.filter((c) => c.weight > 0).flatMap((c) => cellCauses(pocket, p, c.id).filter((k) => k.here).map((k) => k.label)),
            ...p.alerts.map((a) => a.alert ?? ""),
          ].join(" | ");
          expect(/cardiogenic shock/i.test(words), JSON.stringify(v)).toBe(p.fired.some((r) => r.id === "r-shock"));
        }
  });

  it("opens a row before a column can light a cell in it", () => {
    // A cold periphery lit Congested with a low index in a patient nobody had found congested.
    expect(lit({ cold: "cool" })).toEqual(["lo-fwd"]);
    expect(lit({ cold: "cool", jvp: "elevated" })).toContain("cr-fwd");
    // A urine sodium of 30 in a patient nobody examined is not a loop ceiling in the congested row.
    expect(lit({ urine_na: 30 })).toEqual([]);
    expect(lit({ urine_na: 30, jvp: "elevated" })).toContain("cr-tub");
  });

  it("lets a raised lactate alone open the row and name no column", () => {
    const p = profile({ lactate: 2.4 });
    expect(p.activeRows).toEqual(["low-output"]);
    expect(p.cells.filter((c) => c.weight > 0)).toEqual([]);
    expect(acrossMap(pocket, p).unplaced).toEqual(["Hypoperfused"]);
    expect(p.alerts.map((a) => a.id)).toContain("r-hypoperfusion");
  });

  it("weighs a cool periphery as hypoperfusion first and as a forward-flow sign second", () => {
    const cold = pocket.rules.find((r) => r.id === "r-cold")!;
    expect(cold.shift).toEqual([{ row: "low-output", delta: 1.0 }, { col: "forward", delta: 0.4 }]);
    expect(pocket.rules.find((r) => r.id === "r-hypoperfusion")!.shift).toEqual([{ row: "low-output", delta: 0.7 }]);
    const signs = pocket.rules.find((r) => r.id === "r-hypoperfusion-signs")!;
    expect(signs.shift).toEqual([{ row: "low-output", delta: 0.6 }, { node: "lo-fwd", delta: 0.6 }]);
    expect(signs.because).toMatch(/43 percent/);
    expect(signs.because).toMatch(/infarct/);
    expect(signs.alert).not.toMatch(/43 percent|37 percent/);
  });

  it("withdraws Cold and wet by name once a dry examination is on record", () => {
    const wet = profile({ cold: "cool", jvp: "elevated" });
    expect(wet.cells.find((c) => c.id === "lo-back")!.weight).toBeGreaterThan(0);
    const dry = profile({ cold: "cool", jvp: "not elevated", edema: "absent" });
    expect(dry.cells.find((c) => c.id === "lo-back")!.impossible).toBe(true);
    expect(dry.ruledOut.map((r) => r.id)).toContain("lo-back");
    // A measured venous pressure of 8 or more overrules the clear neck here as everywhere.
    expect(profile({ cold: "cool", jvp: "not elevated", edema: "absent", cvp: 12 }).ruledOut.map((r) => r.id)).not.toContain("lo-back");
  });

  it("declares the catecholamine cell vacant, with the reason, until the pocket has a vasoactive input", () => {
    const c = cell("lo-nh");
    expect(c.vacant).toBe(true);
    expect(c.teach).toMatch(/vasoactive input/);
    expect(profile({ cold: "cool", lactate: 3.1, sbp: 85, dbp: 68, nsaid: true }).cells.find((x) => x.id === "lo-nh")!.weight).toBe(0);
    expect((pocket.mosaic?.factors ?? []).some((f) => f.profiles.includes("lo-nh"))).toBe(false);
  });

  /*
   * Two things the ruling did not foresee, each resolved by the reading that
   * claims least and recorded in the ledger. A measured central venous
   * pressure opens the congested row as a raised JVP does, or a venous
   * pressure of 16 in a patient nobody examined lit nothing and asked for
   * nothing. And chloride-depleted resistance is a named cause, lit off its
   * row when the patient is not in the resistant row, or a chloride of 92
   * moved nothing at all.
   */
  it("still reads a measured venous pressure, and a low chloride, in a patient who is in no other row", () => {
    expect(lit({ cvp: 16 })).toEqual(["cr-back"]);
    const p = profile({ chloride: 92 });
    expect(p.cells.find((c) => c.id === "rs-lyte")!.offRow).toBe(true);
    expect(cell("rs-lyte").kind).toBe("secondary");
    expect(profile({ ...{ jvp: "elevated", edema: "present" }, urine_na: 35, loop_dose: 480, chloride: 92 }).cells.find((c) => c.id === "rs-lyte")!.offRow).toBeUndefined();
  });
});

/*
 * Couplings between the factors of the mosaic (renal and cardiorenal seat, P22,
 * 17 Dec 2026). Three, all conditional and all graded P: small human studies
 * read at abstract level carry them, and none is obligate. Venous congestion
 * lowering the GFR is not a coupling, it is the Venous outflow factor's own
 * claim on the hub. Venous outflow to Neurohormonal drive is declined, because
 * nerve activity tracked pulmonary pressures and stroke volume in the same 29
 * people. And nothing rests on the one experiment whose preparation its
 * abstract does not name.
 */
describe("the mosaic's couplings carry what human evidence carries, and no more", () => {
  const couplings = pocket.mosaic?.couplings ?? [];
  const by = (from: string, to: string) => couplings.find((c) => c.from === from && c.to === to)!;

  it("declares three, each conditional, graded P, through named cells, with its cards", () => {
    expect(couplings.map((c) => `${c.from}>${c.to}`).sort()).toEqual(["mf-back>mf-tubule", "mf-forward>mf-neuro", "mf-neuro>mf-tubule"]);
    for (const c of couplings) {
      expect(c.tier, `${c.from}>${c.to}`).toBe("conditional");
      expect(c.grade, `${c.from}>${c.to}`).toBe("P");
      expect(c.through?.length, `${c.from}>${c.to}`).toBeGreaterThan(0);
      for (const card of c.cards) expect(existsSync(cardPath(card)), card).toBe(true);
    }
    expect(by("mf-forward", "mf-neuro").through).toEqual(["lo-fwd", "cr-fwd", "dr-fwd"]);
    expect(by("mf-neuro", "mf-tubule").through).toEqual(["cr-nh", "dr-nh"]);
    expect(by("mf-back", "mf-tubule").through).toEqual(["cr-back", "rs-back", "rs-intr"]);
  });

  it("says of the neurohormonal coupling that it is a mechanism and not a promise, and cards the null beside it", () => {
    const c = by("mf-neuro", "mf-tubule");
    expect(c.because).toMatch(/not a promise/);
    expect(c.cards).toContain("cardiorenal/02-physiology-electrolytes/2017-ATHENA-HF");
    expect(c.cards).toContain("cardiorenal/02-physiology-electrolytes/1991-aldosterone-and-sodium-retention");
  });

  it("declines venous outflow to neurohormonal drive, and draws no line on an experiment nobody has read", () => {
    expect(couplings.some((c) => c.from === "mf-back" && c.to === "mf-neuro")).toBe(false);
    const card = readFileSync(cardPath("cardiorenal/02-physiology-electrolytes/2009-venous-congestion-WRF"), "utf8");
    expect(card).toMatch(/Mechanism only, and not a line on the mosaic/);
    expect(card).toMatch(/2896877/);
    for (const c of couplings) expect(c.because, `${c.from}>${c.to}`).not.toMatch(/sodium retention directly/);
  });

  it("corrects what the forward factor says about flow: it sets the GFR, and is still the wrong thing to blame in a congested patient", () => {
    const forward = pocket.mosaic!.factors.find((f) => f.id === "mf-forward")!;
    expect(forward.note).toMatch(/main determinant of GFR/);
    expect(forward.note).not.toMatch(/Invoked far more often/);
    const pearl = (pocket.pearls ?? []).find((x) => x.id === "pl-cvp")!;
    expect(pearl.text).toMatch(/in decompensated heart failure/);
    expect(pearl.text).toMatch(/51 patients/);
  });

  it("keeps the chloride and renin relation in the rules and out of the ring", () => {
    for (const c of couplings) expect(c.cards.join(" ")).not.toMatch(/hypochloremia/);
  });
});

/*
 * The seat's rulings 1 to 7 and 10 on chapters 101 and 49 (17 Dec 2026). The
 * pocket's central lesson rested on one post hoc analysis and now has three
 * more designs beside it; the shock definition's third sign is on the panel;
 * the five types are history and the map says which two it draws; contrast
 * says its route; three creatinine movements are not injury; the inotrope
 * folder has its cards; and the door pearl opens the argument.
 */
describe("what the harvest of chapters 101 and 49 put in the pocket", () => {
  const profile = (v: Record<string, unknown>) => computeProfile(pocket, at(v));
  const fired = (v: Record<string, unknown>) => profile(v).fired.map((r) => r.id);
  const rule = (id: string) => pocket.rules.find((r) => r.id === id)!;
  const pearl = (id: string) => (pocket.pearls ?? []).find((x) => x.id === id)!;
  const text = JSON.stringify(raw);
  const PH = "cardiorenal/02-physiology-electrolytes/";

  it("says the congested half of the creatinine lesson out loud, and quotes no figure nobody has attributed", () => {
    const r = rule("r-congested-rising");
    expect(r.alert).toMatch(/599 admissions/);
    expect(r.alert).toMatch(/congestion still on examination/);
    expect(r.priority).toBe(5);
    expect(r.grade).toBe("E");
    expect(r.cards).toContain(`${PH}2012-WRF-and-congestion-Metra`);
    // Metra's hazard ratio is carded with its caveat and quoted nowhere until the full text says whose it is.
    expect(text).not.toMatch(/5\.35|2\.44/);
    expect(readFileSync(cardPath(`${PH}2012-WRF-and-congestion-Metra`), "utf8")).toMatch(/nobody may quote/);
  });

  it("names the KDIGO stage 1 rise in both creatinine rows and names no stage", () => {
    for (const id of ["r-congested-rising", "r-dry-rising"]) {
      expect(rule(id).because, id).toMatch(/KDIGO stage 1 rise when it happens within 48 hours/);
      expect(rule(id).because, id).toMatch(/names no stage/);
      expect(rule(id).cards, id).toContain("cardiorenal/04-kidney-modifiers/topic-KDIGO-AKI-definition");
    }
    expect(pocket.rules.some((r) => /stage [23]/.test(r.alert ?? ""))).toBe(false);
  });

  it("carries the tubular injury result where the creatinine lesson is taught, as an association", () => {
    const cell = (pocket.map as GridMap).cells.find((c) => c.id === "dr-tub")!;
    for (const t of [rule("r-hemoconcentration").because, cell.teach]) expect(t).toMatch(/283 patients diuresed hard/);
    expect(rule("r-hemoconcentration").cards).toContain(`${PH}2018-WRF-tubular-injury-ROSE-AHF`);
    expect(pearl("pl-not-injury").text).toMatch(/NGAL, NAG or KIM-1/);
    expect(pearl("pl-not-injury").links).toEqual(["dr-tub", "r-hemoconcentration", "r-congested-rising"]);
  });

  it("puts oliguria on the panel as one row, at KDIGO's figure, and reads it in the definition", () => {
    const f = pocket.findings.find((x) => x.id === "urine_output")!;
    expect(f.kind).toBe("choice");
    expect(f.group).toBe("Exam");
    expect(f.initial).toBe("not measured");
    expect(f.options).toEqual(["not measured", "0.5 mL/kg/h or more", "below 0.5 mL/kg/h for 6 hours"]);
    const oliguric = { sbp: 85, dbp: 60, urine_output: "below 0.5 mL/kg/h for 6 hours" };
    expect(fired(oliguric)).toContain("r-shock");
    expect(fired(oliguric)).not.toContain("r-hypotension");
    expect(fired({ sbp: 85, dbp: 60, urine_output: "0.5 mL/kg/h or more" })).toContain("r-hypotension");
    expect(fired({ sbp: 110, dbp: 70, urine_output: "below 0.5 mL/kg/h for 6 hours" })).not.toContain("r-shock");
    expect(rule("r-shock").because).toMatch(/cannot see the vasopressor, the mental state/);
    expect(rule("r-shock").because).toMatch(/gives oliguria no figure/);
    expect(rule("r-shock").cards).toContain("cardiorenal/04-kidney-modifiers/topic-KDIGO-AKI-definition");
    expect(pocket.cantMiss.find((c) => c.id === "cm-shock")!.cue).toBe("Systolic below 90 with a cold periphery, oliguria or a lactate above 2");
    expect(pocket.findings.some((x) => /mental|confusion/i.test(x.label))).toBe(false);
  });

  it("never makes not measured a step: no rule reads the urine output in the position nobody set", () => {
    expect(pocket.rules.filter((r) => JSON.stringify(r.when).includes('"not measured"')).map((r) => r.id)).toEqual([]);
  });

  it("cards the five types as history and says which two the map draws", () => {
    const h = (pocket.history ?? []).find((x) => x.id === "h-2008-types")!;
    expect(h.date).toBe("2008-11");
    expect(h.kind).toBe("idea");
    expect(h.cards).toEqual(["cardiorenal/00-guidelines/2019-AHA-cardiorenal-statement"]);
    expect(pocket.disclaimer).toMatch(/The map draws heart to kidney; a kidney that failed first, and sepsis, are not positions on it\./);
    expect((pocket.overlays ?? []).find((o) => o.id === "ov-ckd")!.teach).toMatch(/type 4, kidney to heart, enters this map/);
  });

  it("takes no albuminuria input and no urea nitrogen input", () => {
    expect(pocket.findings.some((x) => /albumin|urea|BUN/i.test(x.label))).toBe(false);
  });

  it("says the route of its contrast evidence, and speaks below an eGFR of 30 without moving anything", () => {
    expect(pocket.findings.find((x) => x.id === "recent_contrast")!.label).toBe("Iodinated contrast within 72 hours");
    expect(rule("r-contrast").because).toMatch(/^Intravenous contrast for CT carried/);
    expect(rule("r-contrast").because).toMatch(/14,782 adults/);
    const r = rule("r-contrast-low-egfr");
    expect(r.shift).toEqual([]);
    expect(r.grade).toBe("P");
    expect(r.cutoffs).toBe("V");
    expect(fired({ recent_contrast: true, egfr: 25 })).toContain("r-contrast-low-egfr");
    expect(fired({ recent_contrast: true, egfr: 30 })).not.toContain("r-contrast-low-egfr");
    expect(fired({ recent_contrast: true })).not.toContain("r-contrast-low-egfr");
    expect(fired({ egfr: 25 })).not.toContain("r-contrast-low-egfr");
    expect(pearl("pl-contrast-prophylaxis").text).toMatch(/4993 patients/);
    expect(pocket.findings.filter((x) => /contrast/i.test(x.label))).toHaveLength(1);
  });

  it("records the SGLT2 floor as a practice change and two creatinine movements as pearls, with no input for either drug", () => {
    const ch = (pocket.changes ?? []).find((c) => c.id === "ch-sglt2-egfr")!;
    expect(ch.date).toBe("2024-04");
    expect(ch.now).toMatch(/eGFR of 20/);
    expect(ch.links).toEqual(["dr-nh", "r-uptitrate"]);
    expect(pearl("pl-dip").text).toMatch(/4\.2 against 1\.1/);
    expect(pearl("pl-ras-wrf").text).toMatch(/1\.19 against 1\.48/);
    expect(pearl("pl-ras-wrf").text).toMatch(/1\.78 against 1\.25/);
    expect(pocket.findings.some((x) => /SGLT2|RAS blocker/i.test(x.label))).toBe(false);
    // The up-titration rule cites STRONG-HF and keeps STRONG-HF's holds.
    expect(rule("r-uptitrate").because).not.toMatch(/SGLT2|dapagliflozin/);
  });

  it("wires the two inotrope cards and the door pearl", () => {
    const lonh = (pocket.map as GridMap).cells.find((c) => c.id === "lo-nh")!;
    expect(lonh.cards).toContain("cardiorenal/03-low-output-inotropes/2002-OPTIME-CHF");
    expect(lonh.teach).toMatch(/951 patients who did not need an inotrope/);
    expect(pearl("pl-inotrope").links).toEqual(["lo-nh"]);
    expect(rule("r-cvp-high").cards).toContain("cardiorenal/01-decongestion-trials/2005-ESCAPE");
    expect(pearl("pl-door").text).toMatch(/2\.1 to 21\.9 percent/);
    expect(pearl("pl-door").links).toEqual(["ov-ckd"]);
  });

  it("builds nothing for vasodilators by systolic pressure", () => {
    expect(text).not.toMatch(/GALACTIC|ELISABETH|ALARM/);
  });
});
