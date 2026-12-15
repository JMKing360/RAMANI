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
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dist = "file://" + join(dirname(fileURLToPath(import.meta.url)), "..", "dist", "index.html");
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
];

const probe = (SHY) => {
  const hit = (a, b) =>
    !(a.right <= b.left + 0.5 || b.right <= a.left + 0.5 || a.bottom <= b.top + 0.5 || b.bottom <= a.top + 0.5);
  const out = { unsanctioned: [], collisions: [], tallestBar: 0, stageFill: null, cells: 0 };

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
    if (r.tallestBar > 20) bad.push(`weight bar ${r.tallestBar}px, which is a blob and not a bar`);
    if (r.stageFill !== null && r.stageFill < 92) bad.push(`stage only ${r.stageFill}% filled`);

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
