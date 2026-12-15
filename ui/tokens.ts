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

/*
 * Three grounds, one encoding.
 *
 * The axis hues do not change between them: colour is the encoding, and the
 * owner's ruling is that it stays loud. What changes is the surface it sits on
 * and how hard the neutrals push against it.
 *
 * Each neutral ramp is solved against the worst surface in its own set, not
 * copied across: on a dark ground the secondary text is lighter than its panel
 * and on a light ground it is darker, so a ramp that reads as four steps on one
 * collapses into two on the other. The numbers come from the same arithmetic
 * tests/legibility.test.ts measures with.
 */
export type ThemeId = "instrument" | "quiet" | "paper";

const PALETTES = {
  // The original. Near black with saturated hues, which is where the owner said
  // it reads as machine-made.
  instrument: {
    ground: "#0A0F13", panel: "#111A20", raised: "#18232B",
    ink: "#E9EFF3", inkSoft: "#B6C4CE", grey: "#95A5B0", greyLight: "#7F909A",
    line: "#223038", lineSoft: "#1A262E",
  },
  // Dark enough for a dark room, without the near-black and the glow. The ground
  // is a warm deep grey and the ink stops short of white.
  quiet: {
    ground: "#1C1F21", panel: "#232729", raised: "#2B2F32",
    ink: "#DDE1E3", inkSoft: "#bec2c4", grey: "#a5a9ab", greyLight: "#96999b",
    line: "#363C40", lineSoft: "#2B3134",
  },
  // Paper. Warm off-white rather than white, navy ink rather than black.
  paper: {
    ground: "#F7F6F3", panel: "#FFFFFF", raised: "#EFEDE8",
    ink: "#16222B", inkSoft: "#414a51", grey: "#555d63", greyLight: "#626a6f",
    line: "#DDD9D1", lineSoft: "#EAE7E1",
  },
} as const;

export const THEMES = Object.keys(PALETTES) as ThemeId[];

/**
 * Whether a theme is a light or a dark ground. Native controls (the range
 * sliders, the scrollbars, the focus ring) are painted by the browser, not by
 * these tokens, and without color-scheme the browser guesses. That is why the
 * slider track stayed dark on the paper ground while everything around it
 * turned over. Declared per theme so the controls follow the room.
 */
export const THEME_SCHEME: Record<ThemeId, "light" | "dark"> = {
  instrument: "dark", quiet: "dark", paper: "light",
};

/**
 * The weight floor for body text on each ground. Dark strokes on a light
 * ground look optically thinner than light strokes on a dark one at the same
 * weight, which is why paper reads as flimsy at the weight the dark ground was
 * drawn at. Measured in tests/legibility.test.ts, not chosen by eye, and the
 * Enkoro floor of 450 is the precedent for lifting it at all.
 */
export const THEME_WEIGHT: Record<ThemeId, { body: number; soft: number }> = {
  instrument: { body: 400, soft: 400 },
  quiet: { body: 400, soft: 400 },
  paper: { body: 450, soft: 500 },
};

export const tokens = {
  color: {
    ...PALETTES.instrument,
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
  scheme: THEME_SCHEME.instrument as "light" | "dark",
  weight: { ...THEME_WEIGHT.instrument },
};

/** The palette a theme paints with, for the gate to measure without mutating anything. */
export const paletteFor = (id: ThemeId) => ({ ...PALETTES[id], white: "#FFFFFF" });

/**
 * Swap the ground. mix() and ghost() read tokens.color at render, so the node
 * fills and the ghosted figure follow the theme rather than staying painted for
 * the ground they were written against.
 */
export function setTheme(id: ThemeId) {
  Object.assign(tokens.color, PALETTES[id]);
  tokens.scheme = THEME_SCHEME[id];
  tokens.weight = THEME_WEIGHT[id];
}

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
  vars["--weight-body"] = String(tokens.weight.body);
  // antialiased drops subpixel rendering, which thins the stroke. On a dark
  // ground that is wanted, because light-on-dark already blooms. On paper it
  // is half of why the surface reads flimsy, so light grounds keep the
  // browser's own smoothing.
  vars["--font-smooth"] = tokens.scheme === "dark" ? "antialiased" : "auto";
  vars["--weight-soft"] = String(tokens.weight.soft);
  vars["color-scheme"] = tokens.scheme;
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
  for (const [a, hex] of Object.entries(axisColor)) el.style.setProperty(`--axis-${a}`, hex);
}
