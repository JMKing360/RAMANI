import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import type { Pocket, Run, Stop } from "../core";
import { tokens } from "./tokens";

// Driving a talk. There are no slides: the stop says what the room is looking at,
// and carries the line the teacher is holding while they look at it.
export function RunBar({
  pocket, run, index, onPick, onExit,
}: {
  pocket: Pocket;
  run: Run;
  index: number;
  onPick: (i: number) => void;
  onExit: () => void;
}) {
  const [notes, setNotes] = useState(true);
  const stop: Stop | undefined = run.stops[index];
  const total = run.stops.reduce((n, s) => n + s.minutes, 0);
  const elapsed = run.stops.slice(0, index).reduce((n, s) => n + s.minutes, 0);

  // Arrow keys move the talk, so the teacher never hunts for a control.
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") onPick(Math.min(run.stops.length - 1, index + 1));
      if (e.key === "ArrowLeft") onPick(Math.max(0, index - 1));
      if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [index, run, onPick, onExit]);

  if (!stop) return null;

  return (
    <div className="runbar">
      <div className="run-top">
        <span className="eyebrow">{run.title}</span>
        <span className="run-clock">{elapsed} of {total} min</span>
        <div className="run-ticks" aria-hidden>
          {run.stops.map((s, i) => (
            <button key={s.id} className={`tick-stop${i === index ? " on" : ""}${i < index ? " done" : ""}`}
              style={{ flexGrow: s.minutes }} onClick={() => onPick(i)} title={`${s.beat} (${s.minutes} min)`} />
          ))}
        </div>
        <button className="ghost" onClick={() => setNotes(!notes)}>{notes ? "Hide line" : "Show line"}</button>
        <button className="ghost" onClick={onExit}>Leave run</button>
      </div>

      <div className="run-nav">
        <button className="ghost" onClick={() => onPick(Math.max(0, index - 1))} disabled={index === 0}>Back</button>
        <span className="run-beat"><strong>{index + 1}.</strong> {stop.beat}<span className="run-mins">{stop.minutes} min</span></span>
        <button className="ghost" onClick={() => onPick(Math.min(run.stops.length - 1, index + 1))}
          disabled={index === run.stops.length - 1}>Next</button>
      </div>

      <AnimatePresence mode="wait">
        {notes && (
          <motion.p key={stop.id} className="run-say"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: tokens.motion.ease }}>
            {stop.say}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function RunPicker({ pocket, onStart }: { pocket: Pocket; onStart: (id: string) => void }) {
  const runs = pocket.runs ?? [];
  if (!runs.length) return null;
  return (
    <div className="run-picker">
      <span className="eyebrow">TALKS</span>
      {runs.map((r) => (
        <button key={r.id} className="run-start" onClick={() => onStart(r.id)}>
          <span>{r.title}</span>
          <span className="run-when">{r.date} · {r.stops.reduce((n, s) => n + s.minutes, 0)} min</span>
        </button>
      ))}
    </div>
  );
}
