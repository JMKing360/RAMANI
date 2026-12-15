import { useEffect, useState } from "react";

/*
 * How wide a word is, in the font the cells are actually painted in.
 *
 * A break point is only wanted when the word will not fit, and whether it fits
 * is a measurement, so it is measured here rather than approximated by counting
 * characters. One measurement serves every cell: the grid holds a fixed width
 * and scrolls inside its own container, so each cell box is the same width at
 * every viewport.
 */

let canvas: HTMLCanvasElement | null = null;

/** The rendered width of a word, in px, in a given CSS font shorthand. */
export function textWidth(word: string, font: string, letterSpacing = 0): number {
  if (typeof document === "undefined") return 0;
  canvas = canvas ?? document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return 0;
  ctx.font = font;
  return ctx.measureText(word).width + letterSpacing * Math.max(0, word.length - 1);
}

export interface Fit {
  /** True when the word is wider than the box it has to sit in. */
  needs: (word: string) => boolean;
  /** The measured content width of the box, in px. 0 before the first measure. */
  width: number;
}

const never: Fit = { needs: () => false, width: 0 };

/**
 * Measures the box named by `selector` once it is on screen, and returns a test
 * for whether a word fits it. Before the measurement lands, and if the element
 * never appears, nothing is marked: an unbroken word that overflows is caught
 * by overflow-wrap, while a word broken on a guess is a defect.
 */
export function useWordFit(selector: string): Fit {
  const [fit, setFit] = useState<Fit>(never);

  useEffect(() => {
    const measure = () => {
      const el = document.querySelector(selector) as HTMLElement | null;
      if (!el) return;
      const cs = getComputedStyle(el);
      // clientWidth, not the bounding rect. The stage scales its whole 1600x900
      // geometry with a transform, so the rect comes back in painted pixels and
      // shrinks with the canvas, while the box the text actually wraps inside
      // does not move. Measured by the rect, every word on a phone-sized stage
      // looked too wide for its box and the whole board broke at once.
      const box = el.clientWidth || el.getBoundingClientRect().width;
      if (box <= 0) return;
      const ls = parseFloat(cs.letterSpacing) || 0;
      const font = cs.font || `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      setFit({ width: box, needs: (word) => textWidth(word, font, ls) > box });
    };
    measure();
    // The box does not move with the viewport, but the font can land late.
    const id = window.setTimeout(measure, 300);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => window.clearTimeout(id);
  }, [selector]);

  return fit;
}
