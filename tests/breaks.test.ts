import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BREAKS, MIN_AFTER, MIN_BEFORE, NBSP, SHY, noWidow, offsets, spelled, withBreaks, withoutBreaks } from "../core/breaks";
import { POCKETS } from "../ui/pockets";

// Where a word breaks is a legibility question, so it is tested rather than
// eyeballed, same as contrast. The defect this guards: `hyphens: auto` split
// words that fit, using an English dictionary that does not know medical words.
// Two things have to hold for that not to come back. The stylesheet must never
// hand the decision to the browser again, and every long name word has to carry
// break points of its own, so a new pocket cannot quietly reintroduce guessing.

// Every pocket, not the one that happened to exist when this was written. The
// first run after the cardiorenal pocket arrived found "Hemoconcentration"
// breaking with no sanctioned break point, because this file named one pocket.
const pocket = POCKETS[0];
const css = readFileSync(join(__dirname, "..", "ui", "styles.css"), "utf8");

/** Narrow boxes. Prose sits in the wide rail and only ever breaks at a space. */
const NARROW = new Set(["name", "label", "title", "short", "note", "beat"]);
const LONG = 11;

const narrowWords = (): Map<string, string> => {
  const found = new Map<string, string>();
  const walk = (node: unknown, key?: string): void => {
    if (Array.isArray(node)) return node.forEach((v) => walk(v, key));
    if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) walk(v, k);
      return;
    }
    if (typeof node !== "string" || !key || !NARROW.has(key)) return;
    for (const word of node.match(/[A-Za-z][A-Za-z']*/g) ?? []) {
      if (word.length >= LONG) found.set(word.toLowerCase(), node);
    }
  };
  for (const p of POCKETS) walk(p);
  return found;
};

describe("the break table itself", () => {
  it("spells every word it claims to", () => {
    for (const [word, marked] of Object.entries(BREAKS)) expect(spelled(marked)).toBe(word);
  });

  it("strands no orphan at either end", () => {
    for (const [word, marked] of Object.entries(BREAKS)) {
      for (const at of offsets(marked)) {
        expect(at, `${word} breaks ${at} in, leaving too little behind`).toBeGreaterThanOrEqual(MIN_BEFORE);
        expect(word.length - at, `${word} breaks ${at} in, leaving too little after`).toBeGreaterThanOrEqual(MIN_AFTER);
      }
    }
  });

  it("holds no empty fragment", () => {
    for (const [word, marked] of Object.entries(BREAKS)) {
      for (const part of marked.split("|")) expect(part.length, `${word} has an empty fragment`).toBeGreaterThan(0);
    }
  });

  it("marks at least one break in every entry", () => {
    for (const [word, marked] of Object.entries(BREAKS)) {
      expect(offsets(marked).length, `${word} is in the table with nothing marked`).toBeGreaterThan(0);
    }
  });
});

describe("applying the breaks", () => {
  it("changes nothing a reader can see", () => {
    for (const word of Object.keys(BREAKS)) expect(withoutBreaks(withBreaks(word))).toBe(word);
    for (const p of POCKETS) {
      for (const cell of p.map.cells) {
        if (cell.name) expect(withoutBreaks(withBreaks(cell.name))).toBe(cell.name);
      }
    }
  });

  it("keeps the case the name was written in", () => {
    expect(withoutBreaks(withBreaks("Hypothyroid diastolic hypertension"))).toBe("Hypothyroid diastolic hypertension");
    expect(withBreaks("Hypertension").startsWith("Hyper")).toBe(true);
  });

  it("leaves a word the table does not carry completely alone", () => {
    expect(withBreaks("Resistant")).toBe("Resistant");
    expect(withBreaks("IDH ISH")).toBe("IDH ISH");
  });

  it("marks a word the table does carry", () => {
    expect(withBreaks("hypertension")).toBe(`hyper${SHY}ten${SHY}sion`);
  });

  it("marks nothing when every word fits", () => {
    const fits = () => false;
    for (const p of POCKETS) {
      for (const cell of p.map.cells) {
        if (cell.name) expect(withBreaks(cell.name, fits)).toBe(cell.name);
      }
    }
  });

  it("marks only the word that does not fit", () => {
    const only = (w: string) => w.toLowerCase() === "hypertension";
    expect(withBreaks("Salt-sensitive hypertension", only))
      .toBe(`Salt-sensitive hyper${SHY}ten${SHY}sion`);
  });
});

describe("the fit is measured in layout pixels", () => {
  // The stage scales its geometry with a transform, so a bounding rect reports
  // painted pixels and shrinks with the canvas. Measured that way, a phone-sized
  // stage broke every word on the board at once.
  const measure = readFileSync(join(__dirname, "..", "ui", "measure.ts"), "utf8");

  it("takes the box from clientWidth, with the rect only as a fallback", () => {
    expect(measure).toMatch(/el\.clientWidth \|\| el\.getBoundingClientRect\(\)\.width/);
  });

  it("never takes the rect on its own", () => {
    const rects = measure.match(/^[^\n]*getBoundingClientRect[^\n]*$/gm) ?? [];
    expect(rects).toHaveLength(1);
  });
});

describe("the stylesheet keeps the decision", () => {
  it("never hands hyphenation back to the browser", () => {
    const auto = css.match(/^[^\n]*hyphens\s*:\s*auto[^\n]*$/gim) ?? [];
    expect(auto, "hyphens: auto lets the browser split words that fit").toEqual([]);
  });

  it("says manual on the surfaces that wrap", () => {
    expect(css).toMatch(/hyphens\s*:\s*manual/);
  });
});

describe("every long name word has break points", () => {
  it("covers what every pocket puts in a narrow box", () => {
    const missing: string[] = [];
    for (const [word, whole] of narrowWords()) {
      // A compound already breaks at its own hyphen, so it needs no table entry.
      if (word.includes("-")) continue;
      if (!BREAKS[word]) missing.push(`${word}  (in "${whole}")`);
    }
    expect(missing, "add these to core/breaks.ts, with break points you have checked").toEqual([]);
  });
});

describe("a short word is never left alone on a line", () => {
  it("binds the last two words when the last one is short", () => {
    expect(noWidow("The regulators that set it")).toBe(`The regulators that set${NBSP}it`);
    expect(noWidow("Perfusion of the kidney")).toBe("Perfusion of the kidney");
  });

  it("changes nothing a reader can see", () => {
    for (const t of ["The regulators that set it", "one two a", "single"]) {
      expect(noWidow(t).replace(/ /g, " ")).toBe(t);
    }
  });

  it("leaves a text with no space alone", () => {
    expect(noWidow("Hypertension")).toBe("Hypertension");
    expect(noWidow("")).toBe("");
  });
});
