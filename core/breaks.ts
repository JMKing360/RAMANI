/*
 * Where a long word may break, decided here rather than by the browser.
 *
 * The defect this replaces: `hyphens: auto` does not mean "break only when a
 * word cannot fit". It lets the line breaker hyphenate whenever that balances
 * the rag, so words with room to spare on their own line were split anyway, and
 * split by a general English dictionary that does not know medical words. That
 * is where "Hypothyroid dias-tolic" came from. The stylesheet now says
 * `hyphens: manual`, which breaks a word only at a point marked in the text, so
 * every break in the engine comes from the table below.
 *
 * Break points are morpheme first, not strict syllables, because a reader
 * recognises "hydro-chlorothiazide" at a glance and has to decode
 * "hydrochlo-rothiazide". Where the two disagree, the morpheme wins.
 *
 * These are medical words, so the table is content and not code: it stays
 * review-pending until the owner attests it, like every other clinical string.
 */

/** A break may not strand fewer than this many characters at the start. */
export const MIN_BEFORE = 2;
/** A break may not strand fewer than this many characters at the end. */
export const MIN_AFTER = 3;

/** The soft hyphen. Invisible until the line breaker uses it. */
export const SHY = "­";

/*
 * Lowercase word to its break points, marked with a pipe. A pipe is on every
 * keyboard, so the table stays easy to correct, and it cannot be mistaken for
 * punctuation inside a drug or disease name.
 */
export const BREAKS: Record<string, string> = {
  association: "as|so|ci|ation",
  hypercortisolism: "hyper|cor|ti|sol|ism",
  parathyroidectomy: "para|thy|roid|ec|tomy",
  indications: "in|di|ca|tions",
  parenchymal: "par|en|chy|mal",
  interaction: "inter|ac|tion",
  amphetamines: "am|phet|amines",
  sympathomimetic: "sym|patho|mi|metic",
  intoxication: "in|tox|ica|tion",
  encephalopathic: "en|ceph|a|lo|pathic",
  interscapular: "in|ter|scap|u|lar",
  diaphoresis: "di|a|pho|re|sis",
  irradiation: "ir|ra|di|ation",
  hyperintensities: "hyper|in|ten|si|ties",
  longitudinal: "lon|gi|tu|dinal",
  aldosterone: "al|dos|ter|one",
  aldosteronism: "al|dos|ter|on|ism",
  alternative: "al|ter|na|tive",
  angiotensin: "an|gio|ten|sin",
  antihypertensive: "anti|hyper|ten|sive",
  antihypertensives: "anti|hyper|ten|sives",
  antimalarial: "anti|ma|lar|ial",
  aprocitentan: "apro|ci|ten|tan",
  atherosclerotic: "ath|ero|scle|rotic",
  bicarbonate: "bi|car|bon|ate",
  calcineurin: "cal|ci|neu|rin",
  cardiogenic: "cardio|genic",
  cardiorenal: "cardio|re|nal",
  catecholamine: "cate|chol|amine",
  catecholamines: "cate|chol|amines",
  childbearing: "child|bear|ing",
  chlorothiazide: "chloro|thia|zide",
  chlorthalidone: "chlor|thal|i|done",
  circulation: "cir|cu|la|tion",
  coarctation: "co|arc|ta|tion",
  constricting: "con|strict|ing",
  contraction: "con|trac|tion",
  cooperative: "co|op|er|a|tive",
  decongestant: "de|con|ges|tant",
  decongestants: "de|con|ges|tants",
  decongested: "de|con|gested",
  decongesting: "de|con|gest|ing",
  decongestion: "de|con|ges|tion",
  denervation: "de|ner|va|tion",
  electrolyte: "elec|tro|lyte",
  encephalopathy: "en|ceph|a|lop|a|thy",
  endorsement: "en|dorse|ment",
  erythrocytosis: "eryth|ro|cy|to|sis",
  erythropoiesis: "eryth|ro|poi|e|sis",
  erythropoietin: "eryth|ro|poi|e|tin",
  established: "es|tab|lished",
  fibromuscular: "fibro|mus|cu|lar",
  glucocorticoids: "gluco|corti|coids",
  hemoconcentration: "hemo|con|cen|tra|tion",
  hydralazine: "hy|dral|a|zine",
  hydrochlorothiazide: "hydro|chloro|thia|zide",
  hyperkalemia: "hyper|ka|le|mia",
  hyperkinetic: "hyper|ki|netic",
  hyperparathyroidism: "hyper|para|thy|roid|ism",
  hypertension: "hyper|ten|sion",
  hypertensive: "hyper|ten|sive",
  hyperthyroid: "hyper|thy|roid",
  hyperthyroidism: "hyper|thy|roid|ism",
  hypochloremic: "hypo|chlo|re|mic",
  hypoperfused: "hypo|per|fused",
  hypoperfusion: "hypo|per|fu|sion",
  determinant: "de|ter|mi|nant",
  hypotension: "hypo|ten|sion",
  hypothyroid: "hypo|thy|roid",
  hypothyroidism: "hypo|thy|roid|ism",
  hypoventilation: "hypo|ven|ti|la|tion",
  immunoassay: "im|mu|no|as|say",
  independently: "in|de|pend|ently",
  microangiopathic: "micro|an|gio|pathic",
  mineralocorticoid: "mineralo|corti|coid",
  nephropathy: "neph|rop|a|thy",
  nephrotoxin: "nephro|toxin",
  neurohormonal: "neuro|hor|mo|nal",
  obstruction: "ob|struc|tion",
  obstructive: "ob|struc|tive",
  orthostatic: "ortho|static",
  overclocked: "over|clocked",
  palpitations: "pal|pi|ta|tions",
  paraganglioma: "para|gan|gli|oma",
  peripheries: "pe|riph|er|ies",
  pheochromocytoma: "pheo|chromo|cy|toma",
  polycythemia: "poly|cy|the|mia",
  preeclampsia: "pre|ec|lamp|sia",
  proportional: "pro|por|tional",
  propranolol: "pro|pran|o|lol",
  psychosocial: "psycho|so|cial",
  reabsorption: "re|ab|sorp|tion",
  recalcitrant: "re|cal|ci|trant",
  recoverable: "re|cov|er|able",
  renovascular: "reno|vas|cu|lar",
  scleroderma: "scle|ro|derma",
  sensitivity: "sen|si|tiv|ity",
  spironolactone: "spiro|no|lac|tone",
  standardized: "stan|dard|ized",
  stimulating: "stim|u|lat|ing",
  sympathectomy: "sym|path|ec|tomy",
  sympathetic: "sym|pa|thetic",
  testosterone: "tes|tos|ter|one",
  ultrafiltration: "ultra|fil|tra|tion",
  underperfused: "under|per|fused",
  vasodilators: "vaso|di|la|tors",
  vasopressin: "vaso|pres|sin",
  ventricular: "ven|tric|u|lar",
  redistribution: "re|dis|tri|bu|tion",
  interdialytic: "inter|dia|lytic",
  microangiopathy: "micro|an|gi|op|a|thy",
  neurological: "neuro|log|i|cal",
  maintenance: "main|te|nance",
  intracerebral: "intra|cer|e|bral",
  predominant: "pre|dom|i|nant",
  overactivity: "over|ac|tiv|ity",
  systematically: "sys|tem|at|i|cally",
  hypertensives: "hyper|ten|sives",
  contraceptive: "con|tra|cep|tive",
  glucocorticoid: "gluco|corti|coid",
  hydroxylase: "hy|drox|yl|ase",
  // Came in with the renin-angiotensin figure. Morpheme first where the two
  // disagree: "angio|ten|sin|ogen" keeps the precursor suffix whole, and
  // "vaso|" and "anti|" stay unbroken because a reader recognises them at a
  // glance. Review-pending with the rest of this table.
  angiotensinogen: "an|gio|ten|sin|ogen",
  juxtaglomerular: "juxta|glo|mer|ular",
  endothelium: "endo|the|lium",
  vasoconstriction: "vaso|con|stric|tion",
  vasorelaxation: "vaso|re|lax|ation",
  facilitation: "fa|cil|i|ta|tion",
  phosphatases: "phos|pha|tases",
  antidiuresis: "anti|di|u|re|sis",
  lorundrostat: "lo|run|dro|stat",
  triamterene: "tri|am|ter|ene",
};

/** The break offsets a marked entry asks for, as character counts from the start. */
export function offsets(marked: string): number[] {
  const out: number[] = [];
  let n = 0;
  for (const part of marked.split("|")) {
    n += part.length;
    out.push(n);
  }
  out.pop(); // the end of the last part is the end of the word, not a break
  return out;
}

/** The word a marked entry spells, with its pipes removed. */
export const spelled = (marked: string): string => marked.split("|").join("");

/**
 * The same text with a soft hyphen at every break point the table sanctions,
 * for the words that `needs` says cannot fit.
 *
 * The filter matters as much as the table. A soft hyphen is not only permission
 * to break, it is an invitation: the line breaker takes one whenever it evens
 * the rag, exactly as `hyphens: auto` did. Marking every long word therefore
 * brought the gratuitous breaking straight back, correctly spelled this time
 * ("sympa-thetic" in a cell with room to spare). So a word is marked only when
 * it genuinely will not fit the box it is in, which is a measurement and not a
 * guess. Callers pass that measurement in; the default marks everything, which
 * is what a test wants and never what a cell wants.
 */
export function withBreaks(text: string, needs: (word: string) => boolean = () => true): string {
  if (!text) return text;
  return text.replace(/[A-Za-z]+/g, (word) => {
    const marked = BREAKS[word.toLowerCase()];
    if (!marked || !needs(word)) return word;
    const cuts = new Set(offsets(marked));
    let out = "";
    for (let i = 0; i < word.length; i++) {
      out += word[i];
      if (cuts.has(i + 1)) out += SHY;
    }
    return out;
  });
}

/** The text as a reader sees it, with the invisible breaks taken back out. */
export const withoutBreaks = (text: string): string => text.split(SHY).join("");

/** A non-breaking space, so a line breaker cannot put what follows on its own line. */
export const NBSP = "\u00A0";

/**
 * The same text with its last space made unbreakable when the final word is short.
 *
 * A short word alone on a line reads as a mistake, and it is one the line breaker
 * makes rather than the writer: "The regulators that set / it". Binding the last
 * two words together moves the pair down instead of stranding one of them.
 */
export function noWidow(text: string, shortest = 4): string {
  if (!text) return text;
  const at = text.trimEnd().lastIndexOf(" ");
  if (at < 0) return text;
  const last = text.slice(at + 1).trim();
  if (!last || last.length > shortest) return text;
  return text.slice(0, at) + NBSP + text.slice(at + 1);
}
