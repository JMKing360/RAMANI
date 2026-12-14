// Pocket schema. The core knows no disease: everything clinical lives in a pocket file
// that must pass this schema before it builds.
import { z } from "zod";

export const Grade = z.enum(["E", "P", "C"]); // evidence, physiological inference, contested
export const EntityGrade = z.enum(["A", "B", "C", "D"]); // matrix-audit grade for the cell as labelled

export const Finding = z.object({
  id: z.string().regex(/^[a-z0-9_.]+$/),
  label: z.string(),
  group: z.string(),
  kind: z.enum(["toggle", "number", "choice"]),
  unit: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().optional(),
  options: z.array(z.string()).optional(),
  initial: z.union([z.boolean(), z.number(), z.string()]).optional(),
  // How topic bundles combine when two topics set the same finding: the more abnormal value wins.
  merge: z.enum(["max", "min", "last"]).optional(),
});

export const Derived = z.object({
  id: z.string().regex(/^[a-z0-9_.]+$/),
  label: z.string(),
  op: z.literal("sub"),
  args: z.tuple([z.string(), z.string()]),
});

// Conditions are plain JSON so pockets stay data.
export type Condition =
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition }
  | { f: string; is: boolean }
  | { f: string; eq: string }
  | { f: string; in: string[] }
  | { f: string; op: ">" | ">=" | "<" | "<="; v: number };

export const Condition: z.ZodType<Condition> = z.lazy(() =>
  z.union([
    z.object({ all: z.array(Condition).min(1) }).strict(),
    z.object({ any: z.array(Condition).min(1) }).strict(),
    z.object({ not: Condition }).strict(),
    z.object({ f: z.string(), is: z.boolean() }).strict(),
    z.object({ f: z.string(), eq: z.string() }).strict(),
    z.object({ f: z.string(), in: z.array(z.string()).min(1) }).strict(),
    z.object({ f: z.string(), op: z.enum([">", ">=", "<", "<="]), v: z.number() }).strict(),
  ]),
);

// A shift moves one target: a whole row, a whole column, one cell, or one overlay.
// Overlays carry causes and modifiers that cut across the map (for example a secondary cause
// that can occur at any pressure pattern), so they never depend on which row is active.
export const Shift = z
  .object({
    row: z.string().optional(),
    col: z.string().optional(),
    cell: z.string().optional(),
    overlay: z.string().optional(),
    delta: z.number(),
  })
  .refine((s) => [s.row, s.col, s.cell, s.overlay].filter(Boolean).length === 1, {
    message: "a shift targets exactly one of row, col, cell or overlay",
  });

export const Rule = z.object({
  id: z.string(),
  when: Condition,
  shift: z.array(Shift),
  alert: z.string().optional(),
  station: z.number().int().min(1).max(8).optional(),
  // Within a station, lower priority goes first (can't-miss items use 1). Default 50.
  priority: z.number().int().min(1).max(99).optional(),
  grade: Grade,
  because: z.string().min(10),
  cards: z.array(z.string()).min(1),
  // Weakest source behind the rule's numeric cut-offs: V verified in a card, S secondary, U unsourced
  // (a teaching convenience). Required whenever the condition compares a number. U rules never run in Present mode.
  cutoffs: z.enum(["V", "S", "U"]).optional(),
});

export const Cell = z.object({
  id: z.string(),
  row: z.string(),
  col: z.string(),
  name: z.string(),
  note: z.string().optional(),
  entity: EntityGrade,
  // "empty" is a slot left vacant on purpose, with the reason in teach. "pending" marks one still awaiting an owner decision.
  kind: z.enum(["primary", "secondary", "emergency", "empty"]),
  pending: z.boolean().optional(),
  teach: z.string(),
  cards: z.array(z.string()),
});

// A gated row is a state (for example resistant or crisis): its cells carry weight only when a
// rule has switched the row on. Column shifts alone never light an emergency.
export const Axis = z.object({ id: z.string(), label: z.string(), axis: z.string().optional(), gated: z.boolean().optional() });

export const Preset = z.object({
  id: z.string(),
  label: z.string(),
  values: z.record(z.string(), z.union([z.boolean(), z.number(), z.string()])),
});

export const Overlay = z.object({
  id: z.string(),
  label: z.string(),
  teach: z.string(),
  cards: z.array(z.string()).min(1),
});

export const BoardTag = z.object({
  blueprint: z.string(), // the ABIM blueprint subtopic, verbatim
  task: z.enum(["Diagnosis", "Testing", "Treatment", "Risk and prognosis", "Pathophysiology"]),
  gap: z.boolean().optional(), // listed in the ABIM knowledge gaps report the card cites
  card: z.string(),
});

// A topic is a teachable bundle of findings. Topics combine into one composite patient.
export const Topic = z.object({
  id: z.string(),
  label: z.string(),
  values: z.record(z.string(), z.union([z.boolean(), z.number(), z.string()])),
  boards: BoardTag,
});

// A practice change: what clinicians did before, what the evidence now supports, and when it was last checked.
export const Change = z.object({
  id: z.string(),
  date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/),
  title: z.string(),
  was: z.string(),
  now: z.string(),
  grade: Grade,
  cards: z.array(z.string()).min(1),
  verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  links: z.array(z.string()).min(1), // cell, row, overlay or rule ids that make this change relevant
});

// Page's mosaic (1949): regulators around perfusion. Each factor names the map cells it drives and the causes behind it.
export const MosaicFactor = z.object({
  id: z.string(),
  label: z.string(),
  profiles: z.array(z.string()), // cell ids
  causes: z.array(z.object({ label: z.string(), grade: Grade, cards: z.array(z.string()).min(1), overlay: z.string().optional() })),
  note: z.string().optional(),
});

export const Pocket = z.object({
  id: z.string(),
  title: z.string(),
  status: z.literal("review-pending"),
  disclaimer: z.string(),
  map: z.object({
    rows: z.array(Axis).min(1),
    cols: z.array(Axis).min(1),
    cells: z.array(Cell).min(1),
    prior: z.number().min(0),
    // When true, a cell is a hypothesis that needs its own evidence: it carries weight only when
    // a rule shifts that cell or its column. The pressure pattern alone never names a driver.
    requireClue: z.boolean().optional(),
  }),
  overlays: z.array(Overlay).optional(),
  findings: z.array(Finding),
  derived: z.array(Derived),
  rules: z.array(Rule),
  presets: z.array(Preset),
  cantMiss: z.array(z.object({ id: z.string(), label: z.string(), window: z.string(), cue: z.string() })),
  topics: z.array(Topic).optional(),
  changes: z.array(Change).optional(),
  mosaic: z.object({ hub: z.string(), sub: z.string(), cite: z.string(), cards: z.array(z.string()).min(1), factors: z.array(MosaicFactor).min(3) }).optional(),
});

export type Grade = z.infer<typeof Grade>;
export type Finding = z.infer<typeof Finding>;
export type Rule = z.infer<typeof Rule>;
export type Cell = z.infer<typeof Cell>;
export type Pocket = z.infer<typeof Pocket>;
export type Preset = z.infer<typeof Preset>;
export type Overlay = z.infer<typeof Overlay>;
export type Topic = z.infer<typeof Topic>;
export type MosaicFactor = z.infer<typeof MosaicFactor>;
export type Change = z.infer<typeof Change>;
export type BoardTag = z.infer<typeof BoardTag>;
export type Value = boolean | number | string | undefined;
export type Values = Record<string, Value>;

/** Parse and cross-check a pocket. Throws with every problem listed. */
export function loadPocket(raw: unknown): Pocket {
  const p = Pocket.parse(raw);
  const problems: string[] = [];
  const rowIds = new Set(p.map.rows.map((r) => r.id));
  const colIds = new Set(p.map.cols.map((c) => c.id));
  const cellIds = new Set(p.map.cells.map((c) => c.id));
  const inputIds = new Set([...p.findings.map((f) => f.id), ...p.derived.map((d) => d.id)]);
  const overlayIds = new Set((p.overlays ?? []).map((o) => o.id));
  const allRuleIds = new Set(p.rules.map((r) => r.id));
  for (const r of p.rules)
    if (/"op":/.test(JSON.stringify(r.when)) && !r.cutoffs) problems.push(`rule ${r.id}: numeric cut-off without a cutoffs source tag`);
  for (const f of p.mosaic?.factors ?? []) {
    for (const c of f.profiles) if (!cellIds.has(c)) problems.push(`mosaic ${f.id}: unknown cell ${c}`);
    for (const c of f.causes) if (c.overlay && !overlayIds.has(c.overlay)) problems.push(`mosaic ${f.id}: unknown overlay ${c.overlay}`);
  }
  for (const t of p.topics ?? [])
    for (const k of Object.keys(t.values)) if (!inputIds.has(k)) problems.push(`topic ${t.id}: unknown finding ${k}`);
  for (const c of p.changes ?? [])
    for (const l of c.links)
      if (![cellIds, overlayIds, allRuleIds, rowIds].some((s) => s.has(l))) problems.push(`change ${c.id}: unknown link ${l}`);

  const slots = new Set<string>();
  for (const c of p.map.cells) {
    if (!rowIds.has(c.row)) problems.push(`cell ${c.id}: unknown row ${c.row}`);
    if (!colIds.has(c.col)) problems.push(`cell ${c.id}: unknown col ${c.col}`);
    const slot = `${c.row}|${c.col}`;
    if (slots.has(slot)) problems.push(`cell ${c.id}: slot ${slot} already used`);
    slots.add(slot);
  }
  for (const d of p.derived) for (const a of d.args) if (!inputIds.has(a)) problems.push(`derived ${d.id}: unknown input ${a}`);

  const walk = (c: Condition, ruleId: string) => {
    if ("all" in c) c.all.forEach((x) => walk(x, ruleId));
    else if ("any" in c) c.any.forEach((x) => walk(x, ruleId));
    else if ("not" in c) walk(c.not, ruleId);
    else if (!inputIds.has(c.f)) problems.push(`rule ${ruleId}: unknown finding ${c.f}`);
  };
  const ruleIds = new Set<string>();
  for (const r of p.rules) {
    if (ruleIds.has(r.id)) problems.push(`rule ${r.id}: duplicate id`);
    ruleIds.add(r.id);
    walk(r.when, r.id);
    for (const s of r.shift) {
      if (s.row && !rowIds.has(s.row)) problems.push(`rule ${r.id}: unknown row ${s.row}`);
      if (s.col && !colIds.has(s.col)) problems.push(`rule ${r.id}: unknown col ${s.col}`);
      if (s.cell && !cellIds.has(s.cell)) problems.push(`rule ${r.id}: unknown cell ${s.cell}`);
      if (s.overlay && !overlayIds.has(s.overlay)) problems.push(`rule ${r.id}: unknown overlay ${s.overlay}`);
    }
    if (r.shift.length === 0 && !r.alert) problems.push(`rule ${r.id}: neither shifts nor alerts`);
  }
  for (const pr of p.presets) for (const k of Object.keys(pr.values)) if (!inputIds.has(k)) problems.push(`preset ${pr.id}: unknown finding ${k}`);
  if (problems.length) throw new Error(`Pocket ${p.id} failed checks:\n` + problems.join("\n"));
  return p;
}

/** Present mode runs only rules whose cut-offs are sourced: CLAUDE.md, "[U] never appears in Present mode". */
export function presentable(p: Pocket): Pocket {
  return { ...p, rules: p.rules.filter((r) => r.cutoffs !== "U") };
}
