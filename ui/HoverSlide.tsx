import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { tokens } from "./tokens";

// A slide that rises over the surface when the teacher clicks an element.
// It is not a modal: there is no chrome, no close button in a corner, no box
// shadow. The surface behind dims and settles back a little, the slide comes up
// from just below, and it leaves the way it came. Click anywhere, or press any
// of the usual keys, and it goes.
export function HoverSlide({
  open, eyebrow, title, source, onClose, children,
}: {
  open: boolean;
  eyebrow?: string;
  title: string;
  source?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Backspace") { e.preventDefault(); onClose(); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);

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
            className="slide-card"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.42, ease }}
          >
            {eyebrow && <span className="slide-eyebrow">{eyebrow}</span>}
            <h2 className="slide-title">{title}</h2>
            <div className="slide-body">{children}</div>
            {source && <p className="slide-source">{source}</p>}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
