import { AnimatePresence, animate, motion, useMotionValue } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AXES, acrossMap, chosen, toggled, combineTopics, computeProfile, applyCouples, decisionItem, isGrid, liveDivergences, mosaicActivity, pullMosaic, pulledCouplings, readouts, cellCauses, closingTests, standing, stillOpen, openWord, figureSource, figureSteps, STEP_WORD, TIER_WORD, loadPocket, presentable, monthsSince, relevantChanges, type AxisId, type Cell, type CellCause, type CellResult, type Divergence, type Finding, type GridMap, type Pearl, type Pocket, type PulledCoupling, type ReadoutLine, type Rule, type Values } from "../core";
import { withBreaks } from "../core/breaks";
import { useWordFit } from "./measure";
import { DEFAULT_POCKET, POCKETS, initialValues, pocketById } from "./pockets";
import CITATIONS from "../core/citations.json";
import { noWidow } from "../core/breaks";
import { THEMES, applyTokens, axisColor, axisLabel, axisMark, blend, ghost, setTheme, tokens, type ThemeId } from "./tokens";
import { Mosaic } from "./Mosaic";
import { PointDetail, Timeline } from "./Timeline";
import { JourneyRail } from "./JourneyRail";
import { RunBar, RunPicker } from "./RunBar";
import { Stage, useStageLink } from "./Stage";
import { HoverSlide } from "./HoverSlide";
import { FigureDraw, figureHue, groupsShown } from "./Figure";

const ease = tokens.motion.ease;

/*
 * A step's fill and its rail. A drawing convention, held where the cell is
 * drawn: the fill is the share of the hue mixed into the ground and the rail
 * is how far it runs, and the steps are far enough apart to survive a camera.
 */
type ColState = "normal" | "wide" | "collapsed";

/*
 * The column controls are marks, not words (owner instruction, 17 Dec 2026).
 * Drawn here in one bold outline so they ship inside the single file and need
 * no icon font: arrows apart to widen, arrows together to narrow, an arrow
 * into a bar to fold a column against its edge, and the diagonal pair for the
 * map taking the frame. The label is carried by aria-label and the title.
 */
function Icon({ name }: { name: "widen" | "narrow" | "open-left" | "open-right" | "expand" | "contract" }) {
  const d: Record<typeof name, string> = {
    widen: "M9 6 3 12l6 6M15 6l6 6-6 6M3 12h18",
    narrow: "M4 6l6 6-6 6M20 6l-6 6 6 6M2 12h8M14 12h8",
    "open-left": "M4 4v16M20 12H9M14 7l-5 5 5 5",
    "open-right": "M20 4v16M4 12h11M10 7l5 5-5 5",
    expand: "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7",
    contract: "M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7",
  };
  return (
    <svg className="icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d[name]} />
    </svg>
  );
}

/*
 * The axes a figure is drawn in: those of the place it is raised from, so the
 * drawing carries the same hue as the factor the teacher just clicked and
 * colour goes on being the encoding rather than decoration.
 */
function figureAxes(pocket: Pocket, figureId: string): AxisId[] {
  const f = (pocket.figures ?? []).find((x) => x.id === figureId);
  const from = f?.raisedFrom.find((r) => r.factor !== undefined)?.factor;
  const factor = (pocket.mosaic?.factors ?? []).find((x) => x.id === from);
  return (factor?.axes ?? []) as AxisId[];
}

const STEP_FILL = { leading: 1, supported: 0.55, weak: 0.26 } as const;
const STEP_RAIL = { leading: 1, supported: 0.6, weak: 0.3 } as const;

// Blend a hue towards the dark ground, so weight reads as light rather than as paint.
function mix(base: string, hue: string, t: number): string {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [a, b] = [rgb(base), rgb(hue)];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, t))).join(",")})`;
}


// Derived pressure values. They are read, never entered, so they sit apart from the inputs.
// What the pair comes to. The engine holds systolic and diastolic apart only by
// the measurement increment and puts no ceiling on how far apart they go, because
// the widest pulse pressures are the patients it exists to teach. Not capping
// means naming: the proportion is read out here, with the one threshold that has
// a sensitivity and a specificity behind it.

/*
 * A section that collapses without disappearing.
 *
 * The owner's ruling: do not lose important elements in pursuit of
 * minimalism, cut down and let things collapse so they are still available.
 * So the heading stays, and the count stays with it, because a heading alone
 * does not tell you whether it is worth opening. Open state lives here and is
 * seeded by `startOpen`, so a rail can open the sections a clinician reaches
 * for first and fold the rest.
 */
function Fold({ title, count, startOpen = true, children }: {
  title: string; count?: number; startOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(startOpen);
  return (
    <section className={open ? "fold open" : "fold"}>
      <h2>
        <button type="button" className="foldhead" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="caret" aria-hidden="true">{open ? "\u2212" : "+"}</span>
          <span className="foldtitle">{title}</span>
          {count !== undefined && <span className="foldcount">{count}</span>}
        </button>
      </h2>
      {open && <div className="foldbody">{children}</div>}
    </section>
  );
}

function Readout({ lines }: { lines: ReadoutLine[] }) {
  // Nothing is printed from an input nobody recorded, and a rule with nothing under it is a line across nothing.
  if (!lines.length) return null;
  return (
    <div className="readout">
      {lines.map((l) => (
        <div key={l.id}><span>{l.label}</span><strong>{l.text}</strong></div>
      ))}
      {lines.filter((l) => l.flag).map((l) => (
        <p key={l.id} className="readout-note">{l.flag}</p>
      ))}
    </div>
  );
}

function AxisBar({ weights }: { weights: Record<AxisId, number> }) {
  const max = Math.max(...Object.values(weights), 0.0001);
  return (
    <div className="axisbar" aria-label="Forces in play">
      {AXES.map((a) => {
        const w = weights[a] / max;
        return (
          <div key={a} className={`axislane${w > 0.05 ? " live" : ""}`}>
            <div className="bar">
              <motion.span
                initial={false}
                // Through axisMark, so the lane carries its hue to whichever ground is on.
                animate={{ width: `${Math.max(2, w * 100)}%`, backgroundColor: axisMark(axisColor[a]), opacity: w > 0.05 ? 1 : 0.25 }}
                transition={{ duration: tokens.motion.duration, ease }}
              />
            </div>
            <span className="name">{axisLabel[a]}</span>
          </div>
        );
      })}
    </div>
  );
}

// Both wordings, always, separated by a slash. The selected standard goes first; nothing is hidden.
function Diverge({ d, standards, lead }: { d: Divergence; standards: { id: string; short: string }[]; lead: string }) {
  const order = [...standards].sort((a, b) => (a.id === lead ? -1 : b.id === lead ? 1 : 0));
  return (
    <div className="diverge">
      <strong>{d.topic}</strong>
      <div className="split">
        {order.map((s, i) => (
          <span key={s.id} className={s.id === lead ? "side lead" : "side"}>
            {i > 0 && <span className="slash" aria-hidden="true">/</span>}
            <span className="who">{s.short}</span>
            <span className="val">{d.values[s.id]}</span>
          </span>
        ))}
      </div>
      {d.note && <p className="teach">{d.note}</p>}
    </div>
  );
}

function PearlReview({ live, all }: { live: Pearl[]; all: Pearl[] }) {
  const rest = all.filter((p) => !live.includes(p));
  return (
    <div>
      <h2>In this patient</h2>
      {live.length === 0 && <p className="muted">Build a patient and the pearls that apply appear here first.</p>}
      {live.map((p) => <PearlCard key={p.id} pearl={p} />)}
      <h2 style={{ marginTop: "1.4rem" }}>The rest of the set</h2>
      {rest.map((p) => <PearlCard key={p.id} pearl={p} />)}
    </div>
  );
}

function PearlCard({ pearl }: { pearl: Pearl }) {
  return (
    <motion.div className="pearl" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease }}>
      <p>{pearl.text}</p>
      {pearl.why && <p className="pearl-why">{pearl.why}</p>}
      <span className="pearl-foot">
        <GradeChip g={pearl.grade} />
        {pearl.boards && <span className="pearl-board">{pearl.boards.blueprint} · {pearl.boards.task}{pearl.boards.gap ? " · gap" : ""}</span>}
      </span>
    </motion.div>
  );
}

/*
 * The one way a patient is set whole: over the pocket's defaults and through
 * its couples. A preset, a topic and a link each used to build the patient
 * themselves and skip the couple, so the pair was guarded where a hand moves a
 * slider and nowhere a link could reach. The content is legal as written and
 * tests/couples.test.ts holds it so, which means this never has anything to
 * correct today; it is here so that the next topic cannot find the gap.
 */
const lay = (p: Parameters<typeof initialValues>[0], patch: Values): Values => applyCouples(p, { ...initialValues(p), ...patch });

export function App() {
  const [values, setValues] = useState<Values>(() => initialValues(pocketById(DEFAULT_POCKET)));
  const [selected, setSelected] = useState<string | null>(null);
  const [showNicknames, setShowNicknames] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);
  const [tab, setTab] = useState<"profile" | "test" | "pearls">("profile");
  const [picked, setPicked] = useState<string | null>(null);
  // Present mode strips everything we cannot card, so a room never sees a placeholder.
  const [present, setPresent] = useState(false);
  // Which pocket is in hand. The core still knows no disease: this picks one of
  // the pocket files, which the same schema has already checked.
  // The ground, read from the link. mix() and ghost() take tokens.color at render,
  // so this has to be set before the first paint or the node fills stay painted
  // for the ground they were written against.
  const [theme, setThemeId] = useState<ThemeId>(() => {
    const t = new URLSearchParams(window.location.hash.slice(1)).get("theme");
    /*
     * The default is the quiet ground, not the original instrument one: that is
     * the ground the owner said reads as machine-made, and shipping it as the
     * default would be shipping the complaint. instrument stays reachable by
     * hash for comparison, and is deliberately not on the toggle.
     */
    return (THEMES as string[]).includes(t ?? "") ? (t as ThemeId) : "quiet";
  });
  /*
   * The palette has to change during the render that uses it. mix() and ghost()
   * read tokens.color while the tree is being built, and an effect runs after
   * paint, so setting the theme there left every node fill painted for the
   * previous ground until some unrelated re-render happened to repaint it:
   * dark cells carrying light numerals on a white page, corrected by nudging a
   * slider. useMemo runs during render, before the children read the palette.
   * The DOM half stays in a layout effect, because it touches the document.
   */
  useMemo(() => setTheme(theme), [theme]);
  useLayoutEffect(() => { applyTokens(document.documentElement); }, [theme]);
  const [pocketId, setPocketId] = useState<string>(DEFAULT_POCKET);
  const base = useMemo(() => pocketById(pocketId), [pocketId]);
  const pocket = useMemo(() => (present ? presentable(base) : base), [present, base]);
  // Lanes are never filtered, so their labels are safe to read from the unfiltered pocket.
  const baseGrid = useMemo(() => (isGrid(base.map) ? base.map : null), [base]);

  // Switching pocket resets everything, because a node, topic, run or history id
  // belongs to one pocket and means nothing in another. Carrying any of it across
  // would leave the engine pointing at something that is not there.
  const switchPocket = useCallback((id: string) => {
    const next = pocketById(id);
    setPocketId(id);
    setValues(lay(next, {}));
    setTopics([]);
    setSelected(null);
    setRaised(null);
    setRevealed(1);
    setPicked(null);
    setEra(null);
    setRunId(null);
    setStopAt(0);
    setView("grid");
    /*
     * A pulled mosaic factor and a raised station belong to one pocket and mean
     * nothing in another, and these two were the ones the reset forgot. Pull a
     * factor, switch pocket, open the mosaic, and the engine went to the error
     * boundary: the held id was a hypertension factor being looked up in the
     * cardiorenal mosaic. "Switching pocket resets everything" has to include
     * everything, and the list grows every time state is added, which is why
     * tests/pockets.test.ts now counts the setters instead of trusting this.
     */
    setPulled([]);
    setStation(null);
    setSlideCell(null);
    setStandard(next.standards?.[0]?.id ?? "");
  }, []);
  // A cell name is marked for breaking only if the word will not fit the cell,
  // measured in the font the cell is painted in. See core/breaks.ts.
  const fit = useWordFit(".cell-name");

  const grid = useMemo(() => (isGrid(pocket.map) ? pocket.map : null), [pocket]);
  const pearlsFor = useMemo(() => {
    const byLink = new Map<string, Pearl[]>();
    for (const p of pocket.pearls ?? []) for (const l of p.links) byLink.set(l, [...(byLink.get(l) ?? []), p]);
    return (...ids: string[]) => [...new Set(ids.flatMap((id) => byLink.get(id) ?? []))];
  }, [pocket]);
  const [stage, setStage] = useState(false);
  const [runId, setRunId] = useState<string | null>(null);
  const [stopAt, setStopAt] = useState(0);
  const run = useMemo(() => (pocket.runs ?? []).find((r) => r.id === runId) ?? null, [pocket, runId]);
  // What a stop highlights, and what the teacher has clicked to raise, are different things.
  const [raised, setRaised] = useState<string | null>(null);
  // How much of the raised slide is out. The click that raised it counts as the
  // first reveal, so a slide never comes up empty.
  const [revealed, setRevealed] = useState(1);
  const advance = useCallback(() => setRevealed((n) => n + 1), []);
  const back = useCallback(() => setRevealed((n) => Math.max(1, n - 1)), []);
  // Raising something starts its slide from the top. This is deliberately not an
  // effect on `raised`: the stage receives a raise and a reveal count together,
  // and an effect would fire on the raise and reset the count it had just been
  // given. The reset belongs to the local gesture, not to the state changing.
  const raise = useCallback((id: string | null) => { setRaised(id); setRevealed(1); }, []);
  const [station, setStation] = useState<number | null>(null);
  const [view, setView] = useState<"grid" | "mosaic" | "timeline" | "encounter">("grid");
  const [era, setEra] = useState<string | null>(null);
  const [pulledRaw, setPulled] = useState<string[]>([]);
  /*
   * Which of the three areas has the frame to itself, if any. The owner
   * teaches from the map and the map is only whole on a 1920 canvas, so this
   * is not a convenience: below that width a third of the framework is off
   * screen with nothing saying so.
   */
  const [wide, setWide] = useState<null | "findings" | "map" | "reasoning">(null);
  /*
   * The cell raised as a landscape slide in the teacher's window. Separate
   * from `raised`, which belongs to the stage and travels over the channel:
   * closing the slide here must not reach into the room.
   */
  const [slideCell, setSlideCell] = useState<string | null>(null);
  /*
   * The two rails widen and fold away on their own, and neither takes the
   * frame (owner instruction, 17 Dec 2026: widen should not take over the
   * entire screen, and a button beside it collapses the column). Only the
   * map takes the whole frame, because the map is what is taught from.
   */
  const [cols, setCols] = useState<{ findings: ColState; reasoning: ColState }>({ findings: "normal", reasoning: "normal" });
  const setCol = (side: "findings" | "reasoning", to: ColState) => setCols((c) => ({ ...c, [side]: c[side] === to ? "normal" : to }));
  const widen = (area: "findings" | "map" | "reasoning") => {
    if (area === "map")
      return (
        <div className="colbar">
          <button className={`widen${wide === area ? " on" : ""}`}
            aria-pressed={wide === area}
            aria-label={wide === area ? "Back to three columns" : "Give the map the whole screen"}
            title={wide === area ? "Back to three columns" : "Give the map the whole screen"}
            onClick={() => setWide(wide === area ? null : area)}>
            <Icon name={wide === area ? "contract" : "expand"} />
          </button>
        </div>
      );
    const state = cols[area];
    const edge = area === "findings" ? "left" : "right";
    const what = area === "findings" ? "the patient panel" : "the reading panel";
    if (state === "collapsed")
      return (
        <div className="colbar">
          <button className="widen on" aria-pressed="true" aria-label={`Show ${what}`} title={`Show ${what}`} onClick={() => setCol(area, "collapsed")}>
            <Icon name={edge === "left" ? "open-right" : "open-left"} />
          </button>
        </div>
      );
    return (
      <div className="colbar">
        <button className={`widen${state === "wide" ? " on" : ""}`} aria-pressed={state === "wide"}
          aria-label={state === "wide" ? `Narrow ${what}` : `Widen ${what}`} title={state === "wide" ? `Narrow ${what}` : `Widen ${what}`}
          onClick={() => setCol(area, "wide")}>
          <Icon name={state === "wide" ? "narrow" : "widen"} />
        </button>
        <button className="widen" aria-label={`Collapse ${what}`} title={`Collapse ${what}`} onClick={() => setCol(area, "collapsed")}>
          <Icon name={edge === "left" ? "open-left" : "open-right"} />
        </button>
      </div>
    );
  };
  /*
   * Only factors this pocket actually has. A pulled id belongs to one pocket,
   * and a link can carry one in from anywhere, so filtering here is the one
   * place that cannot be forgotten: a reset that misses a setter, or a pasted
   * link, used to reach a non-null assertion on .find() and take the whole
   * engine to the error boundary. Correctness by construction beats a guard at
   * each of the three lookup sites.
   */
  const pulled = useMemo(
    () => pulledRaw.filter((id) => (pocket.mosaic?.factors ?? []).some((f) => f.id === id)),
    [pulledRaw, pocket],
  );
  const [standard, setStandard] = useState<string>(pocket.standards?.[0]?.id ?? "us");
  const factorOrder = (pocket.mosaic?.factors ?? []).map((f) => f.id);
  const togglePull = (id: string) =>
    setPulled((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]).sort((a, b) => factorOrder.indexOf(a) - factorOrder.indexOf(b)));
  const profile = useMemo(() => computeProfile(pocket, values), [pocket, values]);
  const cellById = useMemo(() => new Map(pocket.map.cells.map((c) => [c.id, c])), [pocket]);
  const resultById = new Map(profile.cells.map((c) => [c.id, c]));
  const open = stillOpen(pocket, profile);

  // Setting one finding may move another: the diastolic cannot pass the systolic.
  // The finding the hand is on is passed through, so it holds still and its
  // partner gives way (core/profile.ts).
  const set = (id: string, v: Values[string]) =>
    setValues((s) => applyCouples(pocket, { ...s, [id]: v }, id));
  const loadPreset = (pv: Values) => {
    setSelected(null);
    setTopics([]);
    setPicked(null);
    setValues(lay(base, pv));
  };
  const toggleTopic = (id: string) => {
    const next = topics.includes(id) ? topics.filter((t) => t !== id) : [...topics, id];
    setTopics(next);
    setSelected(null);
    setPicked(null);
    setValues(lay(base, combineTopics(pocket, next)));
  };
  // The engine state lives in the URL, so a slide, a message or a bookmark can open it
  // at an exact place: #run=htn-2027&stop=6, or #view=timeline&point=evans-1948.
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.hash.slice(1));
      // A link describes the whole state, so anything it leaves out is cleared.
      // Otherwise following a second link lands you in a mix of the two.
      // The pocket is resolved from the link itself rather than from whatever is
      // currently loaded, so every id below is checked against the right pocket
      // in one pass. Reading them against the old pocket and waiting for a second
      // pass would drop a node or a topic that the link did name.
      const th = q.get("theme");
      if ((THEMES as string[]).includes(th ?? "")) setThemeId(th as ThemeId);
      const p = pocketById(q.get("pocket"));
      setPocketId(p.id);
      setStandard(p.standards?.[0]?.id ?? "");
      setPresent(q.get("present") === "1");
      setStage(q.get("stage") === "1");
      const r = q.get("run");
      if (r && (p.runs ?? []).some((x) => x.id === r)) {
        setRunId(r);
        setStopAt(Math.max(0, Number(q.get("stop") ?? 1) - 1));
        return;      // the stop itself sets view, patient, station and the rest
      }
      setRunId(null);
      const v = q.get("view");
      setView(v === "mosaic" || v === "timeline" || v === "encounter" ? v : "grid");
      const ids = (q.get("topics") ?? "").split(",").filter((id) => (p.topics ?? []).some((x) => x.id === id));
      setTopics(ids);
      setValues(lay(p, combineTopics(p, ids)));
      setEra(q.get("point"));
      setSelected(q.get("node"));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // Writing it back, so whatever is on screen can be handed to someone else.
  useEffect(() => {
    const q = new URLSearchParams();
    if (pocketId !== DEFAULT_POCKET) q.set("pocket", pocketId);
    if (theme !== "quiet") q.set("theme", theme);
    if (run) { q.set("run", run.id); q.set("stop", String(stopAt + 1)); }
    else {
      if (view !== "grid") q.set("view", view);
      if (topics.length) q.set("topics", topics.join(","));
      if (era) q.set("point", era);
      if (selected) q.set("node", selected);
    }
    if (present) q.set("present", "1");
    if (stage) q.set("stage", "1");
    const next = "#" + q.toString();
    if (next === window.location.hash) return;
    try {
      history.replaceState(null, "", next || "#");
    } catch {
      // Some viewers serve the page from a null origin, where this is not allowed.
      // The address is a convenience; losing it must never take the engine down.
    }
  }, [pocketId, theme, run, stopAt, view, topics, era, selected, present, stage]);

  useStageLink(stage, runId, stopAt, raised, revealed, theme, useCallback(
    (r: string | null, i: number, raisedId: string | null, shown: number, th: string) => {
      setRunId(r); setStopAt(i); setRaised(raisedId); setRevealed(shown);
      if ((THEMES as string[]).includes(th)) setThemeId(th as ThemeId);
    }, []));

  // One stop drives the whole room, so the teacher presses Next and nothing else.
  useEffect(() => {
    const s = run?.stops[stopAt];
    if (!s) return;
    setView(s.view);
    raise(null);   // a raised slide must never survive into the next stop
    setStation(s.station ?? null);
    setSelected(s.node ?? null);
    setEra(s.point ?? null);
    setPulled(s.factors ?? []);
    if (s.topics) {
      setTopics(s.topics);
      setValues(lay(base, { ...combineTopics(base, s.topics), ...(s.values ?? {}) }));
    } else if (s.values) {
      /*
       * A stop with a patch and no topics walks the patient already on screen
       * through a change, rather than swapping in a new one. That is the whole
       * point of the patch: the room watches one person's profile travel across
       * the map as a number moves, which is the argument the talk is making.
       */
      setValues((v) => applyCouples(base, { ...v, ...s.values }));
    }
    /*
     * base, not pocket. pocket is a fresh object every time the PRESENT toggle
     * flips, so naming it here re-ran this effect and rebuilt the patient from
     * initial values: a systolic dragged to 210 mid-run snapped back to the
     * stop's own 166 the moment the teacher pressed PRESENT, and any raised
     * slide was dismissed with it. The fourth outing for one mistake in this
     * project, and the first three are already written down.
     */
  }, [run, stopAt, base, raise]);

  const changes = useMemo(() => relevantChanges(pocket, profile), [pocket, profile]);
  // A pearl is live when the patient in front of you has reached whatever it is attached to.
  const divergences = useMemo(() => liveDivergences(pocket, profile), [pocket, profile]);
  const livePearls = useMemo(
    () => pearlsFor(...profile.top.map((c) => c.id), ...profile.overlays.map((o) => o.id), ...profile.fired.map((r) => r.id), ...profile.activeRows),
    [profile],
  );
  const item = useMemo(() => decisionItem(pocket, profile), [pocket, profile]);
  const today = new Date();

  const groups = useMemo(() => {
    const g = new Map<string, Finding[]>();
    for (const f of pocket.findings) g.set(f.group, [...(g.get(f.group) ?? []), f]);
    return [...g.entries()];
  }, [pocket]);

  const focus = selected ? cellById.get(selected)! : null;

  // The visual is the same in the teacher's window and on the stage.
  const visual =view === "timeline" && pocket.history ? (
          <Timeline pocket={pocket} picked={era} onPick={setEra} />
        ) : view === "mosaic" && pocket.mosaic ? (
          <Mosaic pocket={pocket} profile={profile} pulled={pulled} onToggle={togglePull} onFigure={raise} />
        ) : (
        <div className="mapview">
        <Across pocket={pocket} profile={profile} />
        <div className="scroller">
        <div className="grid" style={{ gridTemplateColumns: `9rem repeat(${grid!.cols.length}, 1fr)` }}>
          <div />
          {/*
            * One bar system over the map, not two (owner, 17 Dec 2026: the
            * strip of axes and the row of column heads are duplication that
            * adds noise without improving clarity). The axes above carry the
            * bars and the hues; a column head carries its own hue as a rule and
            * no second bar, because how much sits in a column is already read
            * from the cells under it and from the axes the column belongs to.
            * The hue is blended from the column's own axes, so it is the same
            * coding as the strip, the cells and the mosaic.
            */}
          {grid!.cols.map((c) => (
            <div key={c.id} className="col-head">
              <span className="col-rule" style={{ background: axisMark(blend(c.axes)) }} />
              {c.label}
            </div>
          ))}
          {grid!.rows.map((r) => (
            <RowCells key={r.id} rowId={r.id} label={r.label} weight={profile.rowWeight[r.id] ?? 0}>
              {grid!.cols.map((c) => {
                const cell = pocket.map.cells.find((x) => x.row === r.id && x.col === c.id)!;
                const res = resultById.get(cell.id)!;
                // Three steps and no figure: the map shows an order, never a quantity.
                const t = res.step ? STEP_FILL[res.step] : 0;
                const hue = blend([...(grid!.rows.find((x) => x.id === cell.row)!.axes), ...c.axes]);
                const lit = res.step !== undefined;
                const held = res.open === true;
                const pearls = pearlsFor(cell.id);
                return (
                  <motion.button
                    data-raise={cell.vacant ? undefined : cell.id}
                    key={cell.id}
                    className={`cell kind-${cell.kind}${cell.vacant ? " vacant" : ""}${lit ? " lit" : ""}${held ? " held" : ""}${selected === cell.id ? " selected" : ""}`}
                    data-standing={standing(res) || undefined}
                    onClick={() => {
                      if (cell.vacant) return;
                      // The right rail fills and the slide rises together: the
                      // owner asked for the same content in both places.
                      setSelected(cell.id);
                      setSlideCell(cell.id);
                    }}
                    animate={{
                      // The fill is capped well short of the hue so body text never loses contrast.
                      // Standing is read from the rail and the fill's step, not from how dark the text gets.
                      backgroundColor: cell.vacant ? "rgba(0,0,0,0)" : mix(tokens.color.raised, hue, 0.26 * t),
                      borderColor: lit || held ? hue : tokens.color.line,
                    }}
                    transition={{ duration: tokens.motion.duration, ease }}
                  >
                    <motion.span
                      className="cell-rail"
                      aria-hidden="true"
                      initial={false}
                      animate={{ scaleX: cell.vacant || !lit ? 0 : STEP_RAIL[res.step!], backgroundColor: hue }}
                      transition={{ duration: tokens.motion.duration, ease }}
                    />
                    {/*
                      * A vacant cell says why it is vacant. These four are a
                      * clinical statement, authored in the pocket, and the
                      * component was printing an empty dashed box instead,
                      * which reads as a rendering fault rather than as "this
                      * combination does not occur". A hole becomes teaching
                      * the moment it is labelled.
                      */}
                    <span className={cell.vacant ? "cell-name vacant-why" : "cell-name"}>
                      {cell.vacant
                        ? withBreaks(cell.name.replace(/^Vacant:\s*/i, "") || "Not a described pattern", fit.needs)
                        : withBreaks(cell.name, fit.needs)}
                    </span>
                    {showNicknames && cell.note && <span className="cell-note">{withBreaks(cell.note, fit.needs)}</span>}
                    {/*
                      * A class cell names the culprit the record points at, and stays a class when it points at none.
                      * An etiology filed in another cell whose physiology reaches this one reads "via", so a lent
                      * step is never taken for a culprit filed here.
                      */}
                    {(lit || res.offRow) && cellCauses(pocket, profile, cell.id).filter((k) => k.here === "recorded" || k.here === "reached" || k.here === "suspected").slice(0, CELL_CHIPS).map((k) => (
                      <span key={k.id} className={k.here === "reached" ? "cell-cause reached" : "cell-cause"}>{k.here === "reached" ? "via " : ""}{k.label}{k.here === "suspected" ? "?" : ""}</span>
                    ))}
                    <span className="cell-meta">
                      {res.offRow && <span className="badge offrow" title="This cause is in play. The patient is not in the row the matrix files it in.">Off its row</span>}
                      {cell.kind === "secondary" && !cell.vacant && <span className="badge">Secondary</span>}
                      {cell.kind === "emergency" && !cell.vacant && <span className="badge">Emergency</span>}
                      {pearls.length > 0 && <span className="pearlmark" title={`${pearls.length} pearl${pearls.length > 1 ? "s" : ""}`} />}
                      {held && (
                        <span className="cell-ghost word" style={{ color: ghost(hue, tokens.color.raised) }}>{openWord(res)}</span>
                      )}
                    </span>
                  </motion.button>
                );
              })}
            </RowCells>
          ))}
        </div>
        </div>
        </div>
        );

  if (stage) {
    const openCell = raised ? cellById.get(raised) : undefined;
    const openPoint = raised ? (pocket.history ?? []).find((h) => h.id === raised) : undefined;
    // A figure is raised by id out of the same namespace as a cell and a
    // history point; the loader refuses a collision between the three.
    const openFigure = raised ? (pocket.figures ?? []).find((f) => f.id === raised) : undefined;
    // One line per click, so the slide is a list of lines rather than a block of
    // markup. Each entry is one reveal, and a slide with one line behaves as it
    // always did: it comes up whole and the next click dismisses it.
    const cellLines: React.ReactNode[] = openCell
      ? [
          <p key="teach">{openCell.teach}</p>,
          ...pearlsFor(raised ?? "").map((p) => <p key={p.id}><strong>Pearl.</strong> {p.text}</p>),
        ]
      : [];
    const pointLines: React.ReactNode[] = openPoint
      ? [
          openPoint.threshold ? <p key="t"><strong>Treat at:</strong> {openPoint.threshold}</p> : null,
          openPoint.target ? <p key="g"><strong>Target:</strong> {openPoint.target}</p> : null,
          openPoint.detail ? <p key="d">{openPoint.detail}</p> : null,
          openPoint.oddity ? <p key="o" className="oddity">{openPoint.oddity}</p> : null,
        ].filter(Boolean)
      : [];
    return (
      <>
        <Stage pocket={pocket} run={run} index={stopAt}>
          <div onClickCapture={(e) => {
            const el = (e.target as HTMLElement).closest("[data-raise]");
            const id = el?.getAttribute("data-raise");
            if (id) raise(id);
          }}>{visual}</div>
        </Stage>
        <HoverSlide
          fit
          open={Boolean(openCell)}
          eyebrow={openCell ? `${baseGrid!.rows.find((r) => r.id === openCell.row)?.label} by ${baseGrid!.cols.find((c) => c.id === openCell.col)?.label}` : ""}
          title={openCell?.name ?? ""}
          revealed={revealed}
          lines={cellLines}
          onAdvance={advance}
          onBack={back}
          onClose={() => raise(null)}
        />
        <HoverSlide
          fit
          open={Boolean(openPoint)}
          eyebrow={openPoint ? openPoint.date.slice(0, 4) : ""}
          title={openPoint?.label ?? ""}
          source={openPoint ? `Source ${openPoint.src}` : undefined}
          revealed={revealed}
          lines={pointLines}
          onAdvance={advance}
          onBack={back}
          onClose={() => raise(null)}
        />
        <HoverSlide
          fit
          open={Boolean(openFigure)}
          eyebrow={openFigure?.eyebrow}
          title={openFigure?.title ?? ""}
          source={openFigure && figureSource(openFigure)}
          revealed={revealed}
          figureSteps={openFigure ? figureSteps(openFigure) : 0}
          figure={openFigure && (
            <FigureDraw
              figure={openFigure}
              shown={groupsShown(openFigure, revealed)}
              hue={figureHue(figureAxes(pocket, openFigure.id))}
            />
          )}
          lines={openFigure ? openFigure.lines.map((l) => <p key={l.id}>{l.text}</p>) : []}
          onAdvance={advance}
          onBack={back}
          onClose={() => raise(null)}
        />
      </>
    );
  }

  return (
    <div className={`app${wide ? ` focus-${wide}` : ""} l-${cols.findings} r-${cols.reasoning}`}>
      <header className="top">
        <div className="brand">
          <span className="wordmark">RAMANI</span>
          {/*
            * One bucket visible at a time, chosen from a list, with the core
            * topic on display beside it (owner ruling, 15 Dec 2026). Chips put
            * every pocket on the header at once and that does not survive a
            * third one; a list stays one line however many there are. The
            * options carry short names, the title is said once.
            */}
          {POCKETS.length > 1 ? (
            <label className="pocketpick">
              <span className="sr">Which pocket</span>
              <select value={pocketId} onChange={(e) => switchPocket(e.target.value)}>
                {POCKETS.map((p) => (
                  <option key={p.id} value={p.id}>{p.short ?? p.title}</option>
                ))}
              </select>
            </label>
          ) : (
            <span className="pocket">{pocket.title}</span>
          )}
          {/* Only when it says something the chip does not. The hypertension pocket's
              title is the word on its own chip, and printing it twice is the clutter
              the short labels were introduced to remove. */}
          {/* Only when it says something the list does not. The hypertension
              pocket's title is the word already on the control, and printing it
              twice is the clutter the short names exist to remove. */}
          {POCKETS.length > 1 && pocket.title !== (pocket.short ?? pocket.title) && (
            <span className="pocket-title">{pocket.title}</span>
          )}
        </div>
        <div className="status">
          {/* Which guidance leads and which ground is on are both on the view
              strip over the map now, one button each. Two pairs of pills in the
              page header were four controls for two binary facts. */}
          <span className="chip">Review pending</span>
          <button className={`present-toggle${present ? " on" : ""}`} onClick={() => setPresent(!present)}
            title="Present mode hides every item we have not been able to card">
            {present ? "PRESENT" : "WORKING"}
          </button>
          <span className="disclaimer">{pocket.disclaimer}</span>
        </div>
      </header>

      <aside className={`findings col-${cols.findings}`}>
        {widen("findings")}
        {!run && <RunPicker pocket={pocket} onStart={(id) => { setRunId(id); setStopAt(0); }} />}
        <section>
          <h2>Topics</h2>
          <p className="hint">Pick one, or combine several into one patient.</p>
          <div className="topics">
            {(pocket.topics ?? []).map((t) => (
              <button
                key={t.id}
                className={`topic${topics.includes(t.id) ? " on" : ""}`}
                onClick={() => toggleTopic(t.id)}
                title={`ABIM: ${t.boards.blueprint}, ${t.boards.task}${t.boards.gap ? ". Listed in the 2026 knowledge gaps report" : ""}`}
              >
                {t.label}
                {t.boards.gap && <span className="gapdot" aria-label="ABIM 2026 knowledge gap" />}
              </button>
            ))}
          </div>
          {topics.length > 0 && (
            <div className="boards">
              {[...new Set((pocket.topics ?? []).filter((t) => topics.includes(t.id)).map((t) => `${t.boards.blueprint} · ${t.boards.task}${t.boards.gap ? " · 2026 gap" : ""}`))].map((b) => (
                <span key={b} className="board">{b}</span>
              ))}
            </div>
          )}
        </section>
        <section>
          <h2>Composite patients</h2>
          <div className="presets">
            {pocket.presets.map((p) => (
              <button key={p.id} onClick={() => loadPreset(p.values)}>{p.label}</button>
            ))}
            <button className="ghost" onClick={() => loadPreset({})}>Reset</button>
          </div>
        </section>
        {/*
          * The first three sections open, the rest folded. A hypertensive
          * patient is taken in a fixed order and the clinician is in the top of
          * it most of the time; the panel should not make them scroll past
          * everything else to reach the pressure.
          */}
        {groups.map(([group, list], i) => (
          <Fold key={group} title={group} count={list.length} startOpen={i < 3}>
            {list.map((f) => <FindingInput key={f.id} f={f} value={values[f.id]} onChange={(v) => set(f.id, v)} />)}
            {(pocket.couples ?? []).some((c) => list.some((f) => f.id === c.lower)) && (
              <Readout lines={readouts(pocket, profile.values)} />
            )}
          </Fold>
        ))}
      </aside>

      <main className="map">
        {widen("map")}
        <div className="map-head">
          <h1>Where this patient sits</h1>
          {/*
            * One strip carries where you are and how it is drawn (owner, 17 Dec
            * 2026). The encounter is a tab here rather than a band of eight
            * chips over the map, which the owner found busy; and the two
            * settings that sat in the page header as pairs of pills are one
            * button each, because a pair where only one can ever be on says the
            * same thing twice. Each reports the state it is in and never the
            * state it would move to, which is the rule a DARK pill broke once.
            */}
          <div className="tabs view">
            <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")}>Map</button>
            {pocket.mosaic && (
              <button className={view === "mosaic" ? "on" : ""} onClick={() => { setView("mosaic"); setSelected(null); }}>Mosaic</button>
            )}
            {pocket.history && (
              <button className={view === "timeline" ? "on" : ""} onClick={() => { setView("timeline"); setSelected(null); }}>Journey</button>
            )}
            {(pocket.journey ?? []).length > 0 && (
              <button className={view === "encounter" ? "on" : ""} onClick={() => {
                setView("encounter"); setSelected(null);
                // Opening the tab on nothing shows a strip of chips over an
                // empty page, so it opens the first station that has something.
                if (station === null) {
                  const first = (pocket.journey ?? []).find((s) => profile.fired.some((r) => (r.station ?? 9) === s.id));
                  if (first) setStation(first.id);
                }
              }}>Encounter</button>
            )}
            <div className="strip-set">
              <label className="toggle-inline" title="Show each cell's teaching nickname on the map">
                <input type="checkbox" checked={showNicknames} onChange={(e) => setShowNicknames(e.target.checked)} />
                AKA
              </label>
              {(pocket.standards ?? []).length > 1 && (() => {
                const ss = pocket.standards!;
                const here = Math.max(0, ss.findIndex((s) => s.id === standard));
                const next = ss[(here + 1) % ss.length];
                return (
                  <button className="cycle" onClick={() => setStandard(next.id)}
                    title={`${ss[here].label}. Click for ${next.short}.`}>{ss[here].short}</button>
                );
              })()}
              <button className="cycle" onClick={() => setThemeId(theme === "paper" ? "quiet" : "paper")}
                aria-label={theme === "paper" ? "White ground, click for dark" : "Dark ground, click for white"}
                title={theme === "paper" ? "White ground, for a lit room or a handout. Click for dark." : "Dark ground, for a dark room. Click for white."}>
                {theme === "paper" ? "W" : "D"}
              </button>
            </div>
          </div>
        </div>
        {/*
          * The strip of axes belongs to the mosaic and not to the map (owner,
          * 17 Dec 2026). Over the map it sat directly above the row of column
          * heads, a second band of bars and names with six of its eight words
          * nearly those of the row below: duplication that added noise without
          * improving clarity. The map keeps the coding instead of the strip,
          * because each column head now carries its own axes' hue, and the
          * mosaic is where the forces are read.
          */}
        {view === "mosaic" && <AxisBar weights={profile.axisWeight} />}
        {run && (
          <RunBar pocket={pocket} run={run} index={stopAt} onPick={setStopAt}
            onExit={() => { setRunId(null); setStopAt(0); }} />
        )}
        {/* Over the map, only the station a stop opened: the eight chips are on
            their own tab. A stop that names a station is teaching that
            station's content, so it must still reach the room. */}
        {view === "grid" && (
          <JourneyRail pocket={pocket} fired={profile.fired} open={station} onOpen={setStation} show="open" />
        )}
        {view === "encounter"
          ? <JourneyRail pocket={pocket} fired={profile.fired} open={station} onOpen={setStation} />
          : visual}
        {view !== "timeline" && view !== "encounter" && <p className="mix-note">
          The profile is a distribution, not a label. Most patients sit across several cells at once.
        </p>}
      </main>

      <aside className={`reasoning col-${cols.reasoning}`}>
        {widen("reasoning")}
        <AnimatePresence mode="wait">
          {view === "timeline" && era ? (
            <motion.div key={"era-" + era} {...fade}>
              <PointDetail pocket={pocket} id={era} onClose={() => setEra(null)} />
            </motion.div>
          ) : view === "mosaic" && pulled.length > 0 && pocket.mosaic ? (
            <motion.div key={"pull-" + pulled.join("+")} {...fade}>
              <PullDetail
                pulled={pulled}
                labelOf={(id) => pocket.mosaic!.factors.find((f) => f.id === id)!.label}
                pull={pullMosaic(pocket, pulled, profile)}
                couplings={pulledCouplings(pocket, pulled, mosaicActivity(pocket, profile))}
                notes={pocket.mosaic.factors.filter((f) => pulled.includes(f.id) && f.note).map((f) => f.note!)}
                cellName={(id) => cellById.get(id)!.name}
                standingOf={(id) => standing(resultById.get(id))}
                onCell={(id) => { setView("grid"); setSelected(id); }}
                onClear={() => setPulled([])}
              />
            </motion.div>
          ) : focus ? (
            <motion.div key={focus.id} {...fade}>
              <CellDetail cell={focus} result={resultById.get(focus.id)!} causes={cellCauses(pocket, profile, focus.id)} onClose={() => setSelected(null)} grid={baseGrid!} />
            </motion.div>
          ) : (
            <motion.div key={tab} {...fade}>
              <div className="tabs">
                <button className={tab === "profile" ? "on" : ""} onClick={() => setTab("profile")}>Profile</button>
                <button className={tab === "test" ? "on" : ""} onClick={() => setTab("test")}>Test me</button>
                <button className={tab === "pearls" ? "on" : ""} onClick={() => setTab("pearls")}>
                  Pearls<span className="pearl-count">{livePearls.length || (pocket.pearls ?? []).length}</span>
                </button>
              </div>
              {tab === "pearls" ? (
                <PearlReview live={livePearls} all={pocket.pearls ?? []} />
              ) : tab === "test" ? (
                <TestPanel item={item} picked={picked} onPick={setPicked} />
              ) : (
              <>
              <h2>Leading profiles</h2>
              {profile.top.length === 0 && profile.activeRows.length === 0 && (
                <p className="muted">Enter findings or choose a composite patient.</p>
              )}
              {profile.top.length === 0 && profile.activeRows.length > 0 && (
                <p className="muted">
                  The pressure pattern is set, but nothing yet points to a driver. Add history, labs or bedside findings.
                </p>
              )}
              {profile.top.map((r, i) => {
                const cell = cellById.get(r.id)!;
                return (
                  <motion.div key={r.id} className="lead" layout transition={{ duration: tokens.motion.duration, ease }}>
                    <div className="lead-head">
                      <span className="rank">{i + 1}</span>
                      <button className="lead-name" onClick={() => setSelected(r.id)}>{cell.name}</button>
                      <span className="share">{r.step ? STEP_WORD[r.step] : ""}</span>
                    </div>
                    {r.offRow && (
                      <p className="offrow-note">
                        In play, and outside the row the matrix files it in: {baseGrid?.rows.find((x) => x.id === cell.row)?.label}. This patient's row is {baseGrid?.rows.filter((x) => profile.activeRows.includes(x.id)).map((x) => x.label).join(" and ") || "not set"}.
                      </p>
                    )}
                    <p className="teach">{cell.teach}</p>
                    <Why contributions={r.contributions.filter((c) => c.via !== "row")} />
                    {pearlsFor(r.id).map((p) => <PearlCard key={p.id} pearl={p} />)}
                  </motion.div>
                );
              })}
              {/*
                * The profile is a differential (owner ruling, 17 Dec 2026). What
                * is held open is named with what would close it left to the
                * work-up, and what fell below the seventh cell is counted, so
                * the list is never read as complete when it is not.
                */}
              {open.length > 0 && (
                <div className="still-open">
                  <strong>Still open until the work-up closes them</strong>
                  {open.map((g) => (
                    <p key={g.tier} className="open-tier">
                      <span className="tier">{TIER_WORD[g.tier]}</span>
                      {g.cells.map((c) => c.closes.length ? `${c.name} (closes on ${c.closes.join(", ")})` : c.name).join(", ")}
                    </p>
                  ))}
                </div>
              )}
              {profile.cells.some((c) => c.capped) && (
                <p className="still-open">
                  {profile.cells.filter((c) => c.capped).length} more fall below the seventh cell and are not drawn.
                </p>
              )}
              {profile.overlays.length > 0 && (
                <section className="overlays">
                  <h2>Causes and modifiers in play</h2>
                  {profile.overlays.map((o) => {
                    const ov = (pocket.overlays ?? []).find((x) => x.id === o.id)!;
                    return (
                      <motion.div key={o.id} className="overlay" layout transition={{ duration: tokens.motion.duration, ease }}>
                        <strong>{ov.label}</strong>
                        <span>{ov.teach}</span>
                      </motion.div>
                    );
                  })}
                </section>
              )}
              {/*
                * Damage has its own heading, well away from the causes. The
                * right rail calls overlays "Causes and modifiers in play", and
                * end-organ damage filed there would teach a consequence as a
                * cause, which is the error the whole layer exists to prevent.
                * The count leads, because how many beds are hit is what dates
                * the disease, and the owner's "sometimes not LVH" point is only
                * legible once the heart can be hit without the geometry.
                */}
              {profile.damage.length > 0 && (
                <section className="damage">
                  <h2>What the pressure has already done</h2>
                  <p className="beds">
                    <strong>{profile.bedsHit}</strong> of {profile.bedsTotal} target organs involved
                  </p>
                  {profile.damage.map((dmg) => {
                    const bed = (pocket.damage ?? []).find((x) => x.id === dmg.id)!;
                    return (
                      <motion.div key={dmg.id} className="overlay" layout transition={{ duration: tokens.motion.duration, ease }}>
                        <strong>{bed.label}</strong>
                        <span>{bed.teach}</span>
                      </motion.div>
                    );
                  })}
                </section>
              )}
              {/*
                * A result a recorded drug can explain. Said once, by the test,
                * above the steps it qualifies: the engine has already declined
                * to rule anything out on it and counted it for less.
                */}
              {profile.caveats.length > 0 && (
                <section className="caveats">
                  <h2>Read with the drug list</h2>
                  {profile.caveats.map((c) => (
                    <p key={c.id} className="caveat">{c.text}</p>
                  ))}
                </section>
              )}
              {profile.alerts.length > 0 && (
                <section className="alerts">
                  <h2>Next steps the findings call for</h2>
                  {profile.alerts.map((a) => (
                    <div key={a.id} className="alert">
                      <GradeChip g={a.grade} />
                      <span>{a.alert}</span>
                    </div>
                  ))}
                </section>
              )}
              {changes.length > 0 && (
                <section className="changes">
                  <h2>What changed</h2>
                  {changes.map((c) => {
                    const age = monthsSince(c.verified, today);
                    return (
                      <div key={c.id} className="change">
                        <div className="change-head">
                          <strong>{c.title}</strong>
                          <span className="date">{c.date.slice(0, 4)}</span>
                        </div>
                        <p className="was">{c.was}</p>
                        <p className="now">{c.now}</p>
                        <span className={`fresh${age >= 12 ? " stale" : ""}`}>
                          {age >= 12 ? `Recheck: verified ${c.verified}` : `Verified ${c.verified}`}
                        </span>
                      </div>
                    );
                  })}
                </section>
              )}
              {divergences.length > 0 && pocket.standards && (
                <section className="divergences">
                  <h2>Where the guidelines differ</h2>
                  {divergences.map((d) => (
                    <Diverge key={d.id} d={d} standards={pocket.standards!} lead={standard} />
                  ))}
                </section>
              )}
              <section className="cantmiss">
                <h2>Can't miss</h2>
                {profile.cantMiss.map((c) => (
                  <div key={c.id} className="cm">
                    <strong>{c.label}</strong>
                    <span>{c.cue}</span>
                    <em>{c.window}</em>
                  </div>
                ))}
                {/* What the patient cannot have is removed and then named. A list
                    that quietly shortens itself teaches nothing; a list that says
                    what it dropped and why is the reasoning on display. */}
                {profile.ruledOut.length > 0 && (
                  <p className="ruledout">
                    Ruled out for this patient: {profile.ruledOut.map((r) => r.label).join(", ")}.
                  </p>
                )}
              </section>
              </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
      {/* The raised cell slide lives at the end of the app tree so it covers
          the whole frame, and it is the teacher's window only: the stage has
          its own raise, which travels over the channel. */}
      {/*
        * The figure slide is the one raise the teacher's window and the stage
        * share: it rides on `raised`, which travels over the channel, so the
        * arm the teacher opens is the arm the room sees, with no second state
        * to keep in step.
        */}
      {(() => {
        const f = raised ? (pocket.figures ?? []).find((x) => x.id === raised) : undefined;
        return (
          <HoverSlide
            open={Boolean(f)}
            eyebrow={f?.eyebrow}
            title={f?.title ?? ""}
            source={f && figureSource(f)}
            revealed={revealed}
            figureSteps={f ? figureSteps(f) : 0}
            figure={f && <FigureDraw figure={f} shown={groupsShown(f, revealed)} hue={figureHue(figureAxes(pocket, f.id))} />}
            lines={f ? f.lines.map((l) => <p key={l.id}>{l.text}</p>) : []}
            onAdvance={advance}
            onBack={back}
            onClose={() => raise(null)}
          />
        );
      })()}
      {slideCell && isGrid(pocket.map) && (() => {
        const c = pocket.map.cells.find((x) => x.id === slideCell);
        return c ? (
          <CellSlide cell={c} grid={pocket.map} result={resultById.get(c.id)} closes={closingTests(pocket, c.id)} causes={cellCauses(pocket, profile, c.id)}
            onClose={() => setSlideCell(null)} />
        ) : null;
      })()}
    </div>
  );
}

function PullDetail({ pulled, labelOf, pull, couplings, notes, cellName, standingOf, onCell, onClear }: {
  pulled: string[]; labelOf: (id: string) => string; pull: ReturnType<typeof pullMosaic>; couplings: PulledCoupling[]; notes: string[];
  cellName: (id: string) => string; standingOf: (id: string) => string;
  onCell: (id: string) => void; onClear: () => void;
}) {
  const many = pulled.length > 1;
  const tag = (by: string[]) => (many ? <span className="by">{by.map(labelOf).join(" + ")}</span> : null);
  return (
    <div className="factor-detail">
      <button className="ghost close" onClick={onClear}>{many ? "Put them all back" : "Put it back"}</button>
      <h2>{pulled.map(labelOf).join(" + ")}</h2>
      {many && <p className="hint">Pull another piece to add it. Causes that explain more than one piece come first.</p>}
      {notes.map((n) => <p key={n} className="teach">{n}</p>)}
      <section>
        <h3>{many ? "Combined differential" : "Causes to consider"}</h3>
        {pull.causes.map((c) => (
          <div key={c.label} className={`cause${c.here === "recorded" ? " live" : ""}${many && c.by.length > 1 ? " shared" : ""}`}>
            <GradeChip g={c.grade} />
            <span className="cause-text">{c.label}{tag(c.by)}</span>
            {c.here && <span className="inplay">{c.here === "recorded" ? "In this patient" : "Suspected here"}</span>}
          </div>
        ))}
      </section>
      {couplings.length > 0 && (
        // What this factor moves and what moves it. Page drew every factor joined
        // to every other; these are the joins the evidence base can give a reason for.
        <section>
          <h3>Coupled to</h3>
          {couplings.map((c) => (
            <div key={`${c.from}>${c.to}`} className={`cause coupling-row${c.share > 0 ? " live" : ""}`}>
              <GradeChip g={c.grade} />
              <span className="cause-text">
                <span className="coupling-head">
                  <span>{labelOf(c.from)} moves {labelOf(c.to).toLowerCase()}</span>
                  {c.share > 0 && <span className="inplay">Active here</span>}
                </span>
                {c.tier === "conditional" && <span className="by">conditional</span>}
                <span className="coupling-why">{c.because}</span>
              </span>
            </div>
          ))}
        </section>
      )}
      {pull.profiles.length > 0 && (
        <section>
          <h3>{many ? "Profiles they produce" : "Profiles it produces"}</h3>
          {(many ? pull.profiles.filter((p, i) => p.by.length > 1 || i < 3) : pull.profiles).map((p) => (
            <button key={p.id} className={`profile-link${many && p.by.length > 1 ? " shared" : ""}`} onClick={() => onCell(p.id)}>
              <span>{cellName(p.id)}{tag(p.by)}</span>
              {standingOf(p.id) && <span className="share">{standingOf(p.id)}</span>}
            </button>
          ))}
          {many && pull.profiles.length > Math.max(3, pull.profiles.filter((p) => p.by.length > 1).length) && (
            <p className="hint">Plus {pull.profiles.length - Math.max(3, pull.profiles.filter((p) => p.by.length > 1).length)} more on the map.</p>
          )}
        </section>
      )}
    </div>
  );
}

const stations = ["", "Complaint", "Can't miss", "Bedside data", "Profile", "Confirm", "Treat", "Monitor", "Rethink"];

function TestPanel({ item, picked, onPick }: { item: ReturnType<typeof decisionItem>; picked: string | null; onPick: (id: string) => void }) {
  if (!item) return <p className="muted">Pick topics or findings that call for a step, and a question appears here.</p>;
  const chosen = item.options.find((o) => o.id === picked);
  return (
    <div className="test">
      <h2>{item.question}</h2>
      {item.options.map((o) => {
        const state = !picked ? "" : o.correct ? " right" : o.id === picked ? " wrong" : " dim";
        return (
          <button key={o.id} className={`option${state}`} disabled={!!picked} onClick={() => onPick(o.id)}>
            {o.text}
          </button>
        );
      })}
      {chosen && (
        <motion.div className="explain" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease }}>
          <p className="verdict">{chosen.correct ? "Right first step." : "Not first."}</p>
          <p>
            Steps run in journey order: can't miss, then bedside data, then confirm, then treat. This one sits at{" "}
            <strong>{stations[item.answer.station ?? 0] || "the earliest station"}</strong>.
          </p>
          <p>
            <GradeChip g={item.answer.grade} /> {item.why}
          </p>
          {!chosen.correct && (
            <p className="muted">
              {chosen.fired
                ? "This patient does need that step, but after the one above."
                : "Nothing in this patient's findings calls for that step."}
            </p>
          )}
          <p className="cards">Evidence: {item.answer.cards.map((c) => c.split("/").pop()).join(", ")}</p>
        </motion.div>
      )}
    </div>
  );
}

const fade = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.25, ease },
};

/*
 * Drawn over the map: what the profile holds that no cell can show. The owner
 * picked Paroxysms and nothing on the map moved, because a cause that cuts
 * across the map has no cell and its only home was the right rail, which the
 * room never sees. A detected emergency leads, a cause in play follows, and a
 * damaged bed comes last under its own word, so a consequence is never read as
 * a cause. The band takes no room until it has something to say.
 */
function Across({ pocket, profile }: { pocket: Parameters<typeof acrossMap>[0]; profile: Parameters<typeof acrossMap>[1] }) {
  const a = acrossMap(pocket, profile);
  const groups: [string, string, { id: string; label: string; axis?: AxisId }[]][] = [
    ["miss", "Can't miss", a.cantMiss],
    ["cause", "In play across the map", a.causes],
    ["damage", "Already damaged", a.damage],
  ];
  const shown = groups.filter(([, , xs]) => xs.length > 0);
  return (
    <AnimatePresence initial={false}>
      {(shown.length > 0 || a.unplaced.length > 0) && (
        <motion.div className="across" aria-label="Across the map"
          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
          transition={{ duration: tokens.motion.duration, ease }}>
          {a.unplaced.length > 0 && (
            <span className="across-group across-empty">
              <span className="across-title">{a.unplaced.join(", ")}: nothing on record points to one cell over another yet</span>
            </span>
          )}
          {shown.map(([kind, title, xs]) => (
            <span key={kind} className={`across-group across-${kind}`}>
              <span className="across-title">{title}</span>
              {xs.map((x) => (
                <span key={x.id} className="across-chip">
                  {kind === "cause" && <span className="across-dot" style={{ backgroundColor: axisMark(x.axis ? axisColor[x.axis] : tokens.color.accent) }} />}
                  {x.label}
                </span>
              ))}
            </span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function RowCells({ rowId, label, weight, children }: { rowId: string; label: string; weight: number; children: React.ReactNode }) {
  return (
    <>
      <div className="row-head" data-row={rowId}>
        {label}
        <Bar value={weight} />
      </div>
      {children}
    </>
  );
}

function Bar({ value }: { value: number }) {
  return (
    <span className="bar">
      <motion.span className="bar-fill" animate={{ width: `${Math.round(value * 100)}%` }} transition={{ duration: tokens.motion.duration, ease }} />
    </span>
  );
}

/** The most culprits a cell names on the map. The slide lists every one. */
const CELL_CHIPS = 2;
/** What the slide and the rail say of an etiology filed in another cell, where a filed culprit reads "In this patient". */
const REACH_LEAD = "Reached through";

function GradeChip({ g }: { g: Rule["grade"] }) {
  const label = { E: "Evidence", P: "Physiology", C: "Contested" }[g];
  return <span className={`grade grade-${g}`} title={label}>{g}</span>;
}

function Why({ contributions }: { contributions: { rule: Rule; delta: number; via?: string }[] }) {
  const seen = new Set<string>();
  const list = contributions.filter((c) => c.delta > 0 && !seen.has(c.rule.id) && seen.add(c.rule.id));
  if (!list.length) return null;
  return (
    <ul className="why">
      {list.map((c) => (
        <li key={c.rule.id}>
          <GradeChip g={c.rule.grade} />
          <span>{c.rule.because}</span>
        </li>
      ))}
    </ul>
  );
}

/*
 * The raised cell slide.
 *
 * Landscape, because a map cell is read in a room and a portrait card that
 * scrolls is a document. Organised on the spine a cardiologist already works
 * to, which is the engine's own eight stations collapsed to the five that fit
 * one cell: who sits here, why, what you must not miss, what settles it, and
 * what would move them out. The owner's ruling was to enhance new thinking and
 * not to shock the room with a new tool, so the novelty stays in the idea and
 * the navigation stays the one they know.
 *
 * Citations sit at the foot, with their PMIDs, built from the evidence cards at
 * build time so they cannot drift from the cards. Dismissal is Escape or a
 * click anywhere: no close button in a corner.
 */

function CellSlide({ cell, result, closes, causes, grid, onClose }: {
  cell: Cell; result?: CellResult; closes: string[]; causes: CellCause[];
  grid: GridMap; onClose: () => void;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const row = grid.rows.find((r) => r.id === cell.row)?.label ?? "";
  const col = grid.cols.find((c) => c.id === cell.col)?.label ?? "";
  const moved = [...(result?.contributions ?? [])].filter((c) => c.delta > 0).sort((a, b) => b.delta - a.delta);
  /*
   * The slide is landscape and does not scroll, so what it shows has to be
   * bounded by the layout and not by hoping the writing stays short. It was
   * already capped at five reasons, and a cardiorenal cell with four long ones
   * still clipped a sentence in half. Reasons are taken strongest first until a
   * character budget is spent, and whatever is left is counted rather than cut
   * silently, because a learner who cannot see that there is more reads the
   * list as complete.
   */
  /*
   * A cell an etiology reaches says so before anything else, and it says so
   * with the reasons, not in the list of culprits: that list is who is filed
   * here, and a reach is a mechanism of an etiology filed in another cell.
   * Kept in the list, three reaches with their marks ran it over the citations,
   * because the first column has no budget and the second does.
   *
   * Every reach is named with its grade, so a contested one is always seen to
   * be contested, and the names are paid for first. The mechanism sentences
   * are then taken in order under what is left of the same budget as the
   * reasons, and the ones that do not fit are counted.
   */
  const reached = causes.filter((k) => k.here === "reached" && k.reach);
  const filed = causes.filter((k) => !k.reach);
  const shownReasons: { rule: Rule; delta: number }[] = [];
  let budget = 520;
  for (const k of reached) budget -= REACH_LEAD.length + k.label.length + 12;
  const withWhy = new Set<string>();
  for (const k of reached) {
    if (budget - k.reach!.because.length < 0) break;
    budget -= k.reach!.because.length;
    withWhy.add(k.id);
  }
  const hiddenReach = reached.length - withWhy.size;
  // The line that counts what was left out is read too.
  if (hiddenReach > 0) budget -= 50;
  for (const c of moved) {
    if (shownReasons.length >= 5 || budget - c.rule.because.length < 0) break;
    budget -= c.rule.because.length;
    shownReasons.push(c);
  }
  const hidden = moved.length - shownReasons.length;
  const alerts = moved.map((c) => c.rule).filter((r) => r.alert);
  const cites = [...new Set([...cell.cards, ...(result?.prevalence?.cards ?? []), ...causes.filter((k) => k.here === "recorded" || k.here === "reached" || k.here === "suspected").flatMap((k) => k.cards)])].slice(0, 8)
    .map((id) => ({ id, ...(CITATIONS as Record<string, { title: string; pmids: string[]; dois: string[] }>)[id] }))
    .filter((c) => c.title);

  return (
    <div className="slide-over cellslide" onClick={onClose} role="dialog" aria-modal="true" aria-label={cell.name}>
      <motion.div className="cellslide-card" onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: tokens.motion.duration, ease }}>
        <header>
          <p className="eyebrow">{row} by {col}</p>
          <h2>{cell.name}</h2>
          {standing(result) && <span className="cellslide-share">{result?.open ? openWord(result) : standing(result)}</span>}
        </header>

        <div className="cellslide-body">
          <section>
            <h3>Who sits here</h3>
            <p>{cell.teach}</p>
            {cell.note && <p className="muted">AKA: {cell.note}</p>}
            {result?.prevalence && (
              <p className="prevalence"><strong>How often, in {result.prevalence.population}.</strong> {result.prevalence.text}</p>
            )}
            {filed.length > 0 && (
              <ul className="cell-causes">
                {filed.map((k) => (
                  <li key={k.id} className={k.here === "recorded" ? "live" : k.here === "ruled out" ? "out" : ""}>
                    <span>{k.label}</span>
                    {k.here && <em>{k.here === "recorded" ? "In this patient" : k.here === "suspected" ? "Suspected here" : "Ruled out"}</em>}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section>
            <h3>Why they sit here</h3>
            {reached.length > 0 && (
              <ul className="reach-why">
                {reached.map((k) => (
                  <li key={k.id}><GradeChip g={k.reach!.grade} /> <strong>{REACH_LEAD} {k.label}.</strong>{withWhy.has(k.id) ? ` ${noWidow(k.reach!.because)}` : null}</li>
                ))}
              </ul>
            )}
            {hiddenReach > 0 && (
              <p className="muted">{noWidow(`The mechanism of ${hiddenReach} more is not shown on this slide.`)}</p>
            )}
            {moved.length > 0 ? (
              <>
                <ul>{shownReasons.map((c) => <li key={c.rule.id}>{c.rule.because}</li>)}</ul>
                {hidden > 0 && (
                  <p className="muted">{hidden} more finding{hidden > 1 ? "s" : ""} move{hidden > 1 ? "" : "s"} this cell.</p>
                )}
              </>
            ) : reached.length > 0 ? null : (
              <p className="muted">No finding has moved this cell yet.</p>
            )}
          </section>

          <section>
            <h3>{cell.kind === "emergency" ? "Do not miss" : "What settles it"}</h3>
            {result?.open && closes.length > 0 && (
              <p>Open until a result closes it: {closes.join(", ")}.</p>
            )}
            {alerts.length > 0 ? (
              <ul>{alerts.slice(0, 4).map((r) => <li key={r.id}>{r.alert}</li>)}</ul>
            ) : result?.open && closes.length > 0 ? null : (
              <p className="muted">
                {cell.kind === "emergency"
                  ? "Time-critical. Treat as an emergency until proven otherwise."
                  : cell.kind === "secondary"
                    ? "A secondary contributor. Confirm it before you treat it as the whole story."
                    : "Nothing here changes the immediate plan."}
              </p>
            )}
          </section>
        </div>

        {cites.length > 0 && (
          <footer className="cellslide-cites">
            {cites.map((c) => (
              <span key={c.id} className="cite">
                {c.title}
                {c.pmids.slice(0, 2).map((pm) => <em key={pm}> PMID {pm}</em>)}
              </span>
            ))}
          </footer>
        )}
      </motion.div>
    </div>
  );
}

function CellDetail({ cell, result, causes, onClose, grid }: { cell: Cell; result: CellResult; causes: CellCause[]; onClose: () => void; grid: GridMap }) {
  const reached = causes.filter((k) => k.here === "reached" && k.reach);
  const rows = grid.rows.find((r) => r.id === cell.row)!.label;
  const cols = grid.cols.find((c) => c.id === cell.col)!.label;
  return (
    <div className="detail">
      <button className="ghost back" onClick={onClose}>Back to leading profiles</button>
      <p className="eyebrow">{rows} by {cols}</p>
      <h2 className="detail-name">{cell.name}</h2>
      {cell.note && <p className="muted">AKA: {cell.note}</p>}
      <p className="teach">{cell.teach}</p>
      <dl className="facts">
        <dt>Standing</dt><dd>{standing(result) || "Not in this patient's rows"}</dd>
        {result.prevalence && <><dt>How often</dt><dd>{result.prevalence.text}</dd></>}
        <dt>Entity grade</dt><dd>{cell.vacant ? "Vacant by design" : cell.entity}</dd>
        <dt>Kind</dt><dd>{cell.kind}</dd>
      </dl>
      <h3>Why it moved</h3>
      {/* The same content as the slide: a reach is named with its mechanism and its grade, apart from what rules said. */}
      {reached.length > 0 && (
        <ul className="why reach-why">
          {reached.map((k) => (
            <li key={k.id}>
              <GradeChip g={k.reach!.grade} />
              <span><strong>{REACH_LEAD} {k.label}.</strong> {k.reach!.because}</span>
            </li>
          ))}
        </ul>
      )}
      <Why contributions={result.contributions} />
      {!result.contributions.some((c) => c.delta > 0) && reached.length === 0 && <p className="muted">No finding has moved this cell yet.</p>}
      <h3>Evidence cards</h3>
      <ul className="cards">
        {cell.cards.map((c) => <li key={c}>{c.replace(/^hypertension\//, "")}</li>)}
      </ul>
    </div>
  );
}

function FindingInput({ f, value, onChange }: { f: Finding; value: Values[string]; onChange: (v: Values[string]) => void }) {
  if (f.kind === "toggle")
    return (
      <label className="finding toggle">
        <input type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
        <span>{f.label}</span>
      </label>
    );
  if (f.kind === "choice")
    return (
      <div className="finding">
        <span className="label">{f.label}</span>
        <div className="segmented">
          {f.options!.map((o) => (
            <button key={o} className={value === o ? "on" : ""} onClick={() => onChange(o)}>{o}</button>
          ))}
        </div>
      </div>
    );
  // Several facts under one label: each option is pressed or not, and the row count stays at one.
  if (f.kind === "multi")
    return (
      <div className="finding">
        <span className="label">{f.label}</span>
        <div className="segmented" role="group" aria-label={f.label}>
          {f.options!.map((o) => {
            const on = chosen(value).includes(o);
            return <button key={o} className={on ? "on" : ""} aria-pressed={on} onClick={() => onChange(toggled(f.options!, value, o))}>{o}</button>;
          })}
        </div>
      </div>
    );
  /*
   * Not measured is a state and not a place on the slider. A number that
   * starts with no value shows no thumb, because a thumb at any position is a
   * reading; the first gesture on the track records it, and the mark beside
   * the value clears it again. The thumb rests, unseen, at the finding's own
   * `start`, so a keyboard step begins from somewhere sensible.
   */
  const unmeasured = value === undefined;
  const unset = unmeasured || (Number(value) === 0 && f.min === 0 && f.initial !== undefined);
  const at = unmeasured ? f.start ?? f.min! : Number(value);
  const clearable = f.initial === undefined && !unmeasured;
  return (
    <div className={`finding number${unset ? " unrecorded" : ""}${unmeasured ? " unmeasured" : ""}`} data-finding={f.id}>
      <span className="label">{f.label}</span>
      {/* The filled share is handed to CSS as a number, because the browser's
          own track colour is derived from accent-color and ignores the ground:
          on paper it stayed dark. A projected instrument should not leave that
          to the user agent. */}
      <input type="range" min={f.min} max={f.max} step={f.step} value={at}
        aria-valuetext={unmeasured ? "not measured" : undefined}
        style={{ ["--fill" as string]: unmeasured ? "0%" : `${((at - f.min!) / Math.max(1e-9, f.max! - f.min!)) * 100}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
        // A press where the unseen thumb rests changes no value, so the browser reports nothing. The press is the record.
        onClick={(e) => { if (unmeasured) onChange(Number(e.currentTarget.value)); }} />
      <span className="num">
        {unmeasured ? <em className="unset">not measured</em>
          : Number(value) === 0 && f.min === 0 && f.initial !== undefined ? <em className="unset">not recorded</em>
          : <>{String(value ?? "")}<small>{f.unit ? ` ${f.unit}` : ""}</small></>}
        {clearable && (
          <button type="button" className="unmeasure" aria-label={`${f.label}: mark as not measured`} title="Not measured" onClick={() => onChange(undefined)}>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" /></svg>
          </button>
        )}
      </span>
      {f.atFloor && Number(value) <= f.min! && <span className="at-floor">{f.atFloor}</span>}
    </div>
  );
}
