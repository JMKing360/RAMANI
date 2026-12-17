# RAMANI

A teaching engine that makes cardiology multidimensional. RAMANI (Swahili: map) places a patient on a map of physiological states, shows the profile moving as findings come in, and walks the clinician through the whole journey from complaint to monitoring.

Frame (owner ruling, 14 Dec 2026): every patient is a mosaic, the word Irvine Page used in 1949 for the many regulators that set pressure and perfusion. RAMANI makes that mosaic usable at the bedside: each finding changes which pieces lead and which pieces can be changed.

Owner: Job Mogire, MD, FACP, FACC. Status: M1 in review (core engine, hypertension pocket, Explore screen). All clinical content is review-pending until the owner attests it.

---

## 1. What RAMANI is, and what it is not

RAMANI is a teaching engine for fellows and clinicians. It shows how to reason: which drivers are likely, what to test, what to treat, what to expect, and what to do when the expected response doesn't come.

RAMANI is not a validated clinical calculator and does not issue patient-specific orders. Every rule that moves a profile carries its evidence grade and a link to its source, so the reasoning is always visible and reviewable. Inputs are composite teaching patients only. No real patient data enters RAMANI.

## 2. The two dimensions

**Where the patient is: the state map.** Every pocket shares one physiological state space:

| Axis | Meaning |
|---|---|
| Volume | Preload, extracellular volume, sodium balance |
| Pump | LV and RV contractility |
| Tone | Vascular resistance, afterload, arterial stiffness |
| Rate | Heart rate and rhythm |
| Autonomic | Sympathetic surge versus vagal drive |
| Kidney | Sodium and water handling, perfusion, filtration |
| Hormones | RAAS, aldosterone, catecholamines, cortisol, thyroid, natriuretic peptides |
| Delivery | Oxygen delivery versus demand |

Hypertension sits at the chronic high-pressure end of this space, shock at the low end, syncope and orthostasis are transient falls, and tachycardia and bradycardia live on the rate axis. Each pocket projects the shared space onto its own map (for hypertension, the phenotype grid). A patient appears as a weighted cloud across cells, because most patients are a mix.

**Where the clinician is: the journey.** Every pocket fills the same eight stations:

| Station | Purpose |
|---|---|
| 1. Complaint | Entry by presentation, never by diagnosis |
| 2. Can't miss | Time-critical threats first, with time windows |
| 3. Bedside data | History, exam, vitals pattern, ECG, POCUS |
| 4. Profile | The moving map |
| 5. Confirm | Tests chosen by pretest probability, with known interferences |
| 6. Treat | Target the dominant driver; know the expected response |
| 7. Monitor | Expected versus observed response, labs, adverse effects |
| 8. Rethink | The nonresponse loop: measurement, adherence, interfering substances, wrong profile, hidden driver |

A learner learns the route once and uses it in every pocket.

## 3. Pockets

A pocket is a content pack. The core engine knows nothing about any disease.

**Presentation pockets** enter at the complaint and route into condition pockets: the tachycardic, bradycardic, fallen (syncope and orthostasis), confused, and stressed patient.

**Condition pockets** hold depth: hypertension, congestion and cardiorenal (HFrEF, HFpEF, hepatocardiorenal), shock, the RV patient.

Build order:

| Tier | Pocket | Target |
|---|---|---|
| 1 | Hypertension (primary and secondary as one continuum) | Lectures 10 and 17 March 2027; each a 60-minute slot with 50 minutes of material |
| 1 | Congestion and cardiorenal | Lecture 12 May 2027 |
| 1 | Shock | Fall 2027 |
| 2 | The fallen patient; the rate pocket | After tier 1 |
| 3 | The stressed patient (cross-pocket catecholamine layer); the confused patient (scoped to cardiac causes); the RV patient | Later |

A pocket ships only when it has: a can't-miss list with time windows; discriminating bedside findings (likelihood ratios where they exist); a state map; 6 to 10 composite cases with timelines; interventions with expected response and failure modes; monitoring rules; misconceptions; evidence cards; board items.

## 4. Core engine

### 4.1 Data model (TypeScript sketch)

```ts
type EvidenceGrade = "E" | "P" | "C"; // evidence, physiological inference, contested

interface Axis { id: string; label: string; }

interface Cell {
  id: string;            // e.g. "combined.endocrine"
  row: string; col: string;
  name: string;          // plain clinical name
  note?: string;         // optional teaching nickname, shown only on request
  grade: EvidenceGrade;  // how well established the entity is
}

interface Finding {      // an input the learner can set
  id: string;            // e.g. "osa.ahi", "lab.renin", "drug.nsaid"
  label: string;
  kind: "toggle" | "number" | "choice" | "multi"; // multi: several of its options at once, read with `has`
  unit?: string;
  options?: string[];
}

interface Rule {         // how a finding moves the profile
  id: string;
  when: Condition;       // expression over findings
  shift: { cell?: string; axis?: string; delta: number }[];
  grade: EvidenceGrade;
  because: string;       // one plain sentence, shown to the learner
  cards: string[];       // evidence card ids
}

interface Intervention {
  id: string; label: string;
  targets: string[];     // axes or cells
  expected: { measure: string; change: number; range: [number, number]; cards: string[] };
  failureModes: string[];
}

interface Station { id: 1|2|3|4|5|6|7|8; title: string; tools: string[]; content: string; }

interface Pocket {
  id: string; title: string;
  map: { rows: string[]; cols: string[]; cells: Cell[] };
  findings: Finding[]; rules: Rule[]; interventions: Intervention[];
  stations: Station[]; cases: CaseFile[]; cards: EvidenceCard[];
  cantMiss: { id: string; label: string; window: string; cue: string }[];
}
```

Pockets are authored as data (JSON or MDX plus JSON) and validated at build time with Zod. A pocket that fails validation does not build.

### 4.2 Profile computation

1. Start from the pocket's neutral prior.
2. Apply every rule whose condition is true; sum the shifts per cell and axis.
3. Normalize to a distribution across cells. Show the top three drivers with the rules that put them there.
4. Every displayed shift shows its grade (E, P or C) and opens its evidence card.

The computation is deterministic and fully inspectable. No machine learning in the core.

### 4.3 Time layer

A case has a timeline. The learner starts an intervention, enters follow-up values, and the engine compares observed with expected change. A gap triggers station 8 in a fixed order: measurement, adherence, interfering substances, volume and sodium, hidden driver, wrong profile. "Resistant" is a state on the timeline, not a category.

### 4.4 Tools

Tools are small interactive components a pocket can mount at a station. First set, for hypertension:

- Measurement simulator (cuff size, arm support, talking, bladder; verified mmHg effects)
- Renin and aldosterone interpreter (drug interference directions; 2025 Endocrine Society and AHA/ACC thresholds side by side)
- Absolute benefit calculator (baseline risk x relative risk per 10 mmHg = NNT)
- Nephron explorer (segment, transporter, drug, electrolyte signature)
- Guideline floors comparator (AHA/ACC, ESC, ESH, KDIGO)
- Timeline 1733 to 2026 with trial cards

## 5. Modes

- **Explore.** Free play with a composite patient; the profile moves as findings change.
- **Present.** Living slides: a pocket's lecture is an authored route of scenes through the engine. Each scene reveals one line per click, can drive the engine live, and carries the verbatim spoken script in presenter view. Runs fully offline as a single HTML file.
- **Study.** Evidence cards, cases and board items, one page per study.

## 6. Technical choices

- Vite, TypeScript, React. Framer Motion for motion that is smooth and restrained.
- Zod schemas for pockets; Vitest for rule and computation tests.
- No backend, no analytics, no network calls at runtime. Fonts and assets bundled.
- Presentation build: single self-contained HTML file (vite-plugin-singlefile), tested offline before every talk.
- Design tokens isolated in one file so Enkoro can inherit RAMANI later with its own tokens. Default look: navy and white, grey for secondary information, emphasis by weight. No gold, no brown. Type: Source Serif 4 for display, Inter for body. Never Calibri.

## 7. Repository layout (planned)

```
core/          engine: types, schemas, profile computation, time layer
ui/            map, journey rail, tools, present mode, study mode
pockets/
  hypertension/
    pocket.json        map, findings, rules, interventions, stations
    cases/             composite cases with timelines
    talks/             lecture routes and verbatim scripts
evidence/
  hypertension/        verified evidence base (study cards, topic files, verification report)
tests/
```

## 8. Evidence standard

Every number in a pocket traces to a card in `evidence/`, tagged [V] verified against the primary source, [S] secondary only, or [U] unverified. [U] items never reach a slide. The hypertension evidence base (171 files) was built by nine research agents and checked by an independent verifier; see `evidence/hypertension/VERIFICATION-REPORT.md` and `DECK-CORRECTIONS.md`.

## 9. Milestones to 10 March 2027

| By | Milestone |
|---|---|
| 10 Jan | Core engine, schemas, profile computation with tests; hypertension map with matrix-audit fixes applied |
| 31 Jan | Journey rail; first three tools; three composite cases with timelines |
| 14 Feb | Present mode; hypertension talk route and verbatim script, draft 1 |
| 24 Feb | Secondary hypertension talk route and script, draft 1; study pages for every referenced trial |
| 3 Mar | Owner review and attestation; offline single-file build; full dry run |
| 10 and 17 Mar | Talks |
