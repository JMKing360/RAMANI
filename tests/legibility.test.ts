import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isGrid, loadPocket } from "../core";
import { POCKETS } from "../ui/pockets";
import { MARK_FLOOR, axisColor, axisMark, blend, contrast, ghost, paletteFor, THEMES } from "../ui/tokens";

// CLAUDE.md: "Legibility is the hard constraint, and it is tested, not eyeballed."
// Until this file existed it was eyeballed, which is why the same class of defect
// kept coming back. Every colour pair the engine can actually put on screen is
// checked here, at every weight a cell can hold, not only at the endpoints.


const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => {
  const [r, g, b] = rgb(h).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
// The same arithmetic the cell uses to paint its fill, so the test checks what ships.
const mix = (base: string, hue: string, t: number) => {
  const [a, b] = [rgb(base), rgb(hue)];
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * Math.min(1, t)).toString(16).padStart(2, "0")).join("")}`;
};

const BODY = 7;        // body text on any node fill, at any weight
const SECONDARY = 4.5; // secondary text, labels, and anything meaning-carrying

/*
 * Every theme, every pocket. The gate used to read tokens.color, which is the
 * palette that happens to be loaded, and one pocket imported by name. So the
 * moment a second ground shipped, its failures were invisible: the quiet ground
 * failed body text at fifty fill states and the ghosted figure failed on both
 * pockets in both new grounds, and the suite stayed green. A gate that measures
 * one theme is a gate with a hole in it, for the same reason a gate that names
 * one pocket is.
 */
for (const theme of THEMES) {
  const c = paletteFor(theme);

  describe(`legibility, measured: ${theme}`, () => {
    for (const pocket of POCKETS) {
      const grid = pocket.map;
      if (!isGrid(grid)) continue;
      const lanes = [...grid.rows, ...grid.cols];
      const laneAxes = new Map(lanes.map((l) => [l.id, l.axes]));
      const fills: { cell: string; t: number; fill: string; hue: string }[] = [];
      for (const cell of grid.cells) {
        const hue = blend([...(laneAxes.get(cell.row!) ?? []), ...(laneAxes.get(cell.col!) ?? [])]);
        for (const w of [0, 0.25, 0.5, 0.75, 1]) {
          fills.push({ cell: cell.id, t: 0.26 * w, fill: mix(c.raised, hue, 0.26 * w), hue });
        }
      }

      it(`${pocket.id}: body text clears 7:1 on every node fill at every weight`, () => {
        const fails = fills
          .map((f) => ({ ...f, r: ratio(c.ink, f.fill) }))
          .filter((f) => f.r < BODY)
          .map((f) => `${f.cell} at t=${f.t.toFixed(3)}: ${f.r.toFixed(2)}`);
        expect(fails).toEqual([]);
      });

      it(`${pocket.id}: the ghosted figure is readable on the fill it sits on`, () => {
        const worst = fills
          .map((f) => ({ ...f, r: ratio(ghost(f.hue, f.fill, c.ink), f.fill) }))
          .sort((a, b) => a.r - b.r)[0];
        expect(worst.r, `worst ghost contrast is ${worst.cell} at ${worst.r.toFixed(2)}`)
          .toBeGreaterThanOrEqual(SECONDARY);
      });
    }

    it("secondary text clears 4.5:1 on every surface it is used on", () => {
      const surfaces = { ground: c.ground, panel: c.panel, raised: c.raised };
      const inks = { inkSoft: c.inkSoft, grey: c.grey, greyLight: c.greyLight };
      const fails: string[] = [];
      for (const [sn, s] of Object.entries(surfaces)) {
        for (const [inkName, ink] of Object.entries(inks)) {
          const r = ratio(ink, s);
          if (r < SECONDARY) fails.push(`${inkName} on ${sn}: ${r.toFixed(2)}`);
        }
      }
      expect(fails).toEqual([]);
    });

    /*
     * A lane bar, a mosaic spoke, a timeline dot and a lit cell border are
     * graphical marks and not text, so they are held to 3:1 rather than 4.5:1.
     * They are drawn through axisMark, which darkens or lightens the hue for
     * the ground without moving its hue angle, so the encoding survives the
     * change of ground. Undarkened, half the hues sat under 2:1 on paper.
     */
    it("every axis hue reads as a mark against the ground", () => {
      const fails = Object.entries(axisColor)
        .map(([k, h]) => [k, contrast(axisMark(h, c.ground), c.ground)] as const)
        .filter(([, r]) => r < MARK_FLOOR)
        .map(([k, r]) => `${k}: ${r.toFixed(2)}`);
      expect(fails).toEqual([]);
    });
  });
}

/*
 * Text that sits on top of other text is illegible however good its contrast,
 * so the same rule covers overlap. The ghosted figure was positioned absolutely
 * and was therefore free to land on whatever else was in the node: moving it off
 * the cell name put it onto the Secondary badge instead, and that only showed up
 * once enough cells carried weight for a badge and a figure to meet. Laid out as
 * the last item of the meta row it cannot overlap a sibling at all, so the fix is
 * structural and this holds it there.
 */
describe("the ghosted figure cannot land on anything", () => {
  const css = readFileSync(join(__dirname, "..", "ui", "styles.css"), "utf8");
  const app = readFileSync(join(__dirname, "..", "ui", "App.tsx"), "utf8");
  const rule = css.slice(css.indexOf(".cell-ghost {"), css.indexOf("}", css.indexOf(".cell-ghost {")));

  it("is laid out by its row, not floated over the node", () => {
    expect(rule).not.toMatch(/position\s*:\s*absolute/);
    expect(rule).toMatch(/margin-left\s*:\s*auto/);
  });

  it("is rendered inside the meta row", () => {
    const meta = app.slice(app.indexOf('<span className="cell-meta">'));
    const close = meta.indexOf("</span>\n                  ");
    expect(meta.slice(0, close)).toMatch(/className="cell-ghost[ "]/);
  });
});

/*
 * The weight bars are the other carrier, so they get the same treatment. A span is
 * inline by default and an inline box ignores height, so the bar's declared height
 * did nothing and the fill inside resolved its 100 percent against whichever
 * ancestor had a height. That was invisible while the column head was content
 * sized and became blobs the moment the stage stretched the grid to fill a camera
 * frame. The height has to belong to the bar.
 */
describe("a weight bar keeps its own height", () => {
  const css = readFileSync(join(__dirname, "..", "ui", "styles.css"), "utf8");
  const ruleFor = (sel: string) => {
    const at = css.indexOf(`\n${sel} {`);
    return at < 0 ? "" : css.slice(at, css.indexOf("}", at));
  };

  it("declares a display, so the height is not ignored", () => {
    const bar = ruleFor(".bar");
    expect(bar, "no .bar rule found").not.toBe("");
    expect(bar).toMatch(/height\s*:/);
    expect(bar, "an inline box ignores height").toMatch(/display\s*:\s*(block|inline-block|flex)/);
  });

  it("gives the fill a height to resolve against rather than an ancestor", () => {
    expect(ruleFor(".bar-fill")).toMatch(/height\s*:\s*100%/);
  });
});

/*
 * Colour is the encoding, so the question is whether a hue ever stands for two
 * different sets of forces. Two cells sharing a hue because they share axes is
 * the encoding working; it has been reported as a collision more than once and
 * it is not one. This holds the property that actually matters.
 *
 * What it deliberately does not gate: how much chroma survives mixing, and how
 * far apart the hues sit in luma. Both are measured by scripts/measure-colour.mjs
 * and both are open questions for the owner, because answering them means moving
 * his palette. A gate pinned at today's value would dress an open decision up as
 * a passing check.
 */
describe("a hue means one set of forces", () => {
  const blend = (hs: string[]) => {
    const cs = hs.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
    return "#" + [0, 1, 2].map((i) => Math.round(cs.reduce((t, c) => t + c[i], 0) / cs.length).toString(16).padStart(2, "0")).join("");
  };

  it("never paints two different sets of axes the same colour", () => {
    for (const p of POCKETS) {
      if (!isGrid(p.map)) continue;
      const ra = new Map(p.map.rows.map((r) => [r.id, r.axes]));
      const ca = new Map(p.map.cols.map((c) => [c.id, c.axes]));
      const byHue = new Map<string, Set<string>>();
      for (const cell of p.map.cells) {
        const list = [...ra.get(cell.row!)!, ...ca.get(cell.col!)!];
        const hue = blend(list.map((a) => axisColor[a]));
        const forces = [...new Set(list)].sort().join("+");
        byHue.set(hue, (byHue.get(hue) ?? new Set()).add(forces));
      }
      const conflated = [...byHue].filter(([, v]) => v.size > 1).map(([h, v]) => `${h}: ${[...v].join(" | ")}`);
      expect(conflated, `${p.id} paints different forces the same colour`).toEqual([]);
    }
  });
});

/*
 * The header says a thing once. The hypertension pocket's title is the word on
 * its own switcher chip, so printing both put "Hypertension" on screen twice,
 * next to each other, which is the clutter the short labels were added to remove.
 */
describe("the header does not say the same word twice", () => {
  it("gives a pocket a short label only when it differs from the title", () => {
    for (const p of POCKETS) {
      if (p.short) expect(p.short.length, `${p.id} short label`).toBeLessThanOrEqual(24);
    }
  });

  it("renders the title only when the chip does not already carry it", () => {
    const app = readFileSync(join(__dirname, "..", "ui", "App.tsx"), "utf8");
    expect(app).toMatch(/pocket\.title !== \(pocket\.short \?\? pocket\.title\)/);
  });
});
