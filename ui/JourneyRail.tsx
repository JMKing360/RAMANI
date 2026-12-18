import { motion } from "framer-motion";
import type { Pocket, Rule, Station } from "../core";
import { tokens } from "./tokens";

// The eight stations of the encounter. The rail shows where this patient has
// something waiting, so a teacher can walk the room through in order rather
// than jumping to the diagnosis.
//
// `show` splits the rail in two, because the owner found the always-on strip of
// eight chips distracting above the map (17 Dec 2026) and it now has a tab of
// its own. "all" is that tab: the head, the chips and whatever is open. "open"
// is what a run stop needs, the opened station alone, over the map, since a
// stop that names a station is teaching that station's content and not the
// strip. Either way the station is opened by the same state, so the tab and a
// stop cannot disagree about which one is open.
export function JourneyRail({
  pocket, fired, open, onOpen, show = "all",
}: {
  pocket: Pocket;
  fired: Rule[];
  open: number | null;
  onOpen: (id: number | null) => void;
  show?: "all" | "open";
}) {
  const stations = pocket.journey ?? [];
  if (!stations.length) return null;
  if (show === "open" && open === null) return null;
  const countAt = (s: Station) => fired.filter((r) => (r.station ?? 9) === s.id).length;
  const live = stations.filter((s) => countAt(s) > 0).length;

  return (
    <div className={`rail${show === "open" ? " rail-bare" : ""}`}>
      {show === "all" && (
        <div className="rail-head">
          <span className="eyebrow">THE ENCOUNTER</span>
          <span className="rail-live">{live} of {stations.length} stations have something for this patient</span>
        </div>
      )}
      {show === "all" && (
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
      )}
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
            {/* Bare, the chips are not on screen to say which station this is. */}
            {show === "open" && <span className="eyebrow">{s.id}. {s.label}</span>}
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
