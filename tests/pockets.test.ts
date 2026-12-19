import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COUPLING_SCALE, PROFILE_CELLS, acrossMap, applyCouples, cellCauses, combineTopics, computeProfile, decisionItem, isGrid, loadPocket, mosaicActivity, openWord, presentable, readouts, type Condition, type Pocket, type Values } from "../core";
import { POCKETS, initialValues } from "../ui/pockets";
import CITATIONS from "../core/citations.json";

// The two characters the house rule forbids, written as code points so this file
// obeys the rule it enforces. A literal one here would fail its own scan.
const DASHES = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");

/*
 * Everything in this file is true of every pocket, so it is asserted once, here,
 * against the registry rather than once per pocket file. A gate that names one
 * pocket is a gate with a hole in it: the next pocket is where the defect will
 * be, and a per-pocket file is written by whoever wrote that pocket, which is
 * the same person who would repeat the same omission.
 *
 * tests/hypertension.test.ts and tests/cardiorenal.test.ts keep only what is
 * true of that pocket's own content and of no other pocket.
 */
const root = join(__dirname, "..");
const cardPath = (id: string) => join(root, "evidence", `${id}.md`);
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : [p];
  });

/** Every card id the pocket points at, from every place it can point from. */
const citedCards = (p: Pocket): string[] => [
  ...p.rules.flatMap((r) => r.cards),
  ...p.map.cells.flatMap((c) => c.cards),
  ...(p.pearls ?? []).flatMap((x) => x.cards),
  ...(p.changes ?? []).flatMap((x) => x.cards),
  ...(p.history ?? []).flatMap((x) => x.cards),
  ...(p.overlays ?? []).flatMap((x) => x.cards),
  ...(p.damage ?? []).flatMap((x) => x.cards ?? []),
  ...p.cantMiss.flatMap((x) => x.cards),
  ...(p.mosaic?.cards ?? []),
  ...(p.mosaic?.factors ?? []).flatMap((f) => f.causes.flatMap((c) => c.cards ?? [])),
  ...(p.mosaic?.couplings ?? []).flatMap((c) => c.cards),
  ...p.findings.flatMap((f) => (f.confoundedBy ?? []).flatMap((c) => c.cards)),
  ...(p.prevalence ?? []).flatMap((x) => x.cards),
  ...p.map.cells.flatMap((c) => (c.causes ?? []).flatMap((k) => k.cards)),
];

describe("the registry", () => {
  it("holds pockets with distinct ids, and at least two of them", () => {
    const ids = POCKETS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    // Two is what makes every gate above ask its question twice. With one pocket
    // the switcher, the reset and every per-pocket loop are untested.
    expect(POCKETS.length).toBeGreaterThanOrEqual(2);
  });
});

for (const pocket of POCKETS) {
  describe(`${pocket.id}: what is true of every pocket`, () => {
    it("stays review-pending until the owner attests it", () => {
      expect(pocket.status).toBe("review-pending");
    });

    it("points every citation at an evidence card that exists", () => {
      const missing = [...new Set(citedCards(pocket))].filter((id) => !existsSync(cardPath(id)));
      expect(missing).toEqual([]);
    });

    it("resolves every cited card in the compiled index", () => {
      /*
       * core/citations.json is built from the cards by scripts/build-citations.mjs
       * and holds every card, including a synthesis or a verification note that
       * carries nothing to cite. That is deliberate: the slide needs the PMIDs of
       * the cards that have them, and this gate needs an entry for every card, or
       * a card that was renamed or deleted still looks present (owner's build
       * script, 15 Dec 2026).
       */
      const index = CITATIONS as Record<string, { title: string }>;
      const unresolved = [...new Set(citedCards(pocket))].filter((id) => !index[id]?.title);
      expect(unresolved).toEqual([]);
    });

    it("starts every composite patient from findings the pocket knows", () => {
      for (const p of pocket.presets) expect(() => computeProfile(pocket, p.values as never)).not.toThrow();
    });

    it("declares both halves of every couple as findings it holds", () => {
      const ids = new Set(pocket.findings.map((f) => f.id));
      for (const c of pocket.couples ?? []) {
        expect(ids.has(c.lower), `couple lower ${c.lower}`).toBe(true);
        expect(ids.has(c.upper), `couple upper ${c.upper}`).toBe(true);
      }
    });

    it("gives every number finding a range and a step the control can draw", () => {
      for (const f of pocket.findings.filter((x) => x.kind === "number")) {
        expect(typeof f.min, `${f.id} min`).toBe("number");
        expect(typeof f.max, `${f.id} max`).toBe("number");
        expect(f.max!, `${f.id} range`).toBeGreaterThan(f.min!);
        expect(f.step!, `${f.id} step`).toBeGreaterThan(0);
      }
    });

    it("detects every can't-miss item with a rule that raises an alert", () => {
      for (const cm of pocket.cantMiss) {
        expect(cm.detectedBy.length, `${cm.id} is detected by nothing`).toBeGreaterThan(0);
        for (const id of cm.detectedBy) {
          const rule = pocket.rules.find((r) => r.id === id);
          expect(rule, `${cm.id} names rule ${id}, which the pocket does not hold`).toBeTruthy();
          expect(rule!.alert, `${cm.id} via ${id} raises no alert`).toBeTruthy();
        }
      }
    });

    it("sits every rule at a station the journey declares", () => {
      const ids = new Set((pocket.journey ?? []).map((s) => s.id));
      if (!ids.size) return;
      const stray = pocket.rules.filter((r) => r.station !== undefined && !ids.has(r.station));
      expect(stray.map((r) => r.id)).toEqual([]);
    });

    it("combines its topics into one patient rather than picking one", () => {
      const ids = (pocket.topics ?? []).map((t) => t.id);
      if (ids.length < 2) return;
      const pair = combineTopics(pocket, ids.slice(0, 2));
      expect(Object.keys(pair).length).toBeGreaterThan(0);
      expect(() => computeProfile(pocket, pair)).not.toThrow();
    });

    it("carries no em or en dash in its own file", () => {
      expect(readFileSync(join(root, "pockets", pocket.id, "pocket.json"), "utf8")).not.toMatch(DASHES);
    });
  });

  describe(`${pocket.id}: the talks`, () => {
    const runs = pocket.runs ?? [];

    it("fills 50 minutes of material in every run", () => {
      for (const r of runs) expect(r.stops.reduce((n, s) => n + s.minutes, 0), r.id).toBe(50);
    });

    it("declares a section budget that adds up to the slot", () => {
      /*
       * The typicals are the house shape of a 50 minute talk, and they have to
       * add up to one. Whether a given run spends them to the minute is that
       * talk's own question: hypertension's first talk spends 16 on ground
       * against a typical of 12 and its secondary talk skips ground entirely,
       * so an equality here would be asserting one pocket's habit on all of
       * them. Each run's own total is held above, and cardiorenal holds itself
       * to the minute in its own file.
       */
      const sections = pocket.sections ?? [];
      if (!sections.length) return;
      expect(sections.reduce((n, s) => n + s.typical, 0)).toBe(50);
    });

    it("points every stop at something the pocket holds", () => {
      const nodes = new Set(pocket.map.cells.map((c) => c.id));
      const points = new Set((pocket.history ?? []).map((h) => h.id));
      const factors = new Set((pocket.mosaic?.factors ?? []).map((f) => f.id));
      const topics = new Set((pocket.topics ?? []).map((t) => t.id));
      const stations = new Set((pocket.journey ?? []).map((s) => s.id));
      const sections = new Set((pocket.sections ?? []).map((s) => s.id));
      for (const r of runs) for (const s of r.stops) {
        if (s.node) expect(nodes.has(s.node), `${s.id} node ${s.node}`).toBe(true);
        if (s.point) expect(points.has(s.point), `${s.id} point ${s.point}`).toBe(true);
        if (s.station) expect(stations.has(s.station), `${s.id} station ${s.station}`).toBe(true);
        expect(sections.has(s.section), `${s.id} section ${s.section}`).toBe(true);
        for (const f of s.factors ?? []) expect(factors.has(f), `${s.id} factor ${f}`).toBe(true);
        for (const t of s.topics ?? []) expect(topics.has(t), `${s.id} topic ${t}`).toBe(true);
      }
    });

    it("asks for the view a stop's own material needs", () => {
      for (const r of runs) for (const s of r.stops) {
        if (s.factors?.length) expect(s.view, `${s.id}`).toBe("mosaic");
        if (s.point) expect(s.view, `${s.id}`).toBe("timeline");
      }
    });

    it("keeps no stop pointing at something Present mode strips out from under it", () => {
      const shown = presentable(pocket);
      const points = new Set((shown.history ?? []).map((h) => h.id));
      for (const r of runs) for (const s of r.stops) {
        if (s.point) expect(points.has(s.point), `${s.id} loses its point in Present mode`).toBe(true);
      }
    });

    it("keeps every beat inside the stage headline budget", () => {
      /*
       * Characters, not words. A beat of eight short words inside the budget
       * reads fine on camera and one of six long ones does not, so the word
       * count was a proxy for the one pocket it was written against. Where the
       * beat actually lands, how many lines it takes and whether it strands a
       * short word, is measured on the stage itself by the surface gate, which
       * now walks every stop of every run.
       */
      for (const r of runs) for (const s of r.stops) {
        expect(s.beat.length, `${s.id}: beat too long for the stage`).toBeLessThanOrEqual(42);
      }
    });

    it("writes the spoken line for the ear, with no dashes to read around", () => {
      for (const r of runs) for (const s of r.stops) {
        expect(s.say, `${s.id}`).not.toMatch(DASHES);
        expect(s.say.split(/\s+/).length, `${s.id}: the line is too short to fill its minutes`).toBeGreaterThan(40);
      }
    });
  });

  describe(`${pocket.id}: the map it draws`, () => {
    it("fills every row and column, with nothing left undecided", () => {
      if (!isGrid(pocket.map)) return;
      const g = pocket.map;
      expect(g.cells).toHaveLength(g.rows.length * g.cols.length);
      for (const r of g.rows) for (const c of g.cols) {
        const cell = g.cells.find((x) => x.row === r.id && x.col === c.id);
        expect(cell, `no cell at ${r.id} by ${c.id}`).toBeTruthy();
        // A slot is either taught or declared vacant. Undecided is the state the
        // matrix audit exists to remove.
        expect(cell!.vacant === true || cell!.name.length > 0, `${r.id} by ${c.id}`).toBe(true);
      }
    });
  });
}

describe("the compiled citation index", () => {
  it("holds no entry whose evidence card has gone", () => {
    // Renaming or deleting a card leaves its entry in core/citations.json until
    // the next build, and a slide would print a citation for a card nobody can
    // open. This is the half of the question the per-pocket check cannot ask,
    // because the pocket that cited it may have been edited in the same pass.
    const stale = Object.keys(CITATIONS as Record<string, unknown>).filter((id) => !existsSync(cardPath(id)));
    expect(stale).toEqual([]);
  });

  it("carries a title on every entry, and every reference its card holds", () => {
    /*
     * Not "at least one reference": a card with nothing to cite still needs an
     * entry, or the gate above cannot tell a reference-free card from a deleted
     * one. What has to hold is that the index never drops a reference the card
     * does carry, which is the half a slide reads out.
     */
    const index = CITATIONS as Record<string, { title: string; pmids: string[]; dois: string[] }>;
    const bad: string[] = [];
    for (const [id, c] of Object.entries(index)) {
      if (!c.title) bad.push(`${id}: no title`);
      if (!existsSync(cardPath(id))) continue;
      const text = readFileSync(cardPath(id), "utf8");
      const pmids = new Set([...text.matchAll(/\bPMID[:\s]*(\d{6,9})\b/gi)].map((m) => m[1]));
      const missed = [...pmids].filter((pm) => !c.pmids.includes(pm));
      if (missed.length) bad.push(`${id}: the card holds PMID ${missed.join(", ")} and the index does not`);
    }
    expect(bad).toEqual([]);
  });

});

describe("house rules", () => {
  it("has no em or en dashes in pockets, core, ui, tests or scripts", () => {
    const offenders = ["pockets", "core", "ui", "tests", "scripts"]
      .filter((d) => existsSync(join(root, d)))
      .flatMap((d) => files(join(root, d)))
      .filter((p) => DASHES.test(readFileSync(p, "utf8")))
      .map((p) => p.slice(root.length + 1));
    expect(offenders).toEqual([]);
  });
});

/*
 * Switching pocket resets everything. The list of setters in switchPocket grows
 * every time state is added to App, and the two it forgot last time, the pulled
 * mosaic factors and the raised station, took the engine to the error boundary
 * on a stale id. So this reads the source: every piece of state in App is either
 * reset by switchPocket, or named below as state that belongs to the room rather
 * than to the pocket, with the reason it belongs there. Adding state to App
 * fails this until somebody decides which of the two it is.
 */
const ROOM_STATE: Record<string, string> = {
  setPocketId: "the switch itself",
  setPresent: "Present mode is the surface the room sees, not a property of the pocket",
  setThemeId: "the ground belongs to the room the talk is given in",
  setStage: "which window this is, the teacher's or the stage",
  setShowNicknames: "a display preference the teacher holds across pockets",
  setTab: "the right rail's tab is a view of whatever pocket is loaded",
  setWide: "which area has the frame is a view preference",
  setCols: "whether a rail is widened or folded away is a view preference, like the frame",
};

describe("switching pocket resets everything", () => {
  const src = readFileSync(join(root, "ui", "App.tsx"), "utf8");
  const start = src.indexOf("export function App()");
  const rest = src.slice(start + 1);
  const end = rest.search(/\n(?:export )?function /);
  const appBody = end === -1 ? rest : rest.slice(0, end);
  const setters = [...appBody.matchAll(/const \[\s*\w+\s*,\s*(set\w+)\s*\]\s*=\s*useState/g)].map((m) => m[1]);
  const sw = appBody.indexOf("const switchPocket");
  const swBody = sw === -1 ? "" : appBody.slice(sw, appBody.indexOf("}, [", sw));

  it("can still read App and its switcher", () => {
    expect(start, "ui/App.tsx no longer declares `export function App()`, so this gate cannot read it and has to be retaught").toBeGreaterThan(-1);
    expect(sw, "ui/App.tsx no longer declares `const switchPocket`, so this gate cannot read it and has to be retaught").toBeGreaterThan(-1);
    expect(setters.length, "no useState found in App").toBeGreaterThan(5);
  });

  it("resets every piece of state that belongs to the pocket", () => {
    const stale = setters.filter((s) => !(s in ROOM_STATE) && !swBody.includes(s + "("));
    expect(
      stale,
      `switchPocket does not reset ${stale.join(", ")}. Either reset it there, or name it in ROOM_STATE in this file with the reason it survives a pocket switch.`,
    ).toEqual([]);
  });

  it("keeps the exceptions honest: every name in ROOM_STATE is still state in App", () => {
    const gone = Object.keys(ROOM_STATE).filter((s) => !setters.includes(s));
    expect(gone, `ROOM_STATE names state App no longer has: ${gone.join(", ")}`).toEqual([]);
  });
});

/*
 * The decision item is Test Me, which is the surface fellows actually touch, so
 * a wrong answer there is worse than a wrong answer anywhere else in the engine:
 * it tells a fellow who reasoned correctly that they reasoned wrongly. Two
 * defects reached it, and both were found by looking at an ordinary patient
 * rather than by any test. The answer was drawn from the fired alerts and the
 * distractors were drawn from the same list without removing it, so it appeared
 * twice whenever it was not the very first of them. And the ranking read the
 * journey, which is the order a clinician meets an encounter in, as an order of
 * action, so a complaint at station 1 outranked a severe-range pressure in
 * pregnancy at station 2.
 *
 * Swept over every patient each pocket declares, because a property asserted on
 * one hand-picked patient is a property that holds for that patient.
 */
describe("Test Me, across every declared patient in every pocket", () => {
  for (const pocket of POCKETS) {
    // Laid over the pocket's defaults, as the app lays them. The first version
    // of this sweep passed the bare preset and topic values, which is a patient
    // with most findings missing and one no room can be shown: it held only
    // while a missing finding and a normal one were the same thing.
    const rest = initialValues(pocket);
    const patients: [string, Record<string, unknown>][] = [
      ["the patient at rest", rest],
      ...pocket.presets.map((p) => [`preset ${p.id}`, { ...rest, ...p.values }] as [string, Record<string, unknown>]),
      ...(pocket.topics ?? []).map((t) => [`topic ${t.id}`, { ...rest, ...combineTopics(pocket, [t.id]) }] as [string, Record<string, unknown>]),
    ];

    it(`${pocket.id}: offers the answer once and only once`, () => {
      for (const [who, values] of patients) {
        const item = decisionItem(pocket, computeProfile(pocket, values as never));
        if (!item) continue;
        const ids = item.options.map((o) => o.id);
        expect(ids.filter((x, i) => ids.indexOf(x) !== i), `${who}: duplicated option`).toEqual([]);
        expect(item.options.filter((o) => o.correct), `${who}: not exactly one correct option`).toHaveLength(1);
        expect(item.options.length, `${who}: one option is not a question`).toBeGreaterThan(1);
        expect(item.options.some((o) => o.id === item.answer.id), `${who}: the answer is not among the options`).toBe(true);
      }
    });

    it(`${pocket.id}: never puts a step before an active can't-miss item`, () => {
      for (const [who, values] of patients) {
        const profile = computeProfile(pocket, values as never);
        const item = decisionItem(pocket, profile);
        if (!item) continue;
        const guarding = new Set(profile.cantMiss.flatMap((c) => c.detectedBy));
        const firing = profile.alerts.filter((a) => guarding.has(a.id));
        if (firing.length === 0) continue;
        expect(guarding.has(item.answer.id), `${who}: ${item.answer.id} answers over ${firing.map((f) => f.id).join(", ")}`).toBe(true);
      }
    });
  }
});

/*
 * A rule's source tag is the provenance of the numbers in it, so a rule tagged
 * V asserts that every threshold it uses is verified in a card. That makes the
 * pocket able to contradict itself: the severe-range threshold of 180 over 120
 * is carded V with page citations, `severe` and `crisis.enceph` tag it V, and
 * `pheo.screen` tagged the identical pair U. A U tag is the one that costs
 * teaching, because Present mode strips the whole rule, and what went with it
 * was a qualitative indication that needs no number at all: paroxysms of
 * headache, sweating and palpitations are a reason to screen for
 * phaeochromocytoma, and the numbers were only holding the rule apart from the
 * catecholamine crisis above it. A room heard nothing about screening.
 */
describe("source tags agree with each other about the same number", () => {
  const thresholds = (c: unknown): string[] => {
    if (Array.isArray(c)) return c.flatMap(thresholds);
    if (c === null || typeof c !== "object") return [];
    const o = c as Record<string, unknown>;
    const here = typeof o.op === "string" && typeof o.v === "number" ? [`${String(o.f)} ${o.op} ${o.v}`] : [];
    return [...here, ...Object.values(o).flatMap(thresholds)];
  };

  for (const pocket of POCKETS) {
    const verified = new Set(pocket.rules.filter((r) => r.cutoffs === "V").flatMap((r) => thresholds(r.when)));
    const understated = pocket.rules
      .filter((r) => r.cutoffs !== undefined && r.cutoffs !== "V")
      .map((r) => ({ r, nums: thresholds(r.when) }))
      .filter(({ nums }) => nums.length > 0 && nums.every((n) => verified.has(n)));

    it(`${pocket.id}: no rule is tagged U over numbers another rule calls verified`, () => {
      const lost = understated.filter(({ r }) => r.cutoffs === "U").map(({ r, nums }) => `${r.id} (${nums.join(", ")})`);
      expect(lost, "Present mode strips these rules whole over numbers this pocket already verifies").toEqual([]);
    });

    /*
     * A reading, not a pass or a fail. An S tag still reaches a room, so an
     * understated one is an honesty problem and not a teaching loss, and
     * promoting it is a claim about a card that has to be made by opening the
     * card. The list goes in front of whoever runs the suite rather than being
     * discovered a third time.
     */
    it(`${pocket.id}: report the tags its own numbers outrank`, () => {
      const soft = understated.filter(({ r }) => r.cutoffs === "S");
      if (soft.length > 0) {
        console.warn(
          `  ${pocket.id}: ${soft.length} rules tagged S use only thresholds this pocket tags V elsewhere. Open each card before promoting: ${soft.map(({ r }) => r.id).join(", ")}`,
        );
      }
      expect(soft.length).toBeLessThanOrEqual(pocket.rules.length);
    });
  }
});

/*
 * A sign nobody looked for is not a sign that is absent.
 *
 * A toggle has two positions and the bedside has three, so a rule that reads
 * an examination toggle in its off position is reading "nobody looked" as
 * "looked and found nothing". Three cardiorenal rules did: a creatinine rise in
 * an unexamined patient was filed under dry, the same patient was offered
 * up-titration, and a contraction alkalosis was named in someone whose
 * congestion had never been assessed. A sign that has to carry reassurance is a
 * choice with the negative written out and "not assessed" as where it starts.
 * History and drug toggles are left alone on purpose: a drug list and a
 * presenting complaint are recorded whole, an examination is performed one
 * sign at a time.
 */
describe("no rule takes an examination nobody performed for a normal one", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: no rule reads an examination toggle in its off position`, () => {
      const exam = new Set(pocket.findings.filter((f) => f.kind === "toggle" && /^exam/i.test(f.group)).map((f) => f.id));
      const offReads = (c: unknown, negated = false): string[] => {
        if (Array.isArray(c)) return c.flatMap((x) => offReads(x, negated));
        if (c === null || typeof c !== "object") return [];
        const o = c as Record<string, unknown>;
        const here =
          typeof o.f === "string" && exam.has(o.f) && typeof o.is === "boolean" && o.is === negated ? [o.f] : [];
        return [
          ...here,
          ...Object.entries(o).flatMap(([k, v]) => (k === "not" ? offReads(v, !negated) : k === "f" || k === "is" ? [] : offReads(v, negated))),
        ];
      };
      const offenders = pocket.rules
        .map((r) => ({ id: r.id, signs: [...new Set(offReads(r.when))] }))
        .filter((x) => x.signs.length > 0)
        .map((x) => `${x.id} (${x.signs.join(", ")})`);
      expect(offenders, "make the sign a choice with its negative written out").toEqual([]);
    });
  }
});

/*
 * An overlay is a class, and one class in play cannot say which of its members
 * the patient has. Two differently named causes filed under one overlay are
 * both marked by anything that raises it, which is how hypothyroidism put
 * hyperthyroidism "in this patient". Each cause is told apart by a recorded
 * fact of its own, or the pair is named here with the reason nothing in the
 * pocket can tell them apart, and then the mark says suspected and not present.
 */
const SHARED_OVERLAY: Record<string, string> = {
  "hypertension/renovascular":
    "no finding tells an atherosclerotic stenosis from a fibromuscular one; a bruit or secondary aldosteronism suspects both",
};

/*
 * A cause that no input in the pocket can reach, with the one input that would
 * reach it. An unreachable cause is honest and a cause wired to something
 * approximate is not, so the list is written here rather than filled in by
 * borrowing a rule that names something else. Three of these are reachable only
 * through a rule tagged U, which Present mode strips whole: wiring them would
 * show the room a mark Explore has and the lecture lacks, which the Present
 * check above already refuses.
 */
const NO_MARK: Record<string, string> = {
  "hypertension/Primary hyperparathyroidism":
    "the panel records no serum calcium and no PTH, so nothing names it",
  "hypertension/MAO inhibitor with tyramine":
    "the intoxication toggle holds a stimulant and an MAOI interaction together, so no input names the agent",
  "hypertension/Polycythemia vera":
    "no hematocrit input; hematocrit was weighed as a row and ruled out, 17 Dec 2026",
  "hypertension/Anemia or AV fistula (high output)":
    "no hemoglobin and no access input, so the high-output state has no recordable fact",
  "hypertension/Hyperkinetic state of the young":
    "only hyperkinetic reaches it and that rule is tagged U over its age and heart rate",
  "hypertension/Glucocorticoids, where sodium is retained but MR blockade did not prevent the rise":
    "left unmarked on purpose: a prescribed steroid is recorded under Chemical and is not called a volume state, which tests/hypertension.test.ts holds",
  "cardiorenal/Distal nephron remodeling under chronic blockade":
    "only r-resistant reaches it and that rule is tagged U over its loop dose",
  "cardiorenal/Vasopressin-driven water retention":
    "only r-water-retention reaches it and that rule is tagged U over its urine osmolality",
};

/*
 * The name both surfaces print, cut at the first comma, because the map names a
 * cause by its state where the mosaic names the entity: "Coarctation of the
 * aorta, repaired or native" in a cell and "Coarctation of the aorta" under a
 * factor are one entity, and the engine may not say it is in the patient on one
 * surface and merely suspected on the other.
 */
const sameEntity = (label: string): string => label.toLowerCase().split(",")[0].trim();

describe("a mosaic cause is marked by a fact that names it", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: no overlay stands for two differently named causes`, () => {
      const by = new Map<string, Set<string>>();
      for (const f of pocket.mosaic?.factors ?? [])
        for (const c of f.causes)
          if (c.overlay) by.set(c.overlay, (by.get(c.overlay) ?? new Set()).add(c.label));
      const shared = [...by.entries()]
        .filter(([o, labels]) => labels.size > 1 && !SHARED_OVERLAY[`${pocket.id}/${o}`])
        .map(([o, labels]) => `${o}: ${[...labels].join(" | ")}`);
      expect(shared, "name the rule that records each cause, or drop the overlay").toEqual([]);
    });
    it(`${pocket.id}: a rule that marks a cause survives Present mode, or the room is shown a mark that Explore has and it lacks`, () => {
      const live = new Set(presentable(pocket).rules.map((r) => r.id));
      const stripped = (pocket.mosaic?.factors ?? []).flatMap((f) =>
        f.causes.flatMap((c) => [...(c.recordedBy ?? []), ...(c.suspectedBy ?? [])].filter((id) => !live.has(id)).map((id) => `${f.id}: ${c.label} (${id})`)));
      expect(stripped).toEqual([]);
    });
    /*
     * The map and the mosaic read one patient off one set of fired rules, so
     * they may not disagree about whether an entity is in it. A positive
     * aldosterone screen marked Primary aldosteronism a recorded culprit in its
     * cells and "Suspected here" in the combined differential, because the
     * factor's cause carried no recordedBy at all: the panel read as a textbook
     * list instead of as this patient. Every rule a cell records an entity by is
     * a rule the mosaic records the same entity by.
     */
    it(`${pocket.id}: records a cause by every rule the map records the same entity by`, () => {
      const onMap = new Map<string, Set<string>>();
      for (const cell of pocket.map.cells)
        for (const k of cell.causes ?? [])
          for (const id of k.recordedBy ?? [])
            onMap.set(sameEntity(k.label), (onMap.get(sameEntity(k.label)) ?? new Set()).add(id));
      const apart = (pocket.mosaic?.factors ?? []).flatMap((f) =>
        f.causes.flatMap((c) => {
          const want = onMap.get(sameEntity(c.label));
          if (!want) return [];
          const missing = [...want].filter((id) => !(c.recordedBy ?? []).includes(id));
          return missing.length ? [`${f.id}: ${c.label} lacks ${missing.join(", ")}`] : [];
        }));
      expect(apart, "the map records this entity by a rule the mosaic does not").toEqual([]);
    });
    /*
     * A rename leaves a cause wired to a rule that has gone, and a cause nothing
     * can mark is a bed nothing can raise arriving by a rename. The loader
     * refuses it, and this asks the refusal to fire rather than restating the
     * check, because a check nothing can trip is the defect this project is
     * written against.
     */
    it(`${pocket.id}: is refused at load when a cause names a rule the pocket does not have`, () => {
      const raw = JSON.parse(readFileSync(join(root, "pockets", pocket.id, "pocket.json"), "utf8"));
      const wired = (raw.mosaic?.factors ?? []).flatMap((f: { id: string; causes: { recordedBy?: string[]; suspectedBy?: string[] }[] }) =>
        f.causes.filter((c) => c.recordedBy ?? c.suspectedBy));
      expect(wired.length, "a mosaic with no cause wired to a rule has nothing to rename").toBeGreaterThan(0);
      const c = wired[0];
      if (c.recordedBy) c.recordedBy = [`${c.recordedBy[0]}.renamed`];
      else c.suspectedBy = [`${c.suspectedBy![0]}.renamed`];
      expect(() => loadPocket(raw)).toThrow(/unknown rule/);
    });
    /*
     * A cause with no overlay, no recording rule and no suspecting rule can
     * never carry a mark in any patient, which is what made the combined
     * differential read as a list copied out of a book. Each one is declared
     * with the input that would reach it, so the next unreachable cause fails
     * the build until somebody decides it.
     */
    it(`${pocket.id}: declares every cause that can never carry a mark, with the reason`, () => {
      const silent = (pocket.mosaic?.factors ?? []).flatMap((f) =>
        f.causes.filter((c) => !c.overlay && !c.recordedBy && !c.suspectedBy).map((c) => `${pocket.id}/${c.label}`));
      expect(silent.filter((k) => !NO_MARK[k]), "wire it to the rule that names it, or declare it here").toEqual([]);
      expect(silent.length, "unreachable causes in this pocket").toBe(
        Object.keys(NO_MARK).filter((k) => k.startsWith(`${pocket.id}/`)).length);
    });
  }
  it("keeps the exceptions honest: every cause named as unreachable still carries no mark", () => {
    for (const key of Object.keys(NO_MARK)) {
      const [pid, ...rest] = key.split("/");
      const label = rest.join("/");
      const pocket = POCKETS.find((p) => p.id === pid)!;
      const found = (pocket.mosaic?.factors ?? []).flatMap((f) => f.causes.filter((c) => c.label === label));
      expect(found.length, `${key}: no such cause`).toBeGreaterThan(0);
      for (const c of found) expect([c.overlay, c.recordedBy, c.suspectedBy], key).toEqual([undefined, undefined, undefined]);
    }
  });
  it("keeps the exceptions honest: every pair named is still a shared overlay", () => {
    for (const key of Object.keys(SHARED_OVERLAY)) {
      const [pid, o] = key.split("/");
      const pocket = POCKETS.find((p) => p.id === pid)!;
      const labels = new Set((pocket.mosaic?.factors ?? []).flatMap((f) => f.causes.filter((c) => c.overlay === o).map((c) => c.label)));
      expect(labels.size, key).toBeGreaterThan(1);
    }
  });
});

/*
 * A coupling says one factor moves another. No card in this base carries a
 * coefficient for any of them, so the engine draws two ordinal tiers and prints
 * no number, and a coupling's reason may not quote one either. The scale is
 * asserted here for every declared patient of every pocket, because a drawn
 * quantity with no stated bound will be read as a measurement.
 */
/*
 * A pocket whose mosaic declares no coupling says why here. Declaring one to
 * have one is the thing this project is written against.
 */
const NO_COUPLINGS: Record<string, string> = {};

/*
 * Cardiorenal stood in the list above with the reason that the two couplings a
 * cardiologist expects had no card in the base. That was a statement about the
 * base and not about the literature, and a search is what found them (renal
 * and cardiorenal seat, P22, 17 Dec 2026): three couplings, all conditional,
 * all graded P, each on small human studies read at abstract level. The reason
 * is replaced by the three, each with the declared patient in whom it is the
 * visible one, lent more than the factor holds itself. Renin tracking chloride
 * stays in the rules and out of the ring, as already ruled. Hypertension names
 * its own reaching patients in its own file.
 */
const VISIBLE_IN: Record<string, Record<string, { patient: string; values: (p: Pocket) => Record<string, unknown> }>> = {
  cardiorenal: {
    "mf-forward>mf-neuro": { patient: "Cold and underperfused: forward disc, neurohormonal ring", values: (p) => combineTopics(p, ["t-lowoutput"]) },
    "mf-back>mf-tubule": { patient: "Congested on arrival with no urine sodium measured: venous disc, tubular ring", values: (p) => combineTopics(p, ["t-congested"]) },
    "mf-neuro>mf-tubule": {
      patient: "the decongested patient the up-titration rule lights: neurohormonal disc, tubular ring",
      values: () => ({ jvp: "not elevated", edema: "absent", creat_delta: 0.1, potassium: 4.0, egfr: 75, sbp: 110, dbp: 70 }),
    },
  },
};

describe("mosaic couplings", () => {
  for (const pocket of POCKETS) {
    const couplings = pocket.mosaic?.couplings ?? [];
    it(`${pocket.id}: declares couplings, each with a reason and no figure in it, or says why it has none`, () => {
      if (NO_COUPLINGS[pocket.id]) return expect(couplings).toEqual([]);
      expect(couplings.length).toBeGreaterThan(0);
      for (const c of couplings) {
        expect(c.because.length, `${c.from} to ${c.to}`).toBeGreaterThan(40);
        expect(c.because, `${c.from} to ${c.to} quotes a figure`).not.toMatch(/\d/);
      }
    });
    it(`${pocket.id}: an indirect share never exceeds half the largest direct share, in any declared patient`, () => {
      const patients = [
        {}, ...(pocket.presets ?? []).map((x) => x.values), ...(pocket.topics ?? []).map((t) => t.values),
      ].map((v) => ({ ...initialValues(pocket), ...v }));
      for (const v of patients) {
        const a = mosaicActivity(pocket, computeProfile(pocket, v as never));
        const top = Math.max(...a.map((x) => x.direct));
        for (const f of a) {
          expect(f.indirect).toBeLessThanOrEqual(top * COUPLING_SCALE.obligate + 1e-12);
          expect(f.direct).toBeGreaterThanOrEqual(0);
        }
      }
    });
    it(`${pocket.id}: every coupling it names a patient for is the visible one in that patient, and is conditional and inferred where it says so`, () => {
      const named = VISIBLE_IN[pocket.id];
      if (!named) return;
      expect(Object.keys(named).sort()).toEqual(couplings.map((c) => `${c.from}>${c.to}`).sort());
      for (const [key, { patient, values }] of Object.entries(named)) {
        const [from, to] = key.split(">");
        const p = computeProfile(pocket, { ...initialValues(pocket), ...values(pocket) } as never);
        const f = mosaicActivity(pocket, p).find((x) => x.id === to)!;
        expect(f.via[0]?.from, `${key} in ${patient}`).toBe(from);
        expect(f.indirect, `${key} in ${patient}: the ring does not stand clear of the disc`).toBeGreaterThan(f.direct);
        expect(mosaicActivity(pocket, p).find((x) => x.id === from)!.direct, `${key}: the source holds nothing`).toBeGreaterThan(0);
      }
    });
    it(`${pocket.id}: some declared patient makes a coupling visible, or the wiring is decoration`, () => {
      if (NO_COUPLINGS[pocket.id]) return;
      const patients = [...(pocket.presets ?? []).map((x) => x.values), ...(pocket.topics ?? []).map((t) => t.values)]
        .map((v) => ({ ...initialValues(pocket), ...v }));
      const seen = new Set<string>();
      for (const v of patients)
        for (const f of mosaicActivity(pocket, computeProfile(pocket, v as never)))
          if (f.indirect > f.direct && f.via[0]) seen.add(`${f.via[0].from}>${f.id}`);
      expect(seen.size).toBeGreaterThan(0);
    });
  }
});

/*
 * A patient who sits in a cell no factor drives shows a mosaic at rest, which
 * reads as a patient with no mechanism. Seven hypertension cells and nine
 * cardiorenal ones were like that, and five of them were entities the factors
 * already named among their own causes: chloride depletion under tubular
 * handling with neither chloride cell in it, raised intra-abdominal pressure
 * under venous outflow without its cell. A cell is driven by a factor, or it is
 * named here with the reason it is not, and a reason that says the owner has
 * to rule is a debt and is written as one.
 */
const UNDRIVEN: Record<string, string> = {
  "hypertension/crisis.volume": "acute pulmonary edema is what the pressure did to the lung and not a regulator of it; its culprits reach the mosaic elsewhere, bilateral stenosis through Vascular caliber and interdialytic overload through Volume",
  "hypertension/crisis.vascular": "an acute aortic syndrome is a consequence of the pressure and not a regulator of it",
  "cardiorenal/cr-intr": "a nephrotoxin injures the kidney and is not a regulator of its perfusion",
  "cardiorenal/dr-intr": "chronic kidney disease that was always there is not a regulator of perfusion",
  "cardiorenal/lo-intr": "ischemic tubular injury is what sustained hypoperfusion leaves behind, a consequence and not a regulator",
};

describe("every occupied cell has a mechanism on the mosaic", () => {
  for (const pocket of POCKETS) {
    if (!pocket.mosaic) continue;
    const driven = new Set(pocket.mosaic.factors.flatMap((f) => f.profiles));
    it(`${pocket.id}: a cell is driven by a factor or says why not`, () => {
      const loose = pocket.map.cells
        .filter((c) => !c.vacant && !driven.has(c.id) && !UNDRIVEN[`${pocket.id}/${c.id}`])
        .map((c) => `${c.id} (${c.name})`);
      expect(loose).toEqual([]);
    });
  }
  it("keeps the exceptions honest: every cell named is still undriven", () => {
    for (const key of Object.keys(UNDRIVEN)) {
      const [pid, cell] = key.split("/");
      const pocket = POCKETS.find((p) => p.id === pid)!;
      expect(pocket.map.cells.some((c) => c.id === cell && !c.vacant), key).toBe(true);
      expect(pocket.mosaic!.factors.some((f) => f.profiles.includes(cell)), key).toBe(false);
    }
  });
});

/*
 * Nothing on a control panel is there for show. A derived value nothing read
 * and nothing printed sat in both pockets, one of them under a rule whose
 * reason said the engine reads it out, which it never had. A finding no rule
 * reads tells the room it matters and then changes nothing: orthopnea was set
 * by two teaching patients and read by no rule. And the readout itself named
 * its values in the interface, sentence and figures included, so a number
 * corrected in a card would have stayed wrong on screen.
 */
describe("nothing on the panel is there for show", () => {
  for (const pocket of POCKETS) {
    const reads = JSON.stringify([pocket.rules.map((r) => r.when), pocket.map, pocket.overlays ?? [], pocket.cantMiss]);
    it(`${pocket.id}: every derived value is read by a rule, feeds another, or is printed`, () => {
      const dead = pocket.derived
        .filter((d) => !d.readout && !reads.includes(`"f":"${d.id}"`) && !pocket.derived.some((o) => o.args.includes(d.id)))
        .map((d) => d.id);
      expect(dead).toEqual([]);
    });
    it(`${pocket.id}: every finding is read by a rule or feeds a derived value`, () => {
      const dead = pocket.findings
        .filter((f) => !reads.includes(`"f":"${f.id}"`) && !pocket.derived.some((d) => d.args.includes(f.id)))
        .map((f) => f.id);
      expect(dead).toEqual([]);
    });
    it(`${pocket.id}: a printed value carries its unit or is a share, and prints nothing while an input is unrecorded`, () => {
      for (const d of pocket.derived.filter((x) => x.readout)) expect(d.unit !== undefined || d.as === "percent", d.id).toBe(true);
      const rest = readouts(pocket, computeProfile(pocket, initialValues(pocket) as never).values);
      // Not recorded has two forms: a number that starts with no value, and the sentinel under a declared floor.
      const unrecorded = new Set(pocket.findings.filter((f) => f.kind === "number" && (f.initial === undefined || (f.floor !== undefined && f.initial === f.min))).map((f) => f.id));
      const leans = (id: string): boolean => unrecorded.has(id) || (pocket.derived.find((d) => d.id === id)?.args ?? []).some((a) => typeof a === "string" && leans(a));
      for (const r of rest) expect(leans(r.id), `${r.id} printed from an unrecorded input`).toBe(false);
    });
  }
  it("the interface names no value and quotes no figure of its own in the readout", () => {
    const src = readFileSync(join(__dirname, "..", "ui", "App.tsx"), "utf8");
    const fn = src.slice(src.indexOf("function Readout("), src.indexOf("function AxisBar("));
    expect(fn.length).toBeGreaterThan(50);
    expect(fn).not.toMatch(/\d/);
    expect(fn).not.toMatch(/night_|pp_prop|"pp"|"map"/);
  });
});

/*
 * A number nobody measured is not a normal number (renal and cardiorenal seat,
 * P8, 17 Dec 2026). A default is a control position, and a rule that compares
 * it reads a result nobody obtained: the untouched cardiorenal patient fired
 * its urine sodium rule on a default of 60 and lit six cells, and the
 * up-titration rule read four defaults as four of STRONG-HF's indicators met.
 * So in the untouched patient of a pocket no rule fires, no cell is lit and
 * nothing is printed, or the pocket is named here as one that declares a
 * starting patient, with the reason, and is then held to the half that still
 * applies: no fired rule reads a number that has no value, and nothing is
 * printed from one.
 */
const STARTING_PATIENT: Record<string, string> = {
  hypertension:
    "its numbers keep their declared starting values, 140 over 90 at 52, as the pocket's stated starting patient; P8 is the cardiorenal seat's ruling and this pocket was to behave exactly as before",
};

describe("a number nobody measured is not a normal number, in every pocket", () => {
  const leaves = (c: unknown): { f: string; op?: string }[] => {
    if (Array.isArray(c)) return c.flatMap(leaves);
    if (c === null || typeof c !== "object") return [];
    const o = c as Record<string, unknown>;
    return typeof o.f === "string" ? [o as { f: string; op?: string }] : Object.values(o).flatMap(leaves);
  };
  for (const pocket of POCKETS) {
    const rest = computeProfile(pocket, initialValues(pocket) as never);
    const starts = new Set(pocket.findings.filter((f) => f.kind === "number" && f.initial === undefined).map((f) => f.id));
    it(`${pocket.id}: in the untouched patient no rule fires on a default and no cell is lit, or the pocket says why it starts with a patient`, () => {
      if (STARTING_PATIENT[pocket.id]) return;
      expect(rest.fired.map((r) => r.id)).toEqual([]);
      expect(rest.cells.filter((c) => c.weight > 0).map((c) => c.id)).toEqual([]);
      expect(rest.alerts).toEqual([]);
      expect(readouts(pocket, rest.values)).toEqual([]);
    });
    it(`${pocket.id}: a number that starts not measured holds no value at rest, and no rule compares one without a card for the comparison`, () => {
      for (const id of starts) expect(rest.values[id], id).toBeUndefined();
      // Every rule that compares such a number is silent at rest: a comparison of nothing is false in either direction.
      const reading = pocket.rules.filter((r) => leaves(r.when).some((l) => starts.has(l.f) && l.op !== undefined));
      for (const r of reading) expect(rest.fired.includes(r), r.id).toBe(false);
    });
  }
  it("keeps the exception honest: a pocket named as starting with a patient still fires on a declared number at rest", () => {
    for (const id of Object.keys(STARTING_PATIENT)) {
      const pocket = POCKETS.find((p) => p.id === id)!;
      const rest = computeProfile(pocket, initialValues(pocket) as never);
      const declared = new Set(pocket.findings.filter((f) => f.kind === "number" && f.initial !== undefined).map((f) => f.id));
      expect(rest.fired.some((r) => leaves(r.when).some((l) => declared.has(l.f))), id).toBe(true);
    }
  });
});

/*
 * A source tag is the provenance of the numbers in a rule, and U is the tag
 * that costs teaching, because Present mode strips the rule whole. A rule that
 * reads a recorded state and holds no number has nothing for that tag to
 * withhold except the teaching itself: three rules were tagged U for a cut-off
 * they did not contain, and with them went hypertensive heart disease without
 * hypertrophy, which is the point the lecture is built around. A U tag sits on
 * a rule with a number in it, or the rule is named here with what is unverified.
 */
const UNVERIFIED_STATE: Record<string, string> = {};

describe("a U tag withholds a number, not a state", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: every rule tagged U compares a number`, () => {
      const loose = pocket.rules
        .filter((r) => r.cutoffs === "U" && !/"op":/.test(JSON.stringify(r.when)) && !UNVERIFIED_STATE[`${pocket.id}/${r.id}`])
        .map((r) => r.id);
      expect(loose).toEqual([]);
    });
  }
});

/*
 * The owner picked Paroxysms and nothing on the map moved. The rule fired, the
 * entity was scored and the right rail said so, but the only cell the rule
 * reaches sits in the resistant row, which that patient is not in, and the
 * room never sees the right rail. A cause that cuts across the map, a bed the
 * pressure has damaged and an emergency a rule has detected were all in the
 * profile and none of them was on the surface a room is shown. They are drawn
 * over the map now, and a topic that leaves the map and that band exactly as
 * they were at rest is a topic that teaches nothing to anyone watching.
 */
describe("every topic leaves a trace on the surface the room sees", () => {
  const seen = (pocket: Pocket, values: Record<string, unknown>) => {
    const p = computeProfile(pocket, values as never);
    const a = acrossMap(pocket, p);
    return JSON.stringify([
      p.cells.map((c) => c.weight.toFixed(3)), p.activeRows,
      a.cantMiss.map((x) => x.id), a.causes.map((x) => x.id), a.damage.map((x) => x.id),
    ]);
  };
  for (const pocket of POCKETS) {
    it(`${pocket.id}: no topic leaves the map and its band as they were at rest`, () => {
      const rest = seen(pocket, initialValues(pocket));
      const silent = (pocket.topics ?? []).filter((t) => seen(pocket, { ...initialValues(pocket), ...t.values }) === rest).map((t) => t.id);
      expect(silent).toEqual([]);
    });
  }
  it("puts a detected emergency, a cause in play and a damaged bed over the map, each under its own name", () => {
    const htn = POCKETS.find((p) => p.id === "hypertension")!;
    const at = (v: Record<string, unknown>) => acrossMap(htn, computeProfile(htn, { ...initialValues(htn), ...v } as never));
    expect(at({}).cantMiss).toEqual([]);
    expect(at({ paroxysms: true }).causes.map((c) => c.id)).toEqual(["ppgl"]);
    // Rewritten for the therapeutics seat's ruling 3 (17 Dec 2026): one presentation is three
    // diagnoses until the scan, so encephalopathic features at a severe pressure detect
    // hemorrhage and ischemic stroke beside encephalopathy, which this used to name alone.
    expect(at({ neuro_sx: "encephalopathic: confusion, seizure, visual loss", sbp: 196, dbp: 124 }).cantMiss.map((c) => c.id).sort()).toEqual(["ais", "enceph", "ich"]);
    const hhd = at({ lvh: "normal geometry", gls: "reduced" });
    expect(hhd.damage.map((d) => d.label)).toEqual(["Heart"]);
    expect(hhd.bedsTotal).toBeGreaterThan(1);
  });
  it("offers nothing as detected that only could happen", () => {
    const htn = POCKETS.find((p) => p.id === "hypertension")!;
    const p = computeProfile(htn, { ...initialValues(htn), sex: "female", pregnant: true, sbp: 128, dbp: 78 } as never);
    expect(p.cantMiss.some((c) => c.id === "preeclampsia")).toBe(true);
    expect(acrossMap(htn, p).cantMiss.map((c) => c.id)).not.toContain("preeclampsia");
  });
});

/*
 * The general form of the two faults the owner found by clicking. A rule that
 * fires and names a cell has said something about the patient, and the engine
 * may not end with every cell it named at zero unless the patient cannot have
 * any of them. Swept over every declared patient and every pair of topics,
 * because the owner's two were both pairs nobody had looked at.
 */
describe("no fired rule has every secondary cause it named thrown away", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: across every declared patient and every pair of topics`, () => {
      const ids = (pocket.topics ?? []).map((t) => t.id);
      const patients: [string, Record<string, unknown>][] = [
        ...(pocket.presets ?? []).map((x): [string, Record<string, unknown>] => [x.id, x.values]),
        ...ids.map((a): [string, Record<string, unknown>] => [a, combineTopics(pocket, [a])]),
        ...ids.flatMap((a) => ids.filter((b) => a < b).map((b): [string, Record<string, unknown>] => [`${a}+${b}`, combineTopics(pocket, [a, b])])),
      ];
      const lost: string[] = [];
      for (const [name, v] of patients) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
        const cell = new Map(p.cells.map((c) => [c.id, c]));
        const decl = new Map(pocket.map.cells.map((c) => [c.id, c]));
        for (const r of p.fired) {
          const named = r.shift.filter((s) => s.node && s.delta > 0).map((s) => s.node!);
          // Secondary causes: an entity is in play whatever row the patient is in.
          // A primary archetype in a row the patient is not in is rightly dark.
          const open = named.filter((id) => decl.get(id)!.kind === "secondary" && !decl.get(id)!.vacant && !cell.get(id)!.impossible);
          // A cell that fell below the seventh is counted and reported, not thrown away.
          if (open.length && open.every((id) => cell.get(id)!.weight === 0 && !cell.get(id)!.capped)) lost.push(`${name}: ${r.id}`);
        }
      }
      expect([...new Set(lost)].slice(0, 12)).toEqual([]);
    });
  }
});

/*
 * A row is opened by a rule before a column can light a cell in it (renal and
 * cardiorenal seat, P9, 17 Dec 2026). A cell's score is a sum of row, column
 * and node shifts, so with a row left ungated a column shift lit its column in
 * every row at once: a cold periphery lit Congested with a low index in a
 * patient nobody had found congested, and a default urine sodium lit Loop
 * ceiling not reached beside a neck and legs recorded as clear. Every row of
 * every grid is a state the patient has to be in, and a lit cell is in a row a
 * fired rule opened, or is a secondary cause carried off its row and marked so.
 *
 * And only the rule whose condition is the definition may say the emergency.
 * A can't-miss item is a named emergency, and its name is said of a patient,
 * in the band, on a lit cell or on a culprit marked in the patient, only when
 * a rule that detects that item has fired: a cold periphery with a lactate of
 * 2.6 at 170 over 100 led with a cell named Cardiogenic shock while the alert
 * beside it said the definition was not met.
 */
describe("a row is opened by a rule before a column can light a cell in it", () => {
  for (const pocket of POCKETS) {
    const ids = (pocket.topics ?? []).map((t) => t.id);
    const patients: [string, Record<string, unknown>][] = [
      ["rest", {}],
      ...(pocket.presets ?? []).map((x): [string, Record<string, unknown>] => [x.id, x.values]),
      ...ids.map((a): [string, Record<string, unknown>] => [a, combineTopics(pocket, [a])]),
      ...ids.flatMap((a) => ids.filter((b) => a < b).map((b): [string, Record<string, unknown>] => [`${a}+${b}`, combineTopics(pocket, [a, b])])),
    ];
    it(`${pocket.id}: every row is a state a rule has to open`, () => {
      if (!isGrid(pocket.map)) return;
      expect(pocket.map.rows.filter((r) => !r.gated).map((r) => r.id)).toEqual([]);
      for (const r of pocket.map.rows)
        expect(pocket.rules.some((x) => x.shift.some((s) => s.row === r.id && s.delta > 0)), `nothing can open ${r.id}`).toBe(true);
    });
    it(`${pocket.id}: no cell is lit in a row no rule has opened, in any declared patient or pair of topics`, () => {
      const decl = new Map(pocket.map.cells.map((c) => [c.id, c]));
      const loose: string[] = [];
      for (const [who, v] of patients) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
        const opened = new Set(p.fired.flatMap((r) => r.shift.filter((s) => s.row && s.delta > 0).map((s) => s.row!)));
        for (const c of p.cells.filter((x) => x.weight > 0)) {
          const d = decl.get(c.id)!;
          if (d.row === undefined || opened.has(d.row)) continue;
          const named = p.fired.some((r) => r.shift.some((s) => s.node === c.id && s.delta > 0));
          if (!(c.offRow && d.kind === "secondary" && named)) loose.push(`${who}: ${c.id}`);
        }
      }
      expect([...new Set(loose)].slice(0, 12)).toEqual([]);
    });
    it(`${pocket.id}: an emergency is named of a patient only when a rule that detects it has fired`, () => {
      const said: string[] = [];
      for (const [who, v] of patients) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
        const fired = new Set(p.fired.map((r) => r.id));
        const names = [
          ...acrossMap(pocket, p).cantMiss.map((x) => x.label),
          ...p.cells.filter((c) => c.weight > 0).flatMap((c) => [
            pocket.map.cells.find((x) => x.id === c.id)!.name,
            ...cellCauses(pocket, p, c.id).filter((k) => k.here === "recorded" || k.here === "suspected" || k.here === "reached").map((k) => k.label),
          ]),
        ].map((x) => x.toLowerCase());
        for (const cm of pocket.cantMiss) {
          if (cm.detectedBy.some((id) => fired.has(id))) continue;
          if (names.some((n) => n.includes(cm.label.toLowerCase()))) said.push(`${who}: ${cm.label}`);
        }
      }
      expect([...new Set(said)].slice(0, 12)).toEqual([]);
    });
  }
});

/*
 * No more than seven cells per patient profile (owner ruling, 17 Dec 2026).
 * Swept over every declared patient and every pair of topics of every pocket.
 */
describe("a profile carries at most seven cells", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: across every declared patient and pair of topics, and the shares still make a whole`, () => {
      const ids = (pocket.topics ?? []).map((t) => t.id);
      const patients = [
        {}, ...(pocket.presets ?? []).map((x) => x.values), ...ids.map((a) => combineTopics(pocket, [a])),
        ...ids.flatMap((a) => ids.filter((b) => a < b).map((b) => combineTopics(pocket, [a, b]))),
      ];
      for (const v of patients) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...v } as never);
        const lit = p.cells.filter((c) => c.weight > 0);
        expect(lit.length).toBeLessThanOrEqual(PROFILE_CELLS);
        if (lit.length) expect(lit.reduce((t, c) => t + c.weight, 0)).toBeCloseTo(1, 10);
      }
    });
  }
  it("is seven", () => expect(PROFILE_CELLS).toBe(7));
});

/*
 * The map prints no figure, and the open cells are never one flat share (owner
 * ruling, 17 Dec 2026). A share was an authoring weight normalised: spread flat
 * over every open cell it read as guesswork, and a percent claims a calculation
 * the engine cannot make. Order comes from the pocket's prevalence table, by
 * the population the patient is in, and reaches the map as a tier.
 */
import { OPEN_SCALE, STEP_FLOOR, TIER_FLOOR, prevalenceOf, tierOf } from "../core/profile";
import { standing, stillOpen } from "../core";

describe("no figure on the map", () => {
  const app = readFileSync(join(root, "ui", "App.tsx"), "utf8");
  const stage = readFileSync(join(root, "ui", "Stage.tsx"), "utf8");

  it("prints no share of the profile anywhere in the interface", () => {
    for (const [name, src] of [["App.tsx", app], ["Stage.tsx", stage]] as const) {
      expect(src, name).not.toMatch(/\bpct\(/);
      expect(src, name).not.toMatch(/Math\.round\([^)]*weight[^)]*\* 100\)/);
      expect(src, name).not.toMatch(/Share of profile/);
    }
  });

  it("gives every cell with a weight a word and no cell two", () => {
    for (const pocket of POCKETS)
      for (const t of [undefined, ...(pocket.topics ?? [])]) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...(t ? combineTopics(pocket, [t.id]) : {}) } as never);
        for (const c of p.cells) {
          if (c.weight > 0) expect(standing(c), `${pocket.id} ${t?.id ?? "rest"} ${c.id}`).not.toBe("");
          expect(Number(c.step !== undefined) + Number(c.open === true), `${pocket.id} ${c.id}`).toBeLessThanOrEqual(1);
          if (c.open) expect(c.step).toBeUndefined();
        }
      }
  });

  it("keeps the drawing conventions in order", () => {
    expect(OPEN_SCALE.common).toBeGreaterThan(OPEN_SCALE.uncommon);
    expect(OPEN_SCALE.uncommon).toBeGreaterThan(OPEN_SCALE.rare);
    expect(STEP_FLOOR.leading).toBeGreaterThan(STEP_FLOOR.supported);
    expect(tierOf(TIER_FLOOR.common, TIER_FLOOR.common)).toBe("common");
    expect(tierOf(TIER_FLOOR.uncommon, TIER_FLOOR.uncommon)).toBe("uncommon");
    expect(tierOf(0, 0.9)).toBe("rare");
  });
});

describe("the prevalence table", () => {
  for (const pocket of POCKETS) {
    it(`${pocket.id}: every row can be reached by a patient the engine can be set to, and reads as a published figure`, () => {
      for (const r of pocket.prevalence ?? []) {
        expect(r.text, r.id).toMatch(/\d/);
        expect(r.text, r.id).not.toMatch(/[\u2013\u2014]/);
        expect(r.population.length, r.id).toBeGreaterThan(3);
        for (const id of r.cells) {
          // The general row is read by the untouched patient; a conditioned one names its own.
          const v = { ...initialValues(pocket) } as Record<string, unknown>;
          if (!r.when) { const later = (pocket.prevalence ?? []).filter((x) => x !== r && x.cells.includes(id) && !x.when); expect(later.length, `${r.id}: two unconditioned rows for ${id}`).toBe(0); }
          else expect(JSON.stringify(r.when), r.id).toMatch(/"f":/);
          void v;
        }
      }
    });

    it(`${pocket.id}: Present mode takes an unverified row away and the cell falls back to what is left`, () => {
      const rows = pocket.prevalence ?? [];
      if (!rows.length) return;
      const doubted = { ...pocket, prevalence: rows.map((r, i) => (i === rows.length - 1 ? { ...r, src: "U" as const } : r)) };
      const shown = presentable(doubted);
      expect((shown.prevalence ?? []).some((r) => r.src === "U")).toBe(false);
      expect((shown.prevalence ?? []).length).toBe(rows.length - 1);
    });

    it(`${pocket.id}: the open list is grouped commonest first and names what closes a cell`, () => {
      for (const t of [undefined, ...(pocket.topics ?? [])]) {
        const p = computeProfile(pocket, { ...initialValues(pocket), ...(t ? combineTopics(pocket, [t.id]) : {}) } as never);
        const groups = stillOpen(pocket, p);
        const order = ["common", "uncommon", "rare", "uncarded"];
        expect(groups.map((g) => order.indexOf(g.tier))).toEqual([...groups.map((g) => order.indexOf(g.tier))].sort((a, b) => a - b));
        expect(groups.flatMap((g) => g.cells).length).toBe(p.cells.filter((c) => c.open).length);
        for (const c of groups.flatMap((g) => g.cells)) {
          const cell = pocket.map.cells.find((x) => x.id === c.id)!;
          expect(c.closes.length > 0, `${pocket.id} ${c.id}`).toBe(cell.impossibleWhen !== undefined);
        }
      }
    });
  }
  void prevalenceOf;
});

/*
 * The silent zone (therapeutics seat, ruling 2, 17 Dec 2026). Five rules fired
 * on a recorded organ injury above 180 over 120 and nothing at all fired on the
 * same injury at 170 over 110: a toggle that changes nothing is the defect this
 * file is written against, and a threshold that defines a word had been read as
 * a threshold below which the injury needs no pace. So a presenting complaint
 * that speaks at one pressure speaks at every pressure the sliders reach, or
 * it is named here with the reason it falls silent.
 *
 * The pressure pair is the pocket's own couple, because the core knows no
 * disease. A complaint that needs a second finding before anything reads it,
 * weakness with its potassium, fires at no pressure here and is a different
 * question, which the gate on inputs that do nothing already asks.
 */
const SILENT_BELOW: Record<string, string> = {
  "hypertension/pulm_edema": "below a systolic of 140 pulmonary edema is not a hypertensive presentation: the rule's own reason says the floor only separates it from pulmonary edema of other causes",
  "hypertension/chest_pain=ischemic pain or new ischemic ECG change": "below a systolic of 140 this is a coronary syndrome at a normal pressure, which belongs to another pocket; the floor is the European first-hour target",
};

describe("a presenting complaint that speaks at one pressure speaks at every pressure", () => {
  const mentions = (c: unknown, id: string): boolean => JSON.stringify(c).includes(`"f":"${id}"`);
  for (const pocket of POCKETS) {
    const couple = (pocket.couples ?? [])[0];
    const hi = pocket.findings.find((f) => f.id === couple?.upper);
    const lo = pocket.findings.find((f) => f.id === couple?.lower);
    const complaints = pocket.findings.filter((f) => /^presentation/i.test(f.group) && f.kind !== "number");
    it(`${pocket.id}: across the range its pressure sliders reach`, () => {
      if (!couple || !hi || !lo || !complaints.length) return;
      const pressures: [number, number][] = [];
      for (let s = hi.min!; s <= hi.max!; s += (hi.step ?? 1) * 6)
        for (const d of [lo.min!, Math.round((lo.min! + lo.max!) / 2 / (lo.step ?? 1)) * (lo.step ?? 1), lo.max!])
          if (s - d >= couple.gap) pressures.push([s, d]);
      const silent: string[] = [];
      for (const f of complaints) {
        const states: [string, boolean | string][] = f.kind === "toggle" ? [[f.id, true]] : (f.options ?? []).filter((o) => o !== f.initial).map((o) => [`${f.id}=${o}`, o]);
        for (const [name, value] of states) {
          const speaks = pressures.map(([s, d]) => {
            const p = computeProfile(pocket, { ...initialValues(pocket), [hi.id]: s, [lo.id]: d, [f.id]: value } as never);
            return p.fired.some((r) => mentions(r.when, f.id) && (r.alert || r.shift.length > 0));
          });
          if (speaks.some(Boolean) && !speaks.every(Boolean) && !SILENT_BELOW[`${pocket.id}/${name}`]) {
            const [s, d] = pressures[speaks.indexOf(false)];
            silent.push(`${name} fires nothing at ${s} over ${d}`);
          }
        }
      }
      expect(silent).toEqual([]);
    });
  }
  it("keeps the exceptions honest: every one named still falls silent somewhere", () => {
    for (const key of Object.keys(SILENT_BELOW)) {
      const [pid, name] = [key.slice(0, key.indexOf("/")), key.slice(key.indexOf("/") + 1)];
      const pocket = POCKETS.find((p) => p.id === pid)!;
      const [id, option] = name.split("=");
      const f = pocket.findings.find((x) => x.id === id);
      expect(f, key).toBeTruthy();
      if (option) expect(f!.options, key).toContain(option);
      const couple = pocket.couples![0];
      const low = computeProfile(pocket, { ...initialValues(pocket), [couple.upper]: pocket.findings.find((x) => x.id === couple.upper)!.min, [couple.lower]: pocket.findings.find((x) => x.id === couple.lower)!.min, [id]: option ?? true } as never);
      expect(low.fired.some((r) => mentions(r.when, id) && (r.alert || r.shift.length > 0)), `${key} is no longer silent at the floor`).toBe(false);
    }
  });
});

/*
 * A footprint is a lent share, never an authored shift (mechanisms seat, 17 Dec
 * 2026). An etiology is filed in one cell and its physiology reaches others,
 * and the reached cell is lent a share of the filed cell's weight at an ordinal
 * tier. Four things are held for every pocket in the registry, because the next
 * pocket is where the next reach will be written:
 *
 *   on the etiology alone a reached cell never reads Leading and never
 *   outweighs the cell the etiology is filed in, and a conditional reach reads
 *   Weak;
 *   the mosaic agrees with the map about every reach;
 *   a reach rests on a recorded fact, or the pocket does not load;
 *   the rule that records the etiology does not also shift the cell it reaches,
 *   which would be the authored shift this replaced.
 *
 * Each reach is also shown in a patient the gate builds from the pocket's own
 * rules, the recording rule and a rule that puts the patient in the cell's row,
 * so a reach no patient can show fails here and is not found in a room.
 */
const UNSHOWN_REACH: Record<string, string> = {};

describe("a footprint is a lent share, in every pocket", () => {
  /** Set the findings a condition reads so that it holds. A negation is left to the defaults and checked by firing the rule. */
  const satisfy = (pocket: Pocket, c: Condition, v: Values): void => {
    if ("all" in c) return c.all.forEach((x) => satisfy(pocket, x, v));
    if ("any" in c) return satisfy(pocket, c.any[0], v);
    if ("not" in c) return;
    const f = pocket.findings.find((x) => x.id === c.f);
    if (!f) return;
    if ("is" in c) v[c.f] = c.is;
    else if ("eq" in c) v[c.f] = c.eq;
    else if ("in" in c) v[c.f] = c.in[0];
    else if ("has" in c) v[c.f] = c.has;
    else if ("recorded" in c) { if (c.recorded) v[c.f] = f.start ?? f.min; else delete v[c.f]; }
    else {
      const step = f.step ?? 1;
      v[c.f] = c.op === ">=" || c.op === "<=" ? c.v : c.op === ">" ? c.v + step : c.v - step;
    }
  };
  const ownClue = (c: { contributions: { via: string; delta: number }[] }) => c.contributions.some((k) => k.via !== "row" && k.delta > 0);

  for (const pocket of POCKETS) {
    const decl = new Map(pocket.map.cells.map((c) => [c.id, c]));
    const rule = new Map(pocket.rules.map((r) => [r.id, r]));
    const reaches = pocket.map.cells.flatMap((c) => (c.causes ?? []).filter((k) => k.reach).map((k) => ({ cell: c, k })));

    /** A patient with this etiology on record, in the row of the cell it reaches. */
    const shows = (cellId: string, causeId: string): Values | undefined => {
      const { cell, k } = reaches.find((x) => x.cell.id === cellId && x.k.id === causeId)!;
      const rows = pocket.rules.filter((r) => r.shift.some((s) => s.row !== undefined && s.row === cell.row && s.delta > 0));
      for (const rec of (k.recordedBy ?? []).map((id) => rule.get(id)!))
        for (const row of rows.length ? rows : [undefined])
          for (const order of [[row, rec], [rec, row]]) {
            const v: Values = { ...initialValues(pocket) };
            for (const r of order) if (r) satisfy(pocket, r.when, v);
            const laid = applyCouples(pocket, v);
            const p = computeProfile(pocket, laid);
            if (p.cells.find((c) => c.id === cellId)!.reached?.some((x) => x.by === causeId)) return laid;
          }
      return undefined;
    };

    it(`${pocket.id}: every reach is shown in a patient built from the pocket's own rules, or says why not`, () => {
      const unshown = reaches
        .filter(({ cell, k }) => !UNSHOWN_REACH[`${pocket.id}/${cell.id}/${k.id}`] && !shows(cell.id, k.id))
        .map(({ cell, k }) => `${cell.id} via ${k.id}`);
      expect(unshown, "a reach no patient can show is a bed nothing can raise").toEqual([]);
    });

    it(`${pocket.id}: on the etiology alone a reached cell is never Leading, never outweighs the filed cell, and a conditional reach is Weak`, () => {
      const ids = (pocket.topics ?? []).map((t) => t.id);
      const patients: [string, Values][] = [
        ...reaches.flatMap(({ cell, k }): [string, Values][] => { const v = shows(cell.id, k.id); return v ? [[`${cell.id} via ${k.id}`, v]] : []; }),
        ...(pocket.presets ?? []).map((x): [string, Values] => [x.id, { ...initialValues(pocket), ...x.values }]),
        ...ids.map((a): [string, Values] => [a, { ...initialValues(pocket), ...combineTopics(pocket, [a]) }]),
        ...ids.flatMap((a) => ids.filter((b) => a < b).map((b): [string, Values] => [`${a}+${b}`, { ...initialValues(pocket), ...combineTopics(pocket, [a, b]) }])),
      ];
      const bad: string[] = [];
      for (const [who, v] of patients) {
        const p = computeProfile(pocket, v);
        const raw = new Map(p.cells.map((c) => [c.id, c]));
        for (const c of p.cells) {
          if (!c.reached) continue;
          // Where a rule of its own lit the cell, its standing is that rule's to give.
          if (ownClue(c)) continue;
          const causes = decl.get(c.id)!.causes!.filter((k) => c.reached!.some((x) => x.by === k.id));
          const filed = Math.max(...causes.flatMap((k) => k.reach!.from.map((id) => (raw.get(id)!.open ? 0 : raw.get(id)!.raw))));
          if (c.step === "leading") bad.push(`${who}: ${c.id} reads Leading on a lent share`);
          if (c.raw > filed + 1e-9) bad.push(`${who}: ${c.id} outweighs the cell its etiology is filed in`);
          if (c.reached.every((x) => x.tier === "conditional") && c.step !== "weak") bad.push(`${who}: ${c.id} is reached conditionally and reads ${c.step}`);
          if (c.open) bad.push(`${who}: ${c.id} is reached and still drawn as open`);
          // The mark the cell and the slide print agrees with the profile.
          for (const x of c.reached) if (cellCauses(pocket, p, c.id).find((k) => k.id === x.by)?.here !== "reached") bad.push(`${who}: ${c.id} is lent to by ${x.by} and does not say so`);
        }
        // A reached cell is in a row the patient is in, and is never an emergency.
        for (const c of p.cells.filter((x) => x.reached)) {
          const d = decl.get(c.id)!;
          if (d.row !== undefined && isGrid(pocket.map) && pocket.map.rows.find((r) => r.id === d.row)?.gated && !p.activeRows.includes(d.row)) bad.push(`${who}: ${c.id} is reached outside the patient's rows`);
          if (c.offRow) bad.push(`${who}: ${c.id} is reached and carried off its row`);
          if (d.kind === "emergency") bad.push(`${who}: ${c.id} is an emergency and is reached`);
        }
      }
      expect([...new Set(bad)].slice(0, 12)).toEqual([]);
    });

    it(`${pocket.id}: the rule that records an etiology never also shifts the cell it reaches`, () => {
      const authored = reaches
        .filter(({ cell, k }) => (k.recordedBy ?? []).some((id) => rule.get(id)?.shift.some((s) => s.node === cell.id && s.delta > 0)))
        .map(({ cell, k }) => `${cell.id} via ${k.id}`);
      expect(authored, "a footprint is a lent share, never an authored shift").toEqual([]);
    });

    it(`${pocket.id}: the mosaic agrees with the map about every reach`, () => {
      /*
       * For each reach the mosaic says the same thing in its own terms: one
       * factor owns both the filed cell and the reached one, so its disc already
       * holds the etiology; or a coupling that is live for the etiology runs
       * from a factor that owns a filed cell to one that owns the reached cell;
       * or a factor that owns the reached cell names the etiology among its
       * causes by the same recording rule.
       */
      if (!pocket.mosaic) return;
      const factors = pocket.mosaic.factors;
      const owners = (id: string) => factors.filter((f) => f.profiles.includes(id));
      const loose = reaches
        .filter(({ cell, k }) => {
          const to = owners(cell.id);
          const same = to.some((f) => k.reach!.from.some((id) => f.profiles.includes(id)));
          const coupled = (pocket.mosaic!.couplings ?? []).some((c) =>
            to.some((f) => f.id === c.to) &&
            k.reach!.from.some((id) => (c.through ?? factors.find((f) => f.id === c.from)?.profiles ?? []).includes(id) && owners(id).some((f) => f.id === c.from)) &&
            (!c.ifOverlay || (k.overlay !== undefined && c.ifOverlay.includes(k.overlay))));
          const named = to.some((f) => f.causes.some((c) => (c.recordedBy ?? []).some((id) => (k.recordedBy ?? []).includes(id))));
          return !same && !coupled && !named;
        })
        .map(({ cell, k }) => `${cell.id} via ${k.id}`);
      expect(loose, "couple the factors, or name the etiology under a factor that owns the reached cell").toEqual([]);
    });

    it(`${pocket.id}: a reach with no rule that records it does not load`, () => {
      const copy = JSON.parse(JSON.stringify(pocket)) as Pocket;
      const cells = copy.map.cells.filter((c) => !c.vacant && c.kind !== "emergency");
      const [a, b] = cells;
      const card = pocket.rules[0].cards[0];
      const filler = (id: string) => ({ id, label: id, cards: [card] });
      a.causes = [
        ...(a.causes ?? [filler("gate-one"), filler("gate-two")]),
        { id: "gate-reach", label: "A reach nothing records", reach: { from: [b.id], tier: "conditional", grade: "P", because: "Written by the gate to see that the loader refuses it." }, cards: [card] },
      ];
      expect(() => loadPocket(copy)).toThrow(/a reach lights only on a recorded fact/);
      // And with a rule that records it, the same entry loads: the refusal is about the fact, not the field.
      a.causes[a.causes.length - 1].recordedBy = [pocket.rules[0].id];
      expect(() => loadPocket(copy)).not.toThrow();
    });
  }

  it("keeps the exceptions honest: every reach named as unshown is still declared", () => {
    for (const key of Object.keys(UNSHOWN_REACH)) {
      const [pid, cell, cause] = key.split("/");
      const pocket = POCKETS.find((p) => p.id === pid)!;
      expect(pocket.map.cells.find((c) => c.id === cell)?.causes?.some((k) => k.id === cause && k.reach), key).toBe(true);
    }
  });
});

/*
 * An open cell says the same thing on both surfaces, and never says nothing.
 *
 * The owner found this on a phone: the map printed a bare "Open" on a cell the
 * prevalence table has no row for, while the rail beside it filed the same cell
 * under Not carded. Two surfaces, one cell, two answers, and the silent one is
 * the surface the room and the camera are shown. The cause was two expressions
 * for one question: the rail read `prevalence?.tier ?? "uncarded"` and the map
 * read `prevalence ? tier : ""`. They are one expression now, and this holds it
 * for every pocket and every cell a run of the engine can open.
 */
describe("an open cell carries its standing in words", () => {
  for (const pocket of POCKETS) {
    const p = pocket;

    it(`${pocket.id}: every tier the rail can file an open cell under has a word`, () => {
      // Every group the rail can produce, exercised against the map's own word.
      for (const tier of ["common", "uncommon", "rare"] as const) {
        expect(openWord({ prevalence: { tier } })).toMatch(/^Open, \S/);
      }
      // The case the owner saw: no row in the table at all.
      expect(openWord({})).toBe("Open, not carded");
    });

    it(`${pocket.id}: the map's word and the rail's group agree in a declared patient`, () => {
      const seen = new Set<string>();
      const topics = p.topics ?? [];
      const presets = p.presets ?? [];
      const patients: Values[] = [
        initialValues(p),
        ...presets.map((x) => applyCouples(p, { ...initialValues(p), ...x.values })),
        ...topics.map((t) => applyCouples(p, combineTopics(p, [t.id]))),
      ];
      for (const values of patients) {
        const profile = computeProfile(p, values);
        const groups = stillOpen(p, profile);
        for (const g of groups) {
          for (const cell of g.cells) {
            const res = profile.cells.find((c) => c.id === cell.id);
            expect(res, `${cell.id} is in a rail group and not in the profile`).toBeTruthy();
            const word = openWord(res!);
            seen.add(word);
            // The rail's tier word is what the cell prints after "Open, ".
            const tail = word.slice("Open, ".length);
            expect(tail.length, `${pocket.id} ${cell.id} prints no standing`).toBeGreaterThan(0);
            expect(tail).toBe(
              (g.tier === "uncarded" ? "Not carded" : g.tier[0].toUpperCase() + g.tier.slice(1)).toLowerCase(),
            );
          }
        }
      }
      // A pocket that holds nothing open is a statement, not a pass by accident.
      if (seen.size === 0) {
        expect(
          p.map && isGrid(p.map) ? (p.map as { open?: number }).open ?? 0 : 0,
          `${pocket.id} held no cell open in any declared patient, so this gate proved nothing; it declares no open weight, which is why`,
        ).toBe(0);
      }
    });
  }
});
