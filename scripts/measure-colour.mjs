/*
 * What the palette actually does, measured rather than argued about.
 *
 *   node scripts/measure-colour.mjs
 *
 * Three questions it answers, because all three have been asserted at some point
 * and only one of them turned out to be true.
 *
 * 1. Do two cells ever share a hue while standing for different forces? That
 *    would break the encoding. Cells that share a hue because they share axes
 *    are the encoding working, not failing, and the two are easy to confuse.
 * 2. How much colour survives mixing? A cell driven by four named forces should
 *    not paint greyer than a cell driven by one.
 * 3. What survives a video encoder? 4:2:0 keeps luma at full resolution and
 *    halves chroma in both directions, so two hues separated only by chroma
 *    converge on camera. This matters here because the talks are recorded.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = readFileSync(join(root, "ui", "tokens.ts"), "utf8");
const AXES = ["volume", "pump", "tone", "rate", "autonomic", "kidney", "hormones", "delivery"];
const axisColor = Object.fromEntries(
  [...tokens.matchAll(/^ {2}(\w+): "(#[0-9A-Fa-f]{6})"/gm)].map((m) => [m[1], m[2]]).filter(([k]) => AXES.includes(k)),
);

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luma = (h) => { const [r, g, b] = rgb(h); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const chroma = (h) => { const c = rgb(h).map((v) => v / 255); return Math.max(...c) - Math.min(...c); };
const blend = (hs) => {
  const cs = hs.map(rgb);
  return "#" + [0, 1, 2].map((i) => Math.round(cs.reduce((t, c) => t + c[i], 0) / cs.length).toString(16).padStart(2, "0")).join("");
};

const pockets = ["hypertension", "cardiorenal"].map((id) => ({
  id, data: JSON.parse(readFileSync(join(root, "pockets", id, "pocket.json"), "utf8")),
}));

console.log("1. Does a hue ever stand for two different sets of forces?\n");
let conflated = 0;
for (const { id, data } of pockets) {
  const ra = Object.fromEntries(data.map.rows.map((r) => [r.id, r.axes]));
  const ca = Object.fromEntries(data.map.cols.map((c) => [c.id, c.axes]));
  const byHue = new Map();
  for (const cell of data.map.cells) {
    const list = [...ra[cell.row], ...ca[cell.col]];
    const hue = blend(list.map((a) => axisColor[a]));
    const key = [...new Set(list)].sort().join("+");
    byHue.set(hue, (byHue.get(hue) ?? new Set()).add(key));
  }
  const bad = [...byHue].filter(([, v]) => v.size > 1);
  conflated += bad.length;
  console.log(`   ${id.padEnd(13)} ${data.map.cells.length} cells, ${byHue.size} hues, ${bad.length} hues standing for more than one set of forces`);
  for (const [hue, sets] of bad) console.log(`      ${hue}: ${[...sets].join("  |  ")}`);
}
console.log(conflated === 0 ? "   The encoding holds: a shared hue always means shared forces.\n" : "   BROKEN.\n");

console.log("2. How much colour survives the mixing?\n");
const losses = [];
for (const { id, data } of pockets) {
  const ra = Object.fromEntries(data.map.rows.map((r) => [r.id, r.axes]));
  const ca = Object.fromEntries(data.map.cols.map((c) => [c.id, c.axes]));
  for (const cell of data.map.cells) {
    const src = [...new Set([...ra[cell.row], ...ca[cell.col]])].map((a) => axisColor[a]);
    const mix = blend(src);
    losses.push({ id: cell.id, pocket: id, n: src.length, mix: chroma(mix), src: Math.min(...src.map(chroma)) });
  }
}
losses.sort((a, b) => a.mix - b.mix);
for (const l of losses.slice(0, 5))
  console.log(`   ${l.id.padEnd(22)} ${String(l.n)} forces, chroma ${l.mix.toFixed(2)} against sources of at least ${l.src.toFixed(2)}  (${Math.round(100 * (1 - l.mix / l.src))}% lost)`);
const byCount = {};
for (const l of losses) (byCount[l.n] ??= []).push(l.mix);
console.log("\n   mean chroma by how many forces are in play:");
for (const n of Object.keys(byCount).sort())
  console.log(`      ${n} force${n === "1" ? " " : "s"}: ${(byCount[n].reduce((a, b) => a + b, 0) / byCount[n].length).toFixed(2)}`);
console.log("   The more forces a cell carries, the less colour it has, which is backwards.\n");

console.log("3. What survives a video encoder?\n");
const pairs = [];
for (let i = 0; i < AXES.length; i++)
  for (let j = i + 1; j < AXES.length; j++)
    pairs.push([Math.abs(luma(axisColor[AXES[i]]) - luma(axisColor[AXES[j]])), AXES[i], AXES[j]]);
pairs.sort((a, b) => a[0] - b[0]);
const fragile = pairs.filter(([d]) => d < 12);
for (const [d, a, c] of fragile) console.log(`   ${a.padEnd(10)} vs ${c.padEnd(10)} luma gap ${d.toFixed(1)}`);
console.log(`\n   ${fragile.length} of ${pairs.length} pairs sit under 12 luma apart, so they separate by chroma alone.`);
console.log("   luma, lowest first:");
for (const a of [...AXES].sort((x, y) => luma(axisColor[x]) - luma(axisColor[y])))
  console.log(`      ${a.padEnd(10)} ${axisColor[a]}  ${luma(axisColor[a]).toFixed(1)}`);
