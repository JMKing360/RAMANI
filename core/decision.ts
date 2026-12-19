// Topics, practice changes and decision items. Like the rest of the core, this file knows no disease:
// everything it reasons about comes from the pocket.
import { MULTI_SEP, chosen, isGrid, type AxisId, type Change, type Divergence, type HistoryPoint, type MosaicCoupling, type Pocket, type Rule, type Values } from "./schema";
import type { CellResult, Profile, Step, Tier } from "./profile";

// Combine topic bundles into one composite patient. When two topics set the same finding,
// the finding's merge mode decides (max or min keeps the more abnormal value; default: last wins).
export function combineTopics(pocket: Pocket, topicIds: string[]): Values {
  const out: Values = {};
  const mode = new Map(pocket.findings.map((f) => [f.id, f.merge ?? "last"]));
  // A choice declares its options in order of abnormality, so the same merge
  // mode reads their position. It has to: once a sign has three states, raised,
  // not raised and nobody looked, "last wins" lets a topic that documents a
  // normal neck erase the raised one another topic brought, in whichever order
  // the teacher happened to click them.
  const rank = new Map(pocket.findings.map((f) => [f.id, f.options ?? []]));
  // Two topics that each record something under one multi finding record both.
  const multi = new Set(pocket.findings.filter((f) => f.kind === "multi").map((f) => f.id));
  for (const id of topicIds) {
    const t = (pocket.topics ?? []).find((x) => x.id === id);
    if (!t) throw new Error(`unknown topic ${id}`);
    for (const [k, v] of Object.entries(t.values)) {
      const prev = out[k];
      const m = mode.get(k);
      if (multi.has(k)) {
        const both = new Set([...chosen(prev), ...chosen(v)]);
        out[k] = (rank.get(k) ?? []).filter((o) => both.has(o)).join(MULTI_SEP);
      } else if (typeof prev === "number" && typeof v === "number" && m === "max") out[k] = Math.max(prev, v);
      else if (typeof prev === "number" && typeof v === "number" && m === "min") out[k] = Math.min(prev, v);
      else if (typeof prev === "boolean" && typeof v === "boolean") out[k] = prev || v;
      else if (typeof prev === "string" && typeof v === "string" && (m === "max" || m === "min")) {
        const order = rank.get(k) ?? [];
        const later = order.indexOf(v) > order.indexOf(prev);
        out[k] = (m === "max") === later ? v : prev;
      } else out[k] = v;
    }
  }
  return out;
}

// Practice changes relevant to this profile: linked to a leading cell, an active row, an overlay in play or a fired rule.
export function relevantChanges(pocket: Pocket, profile: Profile): Change[] {
  const live = new Set<string>([
    ...profile.top.map((c) => c.id),
    ...profile.activeRows,
    ...profile.overlays.map((o) => o.id),
    ...profile.fired.map((r) => r.id),
  ]);
  return (pocket.changes ?? [])
    .filter((c) => c.links.some((l) => live.has(l)))
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Months since a change was last checked against its sources, from a given date.
export function monthsSince(verified: string, today: Date): number {
  const v = new Date(verified + "T00:00:00Z");
  return (today.getUTCFullYear() - v.getUTCFullYear()) * 12 + (today.getUTCMonth() - v.getUTCMonth());
}

export interface DecisionItem {
  question: string;
  options: { id: string; text: string; correct: boolean; rule: Rule; fired: boolean }[];
  answer: Rule;
  why: string;
}

const order = (r: Rule) => [r.station ?? 9, r.priority ?? 50] as const;

/*
 * "Which step comes first?" This asks what to do, and the journey says what to
 * meet, which are not the same order and were read as if they were. Station 1
 * is Complaint and station 2 is Can't miss, because that is the order a
 * clinician meets an encounter in, so a pregnant woman at 168 over 112 with
 * weakness and a low potassium was told the first step was to measure
 * aldosterone and renin, with lowering the pressure within the hour offered
 * beside it as a wrong answer. A fellow who answered correctly was marked
 * wrong, on the surface fellows actually touch.
 *
 * So a fired rule that detects a can't-miss item the patient can still have
 * leads, whatever station it sits at, and the rest keep the journey order
 * under it. The band comes from the pocket's own `detectedBy`, not from a
 * station number, because the core knows no disease and no pocket's numbering
 * is the engine's to assume. Distractors are later steps this patient also
 * needs, then steps the findings do not call for. Deterministic: same
 * findings, same item.
 */
export function decisionItem(pocket: Pocket, profile: Profile, size = 4): DecisionItem | null {
  const guarding = new Set(profile.cantMiss.flatMap((c) => c.detectedBy));
  const band = (r: Rule) => (guarding.has(r.id) ? 0 : 1);
  const fired = profile.alerts
    .slice()
    .sort(
      (a, b) =>
        band(a) - band(b) ||
        order(a)[0] - order(b)[0] ||
        order(a)[1] - order(b)[1] ||
        pocket.rules.indexOf(a) - pocket.rules.indexOf(b),
    );
  if (fired.length === 0) return null;
  // A step the learner can take is one that moves the profile. Rules that only
  // orient the reader still teach, and still appear as options, but they are not
  // the answer to "what comes first": otherwise an observation at the bedside
  // outranks confirming resistance. That preference stays inside the leading
  // band, so safety is never passed over for something that happens to shift.
  const lead = fired.filter((r) => band(r) === band(fired[0]));
  // A reading a recorded drug can explain is never the answer to "what comes
  // first": the fellow who chose to deal with the drug would be marked wrong.
  const sound = (r: Rule) => profile.discounted[r.id] === undefined;
  const answer = lead.find((r) => r.shift.length > 0 && sound(r)) ?? lead.find(sound) ?? lead[0];
  const firedIds = new Set(profile.fired.map((r) => r.id));
  // Without removing the answer first, the distractors were drawn from the same
  // list and it appeared twice whenever it was not the very first of them: both
  // copies marked correct, one distractor lost, two options on the same key.
  // Reached by a patient on three drugs and a diuretic.
  const later = fired.filter((r) => r.id !== answer.id).slice(0, size - 2);
  const unneeded = pocket.rules.filter((r) => r.alert && !firedIds.has(r.id) && r.station !== answer.station);
  const seen = new Set<string>();
  const pool = [answer, ...later, ...unneeded].filter((r) => !seen.has(r.id) && seen.add(r.id)).slice(0, size);
  // One option is not a question.
  if (pool.length < 2) return null;
  // stable shuffle by id so the answer is not always first
  const opts = pool
    .map((r) => ({ id: r.id, text: r.alert!, correct: r.id === answer.id, rule: r, fired: firedIds.has(r.id) }))
    .sort((a, b) => hash(a.id) - hash(b.id));
  return {
    question: "Which step comes first for this patient?",
    options: opts,
    answer,
    why: answer.because,
  };
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export interface MosaicPull {
  profiles: { id: string; by: string[] }[]; // map cells, shared ones first
  /*
   * `here` says what this patient's record supports: "recorded" on a fact that
   * names the cause, "suspected" on a fact or a scored overlay that only raises
   * it. It is absent without a profile and absent when nothing bears on it.
   */
  causes: { label: string; grade: Rule["grade"]; cards: string[]; overlay?: string; by: string[]; here?: "recorded" | "suspected" }[]; // one cause that explains several pulled pieces comes first
}

// Pull several of Page's factors at once. Profiles and causes are merged; anything that more than one
// pulled factor points to rises to the top, because one cause that explains several pieces is the
// parsimonious answer. Ties keep the patient's own weight, then the pocket's order.
export function pullMosaic(pocket: Pocket, factorIds: string[], profile?: Profile): MosaicPull {
  const factors = (pocket.mosaic?.factors ?? []).filter((f) => factorIds.includes(f.id));
  const weight = new Map((profile?.cells ?? []).map((c) => [c.id, c.weight]));
  const prof = new Map<string, string[]>();
  const cause = new Map<string, MosaicPull["causes"][number]>();
  const inPlay = new Set((profile?.overlays ?? []).map((o) => o.id));
  const fired = new Set((profile?.fired ?? []).map((r) => r.id));
  const hereFor = (c: { overlay?: string; recordedBy?: string[]; suspectedBy?: string[] }): MosaicPull["causes"][number]["here"] => {
    if (!profile) return undefined;
    if (c.recordedBy?.some((id) => fired.has(id))) return "recorded";
    if (c.suspectedBy?.some((id) => fired.has(id)) || (c.overlay !== undefined && inPlay.has(c.overlay))) return "suspected";
    return undefined;
  };
  for (const f of factors) {
    for (const id of f.profiles) prof.set(id, [...(prof.get(id) ?? []), f.id]);
    for (const c of f.causes) {
      const key = c.label.toLowerCase();
      const prev = cause.get(key);
      const here = hereFor(c);
      if (prev) {
        if (!prev.by.includes(f.id)) prev.by.push(f.id);
        prev.cards = [...new Set([...prev.cards, ...c.cards])];
        // The same cause under two factors is one cause, and the stronger statement about it stands.
        if (here === "recorded" || (here && !prev.here)) prev.here = here;
      } else {
        cause.set(key, {
          label: c.label, grade: c.grade, cards: [...c.cards], by: [f.id],
          ...(c.overlay !== undefined ? { overlay: c.overlay } : {}),
          ...(here ? { here } : {}),
        });
      }
    }
  }
  const order = (pocket.mosaic?.factors ?? []).map((f) => f.id);
  const profiles = [...prof.entries()]
    .map(([id, by]) => ({ id, by }))
    .sort((a, b) => b.by.length - a.by.length || (weight.get(b.id) ?? 0) - (weight.get(a.id) ?? 0));
  const causes = [...cause.values()]
    .map((c) => ({ ...c, by: c.by.sort((a, b) => order.indexOf(a) - order.indexOf(b)) }))
    .sort((a, b) => b.by.length - a.by.length);
  return { profiles, causes };
}

/*
 * How far a coupling carries its source's share. These are a drawing
 * convention and not physiology: no card in this base carries a coefficient
 * for any coupling, so a number here cannot be a measurement and is never
 * printed. What they encode is ordinal and nothing more: an indirect move is
 * always drawn smaller than the direct one that causes it, and a conditional
 * coupling smaller than an obligate one.
 */
export const COUPLING_SCALE = { obligate: 0.5, conditional: 0.25 } as const;

export interface FactorActivity {
  id: string;
  /** The patient's own weight in the cells this factor drives. */
  direct: number;
  /** What the strongest coupling into this factor carries. The maximum, never the sum: two sources are not twice the evidence. */
  indirect: number;
  /** Every coupling into it that carries anything, strongest first. */
  via: { from: string; tier: MosaicCoupling["tier"]; share: number }[];
}

/*
 * Each factor's own share and what its neighbours lend it. One hop and no
 * further: a lent share is read off the source's direct share only, so a
 * coupling can never feed itself round a loop, and chemical driving volume
 * driving output does not hand output a share that began as an inference about
 * volume. Two hops would be an inference resting on an inference.
 */
export function mosaicActivity(pocket: Pocket, profile: Profile): FactorActivity[] {
  const factors = pocket.mosaic?.factors ?? [];
  /*
   * A cell's own weight, and not what a filed cell has lent it. A lent share is
   * not the patient's own, so it stays out of a factor's disc: counted here, a
   * reached cell would fill the disc its factor is lent a ring for, the ring
   * would no longer stand clear, and the loan would be said twice. It is said
   * once on each surface, as a lent step on the map and as a ring or a named
   * cause here.
   */
  const total = profile.cells.reduce((t, c) => t + c.raw, 0);
  const weight = new Map(profile.cells.map((c) => [c.id, c.reached && total > 0 ? (c.ownRaw ?? 0) / total : c.weight]));
  const sum = (ids: string[]) => ids.reduce((t, id) => t + (weight.get(id) ?? 0), 0);
  const cellsOf = new Map(factors.map((f) => [f.id, f.profiles]));
  // An overlay the patient cannot have is already out of profile.overlays, so a
  // coupling that waits on a ruled-out entity is withdrawn with it.
  const inPlay = new Set(profile.overlays.map((o) => o.id));
  return factors.map((f) => {
    const via = (pocket.mosaic?.couplings ?? [])
      .filter((c) => c.to === f.id && (!c.ifOverlay || c.ifOverlay.some((o) => inPlay.has(o))))
      .map((c) => ({ from: c.from, tier: c.tier, share: sum(c.through ?? cellsOf.get(c.from) ?? []) * COUPLING_SCALE[c.tier] }))
      .filter((v) => v.share > 0)
      .sort((a, b) => b.share - a.share);
    return { id: f.id, direct: sum(f.profiles), indirect: via[0]?.share ?? 0, via };
  });
}

export interface AcrossMap {
  /** Emergencies a fired rule has detected, not the ones that merely could happen. */
  cantMiss: { id: string; label: string }[];
  /** Causes and modifiers in play, strongest first. */
  causes: { id: string; label: string; axis?: AxisId }[];
  /** Beds the exposure has already damaged. */
  damage: { id: string; label: string }[];
  bedsTotal: number;
  /** Rows the patient is in where no cell has a clue. */
  unplaced: string[];
}

/*
 * What the profile holds that no cell can show. A cause that cuts across the
 * map has no cell by definition, a damaged bed is kept off the map by rule,
 * because damage is not a cause, and an emergency defined by the organ it has
 * injured activates its row and lights nothing in it. All three lived in the
 * right rail only, and the room is never shown the right rail.
 */
export function acrossMap(pocket: Pocket, profile: Profile): AcrossMap {
  const fired = new Set(profile.fired.map((r) => r.id));
  const overlay = new Map((pocket.overlays ?? []).map((o) => [o.id, o]));
  const bed = new Map((pocket.damage ?? []).map((d) => [d.id, d]));
  const rowOf = new Map(pocket.map.cells.map((c) => [c.id, c.row]));
  return {
    cantMiss: profile.cantMiss.filter((c) => c.detectedBy.some((id) => fired.has(id))).map((c) => ({ id: c.id, label: c.label })),
    causes: profile.overlays.flatMap((o) => {
      const d = overlay.get(o.id);
      return d ? [{ id: o.id, label: d.label, ...(d.axes?.[0] ? { axis: d.axes[0] } : {}) }] : [];
    }),
    damage: profile.damage.flatMap((x) => (bed.get(x.id) ? [{ id: x.id, label: bed.get(x.id)!.label }] : [])),
    bedsTotal: profile.bedsTotal,
    // A row the patient is in where nothing on record points to any cell. The
    // possibilities are still held open there, level with one another, and the
    // map says that no clue separates them instead of leaving it to be guessed.
    unplaced: !isGrid(pocket.map)
      ? []
      : pocket.map.rows
          .filter((r) => profile.activeRows.includes(r.id))
          .filter((r) => !profile.cells.some((c) => c.weight > 0 && !c.open && rowOf.get(c.id) === r.id))
          .map((r) => r.label),
  };
}

export interface ReadoutLine { id: string; label: string; text: string; flag?: string }

/*
 * The derived values a pocket prints, for the patient in hand. Nothing is
 * printed from an input nobody recorded, and a number has two ways of saying
 * so: it holds no value at all, which is where a number that starts not
 * measured begins, or it sits at the minimum of a slider that declares a
 * `floor`, the sentinel under a pressure. The engine printed a night fall of
 * 140 from a night mean nobody had entered, and a renal perfusion pressure of
 * 77 from a blood pressure and a central venous pressure nobody had taken. A
 * difference that comes out below zero means its two ends were entered the
 * wrong way round, and nothing is printed for that either.
 */
export function readouts(pocket: Pocket, values: Values): ReadoutLine[] {
  const finding = new Map(pocket.findings.map((f) => [f.id, f]));
  const derived = new Map(pocket.derived.map((d) => [d.id, d]));
  const recorded = (id: string): boolean => {
    const f = finding.get(id);
    if (f) return f.kind !== "number" || (typeof values[id] === "number" && !(f.floor !== undefined && values[id] === f.min));
    const d = derived.get(id);
    return d ? d.args.every((a) => typeof a !== "string" || recorded(a)) : false;
  };
  return pocket.derived.flatMap((d) => {
    const v = values[d.id];
    if (!d.readout || typeof v !== "number" || v < 0 || !recorded(d.id)) return [];
    const text = d.as === "percent" ? `${Math.round(v * 100)}%` : `${v}${d.unit ? ` ${d.unit}` : ""}`;
    return [{ id: d.id, label: d.label, text, ...(d.flag && v < d.flag.below ? { flag: d.flag.text } : {}) }];
  });
}

export interface PulledCoupling {
  from: string;
  to: string;
  tier: MosaicCoupling["tier"];
  grade: Rule["grade"];
  because: string;
  cards: string[];
  /** What it carries in this patient, zero when its source cells hold nothing or its entity is not in play. */
  share: number;
}

/** The declared couplings into and out of the pulled factors, those carrying something first. */
export function pulledCouplings(pocket: Pocket, factorIds: string[], activity: FactorActivity[]): PulledCoupling[] {
  const on = new Set(factorIds);
  const carried = new Map(activity.flatMap((f) => f.via.map((v) => [`${v.from}>${f.id}`, v.share] as const)));
  return (pocket.mosaic?.couplings ?? [])
    .filter((c) => on.has(c.from) || on.has(c.to))
    .map((c) => ({ from: c.from, to: c.to, tier: c.tier, grade: c.grade, because: c.because, cards: c.cards, share: carried.get(`${c.from}>${c.to}`) ?? 0 }))
    .sort((a, b) => b.share - a.share);
}

// Divergences that bear on the patient in front of you: linked to a leading node, an active lane,
// an overlay in play or a rule that fired. Unlinked divergences always count as in play.
export function liveDivergences(pocket: Pocket, profile: Profile): Divergence[] {
  const live = new Set<string>([
    ...profile.top.map((c) => c.id),
    ...profile.activeRows,
    ...profile.overlays.map((o) => o.id),
    ...profile.fired.map((r) => r.id),
  ]);
  return (pocket.divergences ?? []).filter((d) => (d.links ?? []).some((l) => live.has(l)));
}


export interface Era {
  from: number;
  to: number | null;
  body: string | null;      // who was responsible for guidance across this stretch
  guideline: HistoryPoint | null;
  points: HistoryPoint[];
  classes: number;          // drug classes available by the end of this era, running
  agents: number;           // named agents available, running
  trials: number;           // trials reported by the end of this era, running
}

const year = (p: HistoryPoint) => Number(p.date.slice(0, 4));

/**
 * Group the history into eras, one per guidance report, and carry running totals.
 * Nothing is stored: every count is computed from the points, so a figure on a slide and the
 * evidence behind it cannot drift apart.
 */
export function eras(pocket: Pocket): Era[] {
  const points = [...(pocket.history ?? [])].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  if (!points.length) return [];
  // A textbook is guidance but not a committee, so it feeds the staircase without opening an era.
  const marks = points.filter((p) => p.kind === "guideline" && !p.informal);
  const bounds = marks.length ? marks.map(year) : [year(points[0])];
  if (bounds[0] > year(points[0])) bounds.unshift(year(points[0]));

  const classes = new Set<string>();
  const agents = new Set<string>();
  let trials = 0;
  const out: Era[] = [];
  for (let i = 0; i < bounds.length; i++) {
    const from = bounds[i];
    const to = i + 1 < bounds.length ? bounds[i + 1] : null;
    const mine = points.filter((p) => year(p) >= from && (to === null || year(p) < to));
    for (const p of mine) {
      if (p.kind === "drug") {
        if (p.drugClass) classes.add(p.drugClass);
        if (p.agent) agents.add(p.agent);
      }
      if (p.kind === "trial") trials += 1;
    }
    const guideline = mine.find((p) => p.kind === "guideline" && !p.informal && year(p) === from) ?? null;
    out.push({ from, to, body: guideline?.body ?? out[out.length - 1]?.body ?? null, guideline, points: mine, classes: classes.size, agents: agents.size, trials });
  }
  return out;
}

/** What is available today, counted from the same points the timeline draws. */
export function inventory(pocket: Pocket): { classes: string[]; agents: string[]; trials: number } {
  const points = pocket.history ?? [];
  return {
    classes: [...new Set(points.filter((p) => p.kind === "drug" && p.drugClass).map((p) => p.drugClass!))],
    agents: [...new Set(points.filter((p) => p.kind === "drug" && p.agent).map((p) => p.agent!))],
    trials: points.filter((p) => p.kind === "trial").length,
  };
}

/*
 * What the map says about a cell, in words. The map prints no figure (owner
 * ruling, 17 Dec 2026): a share was an authoring weight normalised, a flat one
 * spread over the open cells read as guesswork, and a percent claims a
 * calculation the engine cannot make. A lit cell has a step, an open cell a
 * tier from the prevalence table, and a cell the table has no row for says so.
 */
export const STEP_WORD: Record<Step, string> = { leading: "Leading", supported: "Supported", weak: "Weak" };
export const TIER_WORD: Record<Tier | "uncarded", string> = { common: "Common", uncommon: "Uncommon", rare: "Rare", uncarded: "Not carded" };

/*
 * What an open cell says on the map, which has to be what the rail says about
 * the same cell. The rail groups by `c.prevalence?.tier ?? "uncarded"` and the
 * map used its own expression with no fallback, so a cell the table has no row
 * for printed a bare "Open" on the surface the room is shown while the rail,
 * which the room never sees, called it Not carded. A word missing from a cell
 * reads as an oversight rather than as a statement, and the owner's ruling is
 * that such a cell says the prevalence is not carded and is weighted as a rare
 * one. One expression now, read by both.
 */
export const openWord = (c: { prevalence?: { tier: Tier } }): string =>
  `Open, ${TIER_WORD[c.prevalence?.tier ?? "uncarded"].toLowerCase()}`;
export const standing = (c: Pick<CellResult, "step" | "open" | "impossible" | "capped"> | undefined): string =>
  !c ? "" : c.impossible ? "Ruled out" : c.step ? STEP_WORD[c.step] : c.open ? "Open" : c.capped ? "Below the seventh" : "";

/** The results that close a cell: the findings its own `impossibleWhen` reads. */
export function closingTests(pocket: Pocket, cellId: string): string[] {
  const cell = pocket.map.cells.find((c) => c.id === cellId);
  const out: string[] = [];
  const walk = (c: unknown): void => {
    if (!c || typeof c !== "object") return;
    const o = c as Record<string, unknown>;
    if (Array.isArray(o.all)) o.all.forEach(walk);
    else if (Array.isArray(o.any)) o.any.forEach(walk);
    else if (o.not) walk(o.not);
    else if (typeof o.f === "string") {
      const label = pocket.findings.find((f) => f.id === o.f)?.label ?? o.f;
      if (!out.includes(label)) out.push(label);
    }
  };
  walk(cell?.impossibleWhen);
  return out;
}

export interface OpenGroup { tier: Tier | "uncarded"; cells: { id: string; name: string; closes: string[] }[] }

/** The cells held open, commonest tier first, each with the result that would close it. */
export function stillOpen(pocket: Pocket, profile: Profile): OpenGroup[] {
  const order: (Tier | "uncarded")[] = ["common", "uncommon", "rare", "uncarded"];
  const name = new Map(pocket.map.cells.map((c) => [c.id, c.name]));
  return order
    .map((tier) => ({
      tier,
      cells: profile.cells
        .filter((c) => c.open && (c.prevalence?.tier ?? "uncarded") === tier)
        .map((c) => ({ id: c.id, name: name.get(c.id) ?? c.id, closes: closingTests(pocket, c.id) })),
    }))
    .filter((g) => g.cells.length > 0);
}

export interface CellCause {
  id: string;
  label: string;
  note?: string;
  /*
   * "reached" is a recorded etiology that is filed in another cell and whose
   * physiology gets to this one. It is marked apart from "recorded", which
   * says the culprit is filed here, and it is said only where the profile lent
   * the cell something: in a row the patient is not in, nothing is reached.
   */
  here?: "recorded" | "reached" | "suspected" | "ruled out";
  /** The mechanism of a reach and how well it is established, for the line under the mark. */
  reach?: { tier: "obligate" | "conditional"; grade: Rule["grade"]; because: string };
  cards: string[];
}

/** The culprits a class cell holds, each marked by what the record says about it in this patient. */
export function cellCauses(pocket: Pocket, profile: Profile, cellId: string): CellCause[] {
  const cell = pocket.map.cells.find((c) => c.id === cellId);
  const fired = new Set(profile.fired.map((r) => r.id));
  const out = new Set(profile.ruledOut.map((r) => r.id));
  const lent = new Set((profile.cells.find((c) => c.id === cellId)?.reached ?? []).map((x) => x.by));
  return (cell?.causes ?? []).map((k) => ({
    id: k.id, label: k.label, note: k.note, cards: k.cards,
    ...(k.reach ? { reach: { tier: k.reach.tier, grade: k.reach.grade, because: k.reach.because } } : {}),
    here: k.overlay && out.has(k.overlay) ? "ruled out"
      : k.reach ? (lent.has(k.id) ? "reached" : undefined)
      : (k.recordedBy ?? []).some((id) => fired.has(id)) ? "recorded"
      : (k.suspectedBy ?? []).some((id) => fired.has(id)) ? "suspected"
      : undefined,
  }));
}
