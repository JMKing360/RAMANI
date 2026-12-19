# Holding cells open in the cardiorenal pocket

Renal and cardiorenal seat, 18 December 2026. Nothing in the repository was changed. Every
measurement below was taken by running the real engine over a copy of the repository in a scratch
directory, and each is marked "measured" where it was.

Status: a proposal, review-pending. Nothing here is attested and nothing here is canon.

---

## 1. Does the hypertension mechanism transfer

Partly. It transfers to one row cleanly, to a second with a cost I would not pay without the
owner's word, and it must not be applied to the other two. The map-level `open` field cannot say
that, which is the schema change.

### What the hypertension mechanism actually rests on

Three properties, and all three have to hold before a prevalence tier is the right prior:

1. The cell names an entity that either is or is not in the patient, independently of whether
   anyone has looked.
2. A recordable fact closes it, so "open" means "not yet excluded" rather than "not operating",
   and `impossibleWhen` has something to read.
3. A published figure gives how often the entity is found in a named population the patient is in,
   so the open cells are not one flat share.

Hypertension satisfies all three by construction. Its rows are pressure patterns and its columns
are etiological classes, so a cell is an etiology; the work-up is finite; and the societies and the
survey literature have counted them.

Cardiorenal's rows are states of one admission and most of its cells are mechanisms that are
operating to a degree, several of them at once, in the same patient. That breaks property 1 for a
large part of the map, and property 2 with it.

### Row by row

**Congested, creatinine rising: no.** Three of its six cells are not alternatives, and the pocket
says so itself. `cr-fwd`'s own teach reads that congestion and a low cardiac index can both be true
at once, and the row's whole teaching point is that venous pressure stratified risk at every level
of cardiac index. No test closes "venous congestion nephropathy": it is a gradient, and a central
venous pressure of 16 does not exclude a low index. `cr-back` is close to a restatement of the row,
since being in the row means congestion with a creatinine that has moved. `cr-nh` and `cr-tub` are
both read off the same spot urine sodium, so they are not independently testable and the engine
already asks for the number through `r-urine-na-ask`. `cr-intr` is the clearest no: a nephrotoxin
is recorded by drug toggles, and a drug list is recorded whole, so that cell is evaluated and
negative at rest rather than unevaluated. Only `cr-lyte` would qualify, and it is reached by the
same chloride that reaches `rs-lyte`.

**Congested, not responding: yes.** This row is a question, and each cell is a different answer with
a different next move. The patient is at the loop ceiling with sodium still not leaving: is it
absorption (`rs-back`), delivery (`rs-fwd`), distal compensation (`rs-tub`), chloride
(`rs-lyte`), water retention (`rs-nh`) or the abdomen (`rs-intr`). That is a differential a
clinician narrows, it is narrowed by tests that are on the panel or one catheter away, and the
lecture this pocket exists for is largely about it. `r-resistant` is the only rule that opens the
row and it fires on a urine sodium below 70 at a loop dose of 400 mg or more, so the row opens only
in a patient who has genuinely reached the ceiling.

**Decongested, creatinine rising: arguable, and I am not proposing it without a ruling.** The row is
also a question, and the first three cells are competing readings of one number with opposite next
moves: press on (`dr-tub`), back off (`dr-fwd`), give chloride (`dr-lyte`). `dr-intr` is a fourth.
`dr-nh` is not a competitor, since post-decongestion neurohormonal activation is expected rather
than alarming and accompanies the others rather than displacing them. The reason I stop short is
measured and is in section 3: in this row nothing is lit at rest, so the open cells become the
entire mosaic, and three of the five sit under one factor. See the indeterminates.

**Hypoperfused: no, and this one is a hard no.** `lo-intr` is kind emergency and the engine already
refuses to hold it open, because an emergency is defined by what it has injured. `lo-fwd` is the
row's own mechanism, and the pocket's standing rule is that the words cardiogenic shock are given
by `r-shock` alone; a dashed Forward failure cell with its culprit list open in a patient whose
only finding is a lactate of 2.1 pushes against that rule even where it does not break the gate.
`lo-lyte` is read off the lactate that opened the row, which is circular, and holding it open would
name the electrolyte column in a patient where the pocket has deliberately ruled that a raised
lactate alone opens the row and names no column. `lo-tub` and `lo-nh` are vacant. The one cell with
a real claim is `lo-back`, Cold and wet, where the engine asks for the neck and holding the cell
open would say "unexamined" rather than "absent"; it also carries `impossibleWhen`, so it is the
only cardiorenal cell whose open entry would name what closes it. Its figure does not exist in a
usable form, which is in section 2.

### The answer in one line

The mechanism transfers to the resistant row, because that row is the only one on this map whose
cells are candidate answers to a question rather than simultaneous mechanisms of a state.

---

## 2. The rows I propose, with their evidence

Three rows. All three were checked against PubMed today; every PMID and DOI below was read off the
PubMed record in this session and not from memory.

### 2.1 `cl.loop` Hypochloremia

- Cells: `rs-lyte`, `cr-lyte`, `dr-lyte`
- Population: patients on loop diuretics for heart failure
- low 23.3, high 31.5, shared true, src V, tier common
- Text: "Hypochloremia, a chloride below 96 mmol/L, in 289 of 1241 admissions for decompensated
  heart failure at some point in the admission, 23.3 percent, and in 31.5 percent of 162
  outpatients on loop diuretics. On admission alone the first cohort reported 120 of 1241, 9.7
  percent, and its three counts do not reconcile: it reports more patients hypochloremic on both
  admission and discharge than on admission. The threshold is the same 96 mmol/L in both cohorts
  and in the 1002-patient discharge cohort."
- Cards: the existing `02-physiology-electrolytes/2016-hypochloremia-diuretic-resistance` plus one
  new card for Marchenko.

The inpatient figure is new and is the one the resistant row needs, because Hanberg's 31.5 percent
is an outpatient transitional-care cohort and the resistant patient is on a ward. Marchenko 2020,
ESC Heart Fail 7(3):903-907, PMID 32286008, DOI 10.1002/ehf2.12587, PMC7261563. I opened the full
text in PubMed Central, not only the abstract, because the abstract does not state the threshold.
It defines hypochloraemia as more than two standard deviations below the mean, which it gives as
below 96 mmol/L, and it reports 120 patients (9.7 percent) on admission, 239 (19.6 percent) on both
admission and discharge, and 289 (23.3 percent) on either, in 1241 of 1504 reviewed records. The
second of those three cannot exceed the first, so the card records the inconsistency and the row
quotes the 23.3 percent, which is the figure the paper carries into its own analysis.

### 2.2 `iap.adhf` Raised intra-abdominal pressure

- Cells: `rs-intr`
- Population: admissions for decompensated heart failure
- low 60, high 63.3, src V, tier common
- Text: "An intra-abdominal pressure of 8 mmHg or above in 24 of 40 admissions to a heart failure
  intensive care unit with a mean ejection fraction of 19 percent, 60 percent of them, and
  intra-abdominal hypertension at 12 mmHg or above in 63.3 percent of 30 admissions, where only
  about 13 percent had signs of ascites. The two thresholds are different and neither was derived
  in heart failure. Both cohorts are small and single-centre."
- Cards: the existing `02-physiology-electrolytes/2008-intra-abdominal-pressure` plus one new card.

The new figure matters more than its size suggests. Lagosz 2024, Kardiol Pol 82(3):292-302, PMID
38493453, DOI 10.33963/v.phj.99497, a prospective pilot in 30 admissions, reports 63.3 percent with
an intra-abdominal pressure of 12 mmHg or above on admission while only about 13 percent had signs
of ascites, and it found the pressure correlated negatively with urine output and positively with
urine osmolality on day 1. That is the pocket's own problem stated by a primary source: the only
input the engine has for this cell is a tense-ascites toggle, and ascites misses most of it.
Rubio-Gracia 2020, Heart Vessels 35(11):1545-1556, PMID 32462462, DOI 10.1007/s00380-020-01634-9,
43 admissions, is a supporting citation in the same card: median admission pressure 15 mmHg against
a normal of below 12, with poorer diuretic response at 72 hours in those with a higher admission
pressure. It states no proportion in its abstract, so no proportion is taken from it.

### 2.3 `hypona.ahf` Hyponatremia, as the marker behind water retention

- Cells: `rs-nh`
- Population: admissions for acute heart failure
- low 22, high 22, src V, tier common
- Text: "Hyponatremia, a sodium below 135 mmol/L, in 22 percent of 331 consecutive acute heart
  failure admissions, and 47 percent of those had a glucose above 11 mmol/L beside it. The figure
  is the marker and not the mechanism this cell names: close to half of the low sodium in that
  cohort sat with a high glucose, and the pocket holds no glucose. Urine osmolality is what
  separates water retention from sodium avidity."
- Cards: the existing hypochloremia card, which carries the urine osmolality separation, plus one
  new card.

Milo-Cotter 2008, Eur J Heart Fail 10(2):196-200, PMID 18279774, DOI 10.1016/j.ejheart.2008.01.008.
Read at abstract level. The precedent for a row that quotes a marker and says in its own text that
the marker is not the cause is hypertension's `renovascular.older`, which quotes a duplex anatomy
figure and then says most of it is not the cause of the pressure.

Two figures were available for this cell and I rejected the other. The HFA 2019 position statement,
which this base holds as a full-text read, states that 20 percent of OPTIMIZE-HF patients had
hyponatraemia on admission and that hospital-acquired hyponatraemia during decongestion runs 15 to
25 percent. I checked the OPTIMIZE-HF sodium paper, Gheorghiade 2007, Eur Heart J 28(8):980-988,
PMID 17309900, DOI 10.1093/eurheartj/ehl542: its abstract gives 48,612 patients and the comparison
at 135 mmol/L but states no proportion, only the words relatively common. So both HFA figures are
secondary at this base's standard of verification, and the primary cohort with a stated proportion
is the one above.

### Cells deliberately left as rare, with the reason written down

`rs-back` Gut wall edema. No figure exists for how often an oral loop diuretic fails to be absorbed
across a congested bowel. Worse, what I found cuts against the cell: a pharmacokinetic review,
Vrhovac 1995, Clin Pharmacokinet 28(5):405-418, PMID 7614778, DOI
10.2165/00003088-199528050-00005, states in its abstract that the rate of absorption of oral
furosemide in oedema was decreased while total bioavailability was almost unchanged, and that the
influence of oedema itself is probably not clinically relevant. That is a review read at abstract
level and it is not a verdict. It belongs in the indeterminates, not in a prevalence row.

`rs-fwd` Delivery-limited tubule. No cohort reports how often low renal delivery, rather than
tubular unresponsiveness, is the limiting step. The cell rests on physiology and on DOSE and
ROSE-AHF, neither of which counts it.

`rs-tub` Distal nephron remodeling. It needs no row, because `r-resistant` always shifts it when it
opens the row, so this cell can never be held open.

`dr-tub` Hemoconcentration. It can never carry a prevalence figure from Testani 2010, because that
analysis defines hemoconcentration as two or more of three parameters in the top tertile of change.
The proportion is a property of the definition and not of the population. Quoting a tertile as a
prevalence would be the same mistake as reading the healthier group's mean central venous pressure
as a threshold, which this base has already made once.

`lo-back` Cold and wet. Nohria 2003 gives profile C as 91 of 452 admissions and profile L as 16 of
452. The share this cell would need is wet among the cold, and the card gives counts and no
percentage for it. A count stays a count, and turning 91 and 16 into a share of the cold patients
is my arithmetic and not the paper's. The schema requires a low and a high, so this row cannot be
written honestly at all, which is a second reason the hypoperfused row takes no table.

No resistant-row denominator is proposed. The only figure found is a narrative review, Rahman 2021,
Cardiol Rev 29(2):73-81, PMID 32282394, DOI 10.1097/CRD.0000000000000310, which says some estimates
suggest 25 to 30 percent of heart failure patients have diuretic resistance and in the same sentence
says the prevalence is difficult to determine for want of a standard definition. The HFA statement,
read in full, attaches no prevalence to its own definition. See the indeterminates.

---

## 3. Consequences, measured

All of the following were measured by running `computeProfile` from `core/profile.ts` over a scratch
copy with the change applied. Nothing is inferred from reading the code alone.

### The untouched patient stays silent, and the reason is structural

Measured: with an open weight added and no finding set, no cell is lit, nothing is printed and
`stillOpen` is empty. This is not luck and it does not depend on the open weight's size. Every one
of cardiorenal's four rows carries `gated: true`, and the `heldOpen` test in `core/profile.ts`
excludes any cell whose gated row no rule has opened. With thirteen of fourteen numbers starting
not measured, no rule fires, no row opens, and every cell in the pocket is in a gated row. The gate
in `tests/pockets.test.ts` that holds the untouched patient silent for every pocket passes
unchanged.

### The seven-cell cap, not the evidence, decides what the room sees

This is the finding that matters most and it is the biggest risk in building any of this.

A resistant patient is in two rows at once by design: congested and not responding. Measured, in a
patient with a raised JVP, edema, a creatinine up 0.4, a urine sodium of 40 and a loop dose of 400,
six cells are already lit before any open weight exists: `cr-back`, `cr-tub`, `cr-nh`, `rs-back`,
`rs-tub`, `rs-nh`. `PROFILE_CELLS` is seven. So at most one cell can be held open, and which one is
decided by the cap's tie-break, which after raw weight and the preference for a clue falls to the
midpoint of the prevalence range.

Measured, three ways:

- Map-level open at 0.4 with no table: five cells capped out, among them `rs-lyte`, `rs-intr` and
  `rs-fwd`. The one cell held open is `cr-fwd`, which wins on nothing but alphabetical order. The
  naive build loses the whole differential it was meant to add.
- Map-level open at 0.4 with the table: `rs-intr` survives at the common tier, and `cr-fwd`,
  `cr-lyte`, `rs-fwd` and `rs-lyte` are capped.
- Row-level open on the resistant row only, with the table: the same seven cells, but only `rs-fwd`
  and `rs-lyte` are capped, because the congested row now holds nothing open and does not compete.

So the row-level change is strictly better than the map-level one, and it still shows the room one
open cell out of five. `rs-lyte` falls out at the common tier because its midpoint, 27.4, loses to
`rs-intr`'s 61.65 at an identical weight of 0.6. A teacher reading the map sees the abdomen held
open and does not see the chloride held open, and the reason is a tie-break, not a judgement.

The owner's seven was ruled on the hypertension map, where a patient is in one or two rows of five
across six columns and few rules fire together. Cardiorenal's rows overlap on purpose, so a
cardiorenal patient routinely fills the seven with lit cells. This is the owner's to rule and it is
the first indeterminate.

### The mosaic is why the dry row is not in the proposal

Measured. In the resistant patient the open cells barely move the mosaic: Tubular handling's own
disc goes from 0.412 to 0.396 and no ring appears or leaves, because the lit cells dominate.

In the decongested-and-rising patient nothing is lit at all, so the open cells become the entire
mosaic. Measured, with an open weight on that row: Tubular handling's disc reads 0.700, Arterial
inflow and Neurohormonal drive read 0.100 each, and two rings appear where there were none. The
0.700 is an artifact of three of the five open cells sitting in one factor, which is how the
electrolyte and tubular columns map onto the factors, and not of epidemiology. A patient about whom
the record holds nothing would be shown a mosaic with a dominant factor, which is the mirror of the
defect the mosaic gate was written against.

The owner accepted a small version of this in hypertension, where with every possibility open almost
every factor is lent a little. It does not carry over, because hypertension's open cells spread
across six etiological columns and no factor takes seventy percent of the figure.

### What else was checked and did not move

- Impossibility. Only `lo-back` carries `impossibleWhen` in this pocket, and it is in a row I am
  not proposing. So no cardiorenal open cell would name what closes it, and
  `tests/pockets.test.ts` is content with that: it asserts that `closes` is non-empty exactly when
  the cell declares `impossibleWhen`.
- `openWhen`. Not needed for the resistant row. Every cell in it is a candidate the record has not
  answered, and the one cell that must never be open, `rs-tub`, cannot be, because the rule that
  opens the row always lights it.
- The row gate and the off-row carry. Unchanged. A reach is never held open and cardiorenal
  declares no reaches, so the footprint machinery is untouched.
- The emergency rule. `lo-intr` is kind emergency and the engine's own condition excludes it
  whatever any row declares.
- Steps. An open cell is given no step and is excluded from the strongest-cell calculation, so no
  open cell can read as Leading, Supported or Weak. The gate that forbids a cell carrying both a
  step and an open mark passes.
- The weakest clue in the pocket. With a prior of 0.35 and an open weight of 0.4, a common-tier
  open cell holds 0.6, and a cell lit by the pocket's smallest delta, the 0.25 on `r-contrast`,
  holds exactly 0.6 as well. They tie, and the cap's own tie-break prefers the clue. Worth knowing,
  not worth changing.

### The whole suite passes, and that is not reassurance

Measured: with the schema change and the proposed pocket edits applied, all 696 tests in 14 files
pass. With the schema change alone and no pocket edit, all 696 pass too, so the field is backward
compatible.

Green is not evidence here. No existing gate asks whether the cells the resistant row exists to
teach survive the cap, and the measured answer is that two of them do not. Three gates have to be
written with the build, and they are in section 4.

---

## 4. The exact build edits

### Schema, `core/schema.ts`

Add one optional field to `Lane`, with a comment saying why a row-level weight exists:

```ts
export const Lane = z.object({
  id: z.string(),
  label: z.string(),
  axes: z.array(AxisId).min(1),
  gated: z.boolean().optional(),
  /*
   * What a possibility nobody has evaluated holds in this row, overriding the
   * map's own `open`. A map-level weight assumes every row is a differential a
   * clinician narrows, which is true of hypertension's etiological rows and
   * false of a pocket whose rows are states of one admission: holding a cell
   * open in cardiorenal's hypoperfused row would name a column the pocket has
   * ruled a raised lactate does not name, and in its congested row it would
   * offer a nephrotoxin as unevaluated in a patient whose drug list is
   * recorded whole. Zero switches a row off. An authoring weight, like every
   * delta, and no number is printed from it.
   */
  open: z.number().min(0).optional(),
});
```

### Engine, `core/profile.ts`

One line becomes two, at the `openWeight` calculation inside the cell loop:

```ts
const rowOpen = grid && cell.row !== undefined
  ? (rows.find((r) => r.id === cell.row) as { open?: number } | undefined)?.open
  : undefined;
const openWeight = (rowOpen ?? (isGrid(pocket.map) ? pocket.map.open ?? 0 : 0)) * OPEN_SCALE[prevalence?.tier ?? "rare"];
```

`rows` and `grid` are already in scope. Hypertension declares no row-level `open`, so it falls
through to the map value and nothing about it changes. Verified: 696 tests pass with this patch and
no content change.

### Pocket, `pockets/cardiorenal/pocket.json`

1. On `map.rows`, the row with id `resistant` gains `"open": 0.4`. No other row gains one, and
   `map.open` is not added, so the other three rows hold nothing open.
2. A `prevalence` array with the three rows of section 2, written general first and specific last.
   `cl.loop` is `shared: true`; the other two name one cell each.
3. Nothing else. No `openWhen`, no `impossibleWhen`, no new finding, no rule change.

### Evidence, three new cards and one index

Written to the base's own card template, paraphrased, at most one quote per source under fifteen
words, no dashes:

- `evidence/cardiorenal/02-physiology-electrolytes/2020-hypochloremia-ADHF-readmission.md`
  Marchenko 2020, PMID 32286008, DOI 10.1002/ehf2.12587. Verification line says full text read via
  PMC7261563, because the threshold is not in the abstract. Carries all three counts, the
  definition of 96 mmol/L, and the inconsistency between the admission count and the both-visits
  count, with the note that nothing is quoted from the second until the discrepancy is resolved.
- `evidence/cardiorenal/02-physiology-electrolytes/2024-intra-abdominal-hypertension-prevalence.md`
  Lagosz 2024, PMID 38493453, DOI 10.33963/v.phj.99497, at abstract level, with Rubio-Gracia 2020,
  PMID 32462462, DOI 10.1007/s00380-020-01634-9, as a second cohort in the same card and no
  proportion taken from it. The card's teaching line is that ascites misses most of the raised
  pressure, which is the pocket's own input problem stated by a primary source.
- `evidence/cardiorenal/02-physiology-electrolytes/2008-hyponatremia-hyperglycemia-AHF.md`
  Milo-Cotter 2008, PMID 18279774, DOI 10.1016/j.ejheart.2008.01.008, at abstract level. Records
  that the OPTIMIZE-HF 20 percent and the 15 to 25 percent hospital-acquired figure in the HFA
  statement are secondary, and that the OPTIMIZE-HF abstract, PMID 17309900, states no proportion.
- `evidence/cardiorenal/02-physiology-electrolytes/00-INDEX.md` absorbs three table rows and two
  lines under gaps and unverified items. No new index file.

### Tests, three gates to add to `tests/pockets.test.ts`

These are written against every pocket in the registry, not against cardiorenal, because the next
pocket is where the defect will be.

1. **A row that holds cells open shows the cells it exists to teach.** For every row with an `open`
   weight, build the pocket's own declared patient for that row and assert that every cell in the
   row is lit, held open, impossible, vacant, or named in the test with the reason it is neither.
   This is the gate that catches what the suite missed: as proposed, `rs-lyte` and `rs-fwd` fail
   it, and that failure is the finding, not a bug in the gate.
2. **The cap is not what decides a differential.** For every declared patient of every pocket,
   assert that no cell is capped out while a cell with a strictly lower prevalence midpoint is held
   open. A list the owner reads out must not be ordered by a tie-break.
3. **A row with no open weight holds nothing open.** For every pocket, for every declared patient
   and every pair of topics, assert that no open cell sits in a row whose own `open` is zero where
   the pocket sets one. This is what keeps the hypoperfused row from acquiring open cells by a
   later map-level edit.

Gate 2 fails as proposed. That is the point of writing it.

### What to run before it lands

`npm run citations` first, because the new cards must be in the compiled index or the
cited-card gate fails. Then `npm test`, then `npm run verify`. The browser gate matters here and I
have not run it: `scripts/verify-surfaces.mjs` reads the rail and the still-open list, and an open
cell adds a dashed edge, a tier word and a line to that list, which is new ink in a box this
project has clipped text out of three times. Whoever builds this runs it.

---

## 5. What breaks or needs re-testing

- Nothing in the suite, measured. That is the warning, not the clearance. Gate 2 above fails as
  proposed and gate 1 fails for two cells.
- `scripts/verify-surfaces.mjs` at 390, 820 and 1440 wide, and on the stage at all four canvas
  sizes, because the still-open list and the dashed cell edge are new ink in the right rail and on
  the map.
- `tests/cardiorenal.test.ts` and `tests/cardiorenal-review.test.ts` assert `top` ordering for
  declared patients. Open cells never enter `top`, so they pass, but any later change to the open
  weight that lets an open cell outrank a weak clue would break them, and the 0.6 against 0.6 tie
  noted in section 3 is one step away from that.
- The mosaic gate in `scripts/verify-surfaces.mjs` pulls two factors in a declared patient of every
  pocket with a mosaic. In the resistant patient the discs move by hundredths and no ring appears
  or leaves, measured, so it should hold. It is the dry row, if the owner later takes it, that moves
  the mosaic, and that is why it is not in this proposal.
- `core/citations.json` is regenerated, so it will show in any diff.

---

## 6. For the owner, genuinely indeterminate

Six, in the order I would ask them.

1. **Does the seven count open cells?** A cardiorenal patient is in two rows at once by design and
   routinely fills the seven with lit cells, so the open list is one cell or none, and which one is
   chosen by a tie-break on a prevalence midpoint. Three readings are available: the seven counts
   lit cells only and the open list sits beside the map outside the cap; the seven is counted per
   row; or the seven stands and the room sees one open cell. The first keeps the differential
   visible without changing what the map calls leading. This is the question that decides whether
   any of this is worth building.

2. **Does an open cell belong in a mosaic disc?** The argument that keeps a lent ring out of a disc,
   that a lent share is not the patient's own, applies word for word to a cell nobody has evaluated.
   Excluding open cells from `mosaicActivity` would make the two surfaces consistent and would fix
   the 0.700 artifact in the dry row. It also changes hypertension's mosaic, which the owner has
   seen and accepted, so it is not a change an agent makes.

3. **Does the decongested-and-rising row get a table?** The differential is real and the lecture
   turns on it: press on, back off, or give chloride. Against it, measured, is that nothing is lit
   in that row at rest, so the open cells become the whole mosaic and one factor takes seventy
   percent of it, and that `dr-tub` can never carry a figure because its definition is a tertile.
   If ruling 2 goes the other way, this row becomes safe to build.

4. **Does the resistant row carry a denominator sentence?** The only figure is a narrative review's
   25 to 30 percent, which says in the same breath that the prevalence cannot be determined for want
   of a standard definition, and the HFA statement attaches no prevalence to its own definition. A
   shared row tagged S with the caveat in its own text, or no denominator at all. Hypertension's
   resistant row has one, from NHANES, tagged V, so this would be the first S row in a prevalence
   table.

5. **Does `rs-back`, Gut wall edema, survive?** Its own card is DOSE, which found route made no
   difference to symptoms or creatinine, and a pharmacokinetic review states that oedema slows
   absorption while leaving total bioavailability almost unchanged. That review is one abstract and
   is not a verdict, and the bioavailability range the HFA statement gives, 10 to 90 percent in its
   text and 10 to 100 percent in its own table, is wide enough that the cell may be right for a
   different reason. It needs a proper search before it is weighted or vacated, and vacating a cell
   is the owner's.

6. **`lo-back`, Cold and wet.** The only cardiorenal cell outside the resistant row with a real
   claim to being held open, since the engine already asks for the neck and the cell already
   declares what closes it. It has no usable figure: Nohria gives counts and no share of the cold
   patients, and converting them is arithmetic this base does not do. If the owner wants it open, it
   needs either a cohort that reports the share directly or a ruling that a cell with no carded
   prevalence may be held open as a rare one in a row that otherwise takes no table.

---

## 7. One correction to the standing file

Not mine to make, and it should be made by whoever next edits `CLAUDE.md`. The line that says a
cell with no clue and nothing against it "is held open at the pocket's `open` weight" is now a
statement about one pocket's map. If the row-level field is built, it is held open at its row's
weight where the row declares one, and a row that declares none holds nothing open at all. The
sentence in that file has gone stale twice before by describing behaviour that later changed under
it, which is the defect that file exists to prevent.
