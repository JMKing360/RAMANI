/*
 * The surface gate. Everything here is a defect that actually shipped and was
 * found by looking, not by a test: words broken where no break was sanctioned,
 * the ghosted figure landing on a badge, weight bars inflating into blobs, the
 * stage leaving a dead band under the matrix on camera, a pocket link opening
 * the wrong pocket.
 *
 * None of it can be checked in jsdom, because every one of them is a question
 * about what the browser actually laid out. So this runs the built file in a
 * real browser across the surfaces and states that put the most ink in one box,
 * and exits non-zero. Run it after a build, before a commit that touches the UI.
 *
 *   node scripts/verify-surfaces.mjs
 */
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const dist = "file://" + join(here, "..", "dist", "index.html");
const SHY = "­";

const SURFACES = [["phone", 390, 844], ["tablet", 820, 1180], ["laptop", 1440, 900], ["obs", 1920, 1080]];
// States chosen so things meet: several weighted cells, a badge beside a figure,
// both pockets, and each stage. A clean reading on an empty board proves nothing.
const STATES = [
  "",
  "#topics=resistant",
  "#topics=resistant,osa",
  "#view=timeline",
  "#view=mosaic",
  "#run=htn-2027&stop=9&stage=1",
  "#pocket=cardiorenal",
  "#pocket=cardiorenal&topics=t-congested,t-resistant",
  "#pocket=cardiorenal&view=timeline",
  "#pocket=cardiorenal&run=cardiorenal-2027&stop=12&stage=1",
  /*
   * Both grounds, in the states that put the most ink in a box. Neither gate
   * had ever rendered a light ground: the themes shipped, the suite stayed
   * green, and the quiet ground was failing body text at fifty fill states
   * while the paper ground's axis hues sat under 2:1 against their own ground.
   * A gate that measures one theme has the same hole as one that names one
   * pocket.
   */
  "#theme=paper&topics=resistant,osa",
  "#theme=paper&view=mosaic",
  "#theme=paper&pocket=cardiorenal&topics=t-congested,t-resistant",
  "#theme=paper&run=htn-2027&stop=9&stage=1",
  "#theme=instrument&topics=resistant,osa",
];

const probe = (SHY) => {
  const hit = (a, b) =>
    !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);
  const out = { unsanctioned: [], collisions: [], clipped: [], tallestBar: 0, stageFill: null, cells: 0 };

  out.cells = document.querySelectorAll(".cell-name").length;
  out.overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  out.boundary = !!document.querySelector(".boundary-pre");

  // A word may only break where the data marked a break, or at a real hyphen.
  for (const el of document.querySelectorAll(".cell-name, .cell-note")) {
    const node = el.firstChild;
    if (!node || node.nodeType !== 3) continue;
    const txt = node.textContent || "";
    let i = 0;
    for (const w of txt.split(/(\s+)/)) {
      if (w.trim()) {
        const r = document.createRange();
        r.setStart(node, i);
        r.setEnd(node, i + w.length);
        const tops = new Set([...r.getClientRects()].map((x) => Math.round(x.top)));
        const plain = w.split(SHY).join("");
        if (tops.size > 1 && !w.includes(SHY) && !plain.includes("-")) out.unsanctioned.push(plain);
      }
      i += w.length;
    }
  }

  /*
   * Every text in a node has to fit inside it. The overlap check above compares
   * intersections, and a clipped element intersects nothing, so a share of 24%
   * running 29px past the cell edge and printing as "24" under overflow:hidden
   * passed every sweep. It fitted at 1920, which is the one width the gate ran
   * that state at. Containment is a different question from overlap and needs
   * asking separately.
   */
  for (const cell of document.querySelectorAll("button.cell, .cell")) {
    const cb = cell.getBoundingClientRect();
    for (const t of cell.querySelectorAll(".cell-name, .cell-note, .badge, .cell-ghost, .share")) {
      if (!(t.textContent || "").trim()) continue;
      const tb = t.getBoundingClientRect();
      const over = Math.max(0, tb.right - cb.right) + Math.max(0, cb.left - tb.left)
                 + Math.max(0, tb.bottom - cb.bottom) + Math.max(0, cb.top - tb.top);
      if (over > 0.5)
        out.clipped.push(`${t.className} "${(t.textContent || "").trim().slice(0, 18)}" by ${over.toFixed(0)}px`);
    }
  }

  // No text in a node may overlap any other text in it.
  for (const cell of document.querySelectorAll("button.cell, .cell")) {
    const g = cell.querySelector(".cell-ghost");
    if (!g) continue;
    const gr = g.getBoundingClientRect();
    for (const t of cell.querySelectorAll(".cell-name, .cell-note, .badge, .pearlmark, .share")) {
      if (t.contains(g) || g.contains(t)) continue;
      if (!(t.textContent || "").trim() && !t.classList.contains("pearlmark")) continue;
      if (hit(gr, t.getBoundingClientRect()))
        out.collisions.push(`${cell.querySelector(".cell-name")?.textContent?.trim()} / ${t.className}`);
    }
  }

  // A weight bar stays a bar.
  const bars = [...document.querySelectorAll(".bar")].map((e) => e.getBoundingClientRect().height);
  out.tallestBar = bars.length ? Math.round(Math.max(...bars)) : 0;

  // A short word alone on a line reads as a mistake, and it is one the line
  // breaker makes rather than the writer. core/breaks.ts binds the last two words
  // where that can happen; this catches where it was not applied.
  out.widows = [];
  // Prose surfaces only. A matrix cell is deliberately tight and its trailing
  // token is usually the term itself ("Hyperthyroid high-output ISH"), and a
  // non-breaking space cannot hold it there anyway: overflow-wrap: break-word,
  // which is the safety net for a word longer than its box, treats the bound
  // pair as one word and splits it.
  for (const el of document.querySelectorAll(".hub span, .slide-title, .slide-line p")) {
    const node = el.firstChild;
    if (!node || node.nodeType !== 3) continue;
    const txt = node.textContent || "";
    if (!txt.includes(" ")) continue;
    const rng = document.createRange();
    const lines = new Map();
    let i = 0;
    for (const word of txt.split(/(\s+)/)) {
      if (word.trim()) {
        rng.setStart(node, i);
        rng.setEnd(node, i + word.length);
        const top = Math.round(rng.getBoundingClientRect().top);
        lines.set(top, [...(lines.get(top) ?? []), word]);
      }
      i += word.length;
    }
    const rows = [...lines.entries()].sort((a, b) => a[0] - b[0]);
    if (rows.length > 1) {
      const last = rows[rows.length - 1][1];
      if (last.length === 1 && last[0].replace(/\u00A0/g, "").length <= 4)
        out.widows.push(`"${txt.slice(0, 34)}" ends on "${last[0]}"`);
    }
  }

  // An axis name is the name of the encoding. Truncated to an ellipsis it tells
  // a room nothing, and "AUTONO..." and "HORMON..." were on screen at the width
  // the owner presents at. The lane wraps the word instead of cutting it.
  out.cutNames = [...document.querySelectorAll(".axisbar .name")]
    .filter((n) => n.scrollWidth > n.clientWidth + 1)
    .map((n) => n.textContent);

  // A wide graphic scrolls inside its own container and drags nothing with it.
  // The timeline svg carries a min-width so its years stay legible; while that
  // svg and the summary cards above it shared one scrolling box, the min-width
  // stretched the cards too, and the fourth was cut through the middle of a word
  // at rest inside a column 164px narrower than the row.
  out.wideDrag = [];
  for (const box of document.querySelectorAll(".scroller, [data-scroller]")) {
    const parent = box.parentElement;
    if (!parent) continue;
    const room = parent.getBoundingClientRect().width;
    for (const sib of parent.children) {
      if (sib === box) continue;                      // the scroller may be wide; that is its job
      const w = sib.getBoundingClientRect().width;
      if (w > room + 1) out.wideDrag.push(`${sib.className || sib.tagName} is ${Math.round(w)}px in a ${Math.round(room)}px column`);
    }
  }

  // The camera surface is filled, not two thirds filled.
  const body = document.querySelector(".stage-body");
  const graphic = document.querySelector(".grid, .timeline, .mosaic");
  if (body && graphic) {
    const s = body.getBoundingClientRect();
    const r = graphic.getBoundingClientRect();
    out.stageFill = Math.round(((r.bottom - s.top) / s.height) * 100);
  }
  return out;
};

const browser = await chromium.launch();
let failures = 0;
for (const state of STATES) {
  for (const [label, width, height] of SURFACES) {
    const page = await browser.newPage({ viewport: { width, height } });
    const errs = [];
    page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(dist + state);
    await page.waitForTimeout(650);
    const r = await page.evaluate(probe, SHY);

    const bad = [];
    if (r.boundary) bad.push("error boundary rendered");
    if (errs.length) bad.push(`console: ${errs[0].slice(0, 100)}`);
    if (r.overflow > 0) bad.push(`horizontal overflow ${r.overflow}px`);
    if (r.unsanctioned.length) bad.push(`unsanctioned break: ${[...new Set(r.unsanctioned)].join(", ")}`);
    if (r.collisions.length) bad.push(`text overlap: ${[...new Set(r.collisions)].join("; ")}`);
    if (r.clipped.length) bad.push(`text clipped by its cell: ${[...new Set(r.clipped)].join("; ")}`);
    if (r.tallestBar > 20) bad.push(`weight bar ${r.tallestBar}px, which is a blob and not a bar`);
    if (r.stageFill !== null && r.stageFill < 92) bad.push(`stage only ${r.stageFill}% filled`);
    if (r.wideDrag?.length) bad.push(`a wide graphic dragged a sibling: ${[...new Set(r.wideDrag)].join("; ")}`);
    if (r.cutNames?.length) bad.push(`axis name cut to an ellipsis: ${r.cutNames.join(", ")}`);
    if (r.widows?.length) bad.push(`a short word stranded on its own line: ${[...new Set(r.widows)].join("; ")}`);

    const tag = `${label.padEnd(6)} ${(state || "default").padEnd(52)}`;
    if (bad.length) {
      failures++;
      console.log(`  FAIL ${tag} ${bad.join(" | ")}`);
    } else {
      console.log(`  ok   ${tag} cells ${String(r.cells).padStart(2)}${r.stageFill !== null ? `  stage ${r.stageFill}%` : ""}`);
    }
    await page.close();
  }
}
// The controls on screen have to belong to the pocket on screen. The findings
// list was memoised with an empty dependency list, which was harmless while there
// was one pocket and became wrong the moment a switcher shipped: cardiorenal drew
// hypertension's sliders, a systolic labelled "office, standardized" running to
// 260 in 2 mmHg steps over a map that declares 60 to 200 in fives. tsc cannot see
// that and neither can a unit test, because it is a question about what the
// browser rendered after a state change.
for (const { id, hash } of [
  { id: "hypertension", hash: "" },
  { id: "cardiorenal", hash: "#pocket=cardiorenal" },
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(dist + hash);
  await page.waitForTimeout(800);
  const shown = await page.evaluate(() =>
    [...document.querySelectorAll(".finding.number")].map((d) => ({
      label: d.querySelector(".label")?.textContent ?? "",
      min: Number(d.querySelector("input").min),
      max: Number(d.querySelector("input").max),
      step: Number(d.querySelector("input").step),
    })),
  );
  const pocket = JSON.parse(readFileSync(join(here, "..", "pockets", id, "pocket.json"), "utf8"));
  const want = new Map(pocket.findings.filter((f) => f.kind === "number").map((f) => [f.label, f]));
  const bad = [];
  for (const s of shown) {
    const f = want.get(s.label);
    if (!f) { bad.push(`"${s.label}" is not a finding of this pocket`); continue; }
    if (s.min !== f.min || s.max !== f.max || s.step !== f.step)
      bad.push(`"${s.label}" drawn ${s.min}-${s.max}/${s.step}, declared ${f.min}-${f.max}/${f.step}`);
  }
  if (shown.length !== want.size) bad.push(`${shown.length} number sliders drawn, ${want.size} declared`);
  if (bad.length) { failures++; console.log(`  FAIL ${id} sliders: ${bad.slice(0, 3).join(" | ")}`); }
  else console.log(`  ok   ${id.padEnd(13)} sliders match the pocket                     ${shown.length} drawn`);
  await page.close();
}

// A coupled pair must stay apart however the slider is dragged, in the browser
// and not only in the function.
for (const { id, hash } of [
  { id: "hypertension", hash: "" },
  { id: "cardiorenal", hash: "#pocket=cardiorenal" },
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(dist + hash);
  await page.waitForTimeout(800);
  const drag = (label, value) =>
    page.evaluate(({ label, value }) => {
      const row = [...document.querySelectorAll(".finding.number")]
        .find((d) => d.querySelector(".label")?.textContent?.toLowerCase().startsWith(label));
      const input = row?.querySelector("input[type=range]");
      if (!input) return false;
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, String(value));
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }, { label, value });
  const pair = () =>
    page.evaluate(() => {
      const v = {};
      for (const d of document.querySelectorAll(".finding.number")) {
        const k = (d.querySelector(".label")?.textContent ?? "").toLowerCase();
        if (k.startsWith("systolic")) v.sbp = Number(d.querySelector("input").value);
        if (k.startsWith("diastolic")) v.dbp = Number(d.querySelector("input").value);
      }
      return v;
    });
  const bad = [];
  for (const [label, value] of [["diastolic", 9999], ["systolic", 0], ["diastolic", 9999], ["systolic", 9999]]) {
    await drag(label, value);
    await page.waitForTimeout(200);
    const v = await pair();
    if (!(v.sbp > v.dbp)) bad.push(`after dragging ${label}: ${v.sbp}/${v.dbp}`);
  }
  if (bad.length) { failures++; console.log(`  FAIL ${id} pair: diastolic reached the systolic :: ${bad.join(" ; ")}`); }
  else console.log(`  ok   ${id.padEnd(13)} the pair stays apart at both slider ends`);
  await page.close();
}

// The raised slide reveals one line per click, and the click after the last line
// dismisses it, so the teacher drives the whole thing with one repeated gesture.
// Timing matters in the reading: a card part way through its exit animation is
// still in the DOM, and reading it too early says the slide is still open.
{
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(dist + "#run=htn-2027&stop=9&stage=1");
  await page.waitForTimeout(900);
  const read = () =>
    page.evaluate(() => ({
      open: !!document.querySelector(".slide-card"),
      shown: document.querySelectorAll(".slide-line").length,
      pips: [...document.querySelectorAll(".slide-left span")].filter((e) => e.className).length,
    }));
  // A cell carrying several pearls, so there is more than one line to reveal.
  await page.evaluate(() =>
    document.querySelector('[data-raise="resistant.volume"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true })),
  );
  await page.waitForTimeout(700);
  const seen = [await read()];
  for (let i = 0; i < 8 && seen[seen.length - 1].open; i++) {
    await page.evaluate(() => document.querySelector(".slide-card")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
    await page.waitForTimeout(800);
    seen.push(await read());
  }
  const bad = [];
  if (seen[0].shown !== 1) bad.push(`raise showed ${seen[0].shown} lines, not one`);
  if (seen.length < 3) bad.push("the slide did not reveal more than one line");
  for (let i = 1; i < seen.length; i++) {
    if (seen[i].open && seen[i].shown !== seen[i - 1].shown + 1)
      bad.push(`click ${i} went from ${seen[i - 1].shown} lines to ${seen[i].shown}`);
  }
  if (seen[seen.length - 1].open) bad.push("the slide never closed");
  if (errs.length) bad.push(`console: ${errs[0].slice(0, 100)}`);
  if (bad.length) {
    failures++;
    console.log(`  FAIL one line per click: ${bad.join(" | ")}`);
  } else {
    console.log(`  ok   one line per click                                     ${seen.length - 1} clicks, ${seen[seen.length - 2].shown} lines`);
  }
  await page.close();
}

// The stage and the teacher's window talk over BroadcastChannel, and an effect
// there that takes anything but primitives turns into a message loop that
// re-renders the surface continuously. This counts repaints at rest.
{
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(dist + "#run=htn-2027&stop=9&stage=1");
  await page.waitForTimeout(900);
  await page.evaluate(() => {
    window.__frames = 0;
    const tick = () => { window.__frames++; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    const target = document.querySelector(".stage-body") || document.body;
    window.__mutations = 0;
    new MutationObserver((ms) => { window.__mutations += ms.length; }).observe(target, { subtree: true, childList: true, attributes: true });
  });
  await page.waitForTimeout(2000);
  const m = await page.evaluate(() => window.__mutations);
  // At rest the stage should be still. A render loop produces thousands.
  if (m > 200) { failures++; console.log(`  FAIL stage at rest: ${m} DOM mutations in 2s, which is a render loop`); }
  else console.log(`  ok   stage at rest                                         ${m} DOM mutations in 2s`);
  await page.close();
}

await browser.close();
console.log(failures ? `\nfailures: ${failures}` : "\nfailures: none");
process.exit(failures ? 1 : 0);
