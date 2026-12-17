import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Pocket, Run, Section, Stop } from "../core";
import { tokens } from "./tokens";

// Stage is the surface the room sees: a browser source in OBS, a projector, a
// second screen. It is the slide, and the engine is what is on it. Fixed design
// geometry scaled to whatever canvas it is given, so nothing ever scrolls and
// nothing is ever cut off. The spoken line is deliberately absent: that belongs
// to the teacher's own window.
const DESIGN_W = 1600, DESIGN_H = 900;

export function useStageScale() {
  const [s, setS] = useState(1);
  useEffect(() => {
    const fit = () => setS(Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return s;
}

export function Stage({
  pocket, run, index, children,
}: {
  pocket: Pocket;
  run: Run | null;
  index: number;
  children: React.ReactNode;
}) {
  const scale = useStageScale();

  // A browser source must never scroll, so the document itself is pinned while
  // the stage is up and released when it is not.
  useEffect(() => {
    document.documentElement.classList.add("staged");
    return () => document.documentElement.classList.remove("staged");
  }, []);
  const stop: Stop | undefined = run?.stops[index];
  const section: Section | undefined = (pocket.sections ?? []).find((s) => s.id === stop?.section);
  const total = run ? run.stops.reduce((n, s) => n + s.minutes, 0) : 0;
  const done = run ? run.stops.slice(0, index).reduce((n, s) => n + s.minutes, 0) : 0;

  return (
    <div className="stage-fit">
      {/*
        * Centred by its own translate, never by the grid it used to sit in. A
        * grid track grows to hold an item wider than the canvas, so on anything
        * smaller than the design size the stage was centred in a track that
        * began at the left edge and then scaled about its own middle: at
        * 1280 by 720 it sat 160 right and 90 down, with the right and the foot
        * of every slide cut off. It was right at 1920 by 1080, where the track
        * is the canvas, which is the only size anyone had looked at.
        */}
      <div className="stage" style={{ width: DESIGN_W, height: DESIGN_H, transform: `translate(-50%, -50%) scale(${scale})` }}>
        {stop && (
          <header className="stage-head">
            <span className="stage-section">{section?.label ?? ""}</span>
            <motion.h1 key={stop.id} className="stage-beat"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: tokens.motion.ease }}>
              {stop.beat}
            </motion.h1>
          </header>
        )}
        <div className="stage-body">{children}</div>
        {run && (
          <footer className="stage-foot" aria-hidden>
            <div className="stage-ticks">
              {run.stops.map((s, i) => (
                <span key={s.id} className={`stage-tick${i === index ? " on" : ""}${i < index ? " done" : ""}`}
                  style={{ flexGrow: s.minutes }} />
              ))}
            </div>
            <span className="stage-clock">{done} / {total} min</span>
          </footer>
        )}
      </div>
    </div>
  );
}

// Two windows on one machine: the teacher drives, the stage follows. Works for a
// second screen and for an OBS browser source pointed at the same file.
const CHANNEL = "ramani-stage";

export function useStageLink(
  isStage: boolean,
  runId: string | null,
  stopAt: number,
  raised: string | null,
  revealed: number,
  theme: string,
  apply: (runId: string | null, stopAt: number, raised: string | null, revealed: number, theme: string) => void,
) {
  // Primitives in the dependency list, never a fresh object: an object literal
  // makes this effect run on every render, and in the stage window that becomes
  // a message loop that re-renders the surface continuously.
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    let ch: BroadcastChannel;
    try { ch = new BroadcastChannel(CHANNEL); } catch { return; }
    if (isStage) {
      ch.onmessage = (e) => {
        const d = e.data;
        if (d && typeof d === "object" && "stopAt" in d)
          apply(d.runId ?? null, Number(d.stopAt) || 0, d.raised ?? null, Number(d.revealed) || 1, String(d.theme ?? "quiet"));
      };
      ch.postMessage({ hello: true });   // the stage may have opened late
    } else {
      ch.onmessage = (e) => { if (e.data?.hello) ch.postMessage({ runId, stopAt, raised, revealed, theme }); };
    }
    return () => ch.close();
  }, [isStage, runId, stopAt, raised, revealed, theme, apply]);

  // The teacher's window announces every move; the stage never announces.
  useEffect(() => {
    if (isStage || typeof BroadcastChannel === "undefined") return;
    let ch: BroadcastChannel;
    try { ch = new BroadcastChannel(CHANNEL); } catch { return; }
    // The ground travels too, or the OBS source stays on whatever it opened
    // with and the toggle cannot do the one thing it is for: match the room.
    ch.postMessage({ runId, stopAt, raised, revealed, theme });
    ch.close();
  }, [isStage, runId, stopAt, raised, revealed, theme]);
}
