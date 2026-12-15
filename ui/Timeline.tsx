import { motion } from "framer-motion";
import { eras, inventory, type HistoryPoint, type Pocket } from "../core";
import { axisColor, tokens } from "./tokens";

// The journey: what existed, who was responsible, and what they asked for, year by year.
// Every count is computed from the points, so the number on screen and the evidence cannot drift.
/*
 * Vertical lanes, each clear of the next.
 *
 * The threshold band's heading used to sit twelve units above the band, which
 * is the same lane the first step's own value occupies, and the year ticks sat
 * twenty-six units above that. At the old type sizes the three missed each
 * other; raising that type to clear the camera's painted floor made them meet,
 * and "SYSTOLIC THRESHOLD TO TREAT" landed on 180 and on the 1949 label at
 * every width. Text sizes are a constraint on layout, not a finish applied to
 * one, so the lanes are now spaced for the type they carry: ticks end at 402,
 * the heading sits at 430, and the band starts at 500 so that its highest
 * value, 200 mmHg, still clears the heading. The drawing grew to fit rather
 * than the type shrinking back.
 */
const W = 1180, H = 830, L = 56, R = 36, TOP = 120, RAIL = 376;
const BAND_K = 440;
const STAIR = 540, STAIRH = 112, FOOT = 760, STEP = 700;
const ease = tokens.motion.ease;

const kindColor: Record<HistoryPoint["kind"], string> = {
  drug: axisColor.volume,
  trial: axisColor.pump,
  guideline: axisColor.hormones,
  device: axisColor.delivery,
  idea: tokens.color.grey,
};
const kindLabel: Record<HistoryPoint["kind"], string> = {
  drug: "Drug class", trial: "Evidence", guideline: "Guidance", device: "Device", idea: "Idea",
};

export function Timeline({ pocket, picked, onPick }: { pocket: Pocket; picked: string | null; onPick: (id: string | null) => void }) {
  const points = [...(pocket.history ?? [])].sort((a, b) => a.date.localeCompare(b.date));
  const bands = eras(pocket);
  const inv = inventory(pocket);
  if (!points.length) return null;

  const year = (p: HistoryPoint) => Number(p.date.slice(0, 4));
  const first = year(points[0]);
  const last = year(points[points.length - 1]);
  const x = (y: number) => L + ((y - first) / (last - first)) * (W - L - R);

  // How many classes a clinician could reach in any given year.
  const seen = new Set<string>();
  const steps: { year: number; n: number }[] = [];
  /*
   * The class that caused each rise. The path was a bare count going up, which
   * says that the cupboard filled without saying what arrived, and the names
   * were already in the data and thrown away (owner ruling, 15 Dec 2026: the
   * path should carry the significant events). A step that names its own cause
   * is the difference between a sparkline and the teaching.
   */
  const arrivals: { year: number; n: number; label: string }[] = [];
  for (const p of points) {
    if (p.kind === "drug" && p.drugClass && !seen.has(p.drugClass)) {
      seen.add(p.drugClass);
      arrivals.push({ year: year(p), n: seen.size, label: p.drugClass });
    }
    steps.push({ year: year(p), n: seen.size });
  }
  const maxN = Math.max(...steps.map((s) => s.n), 1);
  const yOf = (n: number) => FOOT - (n / maxN) * (FOOT - STEP);
  const path = steps.filter((s, i, a) => i === 0 || s.n !== a[i - 1].n || i === a.length - 1)
    .map((s, i) => `${i === 0 ? "M" : "L"} ${x(s.year).toFixed(1)} ${yOf(s.n).toFixed(1)}`).join(" ")
    + ` L ${x(last).toFixed(1)} ${yOf(maxN).toFixed(1)}`;

  // Two points in the same year would sit on the same pixel, so a cluster is spread.
  // Spreading forwards only pushes error down the line and never recovers it: the
  // last points ended up drawn off the canvas and 1949 landed nearly a decade late.
  // A cluster is spread symmetrically about its own centre, then the whole set is
  // held inside the plot area.
  const GAP = 18;
  const want = points.map((p) => x(year(p)));
  const drawX = want.slice();
  let i = 0;
  while (i < drawX.length) {
    let j = i;
    while (j + 1 < drawX.length && want[j + 1] - want[j] < GAP) j++;
    if (j > i) {
      const n = j - i + 1;
      const centre = (want[i] + want[j]) / 2;
      for (let k = 0; k < n; k++) drawX[i + k] = centre + (k - (n - 1) / 2) * GAP;
    }
    i = j + 1;
  }
  // Clamp into the plot area without letting a clamped point land on its neighbour.
  const lo = L, hi = W - R;
  for (let k = 0; k < drawX.length; k++) if (drawX[k] > hi) drawX[k] = hi;
  for (let k = drawX.length - 2; k >= 0; k--) if (drawX[k + 1] - drawX[k] < GAP) drawX[k] = drawX[k + 1] - GAP;
  for (let k = 0; k < drawX.length; k++) if (drawX[k] < lo) drawX[k] = lo;

  // Labels above the rail, spread over tiers so a crowded decade stays readable.
  const taken: number[] = new Array(6).fill(-999);
  const tiers = points.map((_p, i) => {
    const px = drawX[i];
    let slot = taken.findIndex((lastAt) => px - lastAt >= 58);
    if (slot < 0) slot = taken.indexOf(Math.min(...taken));
    taken[slot] = px;
    return slot;
  });

  // The staircase. A report that names a systolic number sets it. A report that says
  // nothing carries the last number forward. A report that explicitly set none, as the
  // first two did, drops the line out altogether. Silence and refusal are not the same.
  const guides = points
    .filter((p) => p.kind === "guideline")
    .sort((a, b) => a.date.localeCompare(b.date));
  const stair: { from: number; to: number | null; mmHg: number | null; why?: string }[] = [];
  let level: number | null = null;
  for (const g of guides) {
    const next: number | null = g.noSystolic ? null : (g.systolicAt ?? level);
    const y = year(g);
    const prev = stair[stair.length - 1];
    if (prev && prev.mmHg === next) continue;      // nothing changed, keep the run going
    if (prev) prev.to = y;
    stair.push({ from: y, to: null, mmHg: next, why: g.label });
    level = next;
  }

  return (
    <div className="timeline">
      <div className="inventory">
        <div><strong>{inv.classes.length}</strong><span>drug classes</span></div>
        <div><strong>{inv.trials}</strong><span>trials and studies</span></div>
        <div><strong>{bands.filter((b) => b.body).length}</strong><span>guideline reports</span></div>
        <div><strong>{last - 1967}</strong><span>years since the first proof</span></div>
      </div>
      {/* The drawing scrolls; the cards above it do not. The svg carries a
          min-width so its years stay legible, and while the two shared one
          scrolling box that width was pulling the cards out with it: four cards
          stretched to 864px inside a 700px column, so the fourth was cut through
          the middle of a word at rest, which a recording would show. */}
      <div className="scroller">
      <svg viewBox={`0 0 ${W} ${H}`} className="timeline-svg" role="img" aria-label="The history of treating hypertension">
        {bands.map((b, i) => {
          const x0 = x(b.from), x1 = b.to ? x(b.to) : W - R;
          const w = Math.max(2, x1 - x0);
          const g = b.guideline;
          return (
            <g key={b.from + "-" + i}>
              <rect className="era-band" x={x0} y={TOP - 72} width={w} height={RAIL - TOP + 72} rx={10}
                fill={i % 2 ? "rgba(255,255,255,0.028)" : "rgba(255,255,255,0.012)"} />
              <line x1={x0} y1={TOP - 72} x2={x0} y2={FOOT} stroke={tokens.color.line} strokeWidth={1} />
              {w > 110 ? (
                <text x={x0 + 9} y={TOP - 50} className="era-body">{fit(g ? g.label : "Before any committee", w)}</text>
              ) : null}

            </g>
          );
        })}

        {/* The systolic number you were asked to treat, where a report named one. */}
        <text x={L} y={BAND_K} className="band-k">SYSTOLIC THRESHOLD TO TREAT</text>
        {stair.map((s, i) => {
          const x0 = x(s.from), x1 = s.to ? x(s.to) : W - R;
          const y = s.mmHg ? STAIR + ((180 - s.mmHg) / 60) * STAIRH : STAIR + 6;
          return (
            <g key={"st" + i}>
              <line x1={x0} y1={y} x2={x1} y2={y}
                stroke={s.mmHg ? axisColor.hormones : tokens.color.alert}
                strokeWidth={s.mmHg ? 3 : 2.5} strokeDasharray={s.mmHg ? undefined : "7 5"} />
              {i > 0 && s.mmHg && stair[i - 1].mmHg ? (
                <line x1={x0} y1={STAIR + ((180 - stair[i - 1].mmHg!) / 60) * STAIRH} x2={x0} y2={y}
                  stroke={axisColor.hormones} strokeWidth={3} opacity={0.5} />
              ) : null}
              {s.mmHg ? (
                <text x={x0 + 6} y={y - 9} className="stair-n">{s.mmHg}</text>
              ) : (
                <text x={x0 + 6} y={y - 9} className="stair-none">
                  {x1 - x0 > 170 ? "no systolic number at all" : "none stated"}
                </text>
              )}
              {/* The label clears the number above it. stair-n is a 26px display
                  face, so its box carries ascent and descent well past the
                  glyphs, and a label tucked 18 units under the line sat inside
                  that box rather than under it. */}
              {x1 - x0 > 96 && (
                <text x={x0 + 6} y={y + (i % 2 ? 58 : 44)} className="stair-y">
                  {s.from}{s.why ? " " + fit(s.why.replace(/^\d{4}\s*/, ""), x1 - x0) : ""}
                </text>
              )}
            </g>
          );
        })}

        <path d={path} fill="none" stroke={axisColor.volume} strokeWidth={2.5} opacity={0.9} />
        {/*
          * Each arrival marked and named on the path. Labels alternate above
          * and below so neighbours in the same decade cannot meet, and a name
          * is drawn only where the gap to the next arrival can hold it, since
          * a label that collides teaches nothing and the gate now refuses one.
          */}
        {/*
          * Each arrival marked on the path, so a rise is visibly an event and
          * not just a count going up (owner ruling, 15 Dec 2026). The class
          * names are not drawn here: the step row is sixty user units tall,
          * between the threshold labels above and the axis note below, and a
          * taller canvas costs painted size on the 720p stage, where this type
          * is already solved against a 9px floor. The names are on the rail
          * above, where the points already carry their labels.
          */}
        {arrivals.map((a) => (
          <circle key={"arr" + a.year + a.label} cx={x(a.year)} cy={yOf(a.n)} r={4}
            fill={axisColor.volume}>
            <title>{a.year} {a.label}</title>
          </circle>
        ))}
        <text x={L} y={FOOT + 26} className="axis-note">Drug classes a clinician could reach, year by year</text>

        <line x1={L} y1={RAIL} x2={W - R} y2={RAIL} stroke={tokens.color.line} strokeWidth={2} />
        {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].filter((y) => y > first && y < last).map((y) => (
          <text key={y} x={x(y)} y={RAIL + 26} textAnchor="middle" className="tick">{y}</text>
        ))}

        {points.map((p, i) => {
          const px = drawX[i];
          const on = picked === p.id;
          const ly = TOP + 14 + tiers[i] * 36;
          const r = p.kind === "guideline" ? 10 : p.kind === "drug" ? 8 : 6;
          return (
            <g key={p.id} className="tp" data-raise={p.id} role="button" tabIndex={0} aria-pressed={on}
              onClick={() => onPick(on ? null : p.id)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(on ? null : p.id)}>
              {/* A dot on a rail is a poor target, on a phone or at arm's length from a
                  lectern. The whole column from the label down to the rail is the target. */}
              <rect className="tp-hit" x={px - 15} y={ly - 15} width={30} height={RAIL - ly + 30} />
              <line x1={px} y1={RAIL} x2={px} y2={ly + 6} stroke={kindColor[p.kind]} strokeWidth={on ? 2 : 1} opacity={on ? 1 : 0.4} />
              <motion.circle cx={px} cy={RAIL} initial={false} animate={{ r: on ? r + 4 : r }}
                transition={{ duration: 0.3, ease }}
                fill={p.src === "U" ? tokens.color.ground : kindColor[p.kind]}
                stroke={p.src === "U" ? kindColor[p.kind] : tokens.color.ground}
                strokeWidth={2} strokeDasharray={p.src === "U" ? "3 2" : undefined} />

              <text x={px} y={ly} textAnchor="middle" className={`tp-label${on ? " on" : ""}`}>{p.date.slice(0, 4)}</text>
            </g>
          );
        })}
      </svg>
      </div>
      <div className="legend">
        {(Object.keys(kindLabel) as HistoryPoint["kind"][]).map((k) => (
          <span key={k}><i style={{ background: kindColor[k] }} />{kindLabel[k]}</span>
        ))}
        <span><i className="hollow" />Not yet carded</span>
      </div>
    </div>
  );
}

// A label only reads inside its own band, so it is cut to the width it has.
function fit(s: string, w: number): string {
  const max = Math.floor((w - 18) / 7.1);
  return s.length <= max ? s : s.slice(0, Math.max(0, max - 1)) + "\u2026";
}

// Band text is small, so a long threshold sentence is cut at its first clause.
function short(s: string): string {
  const cut = s.split(/[;,]/)[0].trim();
  return cut.length > 46 ? cut.slice(0, 44) + "..." : cut;
}

export function PointDetail({ pocket, id, onClose }: { pocket: Pocket; id: string; onClose: () => void }) {
  const p = (pocket.history ?? []).find((h) => h.id === id);
  if (!p) return null;
  return (
    <div className="factor-detail">
      <button className="ghost close" onClick={onClose}>Back to the journey</button>
      <span className="eyebrow" style={{ color: kindColor[p.kind] }}>{p.date.slice(0, 4)} · {kindLabel[p.kind]}</span>
      <h2>{p.label}</h2>
      {p.drugClass && <p className="teach"><strong>Class:</strong> {p.drugClass}{p.agent ? `, first as ${p.agent}` : ""}</p>}
      {p.body && <p className="teach"><strong>Responsible:</strong> {p.body}</p>}
      {p.threshold && <p className="teach"><strong>Treat at:</strong> {p.threshold}</p>}
      {p.target && <p className="teach"><strong>Target:</strong> {p.target}</p>}
      {p.firstLine && <p className="teach"><strong>First line:</strong> {p.firstLine}</p>}
      {p.detail && <p className="teach">{p.detail}</p>}
      {p.src === "U" && <p className="unverified">This year is not yet carded. The class is right; treat the date as a placeholder and keep it out of anything you present.</p>}
      {p.oddity && <p className="oddity"><strong>The story behind it.</strong> {p.oddity}</p>}
      <p className="cards">Source {p.src}. Evidence: {p.cards.map((c) => c.split("/").pop()).join(", ")}</p>
    </div>
  );
}
