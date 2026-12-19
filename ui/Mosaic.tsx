import { AnimatePresence, motion } from "framer-motion";
import { mosaicActivity, pullMosaic, type Pocket, type Profile } from "../core";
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
/** Advance per character of a factor name at its 24px bold face, rounded up: used only to choose a side. */
const CHAR = 15;
/**
 * One weight for every coupling line, its ring and the key that reads them, so
 * the drawing says nothing by thickness (owner ruling, 18 Dec 2026: the arrows
 * and dashed lines look amateur, keep all lines similar and let them highlight).
 */
const COUPLING_W = 3.5;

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

export function Mosaic({ pocket, profile, pulled, onToggle, onFigure }: { pocket: Pocket; profile: Profile; pulled: string[]; onToggle: (id: string) => void; onFigure?: (figureId: string) => void }) {
  const m = pocket.mosaic!;
  const cellName = new Map(pocket.map.cells.map((c) => [c.id, c.name]));
  const n = m.factors.length;
  const activity = mosaicActivity(pocket, profile);
  const share = activity.map((a) => a.direct);
  const maxShare = Math.max(...share, 0.0001);
  const index = new Map(m.factors.map((f, i) => [f.id, i]));
  const radius = (x: number) => 9 + 16 * (x / maxShare);
  /*
   * A factor a coupled neighbour moves further than the patient's own cells do
   * gets a ring, drawn on the same scale as the discs and in the colour of the
   * factor that moves it, so the eye reads volume's colour around cardiac
   * output. The ring is hollow because the share is lent and not held. Where a
   * factor already holds more than it is lent, nothing is added: the lent share
   * is the larger of the two, never a sum.
   */
  // A ring the eye cannot tell from its disc is noise, and once every open
  // possibility holds a little weight almost every factor is lent a little. A
  // ring is drawn where it stands at least two units clear of the disc.
  const CLEAR = 2;
  const lent = activity.map((a) => (a.via[0] && radius(a.indirect) - radius(a.direct) >= CLEAR ? a.via[0] : null));
  const at = (i: number, r: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), a };
  };
  const on = new Set(pulled);
  const any = on.size > 0;
  const isOn = (i: number) => on.has(m.factors[i].id);
  /*
   * A pulled factor steps outward, and the one at the top stepped out of the
   * picture: at 1.22 R its centre sat 42 units from the top edge, and its name
   * is drawn above it, so pulling the dominant factor of a hormonal patient,
   * which is the first thing a teacher does with one, printed "Chemical" with
   * its upper half cut off. The step is as long as the frame allows in that
   * direction and no longer: disc, ring, gap and a line of type have to fit
   * above the centre.
   */
  const HEADROOM = 64;
  /*
   * The same below the centre, where the name is drawn under the node and the
   * citation band is under that. The name used to be clamped above the band
   * while the node went on down, so a heavy bottom factor had its name printed
   * across its own disc: "Tubular handling" in every congested cardiorenal
   * patient. The node now stops where its largest disc, the gap and the name
   * still fit, so the figure gives way and the words do not. The room is sized
   * for the largest disc the factor can ever hold, not the one it holds now, or
   * the node would drift as the patient changed.
   */
  const into = new Set((m.couplings ?? []).map((c) => c.to));
  const largest = (i: number) => (m.factors[i].profiles.length || into.has(m.factors[i].id) ? 27 : 9);
  const linesOf = (i: number) => {
    const dx = Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / n);
    // A name centred over or under its node has the width of the figure to use, so it is not wrapped.
    return Math.abs(dx) < 0.3 ? [m.factors[i].label] : wrapLabel(m.factors[i].label);
  };
  const reach = (i: number, want: number) => {
    const down = Math.sin(-Math.PI / 2 + (2 * Math.PI * i) / n);
    if (down < -0.01) return Math.min(want, (CY - HEADROOM) / -down);
    if (down > 0.01) return Math.min(want, (H - CITE_BAND - 32 - largest(i) - (linesOf(i).length - 1) * LINE - CY) / down);
    return want;
  };
  const pos = m.factors.map((_, i) => at(i, reach(i, isOn(i) ? R * 1.22 : R)));
  const pull = pullMosaic(pocket, pulled, profile);
  // Each factor takes the colour of the axis it belongs to, so the mosaic and the map agree.
  const hue = (i: number) => {
    const ax = m.factors[i].axes;
    return axisMark(ax && ax.length ? axisColor[ax[0]] : tokens.color.accent);
  };
  // Which factor carries a figure. One lookup, read off the pocket's own
  // raisedFrom, so a figure added to a pocket appears here with no code change.
  const figureFor = (id: string) =>
    (pocket.figures ?? []).find((f) => f.raisedFrom.some((rf) => rf.factor === id))?.id;
  const hubR = any ? R * 0.58 : R * 0.42;
  // A factor that drives no cell says so in its own words. Without this the hub
  // printed "No profile of its own today" for a conclusion that is carded, which
  // reads as missing content rather than as the finding it is.
  const barren = m.factors.filter((f) => on.has(f.id) && !f.profiles.length && f.profilesWhy);
  const shared = pull.profiles.filter((p) => p.by.length > 1);
  const shown = (shared.length ? shared : pull.profiles).slice(0, 4);
  const labels = m.factors.filter((f) => on.has(f.id)).map((f) => f.label);

  // The couplings drawn: the one lending each ringed factor its share, and every
  // declared coupling of a pulled factor, thin where it carries nothing in this patient.
  const edges = (m.couplings ?? []).flatMap((c) => {
    const i = index.get(c.from)!, j = index.get(c.to)!;
    const live = lent[j]?.from === c.from;
    const carrying = activity[j].via.some((v) => v.from === c.from);
    return live || on.has(c.from) || on.has(c.to) ? [{ i, j, live, carrying }] : [];
  });
  const ringed = lent.some(Boolean);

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
              // A pulled factor used to light every line leaving it, which said it
              // was joined to everything and drowned the couplings that carry a
              // reason. Page's web stays as ground; only a pulled pair is drawn up.
              stroke={both ? tokens.color.ink : tokens.color.line} strokeWidth={both ? 4 : 1.4} />
          );
        }),
      )}
      {m.factors.map((f, i) => (
        <motion.line key={`spoke-${f.id}`} initial={false}
          animate={{ x1: pos[i].x, y1: pos[i].y, opacity: !any || isOn(i) ? 1 : 0.3 }}
          x2={CX} y2={CY} transition={{ duration: 0.5, ease }}
          stroke={hue(i)} strokeWidth={isOn(i) ? 5 : 2.5} />
      ))}
      {edges.map((e) => {
        const a = pos[e.i], b = pos[e.j];
        const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
        const startGap = radius(share[e.i]) + 4;
        const endGap = Math.max(radius(share[e.j]), lent[e.j] ? radius(lent[e.j]!.share) : 0) + 7;
        const hot = isOn(e.i) || isOn(e.j);
        return (
          <motion.line key={`cpl-${e.i}-${e.j}`} className="coupling" initial={false}
            animate={{
              x1: a.x + ux * startGap, y1: a.y + uy * startGap, x2: b.x - ux * endGap, y2: b.y - uy * endGap,
              opacity: !any || hot ? (e.carrying ? 1 : 0.35) : 0.3,
            }}
            transition={{ duration: 0.5, ease }}
            // Every coupling is one line: same weight, no head, no dashes. An
            // arrowhead and a dashed tier read as decoration, and the tier is
            // already said in words beside the reason, where it can be checked.
            // A line carries its source factor's hue and lights when it carries
            // something in this patient. Highlighting is all a line does.
            stroke={hue(e.i)} strokeWidth={COUPLING_W} />
        );
      })}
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
        const r = radius(share[i]);
        const ring = lent[i] ? radius(lent[i]!.share) : 0;
        const out = Math.max(r, ring ? ring + 2 : 0); // the label clears the ring as well as the disc
        const dx = Math.cos(p.a), dy = Math.sin(p.a);
        const lines = linesOf(i);
        /*
         * A name is drawn outward from its node, and beside a node there is only
         * so much frame. "Neurohormonal" is one word, so wrapping cannot shorten
         * it, and once its disc grew it began outside the left edge again, in
         * every congested patient, which the gate missed because it measured the
         * mosaic at rest. Where the name will not fit beside the node it is set
         * above it, centred, where there is room. The width here is an estimate
         * to choose a side with; the gate measures the drawn box.
         */
        const wide = Math.max(...lines.map((l) => l.length)) * CHAR;
        const beside = dx > 0 ? p.x + out + 22 + wide <= W - 8 : p.x - out - 22 - wide >= 8;
        const above = Math.abs(dx) >= 0.3 && !beside;
        const anchor = above || Math.abs(dx) < 0.3 ? "middle" : dx > 0 ? "start" : "end";
        return (
          <motion.g key={f.id} className="factor" role="button" tabIndex={0}
            aria-pressed={isOn(i)} onClick={() => onToggle(f.id)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle(f.id)}
            initial={false} animate={{ opacity: !any || isOn(i) ? 1 : 0.45 }} transition={{ duration: 0.4, ease }}>
            <motion.circle initial={false} animate={{ cx: p.x, cy: p.y, r }} transition={{ duration: 0.5, ease }}
              fill={hue(i)} />
            <motion.circle className="lent" initial={false}
              animate={{ cx: p.x, cy: p.y, r: ring || r, opacity: ring ? 1 : 0 }} transition={{ duration: 0.5, ease }}
              fill="none" stroke={lent[i] ? hue(index.get(lent[i]!.from)!) : hue(i)} strokeWidth={COUPLING_W} />
            {/*
              * A factor with a figure behind it says so on the drawing, not in
              * the rail: the room is never shown the rail, so a figure reachable
              * only from there could be opened in rehearsal and not in the talk.
              * The mark raises the figure and never pulls the factor, so the two
              * gestures stay apart.
              */}
            {figureFor(f.id) && (
              <g
                className="figmark"
                role="button"
                tabIndex={0}
                data-raise={figureFor(f.id)}
                aria-label={`Figure: ${figureFor(f.id)}`}
                onClick={(e) => { e.stopPropagation(); onFigure?.(figureFor(f.id)!); }}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault(); onFigure?.(figureFor(f.id)!); } }}
              >
                <circle cx={p.x + r * 0.72} cy={p.y - r * 0.72} r={7} fill={tokens.color.raised} stroke={hue(i)} strokeWidth={1.5} />
                <circle cx={p.x + r * 0.72} cy={p.y - r * 0.72} r={2.4} fill={hue(i)} />
              </g>
            )}
            <motion.text initial={false}
              animate={{
                x: above ? p.x : p.x + dx * (out + 22),
                // Below the centre the name is drawn downward, so it is held above
                // the citation band whatever it says and however many lines it takes.
                y: above
                  ? p.y - out - 16 - (lines.length - 1) * LINE
                  : Math.min(p.y + dy * (out + 22) + 10, H - CITE_BAND - (lines.length - 1) * LINE),
              }}
              transition={{ duration: 0.5, ease }} textAnchor={anchor} className="factor-label">
              {lines.map((line, li) => (
                // x is 0 because the motion values above are applied as a transform
                // on this text, so a tspan's absolute x would be added to it twice.
                <tspan key={line} x={0} dy={li === 0 ? 0 : LINE}>{line}</tspan>
              ))}
            </motion.text>
          </motion.g>
        );
      })}
      {ringed && (
        // The key is drawn only when there is a ring to read, and inside the
        // drawing, so it reaches the stage and a recording with it.
        <g className="mosaic-key">
          <circle cx={26} cy={26} r={11} fill="none" stroke={tokens.color.grey} strokeWidth={COUPLING_W} />
          <text x={48} y={33} className="mosaic-cite">moved by the factor of that colour</text>
        </g>
      )}
      <text x={W / 2} y={H - 12} textAnchor="middle" className="mosaic-cite">{m.cite}</text>
    </svg>
  );
}
