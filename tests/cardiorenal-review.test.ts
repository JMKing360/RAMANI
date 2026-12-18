import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { computeProfile, loadPocket, presentable, type Rule } from "../core";
import raw from "../pockets/cardiorenal/pocket.json";

/*
 * Every assertion in this file is a defect an outside clinical review found by
 * running composite patients through a re-implementation of the engine. The
 * suite was green through all nine, so these are not regression tests for a
 * fix; they are the tests that should have existed before the rules were
 * written. Each describe names the defect it exists to prevent.
 */
const pocket = loadPocket(raw);
const root = join(__dirname, "..");
const cardText = (id: string) => readFileSync(join(root, "evidence", `${id}.md`), "utf8");
const rule = (id: string): Rule => {
  const r = pocket.rules.find((x) => x.id === id);
  if (!r) throw new Error(`the pocket no longer holds ${id}`);
  return r;
};
/*
 * The patient every assertion starts from: the pocket's own initial values, as
 * the control panel hands them to the engine. A partial object is not a
 * patient. A missing number fires no rule, so a rule gated on a lab that the
 * test forgot to set looks broken when it is the test that is, and a rule that
 * should be held back by a lab looks fine because the lab is absent.
 */
const base = Object.fromEntries(pocket.findings.map((f) => [f.id, f.initial]));
const run = (values: Record<string, unknown>) => computeProfile(pocket, { ...base, ...values } as never);
const fired = (values: Record<string, unknown>) => run(values).fired.map((r) => r.id);
const alerts = (values: Record<string, unknown>) => run(values).alerts.map((r) => r.id);
const weight = (values: Record<string, unknown>, node: string) =>
  run(values).cells.find((c) => c.id === node)?.weight ?? 0;
/** Every finding and derived value the rule's condition reads. */
const reads = (r: Rule): string[] => {
  const walk = (c: unknown): string[] => {
    if (!c || typeof c !== "object") return [];
    const o = c as Record<string, unknown>;
    if (Array.isArray(o.all)) return o.all.flatMap(walk);
    if (Array.isArray(o.any)) return o.any.flatMap(walk);
    if (o.not) return walk(o.not);
    return typeof o.f === "string" ? [o.f] : [];
  };
  return walk(r.when);
};

/*
 * 1. No rule in the pocket read the arterial pressure or the lactate on its
 * own, so the only path into hypoperfusion was the `cold` toggle, which is
 * subjective and which a tired registrar does not set. At 60 over 40 with a
 * lactate of 6 and a raised JVP the engine raised no alert, never activated the
 * low output row, and put "Loop ceiling not reached" at the top of the profile.
 */
describe("hypoperfusion is reachable without the cold toggle", () => {
  const sick = { sbp: 85, dbp: 50, lactate: 6.0, jvp: "elevated", creat_delta: 0.5 };

  it("activates the low output row on the lactate alone", () => {
    const p = run(sick);
    expect(p.fired.map((r) => r.id)).toContain("r-hypoperfusion");
    expect(p.activeRows).toContain("low-output");
    expect(weight(sick, "lo-fwd")).toBeGreaterThan(0);
  });

  it("says so out loud rather than leaving it on the map", () => {
    expect(alerts(sick)).toContain("r-hypoperfusion");
  });

  it("does not fire at a normal lactate, so the alert still means something", () => {
    expect(fired({ ...sick, lactate: 1.2 })).not.toContain("r-hypoperfusion");
  });

  it("reads the lactate at the threshold two primary sources carry", () => {
    const r = rule("r-hypoperfusion");
    expect(reads(r)).toContain("lactate");
    expect(JSON.stringify(r.when)).toContain('"v":2');
    expect(r.cutoffs).toBe("V");
    for (const card of r.cards) expect(existsSync(join(root, "evidence", `${card}.md`))).toBe(true);
    expect(r.cards.some((c) => /2018-lactate-in-AHF/.test(c))).toBe(true);
  });

  /*
   * This used to assert a refusal: no rule read an arterial pressure, because
   * no document this base could verify stated a threshold, and the test was
   * written so that whoever filled the gap would have to card it. Three
   * thresholds are carded now and each is the source's own. CardShock's
   * investigators state the cohort's inclusion criteria in an open-access
   * report whose full text is in PubMed Central, and STRONG-HF's safety
   * analysis states its systolic indicator in its abstract. The tripwire
   * stays: a rule that reads a pressure has to appear here with its card.
   */
  it("reads an arterial pressure only at a threshold a card carries", () => {
    const carded: Record<string, { card: string; says: RegExp }> = {
      "r-shock": { card: "cardiorenal/03-perfusion-and-shock/2015-CardShock", says: /below 90 mmHg/ },
      "r-hypoperfusion-signs": { card: "cardiorenal/03-perfusion-and-shock/2015-CardShock", says: /below 90 mmHg/ },
      "r-hypotension": { card: "cardiorenal/03-perfusion-and-shock/2015-CardShock", says: /below 90 mmHg/ },
      "r-uptitrate": { card: "cardiorenal/01-decongestion-trials/2023-STRONG-HF-SAFETY-INDICATORS", says: /below 95 mmHg/ },
      // P8: reads only whether a systolic was recorded, and quotes the trial's 95 in asking for it.
      "r-uptitrate-ask": { card: "cardiorenal/01-decongestion-trials/2023-STRONG-HF-SAFETY-INDICATORS", says: /below 95 mmHg/ },
    };
    const pressureRules = pocket.rules.filter((r) => reads(r).some((f) => f === "sbp" || f === "dbp" || f === "map"));
    expect(pressureRules.map((r) => r.id).sort(), "a new rule reads the pressure directly: card the threshold and list it").toEqual(Object.keys(carded).sort());
    for (const r of pressureRules) {
      expect(r.cards, r.id).toContain(carded[r.id].card);
      expect(cardText(carded[r.id].card), r.id).toMatch(carded[r.id].says);
      expect(r.cutoffs, r.id).toBe("V");
    }
    const card = cardText("cardiorenal/03-perfusion-and-shock/2015-CardShock");
    expect(card).toMatch(/27374027/);
    expect(card).toMatch(/PMC4931696/);
  });
});

/*
 * 2. r-shock carried cutoffs U and cm-shock carried src U, so presentable()
 * stripped both and the lecture surface kept one of three can't-miss items.
 * Hyperkalemia went the same way. An alert that cannot fire is worse than no
 * alert, because a teacher reads it as cover.
 */
describe("Present mode keeps every can't-miss item", () => {
  const live = presentable(pocket);

  it("loses none of them", () => {
    expect(live.cantMiss.map((c) => c.id)).toEqual(pocket.cantMiss.map((c) => c.id));
  });

  it("keeps a rule that can actually raise each one", () => {
    const ids = new Set(live.rules.map((r) => r.id));
    for (const cm of live.cantMiss) expect(cm.detectedBy.some((id) => ids.has(id)), cm.id).toBe(true);
  });

  it("raises the shock alert in Present mode, from a carded lactate", () => {
    const p = computeProfile(live, { ...base, cold: "cool", lactate: 3.1, sbp: 85, dbp: 68 } as never);
    expect(p.alerts.map((r) => r.id)).toContain("r-shock");
    expect(rule("r-shock").cutoffs).toBe("V");
  });

  /*
   * Two rules are tagged U on purpose: the weight fall in r-overdiuresed and
   * the urine osmolality and sodium pair in r-water-retention have no card in
   * this base. The third was r-resistant, whose loop dose of 160 mg a day was
   * tagged verified with no card behind it, and the owner supplied the HFA
   * 2019 position statement on 18 Dec 2026. It defines resistance with no dose
   * at all, so the 160 was not carded but replaced: the statement's ceiling is
   * 400 to 600 mg of furosemide a day, the rule fires there, and the patient
   * below it meets r-loop-below-ceiling instead, which says to double the loop.
   * The list is asserted so that a new U tag has to be argued for rather than
   * added quietly.
   */
  it("names exactly the rules whose cut-offs are still uncarded", () => {
    expect(pocket.rules.filter((r) => r.cutoffs === "U").map((r) => r.id).sort())
      .toEqual(["r-overdiuresed", "r-water-retention"]);
  });

  it("keeps the retired 160 mg out of every card and every rule, and reaches the lecture", () => {
    const { readdirSync, statSync } = require("node:fs") as typeof import("node:fs");
    const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
    const cards = walk(join(root, "evidence", "cardiorenal")).filter((f) => f.endsWith(".md") && !/00-INDEX|BRIEF/.test(f));
    // No card ever stated 160 mg, which is why it could not be carded and had to go.
    expect(cards.filter((f) => /\b160 mg/.test(readFileSync(f, "utf8"))).map((f) => f.slice(root.length + 1))).toEqual([]);
    expect(JSON.stringify(rule("r-resistant").when)).not.toContain('"v":160');
    expect(JSON.stringify(rule("r-resistant").when)).toContain('"v":400');
    expect(rule("r-resistant").cards).toContain("cardiorenal/00-guidelines/2019-HFA-diuretics-position-statement");
    // The whole point of carding it: the resistant row now lights on the lecture surface.
    expect(presentable(pocket).rules.some((r) => r.id === "r-resistant")).toBe(true);
    expect(presentable(pocket).rules.some((r) => r.id === "r-loop-below-ceiling")).toBe(true);
  });

  /*
   * The ceiling is the branch, so the two rules partition the non-responding
   * patient rather than overlapping: below it the move is to double the loop,
   * at it the move is a second nephron site. A patient who met both would be
   * told two different things in the same band.
   */
  it("puts the ceiling between doubling the loop and adding a second site", () => {
    const wet = { jvp: "elevated", edema: "present", urine_na: 35 } as const;
    const at = (loop_dose: number) => computeProfile(pocket, { ...base, ...wet, loop_dose } as never).fired.map((r) => r.id);
    expect(at(240)).toContain("r-loop-below-ceiling");
    expect(at(240)).not.toContain("r-resistant");
    expect(at(480)).toContain("r-resistant");
    expect(at(480)).not.toContain("r-loop-below-ceiling");
    // Off a loop diuretic entirely, neither speaks: there is no dose to double.
    expect(at(0)).not.toContain("r-loop-below-ceiling");
    expect(at(0)).not.toContain("r-resistant");
  });

  it("wires the second study of treating the urine, and says it was not randomized", () => {
    const r = rule("r-low-urine-na");
    expect(r.cards).toContain("cardiorenal/01-decongestion-trials/2024-ENACT-HF");
    expect(r.because).toMatch(/not randomized/);
    expect(r.cutoffs).toBe("V");
  });
});

/*
 * 3. Both chloride rules read the chloride alone. The bicarbonate was on screen
 * and read by nothing, so at a chloride of 90 with a bicarbonate of 18 the
 * engine put "Contraction alkalosis" and "Hypochloremic alkalosis" at the top
 * of the profile and taught that the fix is chloride, in a patient who is
 * acidotic.
 */
describe("an alkalosis is not called without the bicarbonate", () => {
  const acidotic = { chloride: 90, bicarb: 18 };

  it("names neither alkalosis in an acidotic patient", () => {
    expect(weight(acidotic, "dr-lyte")).toBe(0);
    expect(weight(acidotic, "cr-lyte")).toBe(0);
    expect(weight({ ...acidotic, jvp: "elevated", edema: "present" }, "cr-lyte")).toBe(0);
  });

  it("still reaches chloride depleted resistance, which the chloride alone supports", () => {
    expect(weight(acidotic, "rs-lyte")).toBeGreaterThan(0);
    expect(fired(acidotic)).toContain("r-hypochloremia");
  });

  // A contraction alkalosis is an alkalosis in a patient who is no longer
  // congested, and this used to pass on a patient nobody had examined, because
  // an unset toggle read as a clear neck and clear legs.
  const clear = { jvp: "not elevated", edema: "absent" };

  it("names the contraction alkalosis once the bicarbonate is above 32", () => {
    expect(weight({ chloride: 90, bicarb: 36, ...clear }, "dr-lyte")).toBeGreaterThan(0);
    expect(weight({ chloride: 90, bicarb: 32, ...clear }, "dr-lyte"), "32 is not above 32").toBe(0);
  });

  it("does not call it contraction when nobody has looked for congestion", () => {
    expect(weight({ chloride: 90, bicarb: 36 }, "dr-lyte")).toBe(0);
    expect(fired({ chloride: 90, bicarb: 36 })).toContain("r-hypochloremia");
  });

  it("puts the congested patient's alkalosis in the congested row", () => {
    expect(weight({ chloride: 92, bicarb: 36, jvp: "elevated", edema: "present" }, "cr-lyte")).toBeGreaterThan(0);
  });

  it("has every alkalosis rule read the bicarbonate, at the one carded threshold", () => {
    for (const id of ["r-hypochloremic-alkalosis", "r-contraction-alkalosis"]) {
      const r = rule(id);
      expect(reads(r), id).toContain("bicarb");
      expect(JSON.stringify(r.when), id).toContain('"v":32');
      expect(r.cards.some((c) => /OPERA-HF/.test(c)), `${id} cites the card that defines the threshold`).toBe(true);
    }
    expect(cardText("cardiorenal/02-physiology-electrolytes/2022-chloride-bicarbonate-OPERA-HF"))
      .toMatch(/bicarbonate above 32/i);
  });
});

/*
 * 4. r-cvp-high read a central venous pressure of 12 or above, graded E with
 * the number tagged as verified. Twelve is in the card: it is the mean of the
 * group that did not lose renal function. The only threshold the card states is
 * that events were less frequent below 8.
 */
describe("the central venous pressure threshold is the one the card states", () => {
  const r = () => rule("r-cvp-high");

  it("reads 8, not the healthier group's mean of 12", () => {
    expect(JSON.stringify(r().when)).toContain('"v":8');
    expect(JSON.stringify(r().when)).not.toContain('"v":12');
  });

  it("grades the inference for what it is, with the number still carded", () => {
    expect(r().grade).toBe("P");
    expect(r().cutoffs).toBe("V");
    expect(r().because).toMatch(/below 8/);
  });

  // P8, 17 Dec 2026: the venous pressure has no default at all now. It starts not measured,
  // which keeps it off its own threshold more surely than a default of 6 did.
  it("keeps the default off its own threshold", () => {
    const cvp = pocket.findings.find((f) => f.id === "cvp")!;
    expect(cvp.initial).toBeUndefined();
    expect(fired({})).not.toContain("r-cvp-high");
    expect(fired({ cvp: 7 })).not.toContain("r-cvp-high");
    expect(fired({ cvp: 10 })).toContain("r-cvp-high");
  });

  it("records in the card why 12 was the wrong number to take", () => {
    expect(cardText("cardiorenal/02-physiology-electrolytes/2009-venous-congestion-WRF"))
      .toMatch(/Why 12 is not a threshold/i);
  });
});

/*
 * 5. The proportional pulse pressure threshold was established in 50 patients
 * with a mean ejection fraction of 18 percent, and the card says not to stretch
 * it to the preserved ejection fraction patient. The pocket held no ejection
 * fraction at all, so at 150 over 115 the engine inferred a cardiac index below
 * 2.2 in a hypertensive patient.
 */
describe("the pulse pressure reading is withdrawn where its card withdraws it", () => {
  it("holds an ejection fraction phenotype to withdraw it by", () => {
    const f = pocket.findings.find((x) => x.id === "lvef");
    expect(f, "the pocket has no ejection fraction finding").toBeTruthy();
    expect(f!.options).toContain("preserved");
    expect(f!.initial, "an unrecorded ejection fraction must not read as preserved").toBe("not recorded");
  });

  it("stops firing once a preserved ejection fraction is on record", () => {
    const narrow = { sbp: 150, dbp: 115 };
    expect(fired({ ...narrow, lvef: "reduced" })).toContain("r-low-pp");
    expect(fired({ ...narrow, lvef: "preserved" })).not.toContain("r-low-pp");
    expect(weight({ ...narrow, lvef: "preserved", jvp: "elevated", edema: "present" }, "cr-fwd")).toBe(0);
  });

  /*
   * An ejection fraction nobody recorded is not a reduced one. The rule read
   * "not preserved", so the reduced option did exactly what leaving the control
   * alone did, and the hypertensive at 150 over 115 this test was written about
   * was still read as low output unless somebody thought to record a preserved
   * ejection fraction. Unrecorded, the engine asks for it and moves nothing.
   */
  it("asks for the ejection fraction instead of assuming a reduced one", () => {
    const narrow = { sbp: 150, dbp: 115 };
    expect(fired(narrow)).not.toContain("r-low-pp");
    expect(fired(narrow)).toContain("r-low-pp-ef-unrecorded");
    expect(run(narrow).alerts.find((a) => a.id === "r-low-pp-ef-unrecorded")!.alert).toMatch(/ejection fraction/);
    expect(rule("r-low-pp-ef-unrecorded").shift).toEqual([]);
    expect(weight(narrow, "lo-fwd")).toBe(weight({ sbp: 150, dbp: 100 }, "lo-fwd"));
  });

  it("makes each of the three states of the control do something different", () => {
    const narrow = { sbp: 85, dbp: 70 };
    const ids = (v: Record<string, unknown>) => fired(v).filter((id) => id.startsWith("r-low-pp")).join();
    expect(new Set([ids(narrow), ids({ ...narrow, lvef: "reduced" }), ids({ ...narrow, lvef: "preserved" })]).size).toBe(3);
  });

  it("keeps firing for the population the threshold came from", () => {
    expect(fired({ sbp: 85, dbp: 70, lvef: "reduced" })).toContain("r-low-pp");
  });

  it("carries the population in the sentence the learner reads", () => {
    expect(rule("r-low-pp").because).toMatch(/ejection fraction was 18 percent/);
  });
});

/*
 * 6. r-uptitrate reproduced the STRONG-HF window with none of its hold
 * criteria, so a decongested patient with a potassium of 5.9 was offered
 * up-titration and no alert appeared at all, because the hyperkalemia rule only
 * fired at 6.0 and its threshold was uncarded anyway.
 */
describe("the up-titration window carries the holds that came with it", () => {
  // The potassium, the eGFR and the pressure are written out since P8: the rule used to read
  // their defaults as three of the trial's indicators met, and now cannot fire without them.
  const decongested = { creat_delta: 0.1, jvp: "not elevated", edema: "absent", potassium: 4.0, egfr: 75, sbp: 110, dbp: 70 };

  it("offers up-titration when nothing holds it", () => {
    expect(fired(decongested)).toContain("r-uptitrate");
  });

  it("holds it at a potassium of 5.9", () => {
    expect(fired({ ...decongested, potassium: 5.9 })).not.toContain("r-uptitrate");
  });

  it("raises the hyperkalemia alert at the same patient, from a carded level", () => {
    expect(alerts({ ...decongested, potassium: 5.9 })).toContain("r-hyperkalemia");
    expect(rule("r-hyperkalemia").cutoffs).toBe("V");
    expect(JSON.stringify(rule("r-hyperkalemia").when)).toContain('"v":5.5');
  });

  it("holds it on the congestion and the creatinine as well", () => {
    expect(fired({ ...decongested, jvp: "elevated" })).not.toContain("r-uptitrate");
    expect(fired({ ...decongested, creat_delta: 0.4 })).not.toContain("r-uptitrate");
  });

  /*
   * It named the criteria in words because the card said no number existed for
   * any of them, which was true of the two papers the card had read and false
   * of the trial. The thresholds are the trial's own and now carded, so the
   * rule states them and still names what this pocket cannot check.
   */
  it("states the trial's own thresholds and names what it cannot check", () => {
    const because = rule("r-uptitrate").because;
    expect(because).toMatch(/below 30/);
    expect(because).toMatch(/above 5\.0/);
    expect(because).toMatch(/no heart rate|no natriuretic peptide|no arterial pressure/);
    expect(rule("r-uptitrate").cards).toContain("cardiorenal/01-decongestion-trials/2023-STRONG-HF-SAFETY-INDICATORS");
    const card = cardText("cardiorenal/01-decongestion-trials/2023-STRONG-HF-SAFETY-INDICATORS");
    expect(card).toMatch(/37820896/);
    expect(card).toMatch(/30 mL\/min\/1\.73 m2/);
    // the old card no longer claims the numbers do not exist
    expect(cardText("cardiorenal/01-decongestion-trials/2022-STRONG-HF")).toMatch(/37820896/);
  });
});

/*
 * 7. r-resistant was graded E for the claim that adding a second site beats
 * pushing the loop harder. Both cited trials added their agent to a loop
 * regimen against placebo. Neither randomised a higher loop dose. DOSE did, and
 * favoured the higher dose on several secondary measures.
 */
describe("the resistance rule claims only the comparison that was made", () => {
  it("no longer says a second site beats a bigger dose", () => {
    const because = rule("r-resistant").because;
    expect(because).not.toMatch(/beats pushing the loop harder/i);
    expect(because).toMatch(/against placebo/i);
  });

  it("cites the trial that did randomise the dose", () => {
    expect(rule("r-resistant").cards.some((c) => /2011-DOSE/.test(c))).toBe(true);
  });

  it("corrects the same claim in the pearl that quoted it", () => {
    const pearl = (pocket.pearls ?? []).find((p) => p.id === "pl-braking")!;
    expect(pearl.text).toMatch(/has not been tested at all|against placebo/i);
    expect(pearl.cards.some((c) => /2011-DOSE/.test(c))).toBe(true);
  });

  it("corrects it in the spoken line too, which is what a room hears", () => {
    const stops = (pocket.runs ?? [])[0].stops;
    const said = stops.map((s) => s.say).join(" ");
    expect(said).not.toMatch(/another site rather than a bigger dose/i);
    expect(said).toMatch(/randomized it against a bigger dose at the same site/i);
  });
});

/*
 * 8. All four overlays were declared and none could ever light, because no rule
 * shifted any of them. CLAUDE.md's bed nothing can raise: the cells lit and the
 * overlay row stayed empty. ov-ckd had no finding behind it at all.
 */
describe("every overlay a rule can raise", () => {
  it("has at least one rule that raises it", () => {
    for (const o of pocket.overlays ?? []) {
      const reachable = pocket.rules.some((r) => r.shift.some((s) => s.overlay === o.id && s.delta > 0));
      expect(reachable, `nothing can raise ${o.id}`).toBe(true);
    }
  });

  it("lights them for the patient the review ran", () => {
    // The weight is written out since P8: no weight lost is a measurement, and it used to be read from a default of zero.
    const p = run({ recent_contrast: true, nsaid: true, tense_ascites: true, egfr: 38, jvp: "elevated", edema: "present", urine_na: 90, weight_delta: 0 });
    expect(p.overlays.map((o) => o.id).sort())
      .toEqual(["ov-abdominal", "ov-ckd", "ov-nephrotoxin", "ov-nonadherence"]);
  });

  it("holds a baseline renal function for the chronic kidney disease overlay to read", () => {
    const f = pocket.findings.find((x) => x.id === "egfr");
    expect(f, "the pocket records a creatinine delta and no baseline").toBeTruthy();
    expect(run({ egfr: 75 }).overlays.map((o) => o.id)).not.toContain("ov-ckd");
    expect(run({ egfr: 55 }).overlays.map((o) => o.id)).toContain("ov-ckd");
    expect(rule("r-ckd").cutoffs).toBe("V");
  });

  it("weights the contrast below the drug combination, as the evidence does", () => {
    const contrast = run({ recent_contrast: true }).overlays.find((o) => o.id === "ov-nephrotoxin")!.score;
    const drugs = run({ nsaid: true }).overlays.find((o) => o.id === "ov-nephrotoxin")!.score;
    expect(drugs).toBeGreaterThan(contrast);
    expect(rule("r-contrast").grade, "an odds ratio of 1.00 is not evidence of harm").toBe("C");
  });
});

/*
 * 9. cm-hyperkalemia cited the hypochloremia and diuretic resistance card and
 * cm-obstruction cited the venous congestion card. Neither card addresses its
 * item. A citation that does not address its claim is worse than none, because
 * it reads as checked.
 */
describe("every can't-miss item cites a card that addresses it", () => {
  const must: Record<string, RegExp> = {
    "cm-shock": /cardiogenic shock|lactate/i,
    // P9: the two halves of the definition, each on its own, under what is on record and not under the syndrome's name.
    "cm-hypoperfusion": /hypoperfusion/i,
    "cm-obstruction": /hydronephrosis|obstruction/i,
    "cm-hyperkalemia": /potassium|hyperkalemia/i,
  };

  for (const cm of pocket.cantMiss)
    it(`${cm.id} points at a card about ${cm.label.toLowerCase()}`, () => {
      const pattern = must[cm.id];
      expect(pattern, `${cm.id} is new: add what its card must address`).toBeTruthy();
      const hit = cm.cards.some((c) => pattern.test(cardText(c)));
      expect(hit, `${cm.id} cites ${cm.cards.join(", ")}, none of which addresses it`).toBe(true);
    });

  it("cites the same subject from the rule that detects it", () => {
    for (const cm of pocket.cantMiss)
      for (const id of cm.detectedBy)
        expect(rule(id).cards.some((c) => must[cm.id].test(cardText(c))), `${id} detects ${cm.id}`).toBe(true);
  });
});
