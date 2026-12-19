// Pocket schema. The core knows no disease: everything clinical lives in a pocket file
// that must pass this schema before it builds.
import { z } from "zod";
import CITATIONS from "./citations.json";

export const Grade = z.enum(["E", "P", "C"]); // evidence, physiological inference, contested
export const EntityGrade = z.enum(["A", "B", "C", "D"]); // how well established the named entity is
// Provenance of the numbers in a thing: V verified in a cited card, S secondary, U unsourced.
// U never reaches a learner in live teaching.
export const Src = z.enum(["V", "S", "U"]);

// The shared physiological state space. Every pocket projects onto these eight and only these eight,
// so a profile from one pocket can be compared with a profile from another.
export const AXES = ["volume", "pump", "tone", "rate", "autonomic", "kidney", "hormones", "delivery"] as const;
export const AxisId = z.enum(AXES);
export type AxisId = (typeof AXES)[number];

export const Finding = z.object({
  id: z.string().regex(/^[a-z0-9_.]+$/),
  label: z.string(),
  group: z.string(),
  /*
   * `multi` is a set of facts recorded under one label, any number of them at
   * once. It exists because the left panel is not allowed to sprawl (owner,
   * twice) and a patient takes drugs of two classes at once: a choice can
   * record one class, a row of toggles is six rows, and a seventh option that
   * says "more than one" records that something is true and not what. Its
   * value is the chosen options joined in the order they are declared, the
   * empty string when none is, and a rule reads one with `has`.
   */
  kind: z.enum(["toggle", "number", "choice", "multi"]),
  /*
   * Where a slider stops, and why (owner ruling, 17 Dec 2026: a systolic that
   * slides to 20 is a black hole, not a patient; hold the systolic at 85 and
   * the diastolic at 50, and anything lower needs explicit evaluation). The
   * floor of a pressure is its `min`, and `atFloor` is what the panel says when
   * the hand reaches it. A slider whose minimum means "not recorded" cannot use
   * `min` for that, so it declares `floor`: no recorded value lies between the
   * sentinel and the floor, on any way in.
   */
  floor: z.number().optional(),
  atFloor: z.string().optional(),
  unit: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().optional(),
  options: z.array(z.string()).optional(),
  /*
   * A number may start with no value, which is the state "not measured"
   * (renal and cardiorenal seat, P8, 17 Dec 2026). A number had to start
   * somewhere, so it started at a plausible value and every rule that read it
   * read a result: an untouched cardiorenal patient fired its urine sodium
   * rule on a default of 60 and lit six cells, and the up-titration rule read
   * four defaults as four of a trial's safety indicators met. The `floor`
   * sentinel cannot do this for a slider that runs through zero, a weight or a
   * creatinine change, so the state is real and not a slider position: the
   * finding holds no value, every comparison of it is false, a leaf can ask
   * whether it was recorded, and nothing is printed from it.
   */
  initial: z.union([z.boolean(), z.number(), z.string()]).optional(),
  /*
   * Where the control rests while a number is not measured, and where the
   * other member of a couple lands when one gesture records the pair. It is a
   * place on the slider, like `min` and `step`, and no rule ever reads it.
   */
  start: z.number().optional(),
  // How topic bundles combine when two topics set the same finding: the more abnormal value wins.
  merge: z.enum(["max", "min", "last"]).optional(),
  /*
   * What can explain a result of this test other than the patient. A drug that
   * moves a test used to be remembered rule by rule, and most rules forgot: a
   * renin drawn on an MRA ruled primary aldosteronism out, and a high renin on
   * an ACE inhibitor read as renovascular disease. It is declared once, here,
   * and every rule and every closure that leans on an explained value inherits
   * it: a closure does not close, and a rule's shifts count for `weight`, which
   * is an authoring weight and not a likelihood ratio.
   */
  confoundedBy: z.array(z.object({
    id: z.string(),
    when: z.lazy((): z.ZodType<Condition> => Condition),
    values: z.array(z.string()).min(1),
    weight: z.number().min(0).max(1),
    text: z.string(),
    cards: z.array(z.string()).min(1),
  })).optional(),
}).refine((f) => f.kind === "number" || f.initial !== undefined, {
  message: "only a number may start with no value: a sign is a choice with its negative and its not assessed written out",
}).refine((f) => (f.kind !== "choice" && f.kind !== "multi") || (f.options?.length ?? 0) > 1, {
  message: "a choice or multi finding needs at least two options",
}).refine((f) => f.kind !== "multi" || (f.initial === "" && (f.options ?? []).every((o) => !o.includes(MULTI_SEP))), {
  message: "a multi finding starts with nothing chosen, and no option may contain the separator",
});

/** What joins the chosen options of a `multi` finding into its one value. */
export const MULTI_SEP = " | ";
/** The options a `multi` value holds. */
export const chosen = (value: unknown): string[] => (typeof value === "string" && value !== "" ? value.split(MULTI_SEP) : []);
/** The value after one option is switched, kept in the order the finding declares, so one set has one spelling. */
export const toggled = (options: string[], value: unknown, option: string): string => {
  const now = new Set(chosen(value));
  if (now.has(option)) now.delete(option); else now.add(option);
  return options.filter((o) => now.has(o)).join(MULTI_SEP);
};

// A closed expression set, evaluated in declaration order. No strings as code.
export const Derived = z.object({
  id: z.string().regex(/^[a-z0-9_.]+$/),
  label: z.string(),
  unit: z.string().optional(),
  op: z.enum(["add", "sub", "mul", "div", "min", "max", "mean", "clamp"]),
  args: z.array(z.union([z.string(), z.number()])).min(1), // a finding id, an earlier derived id, or a constant
  round: z.number().int().min(0).max(3).optional(),
  src: Src.optional(),
  cards: z.array(z.string()).optional(),
  /*
   * Printed beside the pair it is derived from. The interface used to name the
   * values it printed and carried the sentence and the figures for one of them
   * itself, so a number corrected in a card would have stayed wrong on screen.
   * What is printed, how, and what is said when it crosses a threshold now
   * belong to the pocket, beside the card.
   */
  readout: z.boolean().optional(),
  as: z.enum(["percent"]).optional(),
  flag: z.object({ below: z.number(), text: z.string() }).optional(),
}).refine((d) => d.op !== "clamp" || d.args.length === 3, { message: "clamp takes a value and two bounds" });

// Conditions are plain JSON so pockets stay data.
export type Condition =
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition }
  | { f: string; is: boolean }
  | { f: string; eq: string }
  | { f: string; in: string[] }
  | { f: string; has: string }
  /*
   * Whether a number has a value at all. Without it a `not` cannot tell a
   * number nobody measured from one that fails the comparison, so a rule could
   * not ask for the measurement where it used to assume one.
   */
  | { f: string; recorded: boolean }
  | { f: string; op: ">" | ">=" | "<" | "<="; v: number };

export const Condition: z.ZodType<Condition> = z.lazy(() =>
  z.union([
    z.object({ all: z.array(Condition).min(1) }).strict(),
    z.object({ any: z.array(Condition).min(1) }).strict(),
    z.object({ not: Condition }).strict(),
    z.object({ f: z.string(), is: z.boolean() }).strict(),
    z.object({ f: z.string(), eq: z.string() }).strict(),
    z.object({ f: z.string(), in: z.array(z.string()).min(1) }).strict(),
    z.object({ f: z.string(), has: z.string() }).strict(),
    z.object({ f: z.string(), recorded: z.boolean() }).strict(),
    z.object({ f: z.string(), op: z.enum([">", ">=", "<", "<="]), v: z.number() }).strict(),
  ]),
);

// A shift moves one target: a lane of the map (row or column), one node, or one overlay.
// Targeting a node id by name is what lets one engine serve a grid map and a field map alike.
export const Shift = z
  .object({
    row: z.string().optional(),
    col: z.string().optional(),
    node: z.string().optional(),
    overlay: z.string().optional(),
    /*
     * Which culprit of a class cell this shift speaks for. A class cell is not
     * ruled out when one of its causes is, so the shift a rule makes on that
     * cause's behalf has to go with the cause: a low potassium went on lighting
     * the endocrine cell as aldosteronism after a renin had ruled it out. The
     * id is an overlay or a node, and the shift counts for nothing while that
     * entity is impossible.
     */
    cause: z.string().optional(),
    /*
     * A bed of end-organ damage. Damage is a consequence of the exposure and
     * not a driver of which cell the patient sits in, and until this existed
     * the only vessels available were a node, which teaches a consequence as a
     * cause, and an overlay, which the right rail prints under the heading
     * "Causes and modifiers in play". So the engine could not say hypertensive
     * heart disease without also saying it was what put the patient where they
     * are, and it could not reach that state at all without hypertrophy, since
     * the geometry choice was the only thing wired to raise it. The owner's
     * teaching point is that hypertensive heart disease is often not
     * hypertrophy, and the engine argued against him.
     *
     * Damage sits outside the distribution: it never competes for profile
     * weight, so recording a damaged kidney cannot move a patient toward the
     * renal column.
     */
    damage: z.string().optional(),
    delta: z.number(),
  })
  .refine((s) => [s.row, s.col, s.node, s.overlay, s.damage].filter(Boolean).length === 1, {
    message: "a shift targets exactly one of row, col, node, overlay or damage",
  });

/**
 * One bed of end-organ damage: the heart, the kidney, the retina, the brain,
 * the large vessels. A pocket declares its own; the core knows none of them.
 */
export const Damage = z.object({
  id: z.string(),
  label: z.string(),
  /** How a cardiologist would look at this bed, for the teaching line. */
  teach: z.string(),
  cards: z.array(z.string()).min(1),
});

export const Rule = z.object({
  id: z.string(),
  when: Condition,
  shift: z.array(Shift),
  alert: z.string().optional(),
  station: z.number().int().min(1).max(8).optional(),
  // Within a station, lower priority goes first (can't-miss items use 1). Default 50.
  priority: z.number().int().min(1).max(99).optional(),
  /*
   * Entity ids this rule's ALERT is about, for a rule whose alert concerns
   * something the patient may be unable to have. Impossibility reached cells,
   * overlays and can't-miss items but not alerts, so with sex recorded male the
   * engine withdrew preeclampsia from the list and printed "evaluate for
   * preeclampsia and HELLP" on the same screen. The condition stays declared
   * once, on the entity, and the rule points at it, so the two cannot drift
   * apart.
   *
   * It names what the alert concerns, which is narrower than what the rule
   * concerns, and the distinction is the whole point: af.unexplained raises
   * primary aldosteronism and the resistant row's hidden endocrine cause
   * together, a high renin excludes only the first, and the rule must keep its
   * weight on the second while its alert stops ordering an aldosterone
   * work-up. For a long time this field was unioned into the rule's own shift
   * targets, so it could only widen the test and never narrow it, which left
   * the field that exists to carry impossibility into the alerts unable to
   * carry it anywhere. An empty array says the alert outlives any one entity
   * and always speaks, and saying so is required rather than optional wherever
   * a rule with an alert shifts a withdrawable entity, so that the author
   * decides it and no gate has to guess from the prose.
   */
  about: z.array(z.string()).optional(),
  grade: Grade,
  because: z.string().min(10),
  cards: z.array(z.string()).min(1),
  // Weakest source behind the rule's numeric cut-offs. Required whenever the condition compares a
  // number. A rule whose cut-offs are unsourced never runs in live teaching.
  cutoffs: Src.optional(),
});

export const NodeKind = z.enum(["primary", "secondary", "emergency"]);

export const Cell = z.object({
  id: z.string(),
  row: z.string().optional(), // grid maps only
  col: z.string().optional(),
  name: z.string(),
  note: z.string().optional(),
  entity: EntityGrade.optional(),
  kind: NodeKind,
  // A slot deliberately left with no entity. The reason goes in teach and is shown to the learner.
  vacant: z.boolean().optional(),
  teach: z.string(),
  /*
   * When this entity is not merely unlikely but impossible for the patient on
   * screen. Weight says how likely; this says whether the patient can have it
   * at all, and the two are different questions. A differential that ranks
   * preeclampsia last for a man is still offering it, and the can't-miss list
   * was doing exactly that because it is written per topic and was read per
   * topic. Impossibility rests on a recorded fact and never on a proxy: male
   * sex excludes, a recorded postmenopausal state excludes, age does not,
   * because women conceive at every age the slider reaches.
   */
  impossibleWhen: Condition.optional(),
  /*
   * An archetype defined by a recorded state is a possibility only where the
   * state is. Diabetes-related stiffness was held open in a patient with no
   * diabetes and obesity-related hypertension at a BMI of 22, each as a common
   * possibility, which is a differential nobody would write. Without the
   * state the cell is simply not held open: nothing was tested, so nothing is
   * "ruled out", and that word stays with `impossibleWhen`.
   */
  openWhen: Condition.optional(),
  /*
   * A cell is a location, and a location holds more than one culprit (owner,
   * 17 Dec 2026: primary aldosteronism had hoarded a whole cell). Where a cell
   * is a class, its name is the class and its causes are named here, each
   * marked in the patient the way a mosaic cause is: present on a recorded
   * fact that names it (`recordedBy`, rule ids), suspected on anything wider
   * (`suspectedBy`), and withdrawn with its own overlay when that is ruled
   * out. A cause with neither is a culprit the engine has no input for yet,
   * and the slide lists it as one to think of.
   *
   * `reach` says the etiology is filed elsewhere and its physiology gets to
   * this cell (owner ruling, 17 Dec 2026: an etiology sits in as many cells as
   * its physiology reaches). A footprint is a lent share and never an authored
   * shift: the first clue a cell receives also admits its row's lane weight, so
   * a shift of any size read Leading, and kidney disease put the volume cell
   * above the cell the kidney is filed in. `from` names the cells the etiology
   * is filed in, the tier is ordinal as a coupling's is, and the reason and its
   * grade are shown where the cell is, so a contested reach is seen to be one.
   */
  causes: z.array(z.object({
    id: z.string(),
    label: z.string(),
    note: z.string().optional(),
    overlay: z.string().optional(),
    recordedBy: z.array(z.string()).optional(),
    suspectedBy: z.array(z.string()).optional(),
    reach: z.object({
      from: z.array(z.string()).min(1),
      tier: z.enum(["obligate", "conditional"]),
      grade: Grade,
      because: z.string().min(10),
    }).optional(),
    src: Src.optional(),
    cards: z.array(z.string()).min(1),
  })).min(2).optional(),
  src: Src.optional(),
  cards: z.array(z.string()),
}).refine((c) => !c.vacant || c.teach.length > 20, { message: "a vacant slot must say why" })
  .refine((c) => c.vacant || c.entity !== undefined, { message: "a node that is not vacant needs an entity grade" })
  // A vacancy has no gist, so it can have no second name. The cardiorenal
  // vacancy for a vasoactive input printed "Not renal dose dopamine" to the
  // room for weeks: a negation, in the name slot, on a cell holding nothing.
  // What the base knows about low dose dopamine is in the vacancy's own teach,
  // at length and with its numbers, which is where it belongs.
  .refine((c) => !c.vacant || c.note === undefined, { message: "a vacant slot has no gist, so it can carry no note" });

// A lane on a grid map: a row or a column. `axes` projects it onto the shared state space.
// A gated lane is a state (resistant, crisis): its nodes carry weight only once a rule switches it on.
export const Lane = z.object({
  id: z.string(),
  label: z.string(),
  axes: z.array(AxisId).min(1),
  gated: z.boolean().optional(),
});

/*
 * Two numbers that must stay apart, and by how much.
 *
 * Systolic and diastolic are entered as two sliders, and nothing stopped the
 * diastolic going above the systolic. That is not merely an ugly number: at
 * 60/120 the cardiorenal pocket computed a proportional pulse pressure of minus
 * one, fired the low output rule and put 39 percent on cardiogenic shock, which
 * is the same profile it gives for a real narrow pulse at 85/72. An impossible
 * patient was teaching a confident answer.
 *
 * `gap` is the smallest difference that is two readings rather than one, so it
 * is the measurement increment and not a physiological floor. There is no
 * published minimum pulse pressure in humans, and a floor in mmHg would encode
 * the wrong physiology anyway: 25 mmHg is 12 percent of a systolic of 200 and
 * 29 percent of a systolic of 85, which are opposite patients. What the evidence
 * supports is proportional, so the engine names where the pair sits rather than
 * forbidding it, and there is deliberately no upper bound: the widest pulse
 * pressures belong to the patients this is for.
 */
export const Couple = z.object({
  id: z.string(),
  upper: z.string(),   // the finding that must stay above
  lower: z.string(),   // the finding that must stay below
  gap: z.number().positive(),
  label: z.string(),
  because: z.string().min(10),
  src: Src,
  cards: z.array(z.string()).min(1),
});

export const Preset = z.object({
  id: z.string(),
  label: z.string(),
  values: z.record(z.string(), z.union([z.boolean(), z.number(), z.string()])),
});

export const Overlay = z.object({
  id: z.string(),
  label: z.string(),
  // A cause that cuts across the map still belongs somewhere in the shared state space.
  axes: z.array(AxisId).min(1).optional(),
  teach: z.string(),
  /** See Cell.impossibleWhen. */
  impossibleWhen: Condition.optional(),
  cards: z.array(z.string()).min(1),
});

export const BoardTag = z.object({
  blueprint: z.string(), // the blueprint subtopic, as the board's own outline words it
  task: z.enum(["Diagnosis", "Testing", "Treatment", "Risk and prognosis", "Pathophysiology"]),
  gap: z.boolean().optional(), // named in the knowledge gaps report the card cites
  card: z.string(),
});

// A pearl is the line a fellow should still hold a year later. It surfaces wherever it applies
// and it collects in the pearl review, so the same sentence is met again and again.
export const Pearl = z.object({
  id: z.string(),
  text: z.string().min(10),
  why: z.string().optional(),
  boards: BoardTag.optional(),
  grade: Grade,
  src: Src,
  cards: z.array(z.string()).min(1),
  links: z.array(z.string()).min(1), // node, overlay, rule, lane, mosaic factor or history point ids where it shows
});

// A topic is a teachable bundle of findings. Topics combine into one composite patient.
export const Topic = z.object({
  id: z.string(),
  label: z.string(),
  values: z.record(z.string(), z.union([z.boolean(), z.number(), z.string()])),
  boards: BoardTag,
});

// A practice change: what clinicians did before, what the evidence now supports, when it was checked.
export const Change = z.object({
  id: z.string(),
  date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
  title: z.string(),
  was: z.string(),
  now: z.string(),
  grade: Grade,
  cards: z.array(z.string()).min(1),
  verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  links: z.array(z.string()).min(1), // node, lane, overlay or rule ids that make this change relevant
});

/*
 * One factor of the mosaic moving another. Page joined every factor to every
 * other and the engine drew that, which says they are related and not how, so a
 * factor moved only when the patient's own cells sat in it. A coupling is
 * declared with its grade, its reason and its cards, like a rule.
 *
 * The tier is ordinal, because that is all the evidence supports. No card in
 * this base carries a coefficient for any coupling, so `obligate` says the
 * physiology couples the two whenever the first is raised, and `conditional`
 * says it does so in some states or over time, and nothing finer is claimed.
 */
export const MosaicCoupling = z.object({
  from: z.string(),
  to: z.string(),
  tier: z.enum(["obligate", "conditional"]),
  /*
   * A factor is a class, and a coupling is usually true of some of its members
   * and false of others: a hormonal drive holds sodium when the hormone is
   * aldosterone, and a phaeochromocytoma is volume-contracted. Declared factor
   * to factor, the first draft lent volume to a hypothyroid patient. `through`
   * names the cells of the source whose weight this coupling carries, and
   * `ifOverlay` holds it until one of the named entities is in play where a
   * cell is itself a class, as the resistant row's hidden endocrine cause is.
   */
  through: z.array(z.string()).min(1).optional(),
  ifOverlay: z.array(z.string()).min(1).optional(),
  grade: Grade,
  because: z.string(),
  cards: z.array(z.string()).min(1),
});
export type MosaicCoupling = z.infer<typeof MosaicCoupling>;

// Page's mosaic (1949): regulators around perfusion. Each factor names the nodes it drives
// and the causes behind it.
export const MosaicFactor = z.object({
  id: z.string(),
  label: z.string(),
  axes: z.array(AxisId).optional(),
  profiles: z.array(z.string()), // node ids
  causes: z.array(z.object({
    label: z.string(),
    grade: Grade,
    src: Src.optional(),
    cards: z.array(z.string()).min(1),
    /*
     * What puts this cause in the patient on screen. An overlay is a class, so
     * an overlay in play only ever suspects: it marked hyperthyroidism "in this
     * patient" on a recorded hypothyroidism, because both are filed under one
     * thyroid overlay. `recordedBy` names the rules whose firing is a recorded
     * fact that names this cause, and is the only thing that says present.
     * `suspectedBy` names rules that raise it without naming it, a transplant
     * for a calcineurin inhibitor. They are rule ids and not conditions of
     * their own, so a threshold is written once, in the rule that carries its
     * source tag, and a cause cannot disagree with the rule about it.
     */
    overlay: z.string().optional(),
    recordedBy: z.array(z.string()).min(1).optional(),
    suspectedBy: z.array(z.string()).min(1).optional(),
  })),
  /*
   * Why this factor drives no cell in this matrix. A factor of Page's that the
   * modern matrix has no cell for is a result, not a gap, and the hub printed
   * it as "No profile of its own today", which reads as content nobody has got
   * round to writing. Viscosity has ten citations behind its emptiness and the
   * engine was reporting it as a blank. Same discipline as a vacant cell, which
   * has had to say why since the map was built.
   */
  profilesWhy: z.string().min(20).optional(),
  note: z.string().optional(),
}).refine((f) => f.profiles.length > 0 || !!f.profilesWhy, {
  message: "a factor that drives no node must say why",
});

// Which body's guidance leads. Both are always shown, separated by a slash, because where they
// disagree is itself the teaching point. Selecting a standard changes the order, never the content.
export const Standard = z.object({
  id: z.string(),
  label: z.string(),
  short: z.string(),
  cards: z.array(z.string()).min(1),
});

// One named point where the bodies differ, with each body's wording.
export const Divergence = z.object({
  id: z.string(),
  topic: z.string(),
  values: z.record(z.string(), z.string()), // keyed by standard id
  note: z.string().optional(),
  src: Src,
  cards: z.array(z.string()).min(1),
  links: z.array(z.string()).optional(), // node, overlay, rule or lane ids that put it in play
});

// One dated point in the history of a subject. The engine counts and groups these; it never stores
// a total, so a count on a slide can never drift from the evidence behind it.
// A run is a route through the engine for one talk: the order, the minutes, and the
// line the teacher is carrying at each stop. There are no separate slides; the stop
// says what the room is looking at while that line is said.
// The house order of presentation. Every talk in the series inherits it, so a fellow
// who attends four of them always knows where they are.
export const Section = z.object({
  id: z.string(),
  label: z.string(),
  intent: z.string().min(10),
  typical: z.number().min(1).max(30), // minutes a talk usually spends here
});

export const Stop = z.object({
  id: z.string(),
  beat: z.string(),
  section: z.string(),
  minutes: z.number().min(0.5).max(15),
  view: z.enum(["grid", "mosaic", "timeline"]),
  topics: z.array(z.string()).optional(),
  node: z.string().optional(),
  station: z.number().int().min(1).max(8).optional(),
  point: z.string().optional(),      // a history point id, for timeline stops
  factors: z.array(z.string()).optional(), // mosaic factor ids to pull
  /*
   * A patch over the patient already on screen, not a replacement.
   *
   * The engine could show conditions accumulating and could not show a dial
   * moving, because a stop carried only topics and loading topics rebuilt the
   * whole patient from initial values. So the one thing this engine can do that
   * no slide can, raise the systolic by twenty and watch the mosaic re-weight
   * in front of the room, could not be driven from a run: the teacher had to
   * leave the run and drag a slider, losing the stage clock and breaking the
   * single repeated gesture the live slides are built on.
   *
   * With topics, the patch lands on top of the topics. Without them, it lands
   * on whoever is on screen, so a run can walk one patient through a change
   * rather than swapping in a new one. Couples are applied after, so a patch
   * can never put the diastolic above the systolic.
   */
  values: z.record(z.string(), z.union([z.boolean(), z.number(), z.string()])).optional(),
  say: z.string().min(40),
});

export const Run = z.object({
  id: z.string(),
  title: z.string(),
  date: z.string(),
  audience: z.string(),
  stops: z.array(Stop).min(3),
});

// The patient journey. Rules carry a station number; this says what each station is for.
export const Station = z.object({
  id: z.number().int().min(1).max(8),
  label: z.string(),
  does: z.string().min(10),
});

export const HistoryPoint = z.object({
  id: z.string(),
  date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
  kind: z.enum(["drug", "trial", "guideline", "idea", "device"]),
  label: z.string(),
  detail: z.string().optional(),
  // kind "drug": the class it opened, so classes can be counted as they arrive.
  drugClass: z.string().optional(),
  agent: z.string().optional(),
  // kind "guideline": who was responsible, and what they required at the time.
  body: z.string().optional(),
  threshold: z.string().optional(),
  target: z.string().optional(),
  firstLine: z.string().optional(),
  // A true aside worth telling: where a drug came from, who a trial left out.
  oddity: z.string().optional(),
  // Systolic number the report named, where it named one. Drives the threshold staircase.
  systolicAt: z.number().optional(),
  // The report explicitly set no systolic threshold. Different from not mentioning one,
  // which carries the previous number forward.
  noSystolic: z.boolean().optional(),
  // Guidance that was not a committee report: a textbook, a prevailing practice.
  // It feeds the threshold staircase but does not open an era.
  informal: z.boolean().optional(),
  src: Src,
  cards: z.array(z.string()).min(1),
});

export const CantMiss = z.object({
  id: z.string(),
  label: z.string(),
  window: z.string(),
  cue: z.string(),
  detectedBy: z.array(z.string()).min(1), // rule ids whose alert is this item firing
  /** See Cell.impossibleWhen. */
  impossibleWhen: Condition.optional(),
  src: Src,
  cards: z.array(z.string()).min(1),
});

/*
 * How often an entity is found, in a named population, from a card (owner
 * instruction, 17 Dec 2026: a flat share spread over every open cell is as good
 * as zero and reads as guesswork; the weighting is central and it follows
 * epidemiology in the context of the patient). One table per pocket. A row
 * names its cells, the population the figure was measured in, the condition
 * that puts the patient on screen in that population, and the range the cards
 * give. The engine reads the last row whose condition holds, so the table is
 * written general first and specific last.
 *
 * The range is what was published, with its denominator in `text`. It is never
 * turned into a probability for the patient: the engine takes an ordinal tier
 * from it and nothing else, and no figure is printed on the map. `shared`
 * says the figure belongs to the cells together and has not been divided
 * between them.
 */
export const Prevalence = z.object({
  id: z.string(),
  cells: z.array(z.string()).min(1),
  population: z.string(),
  when: Condition.optional(),
  low: z.number().min(0).max(100),
  high: z.number().min(0).max(100),
  shared: z.boolean().optional(),
  text: z.string().min(20),
  src: Src,
  cards: z.array(z.string()).min(1),
}).refine((r) => r.low <= r.high, { message: "a prevalence range runs low to high" });

/*
 * A teaching figure. It is pocket data like everything else: the core knows no
 * disease and the interface holds no number, so a figure corrected in a card
 * is corrected by editing one line of a pocket. Every datum carries its own
 * source tag and its own cards, because a figure is where a number is most
 * easily taken on trust: a plot of fourteen trials reads as fourteen verified
 * points whether or not anybody opened fourteen papers.
 *
 * A figure draws only what could be opened. A datum tagged U never reaches
 * Present mode, and what is left has to be a figure: Present mode drops one
 * left with nothing to show. Scales are computed from the numbers by the
 * interface, so no coordinate is authored. The one exception is the lattice
 * slot of a diagram node, which says where a box sits and carries no quantity.
 *
 * The kinds are few on purpose. A kind is a way of reading, and a new figure
 * should fit one of these before it earns another.
 */
const figTag = { src: Src, cards: z.array(z.string()).min(1), srcNote: z.string().optional() };
const figId = z.string().regex(/^[a-z0-9_.-]+$/);

/** Where a figure is raised from: exactly one place the teacher can already point at. */
export const RaisedFrom = z.object({
  station: z.number().int().min(1).max(8).optional(),
  factor: z.string().optional(),
  cell: z.string().optional(),
  overlay: z.string().optional(),
  damage: z.string().optional(),
  /** A run stop, written run id, a slash, stop id. */
  stop: z.string().regex(/^[^/]+\/[^/]+$/).optional(),
}).strict().refine((r) => Object.values(r).filter((v) => v !== undefined).length === 1, {
  message: "a figure is raised from exactly one of station, factor, cell, overlay, damage or stop",
});
export type RaisedFrom = z.infer<typeof RaisedFrom>;

const figureBase = {
  id: figId,
  title: z.string().min(4),
  eyebrow: z.string().optional(),
  raisedFrom: z.array(RaisedFrom).min(1),
  /*
   * Credit follows what was taken. "adapted" is a drawing that follows a
   * guideline's table or a paper's figure, and its caption opens "Adapted
   * from" with the citation. "own" is this project's drawing from the primary
   * sources, and its caption names no plate and no book.
   */
  credit: z.enum(["adapted", "own"]),
  caption: z.string().min(20),
  /** The text revealed after the drawing, one line per click, all of one kind. */
  lines: z.array(z.object({ id: figId, text: z.string().min(10), ...figTag })),
  cards: z.array(z.string()).min(1),
};

/** Boxes on a lattice joined by arrows, revealed one group per click. */
const DiagramFigure = z.object({
  ...figureBase,
  kind: z.literal("diagram"),
  groups: z.array(z.object({ id: figId, label: z.string(), note: z.string().optional() })).min(1),
  nodes: z.array(z.object({
    id: figId, label: z.string(), sub: z.string().optional(),
    role: z.enum(["substrate", "peptide", "receptor", "hormone", "effect"]),
    group: z.string(), col: z.number().int().min(0), row: z.number().int().min(0),
    ...figTag,
  })).min(2),
  edges: z.array(z.object({
    id: figId, from: z.string(), to: z.string(),
    /** The enzyme that catalyses the step, or the action the arrow stands for. */
    label: z.string().optional(),
    style: z.enum(["solid", "feedback"]).optional(),
    group: z.string(),
    ...figTag,
  })).min(1),
  /** Where a drug class acts: on a step or on a box. */
  sites: z.array(z.object({
    id: figId, label: z.string(), on: z.string(), side: z.enum(["left", "right"]),
    group: z.string(),
    ...figTag,
  })).optional(),
});

/** One line per trial joining its arms on two axes. The scales come from the points. */
const PairedFigure = z.object({
  ...figureBase,
  kind: z.literal("paired"),
  x: z.object({ label: z.string(), unit: z.string().optional() }),
  y: z.object({ label: z.string(), unit: z.string().optional() }),
  series: z.array(z.object({
    id: figId, label: z.string(), counted: z.string(),
    points: z.array(z.object({ label: z.string(), x: z.number(), y: z.number() })).min(2),
    ...figTag,
  })).min(1),
});

/** A table revealed one row per click. A cell is words or a range drawn to scale. */
const RowsFigure = z.object({
  ...figureBase,
  kind: z.literal("rows"),
  columns: z.array(z.object({ id: figId, label: z.string(), unit: z.string().optional() })).min(2),
  rows: z.array(z.object({
    id: figId,
    cells: z.array(z.union([z.string(), z.object({ from: z.number(), to: z.number() })])).min(2),
    ...figTag,
  })).min(1),
});

/** Steps of a relation the source states as a multiple per increment. */
const LadderFigure = z.object({
  ...figureBase,
  kind: z.literal("ladder"),
  x: z.object({ label: z.string(), unit: z.string().optional() }),
  y: z.object({ label: z.string() }),
  rungs: z.array(z.object({ id: figId, at: z.number(), multiple: z.number().positive(), label: z.string(), ...figTag })).min(2),
});

/** Items sorted into ordered tiers, revealed one tier per click. */
const TiersFigure = z.object({
  ...figureBase,
  kind: z.literal("tiers"),
  tiers: z.array(z.object({ id: figId, label: z.string(), note: z.string().optional() })).min(2),
  items: z.array(z.object({
    id: figId, tier: z.string(), label: z.string(),
    /** A trial that sits between two items of a tier is drawn as one, not as a pair. */
    role: z.enum(["pair", "trial"]).optional(),
    basis: z.string(),
    ...figTag,
  })).min(2),
});

/** Two category axes and an ordered scale over their cells, revealed one level per click. */
const HeatFigure = z.object({
  ...figureBase,
  kind: z.literal("heat"),
  scale: z.string().min(4),
  rowAxis: z.string(), colAxis: z.string(),
  rows: z.array(z.object({ id: figId, label: z.string(), range: z.string(), descriptor: z.string().optional() })).min(2),
  cols: z.array(z.object({ id: figId, label: z.string(), range: z.string(), descriptor: z.string().optional() })).min(2),
  levels: z.array(z.object({ id: figId, label: z.string() })).min(2).max(4),
  cells: z.array(z.object({ row: z.string(), col: z.string(), level: z.string(), ...figTag })).min(4),
});

/** Estimates with their intervals on one axis, a row per click, and what is pooled drawn apart. */
const forestRow = {
  id: figId, label: z.string(), detail: z.string(), n: z.string().optional(),
  est: z.number(), lo: z.number(), hi: z.number(),
  /** What the interval is, because a credible interval is not a confidence interval. */
  interval: z.string(),
  ...figTag,
};
const ForestFigure = z.object({
  ...figureBase,
  kind: z.literal("forest"),
  axis: z.object({ label: z.string(), unit: z.string(), favours: z.tuple([z.string(), z.string()]) }),
  rows: z.array(z.object(forestRow)).min(1),
  pooled: z.array(z.object(forestRow)).optional(),
});

export const Figure = z.discriminatedUnion("kind", [DiagramFigure, PairedFigure, RowsFigure, LadderFigure, TiersFigure, HeatFigure, ForestFigure]);
export type Figure = z.infer<typeof Figure>;

/** How many clicks the drawing itself takes, before its lines. One place, so the slide, the stage and the gates agree. */
export function figureSteps(f: Figure): number {
  switch (f.kind) {
    case "diagram": return f.groups.length;
    case "paired": return f.series.length;
    case "rows": return f.rows.length;
    case "ladder": return f.rungs.length;
    case "tiers": return f.tiers.length;
    case "heat": return f.levels.filter((l) => f.cells.some((c) => c.level === l.id)).length;
    case "forest": return f.rows.length + ((f.pooled ?? []).length ? 1 : 0);
  }
}

/** Every tagged datum of a figure, with the words and numbers it puts on screen. The number gate reads this. */
export function figureData(f: Figure): { at: string; src: Src; cards: string[]; srcNote?: string; label: string; said: string[]; numbers: number[] }[] {
  const out: ReturnType<typeof figureData> = [];
  const add = (at: string, d: { src: Src; cards: string[]; srcNote?: string }, label: string, said: (string | undefined)[], numbers: number[] = []) =>
    out.push({ at, src: d.src, cards: d.cards, srcNote: d.srcNote, label, said: said.filter((s): s is string => !!s), numbers });
  switch (f.kind) {
    case "diagram":
      for (const n of f.nodes) add(`node ${n.id}`, n, n.label, [n.label, n.sub]);
      for (const e of f.edges) add(`edge ${e.id}`, e, e.label ?? e.id, [e.label]);
      for (const s of f.sites ?? []) add(`site ${s.id}`, s, s.label, [s.label]);
      break;
    case "paired":
      for (const s of f.series) add(`series ${s.id}`, s, s.label, [s.label, s.counted, ...s.points.map((p) => p.label)], s.points.flatMap((p) => [p.x, p.y]));
      break;
    case "rows":
      for (const r of f.rows) add(`row ${r.id}`, r, String(r.cells[0]), r.cells.filter((c): c is string => typeof c === "string"), r.cells.flatMap((c) => (typeof c === "string" ? [] : [c.from, c.to])));
      break;
    case "ladder":
      for (const r of f.rungs) add(`rung ${r.id}`, r, r.label, [r.label], [r.at, r.multiple]);
      break;
    case "tiers":
      for (const i of f.items) add(`item ${i.id}`, i, i.label, [i.label, i.basis]);
      break;
    case "heat":
      for (const c of f.cells) add(`cell ${c.row}/${c.col}`, c, `${c.row} ${c.col}`, []);
      break;
    case "forest":
      for (const r of [...f.rows, ...(f.pooled ?? [])]) add(`row ${r.id}`, r, r.label, [r.label, r.detail, r.n], [r.est, r.lo, r.hi]);
      break;
  }
  for (const l of f.lines) add(`line ${l.id}`, l, l.id, [l.text]);
  return out;
}

/** What a place holds: the figures raised from it, in the order the pocket declares them. */
export function figuresAt(p: { figures?: Figure[] }, where: RaisedFrom): Figure[] {
  const [key, value] = Object.entries(where).find(([, v]) => v !== undefined) ?? [];
  if (!key) return [];
  return (p.figures ?? []).filter((f) => f.raisedFrom.some((r) => (r as Record<string, unknown>)[key] === value));
}

/**
 * The provenance line of a figure: the weakest tag it shows, and what carries
 * it. An S datum reaches a room, so the room is told which one it is.
 */
export function figureSource(f: Figure): string {
  const secondary = [...new Set(figureData(f).filter((d) => d.src === "S").map((d) => d.srcNote ?? d.label))];
  const unverified = figureData(f).some((d) => d.src === "U");
  const head = unverified ? "Source U in part: not for a room" : secondary.length ? "Source V, and S where named" : "Source V";
  return secondary.length ? `${head}. S: ${secondary.join("; ")}.` : `${head}.`;
}

/*
 * A figure as Present mode shows it. Anything tagged U goes, wherever in the
 * figure it sits: the strip walks the figure's whole tree and never names a
 * field, for the reason the Present-mode gate walks the whole pocket. What
 * referred to a stripped datum goes with it, since an arrow into nothing is
 * worse than no arrow, and a figure left with nothing to draw is dropped.
 */
export function presentFigure(f: Figure): Figure | null {
  const strip = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.filter((v) => !(v && typeof v === "object" && (v as { src?: string }).src === "U")).map(strip);
    if (x === null || typeof x !== "object") return x;
    return Object.fromEntries(Object.entries(x as Record<string, unknown>).map(([k, v]) => [k, strip(v)]));
  };
  const g = strip(f) as Figure;
  switch (g.kind) {
    case "diagram": {
      const nodes = new Set(g.nodes.map((n) => n.id));
      g.edges = g.edges.filter((e) => nodes.has(e.from) && nodes.has(e.to));
      const targets = new Set([...nodes, ...g.edges.map((e) => e.id)]);
      g.sites = (g.sites ?? []).filter((s) => targets.has(s.on));
      const used = new Set([...g.nodes, ...g.edges, ...g.sites].map((x) => x.group));
      g.groups = g.groups.filter((x) => used.has(x.id));
      return g.edges.length ? g : null;
    }
    case "paired": return g.series.length ? g : null;
    case "rows": return g.rows.length ? g : null;
    case "ladder": return g.rungs.length >= 2 ? g : null;
    case "tiers": {
      g.tiers = g.tiers.filter((t) => g.items.some((i) => i.tier === t.id && i.role !== "trial"));
      g.items = g.items.filter((i) => g.tiers.some((t) => t.id === i.tier));
      return g.tiers.length ? g : null;
    }
    case "heat": return g.cells.length ? g : null;
    case "forest": return g.rows.length ? g : null;
  }
}

// A map is how a pocket projects the shared axis space for the learner.
// "grid" is rows by columns of named nodes. "field" is a continuous plane with named regions.
export const GridMap = z.object({
  kind: z.literal("grid"),
  rows: z.array(Lane).min(1),
  cols: z.array(Lane).min(1),
  cells: z.array(Cell).min(1),
  prior: z.number().min(0),
  // When true, a node is a hypothesis that needs its own evidence: it carries weight only when a
  // rule shifts that node or its column. The lane alone never names a driver.
  requireClue: z.boolean().optional(),
  /*
   * What a possibility nobody has evaluated yet holds (owner ruling, 17 Dec
   * 2026: 100 percent is almost always an overstatement, and the others are
   * open until the work-up closes them). A cell in a row the patient is in,
   * with no clue for it and nothing on record against it, is held open where
   * it used to be held at zero. This is the weight of an uncommon cause; the
   * pocket's prevalence table moves a cell up or down a tier from it, so the
   * open cells are never one flat share. It is an authoring weight like every
   * delta and is deliberately small against a clue.
   */
  open: z.number().min(0).optional(),
});

export const FieldAxis = z.object({
  id: z.string(),
  label: z.string(),
  unit: z.string(),
  from: z.number(),
  to: z.number(),
  value: z.string(), // the derived or finding id that places the patient on this axis
  axes: z.array(AxisId).min(1),
});

// A parametric curve the UI draws. The core resolves its numbers and nothing more.
export const Curve = z.object({
  id: z.string(),
  label: z.string(),
  shape: z.enum(["line", "exponential", "loop"]),
  params: z.record(z.string(), z.string()), // every parameter is a derived or finding id
  src: Src,
  cards: z.array(z.string()).min(1),
});

export const FieldMap = z.object({
  kind: z.literal("field"),
  x: FieldAxis,
  y: FieldAxis,
  cells: z.array(Cell).min(1),
  extents: z.record(z.string(), z.object({ x0: z.number(), x1: z.number(), y0: z.number(), y1: z.number() })),
  curves: z.array(Curve).min(1),
  prior: z.number().min(0),
  requireClue: z.boolean().optional(),
});

export const PocketMap = z.discriminatedUnion("kind", [GridMap, FieldMap]);

export const Pocket = z.object({
  id: z.string(),
  title: z.string(),
  // What the switcher calls it. A title can be a sentence; a chip cannot.
  short: z.string().max(24).optional(),
  status: z.literal("review-pending"),
  disclaimer: z.string(),
  map: PocketMap,
  overlays: z.array(Overlay).optional(),
  mosaic: z.object({
    hub: z.string(),
    sub: z.string(),
    cite: z.string(),
    cards: z.array(z.string()).min(1),
    factors: z.array(MosaicFactor).min(3),
    couplings: z.array(MosaicCoupling).optional(),
  }).optional(),
  findings: z.array(Finding),
  derived: z.array(Derived),
  rules: z.array(Rule),
  presets: z.array(Preset),
  couples: z.array(Couple).optional(),
  topics: z.array(Topic).optional(),
  changes: z.array(Change).optional(),
  pearls: z.array(Pearl).optional(),
  standards: z.array(Standard).min(2).optional(),
  divergences: z.array(Divergence).optional(),
  sections: z.array(Section).optional(),
  runs: z.array(Run).optional(),
  journey: z.array(Station).optional(),
  history: z.array(HistoryPoint).optional(),
  cantMiss: z.array(CantMiss),
  /** The organ beds this pocket can record damage in. */
  damage: z.array(Damage).optional(),
  /** How often each entity is found, by population. See Prevalence. */
  prevalence: z.array(Prevalence).optional(),
  /** Teaching figures, each raised from a place the pocket already has. See Figure. */
  figures: z.array(Figure).optional(),
});

export type Src = z.infer<typeof Src>;
export type Grade = z.infer<typeof Grade>;
export type Finding = z.infer<typeof Finding>;
export type Derived = z.infer<typeof Derived>;
export type Rule = z.infer<typeof Rule>;
export type Cell = z.infer<typeof Cell>;
export type Lane = z.infer<typeof Lane>;
export type Pocket = z.infer<typeof Pocket>;
export type PocketMap = z.infer<typeof PocketMap>;
export type GridMap = z.infer<typeof GridMap>;
export type FieldMap = z.infer<typeof FieldMap>;
export type Preset = z.infer<typeof Preset>;
export type Couple = z.infer<typeof Couple>;
export type Overlay = z.infer<typeof Overlay>;
export type Prevalence = z.infer<typeof Prevalence>;
export type Topic = z.infer<typeof Topic>;
export type Change = z.infer<typeof Change>;
export type Pearl = z.infer<typeof Pearl>;
export type Standard = z.infer<typeof Standard>;
export type Divergence = z.infer<typeof Divergence>;
export type Section = z.infer<typeof Section>;
export type Stop = z.infer<typeof Stop>;
export type Run = z.infer<typeof Run>;
export type Station = z.infer<typeof Station>;
export type HistoryPoint = z.infer<typeof HistoryPoint>;
export type MosaicFactor = z.infer<typeof MosaicFactor>;
export type BoardTag = z.infer<typeof BoardTag>;
export type CantMiss = z.infer<typeof CantMiss>;
export type Value = boolean | number | string | undefined;
export type Values = Record<string, Value>;

export const isGrid = (m: PocketMap): m is GridMap => m.kind === "grid";

/** Parse and cross-check a pocket. Throws with every problem listed. */
export function loadPocket(raw: unknown): Pocket {
  const p = Pocket.parse(raw);
  const problems: string[] = [];
  const dupes = (ids: string[], what: string) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) problems.push(`${what}: duplicate id ${id}`);
      seen.add(id);
    }
  };

  const map = p.map;
  const grid = isGrid(map);
  const lanes: Lane[] = grid ? [...map.rows, ...map.cols] : [];
  const rowIds = new Set<string>(grid ? map.rows.map((r) => r.id) : []);
  const colIds = new Set<string>(grid ? map.cols.map((c) => c.id) : []);
  const nodeIds = new Set(p.map.cells.map((c) => c.id));
  const overlayIds = new Set((p.overlays ?? []).map((o) => o.id));
  const ruleIds = new Set(p.rules.map((r) => r.id));
  const factorIds = new Set((p.mosaic?.factors ?? []).map((f) => f.id));
  const inputIds = new Set([...p.findings.map((f) => f.id), ...p.derived.map((d) => d.id)]);
  // A talk must move through the house order without doubling back.
  for (const r of p.runs ?? []) {
    const secs = new Set((p.sections ?? []).map((s) => s.id));
    const seen = new Set<string>();
    let last = "";
    for (const st of r.stops) {
      if (secs.size && !secs.has(st.section)) problems.push(`run ${r.id}: stop ${st.id} has unknown section ${st.section}`);
      /*
       * A patch that names a finding the pocket does not have, or puts a number
       * outside the range its own slider declares, is a stop that cannot be
       * taught from. Caught at load, because the alternative is finding it in
       * front of a room.
       */
      for (const [fid, v] of Object.entries(st.values ?? {})) {
        const f = p.findings.find((x) => x.id === fid);
        if (!f) { problems.push(`run ${r.id}: stop ${st.id} sets unknown finding ${fid}`); continue; }
        if (f.kind === "number" && typeof v === "number") {
          if (f.min !== undefined && v < f.min) problems.push(`run ${r.id}: stop ${st.id} sets ${fid} to ${v}, below its minimum of ${f.min}`);
          if (f.max !== undefined && v > f.max) problems.push(`run ${r.id}: stop ${st.id} sets ${fid} to ${v}, above its maximum of ${f.max}`);
          if (f.step && f.min !== undefined && Math.abs(((v - f.min) / f.step) % 1) > 1e-9)
            problems.push(`run ${r.id}: stop ${st.id} sets ${fid} to ${v}, which is off its step of ${f.step}`);
        }
        if (f.kind === "choice" && f.options && (typeof v !== "string" || !f.options.includes(v)))
          problems.push(`run ${r.id}: stop ${st.id} sets ${fid} to ${typeof v === "string" ? `"${v}"` : String(v)}, which is not one of its options`);
        if (f.kind === "toggle" && typeof v !== "boolean")
          problems.push(`run ${r.id}: stop ${st.id} sets toggle ${fid} to a non-boolean`);
        if (f.kind === "multi")
          for (const o of chosen(v))
            if (!f.options!.includes(o)) problems.push(`run ${r.id}: stop ${st.id} sets ${fid} to "${o}", which is not one of its options`);
      }
      if (st.section !== last) {
        if (seen.has(st.section)) problems.push(`run ${r.id}: section ${st.section} is split, so the talk doubles back`);
        seen.add(st.section);
        last = st.section;
      }
    }
    const order = (p.sections ?? []).map((s) => s.id);
    const used = [...seen];
    const ranks = used.map((s) => order.indexOf(s));
    for (let i = 1; i < ranks.length; i++) {
      if (ranks[i] < ranks[i - 1]) problems.push(`run ${r.id}: ${used[i]} comes before ${used[i - 1]}, against the house order`);
    }
  }

  // A pearl or change may anchor to a moment on the journey as well as to a place on the map.
  const historyIds = new Set((p.history ?? []).map((h) => h.id));
  const anyId = (id: string) => nodeIds.has(id) || overlayIds.has(id) || ruleIds.has(id) || rowIds.has(id) || colIds.has(id) || factorIds.has(id) || historyIds.has(id);

  dupes(p.map.cells.map((c) => c.id), "nodes");
  dupes(p.rules.map((r) => r.id), "rules");
  dupes(p.findings.map((f) => f.id), "findings");
  dupes([...rowIds, ...colIds], "lanes");

  // Every pocket must spread across the shared state space, or it is not comparable with another.
  const named = new Set<string>(isGrid(map) ? lanes.flatMap((l) => l.axes) : [...map.x.axes, ...map.y.axes]);
  if (named.size < 3) problems.push(`map: names only ${named.size} axes; a pocket must project onto at least 3`);

  for (const c of p.map.cells) {
    if (grid) {
      if (!c.row || !rowIds.has(c.row)) problems.push(`node ${c.id}: unknown row ${c.row}`);
      if (!c.col || !colIds.has(c.col)) problems.push(`node ${c.id}: unknown col ${c.col}`);
    }
  }
  if (isGrid(map)) {
    const slot = new Set(map.cells.map((c) => `${c.row}/${c.col}`));
    for (const r of map.rows)
      for (const c of map.cols)
        if (!slot.has(`${r.id}/${c.id}`)) problems.push(`grid: no node at ${r.id}/${c.id}; a grid map must be full`);
  } else {
    for (const id of Object.keys(map.extents)) if (!nodeIds.has(id)) problems.push(`extents: unknown node ${id}`);
    for (const c of map.curves)
      for (const [k, v] of Object.entries(c.params))
        if (!inputIds.has(v)) problems.push(`curve ${c.id}: parameter ${k} points at unknown value ${v}`);
  }

  // Derived values resolve in declaration order, so a cycle is impossible by construction.
  const declared = new Set(p.findings.map((f) => f.id));
  for (const d of p.derived) {
    for (const a of d.args)
      if (typeof a === "string" && !declared.has(a))
        problems.push(`derived ${d.id}: ${a} is not a finding or an earlier derived value`);
    declared.add(d.id);
  }

  const findingOf = new Map(p.findings.map((f) => [f.id, f]));
  const walk = (c: Condition, ruleId: string): void => {
    if ("all" in c) c.all.forEach((x) => walk(x, ruleId));
    else if ("any" in c) c.any.forEach((x) => walk(x, ruleId));
    else if ("not" in c) walk(c.not, ruleId);
    else if (!inputIds.has(c.f)) problems.push(`rule ${ruleId}: unknown finding ${c.f}`);
    else {
      /*
       * A condition that names a value the control cannot produce is a rule
       * nothing can fire, which is the defect this project is written against,
       * and a renamed option is how it arrives: the rule keeps the old spelling
       * and goes quiet with a green suite.
       */
      const f = findingOf.get(c.f);
      /*
       * `recorded` is read from something that can be without a value: a
       * number that starts not measured, or a value derived from one. On a
       * finding that always holds a value the leaf could never be false, which
       * is a check nothing can trip.
       */
      if ("recorded" in c) {
        if (f && !(f.kind === "number" && f.initial === undefined))
          problems.push(`rule ${ruleId}: ${c.f} always holds a value, so asking whether it was recorded can never say no`);
        return;
      }
      if (!f) return;
      const multi = f.kind === "multi";
      if ("has" in c) {
        if (!multi) problems.push(`rule ${ruleId}: ${c.f} is read with has, which belongs to a multi finding`);
        else if (!f.options!.includes(c.has)) problems.push(`rule ${ruleId}: "${c.has}" is not an option of ${c.f}`);
      } else if (multi && !("eq" in c && c.eq === "")) {
        problems.push(`rule ${ruleId}: ${c.f} is a multi finding and is read with has`);
      } else if (f.kind === "choice") {
        for (const v of "eq" in c ? [c.eq] : "in" in c ? c.in : [])
          if (!f.options!.includes(v)) problems.push(`rule ${ruleId}: "${v}" is not an option of ${c.f}`);
      }
    }
  };

  for (const c of map.cells) if (c.openWhen) walk(c.openWhen, `node ${c.id}, openWhen`);
  {
    const ruleIds = new Set(p.rules.map((r) => r.id));
    const overlayIds = new Set((p.overlays ?? []).map((o) => o.id));
    for (const c of map.cells) {
      const seen = new Set<string>();
      for (const k of c.causes ?? []) {
        if (seen.has(k.id)) problems.push(`node ${c.id}: cause ${k.id} declared twice`);
        seen.add(k.id);
        if (c.vacant) problems.push(`node ${c.id}: a vacant slot has no causes`);
        if (k.overlay && !overlayIds.has(k.overlay)) problems.push(`node ${c.id}, cause ${k.id}: unknown overlay ${k.overlay}`);
        for (const id of [...(k.recordedBy ?? []), ...(k.suspectedBy ?? [])])
          if (!ruleIds.has(id)) problems.push(`node ${c.id}, cause ${k.id}: unknown rule ${id}`);
        /*
         * A footprint lights only on a recorded fact. An indication to look is
         * not evidence of the disease, so a reach that rested on a suspicion
         * would be an inference resting on an indication. An emergency is
         * defined by what it has injured and is never lent to.
         */
        if (k.reach) {
          const at = `node ${c.id}, cause ${k.id}`;
          if (!k.recordedBy?.length) problems.push(`${at}: a reach lights only on a recorded fact, and this one names no rule that records it`);
          if (k.suspectedBy?.length) problems.push(`${at}: a reach never rests on a suspicion; drop suspectedBy or drop the reach`);
          if (c.kind === "emergency") problems.push(`${at}: an emergency is defined by what it has injured, and is never reached`);
          for (const id of k.reach.from) {
            if (id === c.id) problems.push(`${at}: a cell does not reach itself`);
            else if (!nodeIds.has(id)) problems.push(`${at}: reaches from unknown node ${id}`);
          }
        }
      }
    }
  }

  for (const f of p.findings) {
    if (f.kind === "number" && f.start !== undefined) {
      if (f.min === undefined || f.max === undefined || f.start < f.min || f.start > f.max) problems.push(`finding ${f.id}: its start is outside its own range`);
      else if (Math.abs((f.start - f.min) / (f.step ?? 1) - Math.round((f.start - f.min) / (f.step ?? 1))) > 1e-9) problems.push(`finding ${f.id}: its start is off the slider's own step grid`);
    }
    if (f.floor === undefined) continue;
    // Two ways of saying not recorded on one slider would be two states with one meaning.
    if (f.initial === undefined) { problems.push(`finding ${f.id}: a number that starts not measured needs no floor sentinel`); continue; }
    if (f.kind !== "number" || f.min === undefined) problems.push(`finding ${f.id}: a floor belongs to a number with a minimum`);
    else {
      if (!(f.floor > f.min)) problems.push(`finding ${f.id}: the floor sits above the minimum, which is the not-recorded position`);
      if (f.initial !== f.min) problems.push(`finding ${f.id}: a slider with a floor starts not recorded`);
      const step = f.step ?? 1;
      if (Math.abs((f.floor - f.min) / step - Math.round((f.floor - f.min) / step)) > 1e-9) problems.push(`finding ${f.id}: the floor is off the slider's own step grid`);
    }
  }

  for (const f of p.findings)
    for (const c of f.confoundedBy ?? []) {
      walk(c.when, `finding ${f.id}, confounder ${c.id}`);
      for (const v of c.values)
        if (!(f.kind === "toggle" ? ["true", "false"] : f.options ?? []).includes(v)) problems.push(`finding ${f.id}, confounder ${c.id}: ${v} is not a value this test has`);
      if (/"op":/.test(JSON.stringify(c.when))) problems.push(`finding ${f.id}, confounder ${c.id}: a confounder is a recorded fact, not a number`);
    }

  /*
   * A prevalence row names cells that can hold one. A vacant slot has no
   * entity, and an emergency is never held open, so a figure filed against
   * either would be a number nothing reads.
   */
  {
    const seen = new Set<string>();
    const cellOf = new Map(map.cells.map((c) => [c.id, c]));
    for (const r of p.prevalence ?? []) {
      if (seen.has(r.id)) problems.push(`prevalence ${r.id}: declared twice`);
      seen.add(r.id);
      if (r.when) walk(r.when, `prevalence ${r.id}`);
      for (const id of r.cells) {
        const c = cellOf.get(id);
        if (!c) problems.push(`prevalence ${r.id}: unknown node ${id}`);
        else if (c.vacant) problems.push(`prevalence ${r.id}: ${id} is vacant and has no entity to count`);
        else if (c.kind === "emergency") problems.push(`prevalence ${r.id}: ${id} is an emergency, which is never held open`);
      }
    }
  }

  for (const r of p.rules) {
    walk(r.when, r.id);
    if (/"op":/.test(JSON.stringify(r.when)) && !r.cutoffs)
      problems.push(`rule ${r.id}: numeric cut-off without a cutoffs source tag`);
    if (r.shift.length === 0 && !r.alert) problems.push(`rule ${r.id}: shifts nothing and raises no alert`);
    for (const s of r.shift) {
      if (s.row && !rowIds.has(s.row)) problems.push(`rule ${r.id}: unknown row ${s.row}`);
      if (s.col && !colIds.has(s.col)) problems.push(`rule ${r.id}: unknown col ${s.col}`);
      if (s.node && !nodeIds.has(s.node)) problems.push(`rule ${r.id}: unknown node ${s.node}`);
      if (s.overlay && !overlayIds.has(s.overlay)) problems.push(`rule ${r.id}: unknown overlay ${s.overlay}`);
    }
  }

  // A node that no rule can ever reach is dead on the map: either give it a clue or declare it vacant.
  if (p.map.requireClue) {
    const reachable = new Set<string>(
      p.rules.flatMap((r) => r.shift.flatMap((s) => (s.node ? [s.node] : s.col ? map.cells.filter((c) => c.col === s.col).map((c) => c.id) : []))),
    );
    for (const c of p.map.cells)
      if (!c.vacant && !reachable.has(c.id)) problems.push(`node ${c.id}: no rule can light it; give it a clue or mark it vacant`);
  }

  /*
   * Where a U tag may sit at all.
   *
   * The owner's rule is that [U] never appears in Present mode, and Present
   * mode keeps that rule by removing the thing. So a U tag is only honest on
   * something that can be removed without leaving a hole or silently
   * falsifying what is left: a pearl, a history point, a divergence, a
   * can't-miss item, a cause behind a mosaic factor, and a rule through its
   * cut-offs. A mosaic factor carries no tag of its own, by the way, and the
   * first version of this check tested one anyway: dead code of exactly the
   * kind the rule about a bed nothing can raise is written against. The rest
   * are load-bearing. A grid map must be full, so a node
   * cannot be dropped; a derived value cannot, because every rule that reads
   * it would quietly evaluate false and the room would see a rule that simply
   * never fires; a couple cannot, because the sliders would cross; a mosaic
   * needs three factors and a field map needs a curve. Stripping any of those
   * is worse than not authoring them, and the project already has the right
   * tool for a slot nothing can fill, which is `vacant` with the reason in
   * teach, not a tag that Present mode has to work around.
   */
  const unstrippable: [string, { id: string; src?: Src }[]][] = [
    ["node", p.map.cells],
    ["derived", p.derived],
    ["couple", p.couples ?? []],
    ["curve", isGrid(p.map) ? [] : p.map.curves],
  ];
  for (const [what, xs] of unstrippable)
    for (const x of xs)
      if (x.src === "U")
        problems.push(
          `${what} ${x.id}: tagged U, and Present mode cannot remove a ${what} without leaving a hole` +
            (what === "node" ? "; card it or mark it vacant with the reason in teach" : "; card it or do not author it"),
        );

  /*
   * A bed nothing can raise is the same defect as an alert nothing can fire,
   * and Present mode is where it appears: the lecture surface strips every
   * U-tagged rule, so a bed reached only by one of those prints to a room and
   * cannot be reached from the console in front of it. This is the can't-miss
   * defect in another costume, and that one was found in a room.
   */
  const bedRules = new Map<string, string[]>((p.damage ?? []).map((d) => [d.id, []]));
  for (const r of p.rules)
    for (const s of r.shift)
      if (s.damage !== undefined) {
        const seenRules = bedRules.get(s.damage);
        if (seenRules === undefined) problems.push(`rule ${r.id}: unknown damage bed ${s.damage}`);
        else if (r.cutoffs !== "U") seenRules.push(r.id);
      }
  for (const [bed, rs] of bedRules)
    if (rs.length === 0) problems.push(`damage ${bed}: no rule that survives Present mode can raise it`);

  for (const t of p.topics ?? [])
    for (const k of Object.keys(t.values)) if (!inputIds.has(k)) problems.push(`topic ${t.id}: unknown finding ${k}`);
  // A declared patient sets a control to something the control can hold.
  for (const [what, xs] of [["topic", p.topics ?? []], ["preset", p.presets]] as const)
    for (const x of xs)
      for (const [k, v] of Object.entries(x.values)) {
        const f = findingOf.get(k);
        // A control converted in place leaves its old value behind in whoever set it: a toggle's `true` is
        // not a string, so a check that read only strings let it through to a choice no rule could then read.
        if (f?.kind === "choice" && (typeof v !== "string" || !f.options!.includes(v))) problems.push(`${what} ${x.id}: ${typeof v === "string" ? `"${v}"` : String(v)} is not an option of ${k}`);
        if (f?.kind === "multi") for (const o of chosen(v)) if (!f.options!.includes(o)) problems.push(`${what} ${x.id}: "${o}" is not an option of ${k}`);
      }

  for (const c of p.changes ?? [])
    for (const l of c.links) if (!anyId(l)) problems.push(`change ${c.id}: unknown link ${l}`);
  const standardIds = (p.standards ?? []).map((s) => s.id);
  for (const d of p.divergences ?? []) {
    for (const sid of standardIds)
      if (!d.values[sid]) problems.push(`divergence ${d.id}: no wording for standard ${sid}`);
    for (const k of Object.keys(d.values))
      if (!standardIds.includes(k)) problems.push(`divergence ${d.id}: unknown standard ${k}`);
    for (const l of d.links ?? []) if (!anyId(l)) problems.push(`divergence ${d.id}: unknown link ${l}`);
  }
  for (const h of p.history ?? []) {
    if (h.kind === "drug" && !h.drugClass) problems.push(`history ${h.id}: a drug point must name the class it opened`);
    if (h.kind === "guideline" && !h.body) problems.push(`history ${h.id}: a guideline point must name the body responsible`);
  }
  for (const pe of p.pearls ?? [])
    for (const l of pe.links) if (!anyId(l)) problems.push(`pearl ${pe.id}: unknown link ${l}`);

  for (const f of p.mosaic?.factors ?? []) {
    for (const c of f.profiles) if (!nodeIds.has(c)) problems.push(`mosaic ${f.id}: unknown node ${c}`);
    for (const c of f.causes) if (c.overlay && !overlayIds.has(c.overlay)) problems.push(`mosaic ${f.id}: unknown overlay ${c.overlay}`);
    for (const c of f.causes)
      for (const id of [...(c.recordedBy ?? []), ...(c.suspectedBy ?? [])])
        if (!ruleIds.has(id)) problems.push(`mosaic ${f.id}, cause ${c.label}: unknown rule ${id}`);
  }

  {
    const factors = new Map((p.mosaic?.factors ?? []).map((f) => [f.id, f]));
    const pairs = new Set<string>();
    for (const c of p.mosaic?.couplings ?? []) {
      const name = `coupling ${c.from} to ${c.to}`;
      for (const id of [c.from, c.to]) if (!factors.has(id)) problems.push(`${name}: unknown factor ${id}`);
      if (c.from === c.to) problems.push(`${name}: a factor coupled to itself`);
      if (pairs.has(`${c.from}>${c.to}`)) problems.push(`${name}: declared twice`);
      pairs.add(`${c.from}>${c.to}`);
      // A coupling carries its source's own share. A source no cell can fill
      // never has one, so the coupling could never move anything: a bed nothing can raise.
      if (factors.get(c.from)?.profiles.length === 0)
        problems.push(`${name}: ${c.from} drives no cell, so this coupling could never move anything`);
      for (const id of c.through ?? [])
        if (!factors.get(c.from)?.profiles.includes(id)) problems.push(`${name}: ${id} is not a cell ${c.from} drives`);
      for (const id of c.ifOverlay ?? []) if (!overlayIds.has(id)) problems.push(`${name}: unknown overlay ${id}`);
    }
  }

  /*
   * Figures. A figure is raised from a place the pocket already has, cites
   * cards the compiled index holds, and is whole as written: an arrow has both
   * its ends, a grid is full, an interval contains its estimate. A heat cell
   * may not be tagged U, for the reason a map node may not: Present mode would
   * have to leave a hole in a grid.
   */
  {
    const index = CITATIONS as Record<string, unknown>;
    const seen = new Set<string>();
    const stops = new Set((p.runs ?? []).flatMap((r) => r.stops.map((s) => `${r.id}/${s.id}`)));
    const stations = new Set((p.journey ?? []).map((s) => s.id));
    const bedIds = new Set((p.damage ?? []).map((d) => d.id));
    const vacant = new Set(p.map.cells.filter((c) => c.vacant).map((c) => c.id));
    for (const f of p.figures ?? []) {
      const at = `figure ${f.id}`;
      if (seen.has(f.id)) problems.push(`${at}: declared twice`);
      seen.add(f.id);
      // A raised id is one name space: a figure, a node and a history point are all raised by id.
      if (nodeIds.has(f.id) || historyIds.has(f.id)) problems.push(`${at}: shares its id with a node or a history point, and all three are raised by id`);
      for (const r of f.raisedFrom) {
        if (r.station !== undefined && !stations.has(r.station)) problems.push(`${at}: raised from station ${r.station}, which the journey does not declare`);
        if (r.factor !== undefined && !factorIds.has(r.factor)) problems.push(`${at}: raised from unknown mosaic factor ${r.factor}`);
        if (r.cell !== undefined && (!nodeIds.has(r.cell) || vacant.has(r.cell))) problems.push(`${at}: raised from ${r.cell}, which is not a cell a teacher can open`);
        if (r.overlay !== undefined && !overlayIds.has(r.overlay)) problems.push(`${at}: raised from unknown overlay ${r.overlay}`);
        if (r.damage !== undefined && !bedIds.has(r.damage)) problems.push(`${at}: raised from unknown damage bed ${r.damage}`);
        if (r.stop !== undefined && !stops.has(r.stop)) problems.push(`${at}: raised from unknown run stop ${r.stop}`);
      }
      const adapted = /^Adapted from /.test(f.caption);
      if (f.credit === "adapted" && !adapted) problems.push(`${at}: a redraw of someone's table or figure opens its caption "Adapted from" with the citation`);
      if (f.credit === "own" && /Adapted from/.test(f.caption)) problems.push(`${at}: its credit is its own, and its caption says "Adapted from"; decide which it is`);
      const data = figureData(f);
      for (const id of new Set([...f.cards, ...data.flatMap((d) => d.cards)]))
        if (!(id in index)) problems.push(`${at}: cites ${id}, which is not a card in the compiled index`);
      const ids = (xs: { id: string }[], what: string) => {
        const s = new Set<string>();
        for (const x of xs) { if (s.has(x.id)) problems.push(`${at}: ${what} ${x.id} declared twice`); s.add(x.id); }
        return s;
      };
      ids(f.lines, "line");
      switch (f.kind) {
        case "diagram": {
          const groups = ids(f.groups, "group"), nodes = ids(f.nodes, "node"), edges = ids(f.edges, "edge");
          ids(f.sites ?? [], "site");
          const slot = new Set<string>();
          for (const n of f.nodes) {
            if (slot.has(`${n.col}/${n.row}`)) problems.push(`${at}: two nodes share lattice slot ${n.col}/${n.row}`);
            slot.add(`${n.col}/${n.row}`);
          }
          for (const x of [...f.nodes, ...f.edges, ...(f.sites ?? [])]) if (!groups.has(x.group)) problems.push(`${at}: ${x.id} is in unknown group ${x.group}`);
          for (const e of f.edges) for (const end of [e.from, e.to]) if (!nodes.has(end)) problems.push(`${at}: edge ${e.id} runs to unknown node ${end}`);
          for (const s of f.sites ?? []) if (!nodes.has(s.on) && !edges.has(s.on)) problems.push(`${at}: site ${s.id} acts on ${s.on}, which is neither a node nor an edge`);
          for (const g of f.groups) if (![...f.nodes, ...f.edges, ...(f.sites ?? [])].some((x) => x.group === g.id)) problems.push(`${at}: group ${g.id} reveals nothing`);
          break;
        }
        case "paired": ids(f.series, "series"); break;
        case "rows":
          ids(f.rows, "row"); ids(f.columns, "column");
          for (const r of f.rows) if (r.cells.length !== f.columns.length) problems.push(`${at}: row ${r.id} has ${r.cells.length} cells for ${f.columns.length} columns`);
          break;
        case "ladder":
          ids(f.rungs, "rung");
          for (let i = 1; i < f.rungs.length; i++) if (!(f.rungs[i].at > f.rungs[i - 1].at)) problems.push(`${at}: rungs are written in ascending order`);
          break;
        case "tiers": {
          const tiers = ids(f.tiers, "tier");
          ids(f.items, "item");
          for (const i of f.items) if (!tiers.has(i.tier)) problems.push(`${at}: item ${i.id} is in unknown tier ${i.tier}`);
          for (const t of f.tiers) if (!f.items.some((i) => i.tier === t.id)) problems.push(`${at}: tier ${t.id} holds nothing`);
          break;
        }
        case "heat": {
          const rows = ids(f.rows, "row"), cols = ids(f.cols, "column"), levels = ids(f.levels, "level");
          const filled = new Set<string>();
          for (const c of f.cells) {
            if (!rows.has(c.row) || !cols.has(c.col)) problems.push(`${at}: cell ${c.row}/${c.col} is off the grid`);
            if (!levels.has(c.level)) problems.push(`${at}: cell ${c.row}/${c.col} has unknown level ${c.level}`);
            if (filled.has(`${c.row}/${c.col}`)) problems.push(`${at}: cell ${c.row}/${c.col} declared twice`);
            filled.add(`${c.row}/${c.col}`);
            if (c.src === "U") problems.push(`${at}: cell ${c.row}/${c.col} is tagged U, and Present mode cannot remove a cell without leaving a hole in the grid`);
          }
          for (const r of f.rows) for (const c of f.cols) if (!filled.has(`${r.id}/${c.id}`)) problems.push(`${at}: no cell at ${r.id}/${c.id}; a grid is full`);
          break;
        }
        case "forest":
          ids([...f.rows, ...(f.pooled ?? [])], "row");
          for (const r of [...f.rows, ...(f.pooled ?? [])]) if (!(r.lo <= r.est && r.est <= r.hi)) problems.push(`${at}: row ${r.id} has an estimate of ${r.est} outside its own interval, ${r.lo} to ${r.hi}`);
          break;
      }
    }
  }

  // A can't-miss item nothing can detect is a poster, not a safety net.
  for (const cm of p.cantMiss)
    for (const id of cm.detectedBy) {
      const rule = p.rules.find((r) => r.id === id);
      if (!rule) problems.push(`cantMiss ${cm.id}: unknown rule ${id}`);
      else if (!rule.alert) problems.push(`cantMiss ${cm.id}: rule ${id} raises no alert`);
    }

  for (const pr of p.presets)
    for (const k of Object.keys(pr.values)) if (!inputIds.has(k)) problems.push(`preset ${pr.id}: unknown finding ${k}`);

  // A couple has to be reachable on the sliders it couples, or the engine would
  // push a value the control cannot represent and the two would fight.
  const byId = new Map(p.findings.map((f) => [f.id, f]));
  for (const c of p.couples ?? []) {
    for (const side of [c.upper, c.lower]) {
      const f = byId.get(side);
      if (!f) { problems.push(`couple ${c.id}: unknown finding ${side}`); continue; }
      if (f.kind !== "number") problems.push(`couple ${c.id}: ${side} is not a number finding`);
    }
    const hi = byId.get(c.upper), lo = byId.get(c.lower);
    if (hi?.kind === "number" && lo?.kind === "number") {
      const step = Math.max(hi.step ?? 1, lo.step ?? 1);
      if (c.gap < step) problems.push(`couple ${c.id}: gap ${c.gap} is below the ${step} the sliders step in`);
      if (c.gap % step !== 0) problems.push(`couple ${c.id}: gap ${c.gap} is not a whole number of ${step} steps`);
      if ((hi.max ?? 0) - (lo.min ?? 0) < c.gap) problems.push(`couple ${c.id}: the ranges cannot hold a gap of ${c.gap}`);
      /*
       * A pressure is taken as a pair. Where its members start not measured,
       * both do, one gesture records both, and each says where it lands when
       * the gesture was on the other.
       */
      const open = [hi, lo].filter((f) => f.initial === undefined);
      if (open.length === 1) problems.push(`couple ${c.id}: ${open[0].id} starts not measured and its partner does not; the two are recorded as a pair`);
      if (open.length === 2) {
        for (const f of open) if (f.start === undefined) problems.push(`couple ${c.id}: ${f.id} starts not measured and does not say where it lands when the pair is recorded`);
        if (hi.start !== undefined && lo.start !== undefined && hi.start - lo.start < c.gap) problems.push(`couple ${c.id}: the two starts break apart by less than the gap of ${c.gap}`);
      }
    }
  }
  /*
   * A preset or a topic is laid over the defaults, so it is checked over them.
   * The pair used to be compared only where a patch set both numbers, and a
   * topic that set the diastolic alone, above the default systolic, passed: the
   * one it did not mention was the one it broke.
   */
  const initial = new Map(p.findings.map((f) => [f.id, f.initial]));
  const laid = (patch: Values, id: string) => (patch[id] !== undefined ? patch[id] : initial.get(id));
  const patients: [string, Values][] = [
    ...p.presets.map((pr): [string, Values] => [`preset ${pr.id}`, pr.values]),
    ...(p.topics ?? []).map((t): [string, Values] => [`topic ${t.id}`, t.values]),
  ];
  // A stop's patch lands on whoever is on screen, so it is held to the same rule as it stands: both or neither.
  const patches: [string, Values][] = [
    ...patients,
    ...(p.runs ?? []).flatMap((r) => r.stops.filter((s) => s.values).map((s): [string, Values] => [`run ${r.id}, stop ${s.id}`, s.values!])),
  ];
  for (const [name, patch] of patches)
    for (const c of p.couples ?? []) {
      if (initial.get(c.upper) !== undefined || initial.get(c.lower) !== undefined) continue;
      const hi = patch[c.upper] !== undefined, lo = patch[c.lower] !== undefined;
      if (hi !== lo) problems.push(`${name}: records ${hi ? c.upper : c.lower} without ${hi ? c.lower : c.upper}; a pair that starts not measured is recorded whole`);
    }
  for (const [name, patch] of patients) {
    for (const c of p.couples ?? []) {
      const hi = laid(patch, c.upper), lo = laid(patch, c.lower);
      if (typeof hi === "number" && typeof lo === "number" && hi - lo < c.gap)
        problems.push(`${name}: ${c.upper} ${hi} and ${c.lower} ${lo} break ${c.id}`);
    }
  }

  if (problems.length) throw new Error(`Pocket ${p.id} failed checks:\n- ${problems.join("\n- ")}`);
  return p;
}

/** Live teaching runs only rules whose cut-offs are sourced: an unsourced number never reaches a learner. */
/**
 * Present mode. Nothing unverified reaches a room: a cut-off we cannot card, a
 * history point whose year is a placeholder, a pearl or a divergence resting on
 * a secondary reading. The owner's rule is that [U] never appears in Present
 * mode, so this strips it rather than dimming it.
 *
 * It used to claim a practice change among those, which it has never been able
 * to do, because a change carries a grade and a verification date and no source
 * tag at all. What keeps the rule true is not the list below but the pair of
 * load-time checks above: a tag is refused wherever removing the thing would
 * leave a hole, so everything that can carry one can also go. The guarantee is
 * asserted by a walk of the whole tree in `tests/present.test.ts`, because a
 * filter written field by field has the same hole as a gate that names one
 * pocket, and this one had it.
 */
export function presentable(p: Pocket): Pocket {
  const keep = <T extends { src?: Src }>(xs: T[] | undefined) => (xs ?? []).filter((x) => x.src !== "U");
  const rules = p.rules.filter((r) => r.cutoffs !== "U");
  const live = new Set(rules.map((r) => r.id));
  return {
    ...p,
    rules,
    /*
     * A can't-miss item is only as good as the rule that fires it. Stripping a
     * U-tagged rule used to leave its alert standing on the lecture surface
     * with nothing behind it: in the cardiorenal pocket that was cardiogenic
     * shock and hyperkalemia, two of the three, printed to a room and
     * undetectable. An alert that cannot fire is worse than an absent one,
     * because it reads as cover. Its own U tag is dropped here too, which the
     * rule about U never reaching Present mode already required.
     */
    cantMiss: p.cantMiss.filter(
      (cm) => cm.src !== "U" && cm.detectedBy.some((id) => live.has(id)),
    ),
    history: keep(p.history),
    pearls: keep(p.pearls),
    divergences: keep(p.divergences),
    prevalence: p.prevalence ? keep(p.prevalence) : p.prevalence,
    // A cause tagged U goes and the cell stays: the map must be full, its list of culprits need not be.
    // A reach goes with the last rule that could record it: a footprint nothing can light is a bed nothing can raise.
    map: {
      ...p.map,
      cells: p.map.cells.map((c) =>
        c.causes
          ? {
              ...c,
              causes: keep(c.causes)
                .map((k) => ({ ...k, recordedBy: k.recordedBy?.filter((id) => live.has(id)), suspectedBy: k.suspectedBy?.filter((id) => live.has(id)) }))
                .filter((k) => !k.reach || (k.recordedBy ?? []).length > 0),
            }
          : c),
    } as PocketMap,
    mosaic: p.mosaic
      ? { ...p.mosaic, factors: p.mosaic.factors.map((f) => ({ ...f, causes: keep(f.causes) })) }
      : p.mosaic,
    // A U datum goes and the figure stays, unless nothing is left of it to draw.
    figures: p.figures ? p.figures.map(presentFigure).filter((f): f is Figure => f !== null) : p.figures,
  };
}
