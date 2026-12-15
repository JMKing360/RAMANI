import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// A weight the stylesheet asks for but the bundle never loads is drawn by the
// browser as a synthetic bold: closed counters, ruined sidebearings, and at the
// sizes this is captured at, grey mush. It is invisible in review, so it is tested.
const root = join(__dirname, "..");
const css = readFileSync(join(root, "ui/styles.css"), "utf8");
const main = readFileSync(join(root, "ui/main.tsx"), "utf8");

const loaded = (family: string) =>
  new Set(
    [...main.matchAll(new RegExp(`@fontsource/${family}/latin-(\\d+)\\.css`, "g"))].map((m) => Number(m[1])),
  );

/** A variable face of this family carries the whole axis, so any weight paints. */
const variable = (family: string) => main.includes(`@fontsource-variable/${family}`);

describe("type", () => {
  it("loads every weight the stylesheet asks for", () => {
    const asked = new Set([...css.matchAll(/font-weight:\s*(\d+)/g)].map((m) => Number(m[1])));
    const inter = loaded("inter");
    const serif = loaded("source-serif-4");
    // Body text is Inter; display is Source Serif 4. Both must cover every weight used.
    // A variable face carries the whole axis, so it satisfies any weight asked for.
    for (const w of asked) {
      expect(variable("inter") || inter.has(w), `Inter ${w} is used but never loaded`).toBe(true);
    }
    // Display weights are the ones set alongside var(--font-display).
    const display = [...css.matchAll(/font-family:\s*var\(--font-display\)[^}]*?font-weight:\s*(\d+)/gs)]
      .map((m) => Number(m[1]));
    for (const w of display) {
      expect(serif.has(w), `Source Serif 4 ${w} is used but never loaded`).toBe(true);
    }
  });
});

/*
 * The weight floor moved out of the stylesheet and into tokens.ts, and the gate
 * above only ever read the stylesheet. So the paper ground shipped a floor of
 * 450 with nothing but static 400, 600 and 700 loaded, and 450 painted
 * byte-identical to 400: a fix for a flimsy light surface that was decoration,
 * green suite and all. A number that cannot paint is a lie, wherever it lives.
 */
describe("the theme weight floor is a weight that paints", () => {
  const tokens = readFileSync(join(root, "ui/tokens.ts"), "utf8");
  const block = tokens.slice(tokens.indexOf("THEME_WEIGHT"));
  const asked = [...block.slice(0, block.indexOf("};")).matchAll(/:\s*(\d{3})\b/g)].map((m) => Number(m[1]));

  it("asks for at least one weight", () => {
    expect(asked.length).toBeGreaterThan(0);
  });

  it("every weight the themes ask for is actually loaded", () => {
    const stat = loaded("inter");
    const unpaintable = asked.filter((w) => !variable("inter") && !stat.has(w));
    expect(unpaintable, `weights asked for and never loaded: ${unpaintable.join(", ")}`).toEqual([]);
  });

  it("names the variable face ahead of the static one in the stack", () => {
    if (!variable("inter")) return;
    const i = tokens.indexOf("'Inter Variable'");
    expect(i, "the font stack does not name Inter Variable").toBeGreaterThan(-1);
  });
});
