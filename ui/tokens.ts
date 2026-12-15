// RAMANI's own design system. Colour is not decoration here: one hue per axis of the shared
// physiological state space, so a learner reads which forces are in play before reading a word.
// Enkoro can inherit RAMANI by replacing this one file.
import type { AxisId } from "../core";

// Eight hues tuned to read as light on a dark instrument ground, luminous without going neon.
export const axisColor: Record<AxisId, string> = {
  volume: "#17B9AE",     // teal
  pump: "#2E86E8",       // true blue
  tone: "#F2A33C",       // amber
  rate: "#EF5B4C",       // red
  autonomic: "#6D7CF0",  // indigo
  kidney: "#8CC63F",     // green
  hormones: "#D65DC4",   // magenta
  delivery: "#2BC98A",   // emerald
};

export const axisLabel: Record<AxisId, string> = {
  volume: "Volume", pump: "Pump", tone: "Tone", rate: "Rate",
  autonomic: "Autonomic", kidney: "Kidney", hormones: "Hormones", delivery: "Delivery",
};

export const tokens = {
  color: {
    ground: "#0A0F13",   // the dark the whole instrument sits on
    panel: "#111A20",
    raised: "#18232B",
    ink: "#E9EFF3",
    inkSoft: "#B6C4CE",
    // The neutral ramp is spaced so the lowest step still carries meaning on the
    // darkest fill (4.84:1 on raised) and each step is far enough from the next to
    // be a step at all. Measured in tests/legibility.test.ts, not chosen by eye.
    grey: "#95A5B0",
    greyLight: "#7F909A",
    line: "#223038",
    lineSoft: "#1A262E",
    white: "#FFFFFF",
    accent: "#17B9AE",   // the product's own voice, the volume teal
    alert: "#EF5B4C",    // red, only where something must not be missed
    pearl: "#F2A33C",    // amber, only for a pearl
  },
  font: {
    display: "'Source Serif 4', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
  // Restrained: things move because they changed, not to be noticed moving.
  motion: { duration: 0.42, ease: [0.22, 0.61, 0.36, 1] as const },
};

// Mix a node's hue from the axes its lanes name, so a node inherits meaning rather than being painted.
/**
 * The ghosted figure behind a node. The rules name it as one of the two carriers
 * of weight, so it has to be readable: a weight carrier nobody can see is not
 * carrying weight, and a faint numeral is the first thing a video encoder throws
 * away. The hue is lifted toward ink until it clears the secondary floor against
 * every fill the node can hold, which is 4.91:1 at the worst cell.
 */
export function ghost(hue: string): string {
  const a = [1, 3, 5].map((i) => parseInt(tokens.color.ink.slice(i, i + 2), 16));
  const b = [1, 3, 5].map((i) => parseInt(hue.slice(i, i + 2), 16));
  return `#${b.map((v, i) => Math.round(v + (a[i] - v) * 0.35).toString(16).padStart(2, "0")).join("")}`;
}

export function blend(axes: AxisId[]): string {
  const rgb = axes.map((a) => axisColor[a]).map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const avg = [0, 1, 2].map((i) => Math.round(rgb.reduce((t, c) => t + c[i], 0) / rgb.length));
  return `#${avg.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export function applyTokens(el: HTMLElement) {
  const c = tokens.color;
  const vars: Record<string, string> = {
    "--ink": c.ink, "--ink-soft": c.inkSoft, "--grey": c.grey, "--grey-light": c.greyLight,
    "--line": c.line, "--line-soft": c.lineSoft, "--ground": c.ground, "--panel": c.panel,
    "--raised": c.raised, "--white": c.white,
    "--accent": c.accent, "--alert": c.alert, "--pearl": c.pearl,
    "--font-display": tokens.font.display, "--font-body": tokens.font.body,
  };
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
  for (const [a, hex] of Object.entries(axisColor)) el.style.setProperty(`--axis-${a}`, hex);
}
