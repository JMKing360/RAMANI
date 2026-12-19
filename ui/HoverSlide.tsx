import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { tokens } from "./tokens";

// A slide that rises over the surface when the teacher clicks an element.
// It is not a modal: there is no chrome, no close button in a corner, no box
// shadow. The surface behind dims and settles back a little, the slide comes up
// from just below, and it leaves the way it came.
//
// It reveals one line per click. The room reads ahead of the teacher otherwise,
// and then listens to nothing. The click that raised the slide is the click that
// reveals the first line, so a raise never shows an empty card, and the click
// after the last line is the one that dismisses it: the teacher drives the whole
// thing with a single repeated gesture rather than having to aim at a control.
export function HoverSlide({
  open, eyebrow, title, source, revealed, lines, figure, figureSteps = 0, fit = false, onAdvance, onBack, onClose,
}: {
  open: boolean;
  eyebrow?: string;
  title: string;
  source?: string;
  revealed: number;
  lines: React.ReactNode[];
  /*
   * A drawing above the lines, for a slide whose first reveals grow a figure
   * rather than add a sentence. The caller draws it against the same
   * `revealed` counter, so the whole slide is still one repeated gesture:
   * the first `figureSteps` clicks open the drawing an arm at a time and the
   * clicks after that bring the lines out underneath it.
   */
  figure?: React.ReactNode;
  figureSteps?: number;
  /*
   * The surface under this slide does not scroll, so the slide fits its
   * content instead of overflowing. The stage renders its slides as siblings
   * of the stage element and not inside it, so an ancestor selector cannot
   * see them: the slide carries the fact itself.
   */
  fit?: boolean;
  onAdvance: () => void;
  onBack: () => void;
  onClose: () => void;
}) {
  const steps = figureSteps + lines.length;
  const done = revealed >= steps;

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      // Escape leaves at once, whatever is still unsaid. The rest drive the reveal.
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key === "Backspace" || e.key === "ArrowLeft") { e.preventDefault(); onBack(); return; }
      if (e.key === " " || e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        if (done) onClose(); else onAdvance();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, done, onAdvance, onBack, onClose]);

  const ease = tokens.motion.ease;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="slide-over"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.article
            className={fit ? "slide-card fit" : "slide-card"}
            // Clicking the ground closes. Clicking the slide itself advances it,
            // and advances past the end into closing.
            onClick={(e) => { e.stopPropagation(); if (done) onClose(); else onAdvance(); }}
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.42, ease }}
          >
            {eyebrow && <span className="slide-eyebrow">{eyebrow}</span>}
            <h2 className="slide-title">{title}</h2>
            {figure}
            <div className="slide-body">
              {(() => {
                /*
                 * A figure slide shows the line it is on, not every line so
                 * far. Six paragraphs stacked under a drawing overflowed the
                 * stage even with the drawing at zero height, and the stage
                 * never scrolls. A slide of reasons still stacks, because
                 * those are short and the reader compares them; a line beside
                 * a drawing is spoken once and replaced, which is what one
                 * line per click means when a picture holds the frame.
                 */
                const out = figureSteps ? Math.max(0, revealed - figureSteps) : Math.max(1, revealed);
                return figureSteps ? lines.slice(Math.max(0, out - 1), out) : lines.slice(0, out);
              })().map((line, i) => (
                <motion.div
                  key={i}
                  className="slide-line"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: tokens.motion.duration, ease }}
                >
                  {line}
                </motion.div>
              ))}
            </div>
            {/* How much is left, without a control to aim at. It disappears once
                everything is out, so the last state on camera carries no chrome. */}
            {!done && steps > 1 && (
              <div className="slide-left" aria-hidden="true">
                {Array.from({ length: steps }, (_, i) => i).map((_, i) => (
                  <span key={i} className={i < revealed ? "on" : ""} />
                ))}
              </div>
            )}
            {source && done && <p className="slide-source">{source}</p>}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
