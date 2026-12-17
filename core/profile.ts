// Deterministic profile computation. No learning, no randomness: the same findings
// always give the same profile, and every shift can be traced to the rule that made it.
import { AXES, chosen, isGrid, type AxisId, type CantMiss, type Condition, type Lane, type Pocket, type Rule, type Values, type Value } from "./schema";

/**
 * Keep every coupled pair apart, pushing the one the hand is not on.
 *
 * `moved` is the finding the user is dragging. That one holds still and the
 * other gives way, because a slider that fights the hand on it feels broken.
 * Where the other cannot give way without leaving its own range, it stops at
 * the edge and the moved one is pulled back instead, so the pair is always
 * legal and always on the step grid both sliders use.
 */
export function applyCouples(pocket: Pocket, values: Values, moved?: string): Values {
  const out: Values = { ...values };
  const byId = new Map(pocket.findings.map((f) => [f.id, f]));
  const snap = (id: string, v: number): number => {
    const f = byId.get(id);
    if (!f || f.kind !== "number") return v;
    const step = f.step ?? 1;
    const lo = f.min ?? Number.NEGATIVE_INFINITY;
    const hi = f.max ?? Number.POSITIVE_INFINITY;
    return Math.min(hi, Math.max(lo, Math.round(v / step) * step));
  };

  // No recorded value lies between "not recorded" and the floor. Below the
  // halfway point the slider is still not recorded; above it, it is the floor.
  for (const f of pocket.findings) {
    if (f.kind !== "number" || f.floor === undefined || f.min === undefined) continue;
    const v = Number(out[f.id]);
    if (Number.isFinite(v) && v > f.min && v < f.floor) out[f.id] = v < (f.min + f.floor) / 2 ? f.min : f.floor;
  }

  for (const c of pocket.couples ?? []) {
    /*
     * A pressure is taken as a pair, so a pair that starts not measured is
     * recorded whole. When a hand records one member, the other lands at its
     * own `start` in the same gesture and then gives way like any partner; when
     * a hand clears one, the other goes with it. A patient that arrives with
     * one member only, from a preset, a topic, a stop or a link, is refused at
     * load, so there is nothing here to rewrite on the way in.
     */
    const has = (id: string) => typeof out[id] === "number" && Number.isFinite(out[id] as number);
    if (has(c.upper) !== has(c.lower) && (moved === c.upper || moved === c.lower)) {
      const other = moved === c.upper ? c.lower : c.upper;
      const lands = byId.get(other)?.start;
      if (!has(moved)) delete out[other];
      else if (lands !== undefined) out[other] = lands;
    }
    const hi = Number(out[c.upper]);
    const lo = Number(out[c.lower]);
    if (!has(c.upper) || !has(c.lower) || hi - lo >= c.gap) continue;

    if (moved === c.lower) {
      // The diastolic is being raised, so the systolic moves up out of its way.
      const want = snap(c.upper, lo + c.gap);
      out[c.upper] = want;
      if (want - lo < c.gap) out[c.lower] = snap(c.lower, want - c.gap);
    } else {
      // The systolic is being lowered, or a preset arrived; the diastolic gives way.
      const want = snap(c.lower, hi - c.gap);
      out[c.lower] = want;
      if (hi - want < c.gap) out[c.upper] = snap(c.upper, want + c.gap);
    }
  }
  return out;
}

export function deriveValues(pocket: Pocket, values: Values): Values {
  const out: Values = { ...values };
  for (const d of pocket.derived) {
    const args = d.args.map((k) => (typeof k === "number" ? k : out[k]));
    if (!args.every((a): a is number => typeof a === "number" && !Number.isNaN(a))) {
      out[d.id] = undefined;
      continue;
    }
    const [a, b, c] = args;
    let v: number;
    switch (d.op) {
      case "add": v = args.reduce((t, x) => t + x, 0); break;
      case "sub": v = a - b; break;
      case "mul": v = args.reduce((t, x) => t * x, 1); break;
      case "div": v = b === 0 ? NaN : a / b; break;
      case "min": v = Math.min(...args); break;
      case "max": v = Math.max(...args); break;
      case "mean": v = args.reduce((t, x) => t + x, 0) / args.length; break;
      case "clamp": v = Math.min(Math.max(a, b), c); break;
    }
    out[d.id] = Number.isNaN(v) ? undefined : d.round === undefined ? v : Number(v.toFixed(d.round));
  }
  return out;
}

export function evaluate(c: Condition, v: Values): boolean {
  if ("all" in c) return c.all.every((x) => evaluate(x, v));
  if ("any" in c) return c.any.some((x) => evaluate(x, v));
  if ("not" in c) return !evaluate(c.not, v);
  const x: Value = v[c.f];
  if ("is" in c) return x === c.is;
  if ("eq" in c) return x === c.eq;
  if ("in" in c) return typeof x === "string" && c.in.includes(x);
  if ("has" in c) return chosen(x).includes(c.has);
  // A number nobody measured holds no value, and that is the only thing this leaf reads.
  if ("recorded" in c) return (x !== undefined && !(typeof x === "number" && Number.isNaN(x))) === c.recorded;
  if (typeof x !== "number" || Number.isNaN(x)) return false; // missing numbers never fire a rule
  switch (c.op) {
    case ">": return x > c.v;
    case ">=": return x >= c.v;
    case "<": return x < c.v;
    case "<=": return x <= c.v;
  }
}

export interface Contribution { rule: Rule; delta: number; via: "row" | "col" | "node" | "overlay" | "damage" }

export type DamageResult = { id: string; score: number; contributions: Contribution[] };

export interface CellResult {
  id: string;
  raw: number;
  weight: number; // share of the profile, 0 to 1
  /** Lit outside the patient's own row, because a rule named it and the gate would otherwise have discarded what the rule said. */
  offRow?: boolean;
  /** Held open: nothing points to it and nothing on record rules it out. Never a leading profile. */
  open?: boolean;
  /** Would have held a share and fell below the seventh cell. */
  capped?: boolean;
  /** How firmly the record points here, among the cells a clue has lit. Ordinal, and the only reading of weight the map shows. */
  step?: Step;
  /** How often this entity is found in the population the patient is in, from the pocket's table. */
  prevalence?: PrevalenceRead;
  /** The recorded etiologies whose physiology reaches this cell from the cell they are filed in. */
  reached?: { by: string; tier: ReachTier; grade: Rule["grade"] }[];
  /** What the cell held before anything was lent to it. Set with `reached`, and the only part a mosaic disc counts. */
  ownRaw?: number;
  contributions: Contribution[];
  /** The patient cannot have this at all, as distinct from carrying no weight today. */
  impossible: boolean;
}

export interface OverlayResult { id: string; score: number; contributions: Contribution[] }

const gradeRank: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

// The journey runs complaint, can't miss, bedside data, profile, confirm, treat, monitor, rethink.
// A step is taught in that order, and within a station by its own priority.
export const journeyOrder = (r: Rule): [number, number] => [r.station ?? 9, r.priority ?? 50];

export interface Profile {
  values: Values;
  fired: Rule[];
  alerts: Rule[]; // in journey order, earliest station first
  cells: CellResult[]; // in pocket order
  top: CellResult[]; // up to three, highest weight first, only nodes that rules moved
  rowWeight: Record<string, number>;
  colWeight: Record<string, number>;
  axisWeight: Record<AxisId, number>; // the projection onto the shared state space
  activeRows: string[];
  overlays: OverlayResult[]; // scored causes and modifiers, highest first, only those a rule touched
  damage: DamageResult[];    // end-organ beds a rule has recorded damage in, outside the distribution
  bedsHit: number;           // how many beds, which dates the disease
  bedsTotal: number;         // how many this pocket can record at all
  /*
   * The can't-miss items this patient can actually have. The list is written
   * per topic and was read per topic, so it offered preeclampsia to a man.
   * Impossibility is a different question from weight: ranking an entity last
   * still offers it.
   */
  cantMiss: CantMiss[];
  /** Entities ruled out for this patient, for the line that says what was dropped and why. */
  ruledOut: { id: string; label: string }[];
  /** Results on record that a recorded drug or state can explain, with what that does to the reading. */
  caveats: { id: string; finding: string; label: string; text: string; cards: string[] }[];
  /** Fired rules that lean on such a result, and what their shifts were counted for. */
  discounted: Record<string, number>;
}

/*
 * How much of the filed cell's own weight a reached cell is lent. Like the
 * coupling scale on the mosaic these are a drawing convention and not
 * physiology: no card carries a coefficient for any reach, and no number is
 * ever printed from them. They are chosen against the floors of the three
 * steps below and nothing else: 0.4 sits between Supported and Leading, so an
 * obligate reach reads Supported at most on the etiology alone, and 0.2 sits
 * under Supported, so a conditional one reads Weak.
 */
export type ReachTier = "obligate" | "conditional";
export const REACH_SCALE: Record<ReachTier, number> = { obligate: 0.4, conditional: 0.2 };

/** The most cells one patient's profile may carry (owner ruling, 17 Dec 2026). */
export const PROFILE_CELLS = 7;

/*
 * A published range becomes a tier and nothing finer. The engine holds no
 * likelihood ratios, so it cannot turn a prevalence and a finding into a
 * probability for the patient, and the map prints no figure at all (owner
 * ruling, 17 Dec 2026). The floors are a drawing convention read at the middle
 * of the range, in percent. They are never shown.
 */
export type Tier = "common" | "uncommon" | "rare";
export const TIER_FLOOR: Record<Exclude<Tier, "rare">, number> = { common: 10, uncommon: 1 };
export const tierOf = (low: number, high: number): Tier => {
  const mid = (low + high) / 2;
  return mid >= TIER_FLOOR.common ? "common" : mid >= TIER_FLOOR.uncommon ? "uncommon" : "rare";
};
/** What a tier does to the pocket's open weight. A cell with no row in the table is held as a rare one. */
export const OPEN_SCALE: Record<Tier, number> = { common: 1.5, uncommon: 1, rare: 0.25 };

export interface PrevalenceRead {
  id: string;
  population: string;
  low: number;
  high: number;
  shared: boolean;
  text: string;
  src: "V" | "S" | "U";
  cards: string[];
  tier: Tier;
}

/** The last row of the table that names the cell and whose population the patient is in. */
export function prevalenceOf(pocket: Pocket, cellId: string, values: Values): PrevalenceRead | undefined {
  let hit: PrevalenceRead | undefined;
  for (const r of pocket.prevalence ?? []) {
    if (!r.cells.includes(cellId)) continue;
    if (r.when && !evaluate(r.when, values)) continue;
    hit = { id: r.id, population: r.population, low: r.low, high: r.high, shared: r.shared === true, text: r.text, src: r.src, cards: r.cards, tier: tierOf(r.low, r.high) };
  }
  return hit;
}

/*
 * Among the cells a clue has lit, how firmly the record points at each, read
 * against the strongest of them. Three steps, because the map shows an order
 * and not a quantity. The floors are a drawing convention.
 */
export type Step = "leading" | "supported" | "weak";
export const STEP_FLOOR: Record<Exclude<Step, "weak">, number> = { leading: 0.6, supported: 0.25 };

export function computeProfile(pocket: Pocket, input: Values): Profile {
  const values = deriveValues(pocket, input);
  // Impossibility has to reach the alerts, or the engine withdraws an entity and
  // recommends looking for it in the same breath. A rule is withheld when every
  // entity it concerns is impossible, and never when only some are.
  /*
   * A result read without the drug that explains it. A confounder is declared
   * once on the test, and is active when its condition holds and the recorded
   * value is one it explains. A condition "leans" on a finding when a leaf that
   * reads it is true and not negated. Leaning on an explained value has two
   * consequences and both are general: nothing is ruled out on it, and a rule's
   * shifts count for the confounder's weight.
   */
  const explained = new Map<string, { id: string; weight: number; text: string; cards: string[] }[]>();
  for (const f of pocket.findings) {
    const live = (f.confoundedBy ?? []).filter((c) => c.values.includes(String(values[f.id])) && evaluate(c.when, values));
    if (live.length) explained.set(f.id, live);
  }
  const leans = (c: Condition): string[] => {
    if ("all" in c) return evaluate(c, values) ? c.all.flatMap(leans) : [];
    if ("any" in c) return c.any.flatMap(leans);
    if ("not" in c) return [];
    return evaluate(c, values) ? [c.f] : [];
  };
  const leanedOn = new Set<string>();
  const weightOf = (c: Condition): number => {
    let w = 1;
    for (const f of leans(c)) for (const x of explained.get(f) ?? []) { w = Math.min(w, x.weight); leanedOn.add(f); }
    return w;
  };
  /** True when the record rules the entity out, and not on a result a recorded drug explains. */
  const closes = (c: Condition | undefined): boolean => c !== undefined && evaluate(c, values) && weightOf(c) === 1;

  const cannot = new Map<string, boolean>();
  for (const c of pocket.map.cells) cannot.set(c.id, closes(c.impossibleWhen));
  for (const o of pocket.overlays ?? []) cannot.set(o.id, closes(o.impossibleWhen));
  for (const c of pocket.cantMiss) cannot.set(c.id, closes(c.impossibleWhen));
  const moot = (r: Rule) => {
    const targets = [
      ...(r.about ?? []),
      ...r.shift.map((s) => s.node ?? s.overlay).filter((x): x is string => !!x),
    ];
    return targets.length > 0 && targets.every((t) => cannot.get(t) === true);
  };
  /*
   * A safety detector is never withheld by a node it happens to move. Reading
   * the entities a rule concerns off its shift targets is a fair default and
   * the wrong inference for an alert whose subject is something else: an
   * emergency rule that nudges one entity-specific clue node, and nothing
   * else, disappeared whole the moment that entity became impossible, taking
   * its alert and its can't-miss item with it, on a condition that never
   * mentioned the fact doing the excluding. Neither pocket authors that
   * pattern, which is why nobody saw it, and the engine accepted it.
   *
   * A detector whose own item is impossible still goes, which is what
   * withdraws a pregnancy emergency from a man, and that comes from the item's
   * own declaration rather than from whichever node the rule moves. So the
   * live list is settled before the rules are, which it can be: it depends on
   * the values and on nothing that fires.
   */
  const liveCantMiss = pocket.cantMiss.filter((cm) => cannot.get(cm.id) !== true);
  const guarding = new Set(liveCantMiss.flatMap((cm) => cm.detectedBy));
  const fired = pocket.rules.filter((r) => evaluate(r.when, values) && (guarding.has(r.id) || !moot(r)));
  const discounted: Record<string, number> = {};
  for (const r of fired) { const w = weightOf(r.when); if (w < 1) discounted[r.id] = w; }
  const counted = (rule: Rule, delta: number) => delta * (discounted[rule.id] ?? 1);
  const map = pocket.map;
  const grid = isGrid(map);
  const rows: Lane[] = grid ? map.rows : [];
  const cols: Lane[] = grid ? map.cols : [];
  const activeRows = new Set(fired.flatMap((r) => r.shift.filter((s) => s.row && s.delta > 0).map((s) => s.row!)));
  const gated = new Set(rows.filter((r) => r.gated).map((r) => r.id));

  /*
   * Evidence for a named entity is never thrown away by the row gate.
   *
   * A gated row stays dark until the patient is in it, which is right for a
   * pattern's weight: salt evidence should not light the volume cell of every
   * row. A rule that names a cell is saying something else, that this entity is
   * in play, and the matrix files each entity in one row. So primary
   * aldosteronism in an older patient with a stiff aorta, whose pattern is
   * isolated systolic, had every rule about it fire into the systolic and
   * diastolic row, which was dark, and the map read Stiff-aorta ISH at 100
   * percent with a positive screen on record. Paroxysms alone, sleep apnea in a
   * patient who is not resistant and hypothyroidism off its own pattern went
   * the same way, with nothing said.
   *
   * This is for secondary causes only. A secondary cell is an entity, and an
   * entity is in play whatever row the patient is in. A primary archetype is a
   * pattern, and a state row withheld on purpose has to stay withheld: four
   * drugs in a patient who is not taking them is apparent resistance, and
   * carrying the volume-resistant cell out of a row the engine has just
   * declined to open would undo that.
   *
   * A rule that fires and names secondary cells, none of which is in a row the
   * patient is in, carries the one it names most strongly: that cell is lit
   * outside its row and marked so. One cell per rule, because several rules name the same
   * entity in more than one row and rely on the gate to choose between them. A
   * rule with any named cell on the patient's own rows is left exactly as it
   * was. A carried cell holds only what rules said about it by name: no prior
   * and no lane weight, since neither belongs to a row the patient is not in.
   */
  const cellById = new Map(pocket.map.cells.map((c) => [c.id, c]));
  const dark = (id: string) => {
    const c = cellById.get(id);
    return c?.row !== undefined && gated.has(c.row) && !activeRows.has(c.row);
  };
  const open = (id: string) => {
    const c = cellById.get(id);
    return c !== undefined && c.vacant !== true && cannot.get(id) !== true;
  };
  // A shift made on behalf of a culprit goes when the culprit is ruled out.
  const gone = (s: { cause?: string }) => s.cause !== undefined && cannot.get(s.cause) === true;
  const carried = new Set<string>();
  for (const rule of fired) {
    const named = rule.shift.filter((s) => s.node !== undefined && s.delta > 0 && !gone(s) && open(s.node) && cellById.get(s.node)!.kind === "secondary");
    if (!named.length || named.some((s) => !dark(s.node!))) continue;
    carried.add(named.reduce((best, s) => (s.delta > best.delta ? s : best)).node!);
  }

  const cells: CellResult[] = pocket.map.cells.map((cell) => {
    const contributions: Contribution[] = [];
    for (const rule of fired)
      for (const s of rule.shift) {
        if (gone(s)) continue;
        if (s.node === cell.id) contributions.push({ rule, delta: counted(rule, s.delta), via: "node" });
        else if (s.row && s.row === cell.row) contributions.push({ rule, delta: counted(rule, s.delta), via: "row" });
        else if (s.col && s.col === cell.col) contributions.push({ rule, delta: counted(rule, s.delta), via: "col" });
      }
    // A vacant slot carries no weight; a gated lane stays dark until a rule switches it on;
    // a node that needs a clue carries weight only when a rule shifts that node or its column,
    // never from the lane alone.
    const clue = contributions.some((c) => c.via !== "row" && c.delta > 0);
    const needsClue = pocket.map.requireClue === true || cell.kind === "secondary";
    const off =
      cell.vacant === true ||
      cannot.get(cell.id) === true ||
      (cell.row !== undefined && gated.has(cell.row) && !activeRows.has(cell.row)) ||
      (needsClue && !clue);
    const impossible = cannot.get(cell.id) === true;
    if (carried.has(cell.id)) {
      const said = contributions.filter((c) => c.via === "node");
      return { id: cell.id, raw: Math.max(0, said.reduce((t, c) => t + c.delta, 0)), weight: 0, contributions: said, impossible, offRow: true, prevalence: impossible ? undefined : prevalenceOf(pocket, cell.id, values) };
    }
    /*
     * A possibility nobody has evaluated is still a possibility. The clue rule
     * used to hold it at zero, so the untouched patient read one cell at 100
     * percent with no renin, no aldosterone and no thyroid test on record. In
     * a row the patient is in, a cell with no clue and nothing against it is
     * held open, at a weight its tier in the prevalence table sets, and it
     * closes when the result that rules it out is recorded. An emergency is never held open:
     * it is defined by what it has injured, not by not having been excluded.
     */
    const prevalence = cell.vacant === true || impossible ? undefined : prevalenceOf(pocket, cell.id, values);
    const openWeight = (isGrid(pocket.map) ? pocket.map.open ?? 0 : 0) * OPEN_SCALE[prevalence?.tier ?? "rare"];
    const heldOpen =
      openWeight > 0 && needsClue && !clue && cell.kind !== "emergency" && cell.vacant !== true && !impossible &&
      (cell.openWhen === undefined || evaluate(cell.openWhen, values)) &&
      !(cell.row !== undefined && gated.has(cell.row) && !activeRows.has(cell.row));
    if (heldOpen) return { id: cell.id, raw: openWeight, weight: 0, contributions, impossible, open: true, prevalence };
    const raw = off ? 0 : Math.max(0, pocket.map.prior + contributions.reduce((t, c) => t + c.delta, 0));
    return { id: cell.id, raw, weight: 0, contributions, impossible, prevalence };
  });

  /*
   * A footprint is a lent share, never an authored shift (mechanisms seat, 17
   * Dec 2026). An etiology is filed in one cell and its physiology reaches
   * others. Written as a shift on the recording rule, every reached cell read
   * Leading on a delta of any size, because the first clue a cell receives also
   * admits its row's lane weight; kidney disease was already built that way,
   * and its volume cell outranked the cell the kidney is filed in.
   *
   * So the reached cell is lent a share of the strongest cell the etiology is
   * filed in, at its tier. It takes the larger of its own weight and the lent
   * one and never the sum, since three etiologies reaching one cell are not
   * three times the evidence. A clue never lowers a cell, so one that was held
   * open is lit at no less than its open weight. One hop: the loan is read off
   * what the filed cell holds of its own, with every loan worked out before any
   * is applied, so a lent share is never lent on. A cell held open holds no
   * evidence and lends nothing. Only in a row the patient is in, which also
   * means a reached cell is never carried off its row: the carry is for an
   * entity and a reach is a mechanism of one. Only on a recorded fact, and not
   * for an entity the record has ruled out.
   */
  {
    const firedIds = new Set(fired.map((r) => r.id));
    const result = new Map(cells.map((c) => [c.id, c]));
    const own = (id: string) => {
      const c = result.get(id);
      return c && !c.open ? c.raw : 0;
    };
    const loans: { cell: CellResult; lent: number; reached: NonNullable<CellResult["reached"]> }[] = [];
    for (const decl of pocket.map.cells) {
      const cell = result.get(decl.id)!;
      if (!decl.causes || decl.vacant === true || cell.impossible || cell.offRow || dark(decl.id)) continue;
      let lent = 0;
      const reached: NonNullable<CellResult["reached"]> = [];
      for (const k of decl.causes) {
        if (!k.reach) continue;
        if (!(k.recordedBy ?? []).some((id) => firedIds.has(id))) continue;
        if (k.overlay !== undefined && cannot.get(k.overlay) === true) continue;
        const share = Math.max(0, ...k.reach.from.map(own)) * REACH_SCALE[k.reach.tier];
        if (share <= 0) continue;
        lent = Math.max(lent, share);
        reached.push({ by: k.id, tier: k.reach.tier, grade: k.reach.grade });
      }
      if (reached.length) loans.push({ cell, lent, reached });
    }
    for (const { cell, lent, reached } of loans) {
      cell.ownRaw = cell.raw;
      cell.raw = Math.max(cell.raw, lent);
      cell.reached = reached;
      delete cell.open;
    }
  }

  /*
   * No more than seven cells per patient profile (owner ruling, 17 Dec 2026).
   * The likeliest seven keep their weight and the shares are taken over them.
   * A cell with a clue outranks one held open at the same weight.
   */
  const mid = (c: CellResult) => (c.prevalence ? (c.prevalence.low + c.prevalence.high) / 2 : -1);
  const kept = new Set(
    cells
      .filter((c) => c.raw > 0)
      .sort((a, b) => b.raw - a.raw || Number(a.open ?? false) - Number(b.open ?? false) || mid(b) - mid(a) || a.id.localeCompare(b.id))
      .slice(0, PROFILE_CELLS)
      .map((c) => c.id),
  );
  for (const c of cells)
    if (!kept.has(c.id)) {
      // Counted, so the reader is told there is more: a list that quietly
      // stops at seven is read as complete.
      if (c.raw > 0) c.capped = true;
      c.raw = 0; delete c.open; delete c.offRow; delete c.reached; delete c.ownRaw;
    }

  const total = cells.reduce((t, c) => t + c.raw, 0);
  for (const c of cells) c.weight = total > 0 ? c.raw / total : 0;

  const strongest = Math.max(0, ...cells.filter((c) => !c.open).map((c) => c.raw));
  for (const c of cells)
    if (!c.open && c.raw > 0)
      c.step = c.raw >= strongest * STEP_FLOOR.leading ? "leading" : c.raw >= strongest * STEP_FLOOR.supported ? "supported" : "weak";

  const rowWeight: Record<string, number> = {};
  const colWeight: Record<string, number> = {};
  pocket.map.cells.forEach((cell, i) => {
    if (cell.row) rowWeight[cell.row] = (rowWeight[cell.row] ?? 0) + cells[i].weight;
    if (cell.col) colWeight[cell.col] = (colWeight[cell.col] ?? 0) + cells[i].weight;
  });

  /*
   * The projection every pocket shares. A lane that touches several axes splits
   * its weight between them.
   *
   * The scale: rows carry one between them and columns carry one between them,
   * because every cell belongs to exactly one of each, and each overlay that
   * projects adds a further half. So a total of two is the floor and a patient
   * with one overlay reads 250 percent, which a reviewer took for an exclusion
   * leaking mass. It is not a probability and never was. The bar normalises to
   * its own maximum, so no total reaches the room, and renormalising to one
   * would be worse than leaving it: an arriving overlay would then shrink every
   * lane's share and the cells would appear to move when nothing about them
   * had. `tests/impossible.test.ts` holds the arithmetic instead.
   */
  const axisWeight = Object.fromEntries(AXES.map((a) => [a, 0])) as Record<AxisId, number>;
  if (grid) {
    for (const lane of [...rows, ...cols]) {
      const w = rowWeight[lane.id] ?? colWeight[lane.id] ?? 0;
      for (const a of lane.axes) axisWeight[a] += w / lane.axes.length;
    }
  } else if (!isGrid(map)) {
    const share = cells.reduce((t, c) => t + c.weight, 0) / 2;
    for (const ax of [map.x, map.y]) for (const a of ax.axes) axisWeight[a] += share / ax.axes.length;
  }

  // A cause carried as an overlay projects too, or a kidney patient whose node sits in another
  // lane would register nothing on the kidney axis.
  const overlayTotal = (pocket.overlays ?? []).length;
  if (overlayTotal) {
    for (const o of pocket.overlays ?? []) {
      if (!o.axes) continue;
      // Removal has to be complete. A withdrawn entity was dropped from the
      // cells, dropped from the overlay list and named in ruledOut, and still
      // paid its axes, because this asked only whether a rule had shifted it.
      // The rule can legitimately still fire for a second entity the patient
      // can have, so the shift exists and must not be spent here.
      if (cannot.get(o.id) === true) continue;
      const hit = fired.some((r) => r.shift.some((s) => s.overlay === o.id && s.delta > 0));
      if (!hit) continue;
      for (const a of o.axes) axisWeight[a] += 0.5 / o.axes.length;
    }
  }

  // Ties break toward the better-established entity, then by id, so ordering never rests on spelling alone.
  const grade = new Map(pocket.map.cells.map((c) => [c.id, gradeRank[c.entity ?? "D"] ?? 9]));
  const top = cells
    .filter((c) => c.contributions.some((k) => k.via !== "row" && k.delta > 0) && c.weight > 0)
    .sort((a, b) => b.weight - a.weight || grade.get(a.id)! - grade.get(b.id)! || a.id.localeCompare(b.id))
    .slice(0, 3);

  const overlays: OverlayResult[] = (pocket.overlays ?? [])
    .map((o) => {
      const contributions: Contribution[] = [];
      for (const rule of fired) for (const s of rule.shift) if (s.overlay === o.id) contributions.push({ rule, delta: counted(rule, s.delta), via: "overlay" });
      return { id: o.id, score: contributions.reduce((t, c) => t + c.delta, 0), contributions };
    })
    .filter((o) => o.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  /*
   * Damage, scored outside the distribution.
   *
   * Nothing here touches cells, rows, columns or axes, which is the whole
   * point: a damaged kidney is evidence that the exposure has been long, not a
   * reason to think the kidney is driving the pressure. Two readings come out
   * of it, because those are the two a cardiologist actually uses: how many
   * beds are hit, which dates the disease, and whether the damage matches the
   * pressure on record, which is the only one that changes the next move.
   */
  const damage: DamageResult[] = (pocket.damage ?? [])
    .map((d) => {
      const contributions: Contribution[] = [];
      for (const rule of fired) for (const s of rule.shift) if (s.damage === d.id) contributions.push({ rule, delta: s.delta, via: "damage" });
      return { id: d.id, score: contributions.reduce((t, c) => t + c.delta, 0), contributions };
    })
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  const bedsHit = damage.length;
  const bedsTotal = (pocket.damage ?? []).length;

  /*
   * A rule fires when any entity it concerns is still open, because "hidden
   * endocrine cause" survives the exclusion of primary aldosteronism: cortisol
   * excess and pheochromocytoma do not turn on renin. Its alert is a narrower
   * thing, and it can name the one entity that has just gone. `about` is what
   * the alert concerns; until now it was unioned into the rule's own targets,
   * so it could only widen the test and never narrow it, which left the field
   * that exists to carry impossibility into the alerts unable to do it. An
   * empty `about` says the alert outlives any one entity and always speaks.
   */
  const alertMoot = (r: Rule) =>
    r.about !== undefined && r.about.length > 0 && r.about.every((t) => cannot.get(t) === true);

  const alerts = fired
    .filter((r) => r.alert && !alertMoot(r))
    .sort((a, b) => {
      const [sa, pa] = journeyOrder(a);
      const [sb, pb] = journeyOrder(b);
      return sa - sb || pa - pb || pocket.rules.indexOf(a) - pocket.rules.indexOf(b);
    });

  // What this patient cannot have is removed, not ranked low, and what was
  // removed is named, so the room sees the engine reason rather than quietly
  // shortening a list.
  const ruledOut: { id: string; label: string }[] = [];
  for (const c of pocket.map.cells) if (cannot.get(c.id) === true) ruledOut.push({ id: c.id, label: c.name });
  for (const o of pocket.overlays ?? []) if (cannot.get(o.id) === true) ruledOut.push({ id: o.id, label: o.label });
  const liveOverlays = overlays.filter((o) => cannot.get(o.id) !== true);
  for (const cm of pocket.cantMiss) if (cannot.get(cm.id) === true) ruledOut.push({ id: cm.id, label: cm.label });

  // Said once per result, and only for a result something actually leaned on.
  const label = new Map(pocket.findings.map((f) => [f.id, f.label]));
  const caveats = [...explained.entries()]
    .filter(([f]) => leanedOn.has(f))
    .flatMap(([f, xs]) => xs.map((x) => ({ id: x.id, finding: f, label: label.get(f) ?? f, text: x.text, cards: x.cards })));

  return { values, fired, alerts, cells, top, rowWeight, colWeight, axisWeight, activeRows: [...activeRows], overlays: liveOverlays, damage, bedsHit, bedsTotal, cantMiss: liveCantMiss, ruledOut, caveats, discounted };
}
