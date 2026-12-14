import { AnimatePresence, motion } from "framer-motion";
import type { Pocket, Profile } from "../core";
import { tokens } from "./tokens";

// Page's mosaic as a live view. Each factor's node grows with how much of the current patient
// sits in the cells that factor drives. Pull a factor and the hub names the profiles it produces.
const W = 1000, H = 760, CX = 500, CY = 390, R = 285;
const ease = tokens.motion.ease;

export function Mosaic({ pocket, profile, pulled, onPull }: { pocket: Pocket; profile: Profile; pulled: string | null; onPull: (id: string | null) => void }) {
  const m = pocket.mosaic!;
  const weight = new Map(profile.cells.map((c) => [c.id, c.weight]));
  const cellName = new Map(pocket.map.cells.map((c) => [c.id, c.name]));
  const n = m.factors.length;
  const share = m.factors.map((f) => f.profiles.reduce((t, id) => t + (weight.get(id) ?? 0), 0));
  const maxShare = Math.max(...share, 0.0001);
  const at = (i: number, r: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), a };
  };
  const pi = pulled ? m.factors.findIndex((f) => f.id === pulled) : -1;
  const pos = m.factors.map((_, i) => at(i, i === pi ? R * 1.22 : R));
  const focus = pi >= 0 ? m.factors[pi] : null;
  const hubR = focus ? R * 0.56 : R * 0.42;
  const names = focus
    ? [...focus.profiles].sort((a, b) => (weight.get(b) ?? 0) - (weight.get(a) ?? 0)).map((id) => cellName.get(id)!)
    : [];

  return (
    <svg className="mosaic" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Page's mosaic of blood pressure regulation">
      {m.factors.flatMap((f, i) =>
        m.factors.slice(i + 1).map((g, k) => {
          const j = i + 1 + k;
          const hot = i === pi || j === pi;
          return (
            <motion.line key={`${f.id}-${g.id}`} initial={false}
              animate={{ x1: pos[i].x, y1: pos[i].y, x2: pos[j].x, y2: pos[j].y, opacity: pi < 0 ? 1 : hot ? 1 : 0.35 }}
              transition={{ duration: 0.5, ease }}
              stroke={hot ? tokens.color.steel : tokens.color.line} strokeWidth={hot ? 2.2 : 1.4} />
          );
        }),
      )}
      {m.factors.map((f, i) => (
        <motion.line key={`spoke-${f.id}`} initial={false}
          animate={{ x1: pos[i].x, y1: pos[i].y, opacity: pi < 0 || i === pi ? 1 : 0.3 }}
          x2={CX} y2={CY} transition={{ duration: 0.5, ease }}
          stroke={tokens.color.navy} strokeWidth={i === pi ? 5 : 2.5} />
      ))}
      <motion.circle cx={CX} cy={CY} initial={false} animate={{ r: hubR }} transition={{ duration: 0.5, ease }}
        fill={tokens.color.white} stroke={tokens.color.navy} strokeWidth={4} />
      <foreignObject x={CX - hubR * 0.82} y={CY - hubR * 0.8} width={hubR * 1.64} height={hubR * 1.6}>
        <AnimatePresence mode="wait">
          <motion.div key={focus?.id ?? "hub"} className="hub"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
            {focus ? (
              <>
                <span className="hub-kicker">{focus.label} pulls toward</span>
                {names.length ? names.slice(0, 4).map((nm) => <span key={nm} className="hub-profile">{nm}</span>)
                  : <span className="hub-profile muted">No profile of its own today</span>}
              </>
            ) : (
              <>
                <span className="hub-title">{m.hub}</span>
                <span className="hub-sub">{m.sub}</span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </foreignObject>
      {m.factors.map((f, i) => {
        const p = pos[i];
        const r = 9 + 16 * (share[i] / maxShare);
        const dx = Math.cos(p.a), dy = Math.sin(p.a);
        const anchor = Math.abs(dx) < 0.3 ? "middle" : dx > 0 ? "start" : "end";
        return (
          <motion.g key={f.id} className="factor" role="button" tabIndex={0}
            aria-pressed={i === pi} onClick={() => onPull(i === pi ? null : f.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPull(i === pi ? null : f.id)}
            initial={false} animate={{ opacity: pi < 0 || i === pi ? 1 : 0.45 }} transition={{ duration: 0.4, ease }}>
            <motion.circle initial={false} animate={{ cx: p.x, cy: p.y, r }} transition={{ duration: 0.5, ease }}
              fill={tokens.color.navy} />
            <motion.text initial={false} animate={{ x: p.x + dx * (r + 22), y: p.y + dy * (r + 22) + 10 }}
              transition={{ duration: 0.5, ease }} textAnchor={anchor} className="factor-label">
              {f.label}
            </motion.text>
          </motion.g>
        );
      })}
      <text x={W / 2} y={H - 12} textAnchor="middle" className="mosaic-cite">{m.cite}</text>
    </svg>
  );
}
