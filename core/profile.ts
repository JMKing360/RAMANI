// Deterministic profile computation. No learning, no randomness: the same findings
// always give the same profile, and every shift can be traced to the rule that made it.
import type { Condition, Pocket, Rule, Values, Value } from "./schema";

export function deriveValues(pocket: Pocket, values: Values): Values {
  const out: Values = { ...values };
  for (const d of pocket.derived) {
    const [a, b] = d.args.map((k) => out[k]);
    out[d.id] = typeof a === "number" && typeof b === "number" ? a - b : undefined;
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
  if (typeof x !== "number" || Number.isNaN(x)) return false; // missing numbers never fire a rule
  switch (c.op) {
    case ">": return x > c.v;
    case ">=": return x >= c.v;
    case "<": return x < c.v;
    case "<=": return x <= c.v;
  }
}

export interface Contribution { rule: Rule; delta: number; via: "row" | "col" | "cell" }

export interface CellResult {
  id: string;
  raw: number;
  weight: number; // share of the profile, 0 to 1
  contributions: Contribution[];
}

export interface OverlayResult { id: string; score: number; contributions: Contribution[] }

const gradeRank: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

export interface Profile {
  values: Values;
  fired: Rule[];
  alerts: Rule[];
  cells: CellResult[]; // in pocket order
  top: CellResult[]; // up to three, highest weight first, only cells that rules moved
  rowWeight: Record<string, number>;
  colWeight: Record<string, number>;
  activeRows: string[];
  overlays: OverlayResult[]; // scored causes and modifiers, highest first, only those a rule touched
}

export function computeProfile(pocket: Pocket, input: Values): Profile {
  const values = deriveValues(pocket, input);
  const fired = pocket.rules.filter((r) => evaluate(r.when, values));
  const activeRows = new Set(fired.flatMap((r) => r.shift.filter((s) => s.row && s.delta > 0).map((s) => s.row!)));
  const gated = new Set(pocket.map.rows.filter((r) => r.gated).map((r) => r.id));

  const cells: CellResult[] = pocket.map.cells.map((cell) => {
    const contributions: Contribution[] = [];
    for (const rule of fired)
      for (const s of rule.shift) {
        if (s.cell === cell.id) contributions.push({ rule, delta: s.delta, via: "cell" });
        else if (s.row === cell.row) contributions.push({ rule, delta: s.delta, via: "row" });
        else if (s.col === cell.col) contributions.push({ rule, delta: s.delta, via: "col" });
      }
    // Open slots await an owner decision and never carry weight; gated rows stay dark until switched on;
    // a cell that needs a clue (every cell when the pocket asks for it, otherwise secondary causes)
    // carries weight only when a rule shifts that cell or its column, never from the row alone.
    const clue = contributions.some((c) => c.via !== "row" && c.delta > 0);
    const needsClue = pocket.map.requireClue === true || cell.kind === "secondary";
    const off =
      cell.kind === "empty" ||
      (gated.has(cell.row) && !activeRows.has(cell.row)) ||
      (needsClue && !clue);
    const raw = off ? 0 : Math.max(0, pocket.map.prior + contributions.reduce((t, c) => t + c.delta, 0));
    return { id: cell.id, raw, weight: 0, contributions };
  });

  const total = cells.reduce((t, c) => t + c.raw, 0);
  for (const c of cells) c.weight = total > 0 ? c.raw / total : 0;

  const rowWeight: Record<string, number> = {};
  const colWeight: Record<string, number> = {};
  pocket.map.cells.forEach((cell, i) => {
    rowWeight[cell.row] = (rowWeight[cell.row] ?? 0) + cells[i].weight;
    colWeight[cell.col] = (colWeight[cell.col] ?? 0) + cells[i].weight;
  });

  // Ties break toward the better-established entity, then by id, so ordering never rests on spelling alone.
  const grade = new Map(pocket.map.cells.map((c) => [c.id, gradeRank[c.entity] ?? 9]));
  const top = cells
    .filter((c) => c.contributions.some((k) => k.via !== "row" && k.delta > 0) && c.weight > 0)
    .sort((a, b) => b.weight - a.weight || grade.get(a.id)! - grade.get(b.id)! || a.id.localeCompare(b.id))
    .slice(0, 3);

  const overlays: OverlayResult[] = (pocket.overlays ?? [])
    .map((o) => {
      const contributions: Contribution[] = [];
      for (const rule of fired) for (const s of rule.shift) if (s.overlay === o.id) contributions.push({ rule, delta: s.delta, via: "cell" });
      return { id: o.id, score: contributions.reduce((t, c) => t + c.delta, 0), contributions };
    })
    .filter((o) => o.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  return {
    values, fired, alerts: fired.filter((r) => r.alert), cells, top, rowWeight, colWeight,
    activeRows: [...activeRows], overlays,
  };
}
