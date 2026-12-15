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

describe("type", () => {
  it("loads every weight the stylesheet asks for", () => {
    const asked = new Set([...css.matchAll(/font-weight:\s*(\d+)/g)].map((m) => Number(m[1])));
    const inter = loaded("inter");
    const serif = loaded("source-serif-4");
    // Body text is Inter; display is Source Serif 4. Both must cover every weight used.
    for (const w of asked) {
      expect(inter.has(w), `Inter ${w} is used but never loaded`).toBe(true);
    }
    // Display weights are the ones set alongside var(--font-display).
    const display = [...css.matchAll(/font-family:\s*var\(--font-display\)[^}]*?font-weight:\s*(\d+)/gs)]
      .map((m) => Number(m[1]));
    for (const w of display) {
      expect(serif.has(w), `Source Serif 4 ${w} is used but never loaded`).toBe(true);
    }
  });
});
