import type React from "react";
import { motion } from "framer-motion";
import { figureSteps, type AxisId, type Figure } from "../core";
import { blend, tokens } from "./tokens";

/*
 * A teaching figure, drawn from pocket data.
 *
 * The figure is data for the same reason every number in this engine is: a
 * cascade drawn in markup reads as uniformly established, and a correction to
 * one card then has to be chased through a component. Here each box, each
 * arrow and each drug block carries its own source tag, and Present mode
 * removes the ones tagged U before this file ever sees them.
 *
 * Nothing here chooses a coordinate. The pocket gives a lattice slot per node
 * and this file turns the lattice into geometry, so an author places a box by
 * saying which column and which row it is in and never by pixel.
 */

/** Lattice geometry. Design units, scaled by the stage like everything else. */
const COL = 230;
const ROW = 108;
const BOX_W = 186;
const BOX_H = 62;
const PAD = 26;
/*
 * A lane down the left for feedback, outside the lattice entirely.
 *
 * A feedback arrow joins two boxes that are not neighbours, so drawn straight
 * it runs through whatever sits between them: the gate caught "suppresses
 * renin" lying across Angiotensin I, which is the box the arrow passes. Giving
 * feedback its own empty column means the fix is in the layout and cannot be
 * reopened by a longer label or a taller cascade.
 */
const LANE = 158;

/*
 * A role is how a box is drawn, never what it means: the meaning is in the
 * label and in the arm it sits on. A receptor is the one shape with a flat
 * foot, because a receptor is where the arm stops and something is done.
 */
const ROLE_FILL: Record<string, number> = {
  substrate: 0.10,
  peptide: 0.18,
  receptor: 0.30,
  hormone: 0.24,
  effect: 0.14,
};

/** Mix a hue towards the ground, the same arithmetic the cells paint with. */
function mix(ground: string, hue: string, t: number): string {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [r1, g1, b1] = p(ground);
  const [r2, g2, b2] = p(hue);
  const c = (a: number, b: number) => Math.round(a + (b - a) * t).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
}

/*
 * How much of the figure is showing. `figureSteps` is core's, not a second
 * copy: this file had its own, which is the defect the open cell's word had
 * the same night, two expressions for one question with the quiet one on the
 * surface the room sees.
 */
export function groupsShown(f: Figure, revealed: number): number {
  return Math.max(1, Math.min(figureSteps(f), revealed));
}

/*
 * Every kind the schema declares, drawn. The switch returns and never falls
 * through, so a kind added to the schema with nothing to draw it fails `tsc`
 * here rather than loading clean and painting nothing, which is what six of
 * them did. The switch is the list, so a kind is named once.
 */
export function FigureDraw({ figure, shown, hue }: { figure: Figure; shown: number; hue: string }): React.ReactElement {
  switch (figure.kind) {
    case "diagram":
      return <Diagram figure={figure} shown={shown} hue={hue} />;
  }
}

function Diagram({ figure, shown, hue }: { figure: Extract<Figure, { kind: "diagram" }>; shown: number; hue: string }) {
  const live = new Set(figure.groups.slice(0, shown).map((g) => g.id));
  const nodes = figure.nodes.filter((n) => live.has(n.group));
  const here = new Map(nodes.map((n) => [n.id, n]));
  const edges = figure.edges.filter((e) => live.has(e.group) && here.has(e.from) && here.has(e.to));
  const sites = (figure.sites ?? []).filter(
    (s) => live.has(s.group) && (here.has(s.on) || edges.some((e) => e.id === s.on)),
  );

  const cols = Math.max(...figure.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...figure.nodes.map((n) => n.row)) + 1;
  const w = LANE + cols * COL + PAD * 2;
  const h = rows * ROW + PAD * 2;
  const x = (c: number) => LANE + PAD + c * COL + (COL - BOX_W) / 2;
  const y = (r: number) => PAD + r * ROW;
  const cx = (c: number) => x(c) + BOX_W / 2;
  const cy = (r: number) => y(r) + BOX_H / 2;

  return (
    <svg className="figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={figure.title}>
      <g className="fig-edges">
        {edges.map((e) => {
          const a = here.get(e.from)!;
          const b = here.get(e.to)!;
          const x1 = cx(a.col);
          const y1 = cy(a.row);
          const x2 = cx(b.col);
          const y2 = cy(b.row);
          // A box is left or entered at its edge, not at its centre, so no line
          // runs under a word. Vertical neighbours meet top to bottom; anything
          // else meets side to side.
          // Feedback leaves the lattice: out into the lane, up it, and back in.
          if (e.style === "feedback") {
            const lx = PAD + LANE / 2;
            const ay = cy(a.row);
            const by = cy(b.row);
            const d = `M ${x(a.col)} ${ay} L ${lx} ${ay} L ${lx} ${by} L ${x(b.col)} ${by}`;
            return (
              <motion.g
                key={e.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: tokens.motion.duration, ease: tokens.motion.ease }}
              >
                <path className="fig-edge back" d={d} stroke={hue} fill="none" />
                {e.label && (
                  <text className="fig-edge-label" x={lx} y={(ay + by) / 2 - 8} textAnchor="middle">
                    {e.label}
                  </text>
                )}
              </motion.g>
            );
          }
          const vertical = a.col === b.col;
          const sy = vertical ? y1 + (y2 > y1 ? BOX_H / 2 : -BOX_H / 2) : y1;
          const ey = vertical ? y2 + (y2 > y1 ? -BOX_H / 2 : BOX_H / 2) : y2;
          const sx = vertical ? x1 : x1 + (x2 > x1 ? BOX_W / 2 : -BOX_W / 2);
          const ex = vertical ? x2 : x2 + (x2 > x1 ? -BOX_W / 2 : BOX_W / 2);
          const mx = (sx + ex) / 2;
          const my = (sy + ey) / 2;
          const d = vertical
            ? `M ${sx} ${sy} L ${ex} ${ey}`
            : `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
          return (
            <motion.g
              key={e.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: tokens.motion.duration, ease: tokens.motion.ease }}
            >
              <path className="fig-edge" d={d} stroke={hue} fill="none" />
              {e.label && (() => {
                /*
                 * A vertical arrow's label sits beside it, and in the last
                 * column "beside" has to mean inward or the words leave the
                 * drawing: the gate caught the counter-regulatory arm's labels
                 * outside the box on their first run. The side is decided by
                 * where the column is, not by an offset chosen to suit one
                 * label, so a figure with a wider lattice cannot reopen it.
                 */
                const last = a.col >= cols - 1;
                const side = last ? -1 : 1;
                /*
                 * A diagonal arrow's midpoint is often the middle of whatever
                 * box sits between its ends: the gate caught "non-canonical
                 * axis" printed across Angiotensin II, because that edge runs
                 * corner to corner and the box is exactly halfway. So a
                 * diagonal label goes in the gutter beside the box it leaves,
                 * which is empty by construction, and only a vertical label
                 * sits at the midpoint.
                 */
                const away = ex >= sx ? 1 : -1;
                return (
                  <text
                    className="fig-edge-label"
                    x={vertical ? mx + side * 10 : sx + away * 10}
                    y={vertical ? my : sy - 10}
                    textAnchor={vertical ? (last ? "end" : "start") : away > 0 ? "start" : "end"}
                  >
                    {e.label}
                  </text>
                );
              })()}
            </motion.g>
          );
        })}
      </g>
      <g className="fig-nodes">
        {nodes.map((n) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: tokens.motion.duration, ease: tokens.motion.ease }}
          >
            <rect
              className={`fig-box role-${n.role}`}
              x={x(n.col)}
              y={y(n.row)}
              width={BOX_W}
              height={BOX_H}
              rx={10}
              fill={mix(tokens.color.raised, hue, ROLE_FILL[n.role] ?? 0.14)}
              stroke={hue}
            />
            <text className="fig-label" x={cx(n.col)} y={cy(n.row) + (n.sub ? -7 : 5)} textAnchor="middle">
              {n.label}
            </text>
            {n.sub && (
              <text className="fig-sub" x={cx(n.col)} y={cy(n.row) + 15} textAnchor="middle">
                {n.sub}
              </text>
            )}
          </motion.g>
        ))}
      </g>
      <g className="fig-sites">
        {sites.map((s) => {
          const onNode = here.get(s.on);
          const e = edges.find((q) => q.id === s.on);
          let px: number;
          let py: number;
          if (onNode) {
            px = cx(onNode.col);
            py = cy(onNode.row);
          } else if (e) {
            const a = here.get(e.from)!;
            const b = here.get(e.to)!;
            px = (cx(a.col) + cx(b.col)) / 2;
            py = (cy(a.row) + cy(b.row)) / 2;
          } else {
            return null;
          }
          const dir = s.side === "left" ? -1 : 1;
          const bx = px + dir * (BOX_W / 2 + 14);
          return (
            <motion.g
              key={s.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: tokens.motion.duration, ease: tokens.motion.ease }}
            >
              <line className="fig-block" x1={px} y1={py} x2={bx} y2={py} />
              <text className="fig-drug" x={bx + dir * 6} y={py + 4} textAnchor={s.side === "left" ? "end" : "start"}>
                {s.label}
              </text>
            </motion.g>
          );
        })}
      </g>
    </svg>
  );
}

/** The hue a figure is drawn in: its own factor's axes, so colour stays the encoding. */
export function figureHue(axes: AxisId[]): string {
  return blend(axes);
}
