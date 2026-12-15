import { AnimatePresence, motion } from "framer-motion";
import { pullMosaic, type Pocket, type Profile } from "../core";
import { noWidow } from "../core/breaks";
import { axisColor, tokens, axisMark } from "./tokens";

// Page's mosaic as a live view. Each factor's node grows with how much of the current patient
// sits in the cells that factor drives. Pull a factor and the hub names the profiles it produces.
const W = 1000, H = 760, CX = 500, CY = 390, R = 285;

/*
 * A factor's name is drawn outward from its node, so how far it reaches depends
 * on how long the name is, and nothing stopped it reaching past the frame. With
 * the eight short names of the hypertension mosaic that never showed. The
 * cardiorenal mosaic has four longer ones and both failures appeared at once:
 * "Neurohormonal drive" began 22px outside the left edge, and "Tubular handling"
 * sat on the citation at the foot of the figure.
 *
 * A pocket author should not be able to push a label out of the picture by
 * writing a longer name, so a long one is broken over two lines at a word
 * boundary, which roughly halves its reach, and the band the citation occupies
 * is kept clear. What those two cannot save still fails the surface gate, which
 * measures the drawn box rather than guessing at it.
 */
const CITE_BAND = 46;   // the foot of the figure, where the citation sits
/*
 * Leading for a wrapped factor label. It was 21 against a 24px face, so the
 * two lines of "Vascular caliber" were set tighter than the type is tall and
 * sat inside each other at every width and on every ground. Nothing caught it
 * because the overlap probe looked only inside map cells and never at an SVG.
 * Leading is a function of the size it carries, not a number chosen once.
 */
const LINE = 30;

/** A long name over two lines, split as near the middle as a word boundary allows. */
function wrapLabel(label: string): string[] {
  if (label.length <= 14) return [label];
  const words = label.split(" ");
  if (words.length < 2) return [label];
  let best = 1, gap = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ").length;
    const b = words.slice(i).join(" ").length;
    if (Math.abs(a - b) < gap) { gap = Math.abs(a - b); best = i; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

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
    return axisMark(ax && ax.length ? axisColor[ax[0]] : tokens.color.accent);
  };
  const hubR = any ? R * 0.58 : R * 0.42;
  // A factor that drives no cell says so in its own words. Without this the hub
  // printed "No profile of its own today" for a conclusion that is carded, which
  // reads as missing content rather than as the finding it is.
  const barren = m.factors.filter((f) => on.has(f.id) && !f.profiles.length && f.profilesWhy);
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
                <span className="hub-kicker">{noWidow(labels.join(" + ") + (shared.length ? " meet at" : " pull toward"))}</span>
                {shown.length ? shown.map((p) => <span key={p.id} className="hub-profile">{noWidow(cellName.get(p.id) ?? "")}</span>)
                  : barren.length === on.size && barren[0].profilesWhy
                    ? <span className="hub-why">{noWidow(barren[0].profilesWhy)}</span>
                    : <span className="hub-profile muted">No profile of its own today</span>}
              </>
            ) : (
              <>
                <span className="hub-title">{noWidow(m.hub)}</span>
                <span className="hub-sub">{noWidow(m.sub)}</span>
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
            <motion.text initial={false}
              animate={{
                x: p.x + dx * (r + 22),
                // Below the centre the name is drawn downward, so it is held above
                // the citation band whatever it says and however many lines it takes.
                y: Math.min(p.y + dy * (r + 22) + 10, H - CITE_BAND - (wrapLabel(f.label).length - 1) * LINE),
              }}
              transition={{ duration: 0.5, ease }} textAnchor={anchor} className="factor-label">
              {wrapLabel(f.label).map((line, li) => (
                // x is 0 because the motion values above are applied as a transform
                // on this text, so a tspan's absolute x would be added to it twice.
                <tspan key={line} x={0} dy={li === 0 ? 0 : LINE}>{line}</tspan>
              ))}
            </motion.text>
          </motion.g>
        );
      })}
      <text x={W / 2} y={H - 12} textAnchor="middle" className="mosaic-cite">{m.cite}</text>
    </svg>
  );
}
