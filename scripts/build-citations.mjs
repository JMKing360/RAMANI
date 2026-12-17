/*
 * Compile a citation index from the evidence cards.
 *
 * A cell, rule or pearl cites a card by path. The PMIDs and DOIs live in free
 * text inside those cards, nothing in the app imports evidence/, and Present
 * mode has to run as one offline HTML file, so the slide cannot read a
 * markdown file at runtime. The alternative was to copy each citation into the
 * pocket by hand, which drifts from the card the moment either is edited.
 *
 * So the index is built from the cards themselves and written into the bundle.
 * It cannot disagree with them, and it needs no authoring.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const base = join(root, "evidence");

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : full.endsWith(".md") ? [full] : [];
  });

const index = {};
for (const file of walk(base)) {
  const id = relative(base, file).replace(/\.md$/, "");
  const text = readFileSync(file, "utf8");
  const pmids = [...new Set([...text.matchAll(/\bPMID[:\s]*(\d{6,9})\b/gi)].map((m) => m[1]))];
  /*
   * A DOI may legitimately contain parentheses, as in 10.1016/S0140-6736(07)60198-6,
   * so they cannot simply be excluded: that truncated the Lancet DOIs to
   * "10.1016/S0140-6736(07". Take the run of non-space characters and then give
   * back any trailing bracket that closes nothing, which is the wrapper around
   * the citation rather than part of it.
   */
  const balance = (d) => {
    let out = d.replace(/[.,;:]+$/, "");
    for (;;) {
      const opens = (out.match(/\(/g) ?? []).length;
      const closes = (out.match(/\)/g) ?? []).length;
      // The same for a square bracket: a card closes its source note with one,
      // "[V, abstract; ... DOI 10.1038/ajh.2009.240]", and five entries in the
      // index carried it as part of the DOI.
      const sqOpens = (out.match(/\[/g) ?? []).length;
      const sqCloses = (out.match(/\]/g) ?? []).length;
      if (closes > opens && out.endsWith(")")) out = out.slice(0, -1).replace(/[.,;:]+$/, "");
      else if (sqCloses > sqOpens && out.endsWith("]")) out = out.slice(0, -1).replace(/[.,;:]+$/, "");
      else return out;
    }
  };
  const dois = [...new Set([...text.matchAll(/\bDOI[:\s]*(10\.\d{4,9}\/\S+)/gi)].map((m) => balance(m[1])))];
  // The first heading is the card's own name, which is what a reader needs on a slide.
  const title = (text.match(/^#\s+(.+)$/m) ?? [, id])[1].trim();
  /*
   * Every card goes in, including the ones carrying no PMID or DOI: a
   * synthesis, an audit note, a verification record. Indexing only the cards
   * with a citation made four real cards look deleted to the gate that checks
   * a pocket's citations resolve, which is the opposite of what that gate is
   * for. The index means "every card", and an id missing from it means the
   * file is gone or was renamed.
   */
  index[id] = { title, pmids, dois };
}

const out = join(root, "core", "citations.json");
writeFileSync(out, JSON.stringify(index, null, 1) + "\n");
const nP = Object.values(index).reduce((t, c) => t + c.pmids.length, 0);
const nD = Object.values(index).reduce((t, c) => t + c.dois.length, 0);
console.log(`citations: ${Object.keys(index).length} cards, ${nP} PMIDs, ${nD} DOIs -> core/citations.json`);
