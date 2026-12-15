import { motion } from "framer-motion";
import type { Pocket, Rule, Station } from "../core";
import { tokens } from "./tokens";

// The eight stations of the encounter. The rail shows where this patient has
// something waiting, so a teacher can walk the room through in order rather
// than jumping to the diagnosis.
export function JourneyRail({
  pocket, fired, open, onOpen,
}: {
  pocket: Pocket;
  fired: Rule[];
  open: number | null;
  onOpen: (id: number | null) => void;
}) {
  const stations = pocket.journey ?? [];
  if (!stations.length) return null;
  const countAt = (s: Station) => fired.filter((r) => (r.station ?? 9) === s.id).length;
  const live = stations.filter((s) => countAt(s) > 0).length;

  return (
    <div className="rail">
      <div className="rail-head">
        <span className="eyebrow">THE ENCOUNTER</span>
        <span className="rail-live">{live} of {stations.length} stations have something for this patient</span>
      </div>
      <ol className="rail-stations">
        {stations.map((s) => {
          const n = countAt(s);
          const on = open === s.id;
          return (
            <li key={s.id}>
              <button
                className={`station${n ? " live" : ""}${on ? " on" : ""}`}
                onClick={() => onOpen(on ? null : s.id)}
                aria-expanded={on}
              >
                <span className="station-n">{s.id}</span>
                <span className="station-label">{s.label}</span>
                {n > 0 && <span className="station-count">{n}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      {open !== null && (() => {
        const s = stations.find((x) => x.id === open);
        if (!s) return null;
        const here = fired
          .filter((r) => (r.station ?? 9) === s.id)
          .sort((a, b) => (a.priority ?? 50) - (b.priority ?? 50));
        return (
          <motion.div className="station-open"
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: tokens.motion.ease }}>
            <p className="station-does">{s.does}</p>
            {here.length === 0 ? (
              <p className="unrecorded">Nothing fires here for this patient. That is an answer too.</p>
            ) : (
              <ul className="station-list">
                {here.map((r) => (
                  <li key={r.id}>
                    <span className={`grade grade-${r.grade}`}>{r.grade}</span>
                    <span>{r.alert ?? r.because}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        );
      })()}
    </div>
  );
}
