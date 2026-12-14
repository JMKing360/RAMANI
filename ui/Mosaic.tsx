import { AnimatePresence, motion } from "framer-motion";
import { pullMosaic, type Pocket, type Profile } from "../core";
import { axisColor, tokens } from "./tokens";

// Page's mosaic as a live view. Each factor's node grows with how much of the current patient
// sits in the cells that factor drives. Pull a factor and the hub names the profiles it produces.
const W = 1000, H = 760, CX = 500, CY = 390, R = 285;
const ease = tokens.motion.ease;

export function Mosaic({ pocket, profile, pulled, onToggle }: { pocket: Pocket; profile: Profile; pulled: string[]; onToggle: (id: string) => void }) {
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
  const on = new Set(pulled);
  const any = on.size > 0;
  const isOn = (i: number) => on.has(m.factors[i].id);
  const pos = m.factors.map((_, i) => at(i, isOn(i) ? R * 1.22 : R));
  const pull = pullMosaic(pocket, pulled, profile);
  // Each factor takes the colour of the axis it belongs to, so the mosaic and the map agree.
  const hue = (i: number) => {
    const ax = m.factors[i].axes;
    return ax && ax.length ? axisColor[ax[0]] : tokens.color.accent;
  };
  const hubR = any ? R * 0.58 : R * 0.42;
  const shared = pull.profiles.filter((p) => p.by.length > 1);
  const shown = (shared.length ? shared : pull.profiles).slice(0, 4);
  const labels = m.factors.filter((f) => on.has(f.id)).map((f) => f.label);

  return (
    <svg className="mosaic" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Page's mosaic of blood pressure regulation">
      {m.factors.flatMap((f, i) =>
        m.factors.slice(i + 1).map((g, k) => {
          const j = i + 1 + k;
          const both = isOn(i) && isOn(j);
          const hot = isOn(i) || isOn(j);
          return (
            <motion.line key={`${f.id}-${g.id}`} initial={false}
              animate={{ x1: pos[i].x, y1: pos[i].y, x2: pos[j].x, y2: pos[j].y, opacity: !any || hot ? 1 : 0.3 }}
              transition={{ duration: 0.5, ease }}
              stroke={both ? tokens.color.ink : hot ? tokens.color.accent : tokens.color.line} strokeWidth={both ? 4 : hot ? 2 : 1.4} />
          );
        }),
      )}
      {m.factors.map((f, i) => (
        <motion.line key={`spoke-${f.id}`} initial={false}
          animate={{ x1: pos[i].x, y1: pos[i].y, opacity: !any || isOn(i) ? 1 : 0.3 }}
          x2={CX} y2={CY} transition={{ duration: 0.5, ease }}
          stroke={hue(i)} strokeWidth={isOn(i) ? 5 : 2.5} />
      ))}
      <motion.circle cx={CX} cy={CY} initial={false} animate={{ r: hubR }} transition={{ duration: 0.5, ease }}
        fill={tokens.color.panel} stroke={tokens.color.line} strokeWidth={2} />
      <foreignObject x={CX - hubR * 0.82} y={CY - hubR * 0.8} width={hubR * 1.64} height={hubR * 1.6}>
        <AnimatePresence mode="wait">
          <motion.div key={pulled.join("+") || "hub"} className="hub"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
            {any ? (
              <>
                <span className="hub-kicker">{labels.join(" + ")}{shared.length ? " meet at" : " pull toward"}</span>
                {shown.length ? shown.map((p) => <span key={p.id} className="hub-profile">{cellName.get(p.id)}</span>)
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
            aria-pressed={isOn(i)} onClick={() => onToggle(f.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle(f.id)}
            initial={false} animate={{ opacity: !any || isOn(i) ? 1 : 0.45 }} transition={{ duration: 0.4, ease }}>
            <motion.circle initial={false} animate={{ cx: p.x, cy: p.y, r }} transition={{ duration: 0.5, ease }}
              fill={hue(i)} />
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
