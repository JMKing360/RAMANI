import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".md")) out.push(p);
  }
  return out;
}

const files = walk("evidence");

// The defect: a fall is written as a negative point estimate and its interval is
// then written with positive bounds, which states a rise. It shipped once in the
// pooled renal denervation estimate, was corrected in the card, and survived in
// the algorithm file that quoted the card. A number corrected in one place is
// corrected in every place it was quoted, and this reads every place.
describe("evidence numbers", () => {
  it("no fall carries an interval written as a rise", () => {
    const bad: string[] = [];
    const re = /-\s?\d+(?:\.\d+)?\s*(?:mm\s?Hg\s*)?\((?:95%\s*)?CI[: ]\s*(\d+(?:\.\d+)?)\s*to\s*(\d+(?:\.\d+)?)\)/gi;
    for (const f of files) {
      const text = readFileSync(f, "utf8");
      for (const line of text.split("\n")) {
        if (/corrected|audit|inverted/i.test(line)) continue; // the audit log names the defect
        for (const m of line.matchAll(re)) bad.push(`${f}: ${m[0]}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("reads every evidence card", () => {
    expect(files.length).toBeGreaterThan(150);
  });
});
