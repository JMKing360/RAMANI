# Isolated systolic hypertension before 60: a seat's ruling

Clinical seat, hypertension physiology and epidemiology. 18 Dec 2026. Nothing in the repository
was changed. Every figure below was read in PubMed in this pass, abstract level unless the entry
says full text, and the PMID and DOI are given with it.

**Recommendation in one line: the matrix stays as it is. No new cell, no new column, no new input.
Three build edits, all of them rules and cause entries on cells that already exist, plus one card
and one divergence. Grade of the recommendation: E for the two edits that rest on recorded facts,
C for the one place the literature contradicts itself.**

---

## 1. The entity, and what the primary literature shows about mechanism

Isolated systolic hypertension in the young (ISHY in the literature) is **one entity with a
heterogeneous mechanism**, and the only document that addresses it as guidance says so in its own
abstract: the ESH position paper (Palatini P et al., J Hypertens 2018;36:1222-1236. PMID 29570514.
DOI 10.1097/HJH.0000000000001726; erratum PMID 30234754, author name order only, no figure
affected). That abstract states four things this ruling leans on: white-coat hypertension is
frequent in ISHY and is the first thing to consider; central blood pressure is useful for
identifying the ISHY patient whose central pressure is normal; raised pulse wave velocity has been
found by some authors in about 20 percent of people with ISHY; and obesity and metabolic
disturbance are often documented alongside ISHY in children and young adults.

Five mechanisms are proposed in the primary work. They do not carry the same grade.

### M1. Pulse pressure amplification with a normal aortic pressure ("spurious ISH"). Grade E for the measurement, and it is not a mechanism of raised pressure.

Mahmud A, Feely J. Am J Hypertens 2003;16:229-232. PMID 12620702. DOI 10.1016/s0895-7061(02)03255-7.
In 174 healthy medical students (87 male) and 22 young male hypertensives, 11 subjects had spurious
systolic hypertension: brachial systolic 147 plus or minus 2 against 114 plus or minus 1 in
controls, normal aortic and brachial diastolic pressure, and an aortic waveform normal in contour
and amplitude. All 11 were male, tall, non-smokers and active in sports, with a **slower** heart
rate, reduced wave reflection (minus 8 plus or minus 3 against minus 0.7 plus or minus 1) and
amplification of 31 plus or minus 1 against 18 plus or minus 1 mm Hg. The male hypertensives had
the opposite: amplification 14 plus or minus 0.9, wave reflection 17 plus or minus 1.9.

Hulsen HT et al., J Hypertens 2006;24:1027-1032. PMID 16685201. DOI 10.1097/01.hjh.0000226191.36558.9c.
750 adults aged 26 to 31 (352 men, 398 women). Spurious systolic hypertension, defined as brachial
systolic 140 or more, brachial diastolic below 90 and central systolic below 124 in men and below
120 in women, was found in **57 men and 3 women**. The paper prints 16.1 percent (95 percent CI
12.3 to 20.0) for the men, which matches 57 of 352, and "8 percent (95 percent CI 0 to 1.6)" for the
women, which cannot be right against 3 of 398 and is contradicted by its own interval. Card the
counts; quote no percentage for the women.

**The finding this mechanism's own best study buries:** in Hulsen the men who met the spurious
definition still had significantly higher brachial **and central** systolic, diastolic, pulse and
mean pressure than normotensive men, and were heavier (88.7 against 81.8 kg, BMI 25.8 against 24.2).
So "spurious" overstates what was measured. The reading that claims least is that amplification is
larger in this group, not that the aortic pressure is normal.

Note what M1 is on this map: a statement that the brachial reading overstates the aortic one. It is
a measurement caveat, not a cause of pressure. It belongs to the technique layer, not the matrix,
and the engine's own `central-bp-pwv.md` already holds the amplification size (8.0 mm Hg
intra-arterial, Picone 2017, PMID 28750701, already carded V).

### M2. Raised stroke volume and cardiac output at a normal peripheral resistance. Grade E for the measurement, P for calling it the mechanism. This is the one with no column on the map.

McEniery CM et al. (ENIGMA), Hypertension 2005;46:221-226. PMID 15867140.
DOI 10.1161/01.HYP.0000165310.84801.e0. 1008 subjects aged 17 to 27. Against normotensives, the ISH
group had higher peripheral, central and mean pressure, higher aortic pulse wave velocity, higher
cardiac output and higher stroke volume (P less than 0.001 for all), and **no difference in pulse
pressure amplification, heart rate or peripheral vascular resistance**. Against young essential
hypertensives, mean pressure, heart rate and peripheral resistance were all lower, while
amplification, pulse wave velocity, cardiac output and stroke volume were higher. The authors'
conclusion is that the two conditions arise from different haemodynamics: ISH from raised stroke
volume and aortic stiffness, essential hypertension from raised resistance.

Two consequences. First, ENIGMA is the study that refuses M1 as the general explanation, because
amplification did not differ from normotensives in a thousand young people. Second, a high stroke
volume at a normal resistance and a normal heart rate **is a haemodynamic state, not an etiological
class**. The six columns of this map are classes: volume, neurogenic, vascular, endocrine, renal,
metabolic. The `ish` row's own axes are `tone` and `pump`, so the row carries output and no column
does. The only cell in the row that names a high-output state is `ish.endocrine`, "Hyperthyroid
high-output ISH", whose `impossibleWhen` closes it on a normal TSH, correctly. There is nowhere for
a euthyroid high-output young adult to sit, and making somewhere would be filling a bed.

### M3. Raised aortic stiffness in the young. Grade E that it is measurably higher, and it has no recordable clue on this panel.

ENIGMA, above: aortic pulse wave velocity higher than in normotensives in the same 1008 people.
The ESH position paper puts raised pulse wave velocity in about 20 percent of ISHY.
Beijing Blood Pressure Cohort, Hypertens Res 2026;49:2711-2720. PMID 42562870.
DOI 10.1038/s41440-026-02755-w. 1228 participants, mean follow-up 22.9 plus or minus 0.6 years.
Childhood ISH was the predominant childhood subtype (78.4 percent) and was associated with adult
hypertension, cardiac remodelling, higher carotid-femoral and brachial-ankle pulse wave velocity
and greater risk of aortic and peripheral stiffness. Title and conclusion: childhood ISH is not
benign. This is the most recently published cohort addressing whether young ISH is benign.

So stiffness in the young is real and is the obvious tenant of `ish.vascular`. But that cell's one
listed culprit is "Aging of the aorta", suspected by the `stiffness` rule, which requires age 60 or
more. Nothing on the panel can record early large-artery stiffening: there is no pulse wave
velocity and no central pressure, and pulse pressure cannot stand in for either, because the whole
point of M1 is that a wide brachial pulse pressure in a young man can mean amplification rather than
stiffness.

### M4. Sympathetic overactivity and a hyperkinetic state with a raised heart rate. Grade C, and the three best sources disagree about the heart rate.

Saladini F, Palatini P. High Blood Press Cardiovasc Prev 2017;24:133-139. PMID 28374153.
DOI 10.1007/s40292-017-0199-y. The Padua reading: the main determinant of ISHY is increased
sympathetic activity and a consequent hyperkinetic state with elevated heart rate and stroke
volume, often amplified by an alarm reaction to the visit. The same review grants that ISHY is
heterogeneous and that longitudinal data are few.

Set that beside ENIGMA (heart rate no different from normotensives, in 1008 people) and Mahmud
(heart rate **slower** in all 11 with the amplification phenotype). Three sources, three heart rates.
This is contested in the strict sense and earns a sentence, not a cell.

### M5. Obesity, insulin resistance and salt. Grade E for the association, P for the mechanism. This is the only ISHY mechanism the engine can already record.

- ESH position paper: obesity and metabolic disturbance often documented with ISHY in children and
  young adults.
- MONICA/KORA (full text, PMC9734041): ISHY BMI 26.6 plus or minus 4.5 against 24.7 plus or minus
  3.7 in normal blood pressure, obesity in 43 of 291 with ISHY against 384 of 4506 with normal
  pressure, and ISHY more likely to smoke and to be dyslipidaemic.
- Tocci G et al., J Hum Hypertens 2022;36:40-50. PMID 33589761. DOI 10.1038/s41371-021-00493-9.
  2127 outpatients aged 18 to 50 at a hypertension unit: the 144 with isolated systolic
  hypertension were predominantly male (61.1 percent), younger, and had a higher BMI than every
  other group.
- Strazzullo's salt review, Minerva Med 2022;113:788-797. PMID 34586768.
  DOI 10.23736/S0026-4806.21.07740-5, is a narrative review and supplies mechanism, not a figure.

### M6. Endurance training. Not usable yet.

Palatini P, Minerva Med 2022;113:798-806. PMID 34142784. DOI 10.23736/S0026-4806.21.07624-2 reports
HARVEST prevalence of ISHY at 8.8 percent in sedentary subjects and 25.7 percent in athletes. That
reaches this base through a narrative review by one author, not through the primary report. Under
this project's discipline it is secondary-sourced and goes in the card with that word on it, and in
no rule.

---

## 2. Risk: the crux, honestly

**ISHY is not benign at a population level. Whether a given young person's ISHY is benign turns on
something the brachial cuff cannot see. No trial has tested treating it.**

### What raises the risk estimate

Yano Y et al. (Chicago Heart Association Detection Project in Industry), J Am Coll Cardiol
2015;65:327-335. PMID 25634830. DOI 10.1016/j.jacc.2014.10.060. 15,868 men and 11,213 women aged 18
to 49 (mean 34), free of coronary disease and of antihypertensive therapy, 31-year average
follow-up, 842,600 person-years, 1728 cardiovascular deaths. Against optimal-normal pressure and
adjusted for age, race, education, BMI, smoking, total cholesterol and diabetes:

| | CVD mortality | CHD mortality |
|---|---|---|
| Men with ISH | 1.23 (1.03 to 1.46) | 1.28 (1.04 to 1.58) |
| Women with ISH | 1.55 (1.18 to 2.05) | 2.12 (1.49 to 3.01) |

In men, ISH risk was similar to high-normal pressure and **lower** than isolated diastolic and
systolic-diastolic hypertension. In women it was **higher** than high-normal or isolated diastolic
and lower than systolic-diastolic. The sex asymmetry is the part most often dropped when this study
is quoted.

MONICA/KORA, J Hum Hypertens 2022;36:1059-1065. PMID 34650215. DOI 10.1038/s41371-021-00619-z
(full text read in PMC9734041; correction PMID 36690724 is author name order only). 5597 adults
aged 25 to 45, mean age 35.2 plus or minus 6.1, follow-up 25.3 plus or minus 5.2 years, 141,768
person-years, 133 cardiovascular deaths. ISHY in 5.2 percent, 73.1 percent of them men, mean
pressure 146.0 over 81.6. Fully adjusted hazard ratio for cardiovascular mortality 1.89 (1.01 to
3.53). Sex-stratified: men 1.99 (0.99 to 3.99, P equal to 0.05); women not significant.

Tocci 2022, above: the young isolated systolic group had higher home and 24-hour systolic pressure
than normotensives and than isolated diastolic hypertensives, and **similar to systolic-diastolic
hypertensives**; pulse pressure above 60 mm Hg in 65.3 percent; European SCORE 1.6 plus or minus 2.9
against 0.8 plus or minus 1.9 in normotensives; vascular organ damage present. Their stated
conclusion is that it should not be viewed as benign. This is the study that answers "is it just
white coat" for a referred population: in that population it was not.

Beijing 2026, above: childhood ISH is not benign.

### What qualifies it

Saladini F et al. (HARVEST), J Hypertens 2011;29:1311-1319. PMID 21659824.
DOI 10.1097/HJH.0b013e3283481a32. **This is the most decision-relevant primary study in the whole
file.** 354 people screened for stage 1 hypertension plus 34 normotensive controls; 67 had ISH,
split at the median central systolic of 120.5 mm Hg. The ISH-high group had reduced large-artery and
small-artery compliance and higher peripheral resistance; in the ISH-low group every one of those
variables was no different from normotensives. Over 9.5 years, the odds of developing hypertension
needing drug therapy against normotensives were 6.0 (1.5 to 24.0) for ISH-high and 1.1 (0.2 to 5.3)
for ISH-low, and the two ISH groups differed from one another (P equal to 0.03). The result held
with ambulatory pressure in the model and at a 125 mm Hg cut-off, and the authors say it applies
mainly to men. Note the outcome: incident treated hypertension, not a cardiovascular event.

The height story does not survive its own best test. MONICA/KORA's full text states that men with
ISHY were taller than men with isolated diastolic or systolic-diastolic hypertension but **no taller
than men with normal pressure** (177.2 plus or minus 6.9 against 176.9 plus or minus 6.5), and that
women with ISHY were shorter than every other group (161.5 against 163.4, P less than 0.05). Height
was still protective in the model, by about 3 to 4 percent per centimetre, but **the paper states
that figure two different ways**: its table gives 0.97 (0.95 to 0.99) and its text and abstract give
0.96 (0.93 to 0.99), both at P less than 0.05. Card the direction and the caveat; quote neither
figure as exact until the discrepancy is resolved.

Yano's pressures were a single casual supine measurement, which the KORA authors note lowers
systolic and raises diastolic relative to sitting, so the Chicago estimate may be conservative for
an isolated systolic pattern. Say that where either figure is quoted.

### What there is no evidence for

No randomised trial has tested antihypertensive treatment in young isolated systolic hypertension.
The ESH position paper says exactly that, and its own recommendation, following the 2013 European
guidelines, is to follow these people carefully, modify risk factors by lifestyle, and avoid
antihypertensive drugs. Nothing in ESH 2023, ESC 2024 or AHA/ACC 2025 addresses ISHY, so the 2018
position paper remains the newest guidance that answers the question and it wins.

MONICA/KORA reports antihypertensive treatment at a hazard ratio of 0.46 (0.26 to 0.81) for
cardiovascular mortality. **That is observational, it is across hypertensives in that cohort rather
than within ISHY, and it is not a reason to treat ISHY.** An association is not an order. If that
figure ever enters this engine it must carry those words, and it should probably not enter at all.

### Bavishi, Goel, Messerli, Am J Med 2016;129:1251-1258. PMID 27639873. DOI 10.1016/j.amjmed.2016.08.032, and Barton's scoping review, Clin Hypertens 2021;27:12. PMID 34127066. DOI 10.1186/s40885-021-00169-z

Both are reviews and neither adds a primary figure. The scoping review's conclusion, that the
literature splits young men with isolated systolic hypertension into a healthy cohort in whom no
intervention is recommended and an unhealthy cohort who may benefit, is the same split HARVEST drew
with central pressure, arrived at by a different route. Useful as a teaching frame, secondary as a
source.

---

## 3. Does the engine reach it today? Measured, not reasoned

Run against the working pocket with `initialValues` laid under each patient, as the app lays every
preset. Five patients:

| Patient | Rules fired | Cells lit | Row |
|---|---|---|---|
| 22y, 146/68, nothing else | `pattern.ish`, `young.workup`, `fh.ask`, `bedside.technique`, `bedside.panel`, `monitor.home` | none; five held open (volume 0.33, vascular 0.33, renal 0.22, neuro 0.06, endocrine 0.06) | "Isolated systolic" reported **unplaced** |
| 22y, 132/74 | same | same | same |
| 24y, 146/68, BMI 33 | adds `obesity` | **none**; the five stay open | still unplaced |
| 24y, 146/68, HR 88, home 118 | adds `hyperkinetic` and `whitecoat` | **none**; the five stay open | still unplaced |
| 24y, 146/68, sodium above 2300 mg | adds `sodium.high` | `ish.volume` leading at 0.75 | placed |
| 70y, 168/72, BMI 33 | `stiffness`, `obesity` | `ish.vascular` leading at 0.82 | placed |

So the row opens for the young patient at any age the slider reaches, the cells are honestly held
open, and the band already says no clue separates them. The guideline-level first moves are already
alerted: `young.workup` orders the secondary work-up before 30, `bedside.technique` says the reading
has to be a standardized one, `monitor.home` says home readings guide this at Class 1 Level A, and
`whitecoat` fires when a home mean is entered. That is a good deal of the position paper's own
advice already on the screen.

Four defects fall out of the probe, and none of them is a missing cell.

**D1. `obesity` cannot reach the ISH row.** `obesity` (BMI 30 or more, grade E, cut-offs V) shifts
`sdh.metabolic`, `idh.metabolic` and `resistant.metabolic` and never `ish.metabolic`; and
`ish.metabolic` is "Diabetes-related stiffness" with `openWhen` on recorded diabetes, so it is not
even held open in an obese young person without diabetes. The obese young isolated systolic patient
is exactly the patient MONICA/KORA and Tocci describe, and in that patient the engine's one
recordable ISHY mechanism touches nothing in the row the patient is in.

**D2. `hyperkinetic` fires and says nothing.** The rule (age under 40, heart rate 80 or more, not
pregnant, not hyperthyroid, grade P, cut-offs U) shifts only `idh.neuro`, a primary cell. In a
patient whose pattern is isolated systolic, the row gate correctly declines to carry a primary
archetype off its row, so the shift is discarded in silence and the rule carries no alert. A rule
that fires into a dark row with nothing to say is the same defect as an alert nothing can fire.

**D3. The two cells the engine ranks highest in a 22-year-old are both named for aging.** With a high
sodium intake recorded, a 24-year-old's leading profile reads "Salt-sensitive ISH of aging"; at rest
the joint top cells are that and "Stiff-aorta ISH", whose listed culprit is "Aging of the aorta".
The mechanism in the volume cell is right for a young person and the name is not. This is a naming
defect, not a placement defect.

**D4. The entity is nowhere in the base except as a stripped line.**
`evidence/hypertension/01-measurement/central-bp-pwv.md` section 6 item 2 names spurious ISH of
youth and tags it `[U: primary studies not verified here]`, and
`evidence/hypertension/01-measurement/00-INDEX.md` item 16 repeats that. Everything in section 2
above is now verified, so that U is out of date.

---

## 4. Recommendation and the exact build edits

**The matrix stays as it is. No thirty-first cell, no seventh column, no new input row.**

Three reasons, in the project's own terms. The grid is full at 5 by 6 and
`tests/hypertension.test.ts` asserts 30 cells, so "a new cell" here means a new row or column, which
is the largest change available and the least justified. The haemodynamic signature the primary
literature gives ISHY, a raised stroke volume at a normal resistance, is a state and not an
etiological class, so no column can receive it without the columns ceasing to be classes. And the
one clue that would place a young ISH patient, early large-artery stiffening, has no recordable
input, so a cell built for it would be a bed nothing can raise.

### Edit 1. `obesity` reaches `ish.metabolic`, and that cell becomes a class cell. Grade E. (Fixes D1.)

- In the `obesity` rule, add `{ "node": "ish.metabolic", "delta": 2, "cause": "obesity" }`. The
  threshold does not move: it stays the carded WHO 30, cut-offs V.
- On `ish.metabolic`, change `openWhen` from `{ "f": "diabetes", "is": true }` to
  `{ "any": [ { "f": "diabetes", "is": true }, { "f": "bmi", "op": ">=", "v": 25 } ] }`, which is
  the same WHO overweight floor `idh.metabolic` and `resistant.metabolic` already use, so the three
  metabolic cells stop disagreeing about when an obesity cell is a possibility.
- Give `ish.metabolic` a `causes` list of two: `{ id: "obesity", label: "Obesity and insulin
  resistance", recordedBy: ["obesity"], src: "V", cards: [the ESH position paper card, the
  MONICA/KORA card, the Tocci card] }` and `{ id: "diabetes", label: "Diabetes", recordedBy:
  ["diabetes"], src: "V", cards: [cell-audit] }`.
- The cell's name is currently "Diabetes-related stiffness", which is one culprit's name on a cell
  that now holds two. A draft is "Metabolic ISH". **The name is the owner's line edit, not mine.**
- The `because` on the obesity shift must say what the evidence is and is not: in two cohorts of
  young adults the isolated systolic patient was the heavier patient, and that is an association
  between a body mass and a pressure pattern, not a demonstration that the fat is driving the
  systolic pressure in this person.

This is the only edit that lights a cell, and it lights it on a recorded fact.

### Edit 2. `hyperkinetic` gets an alert, and no new shift. Grade C. (Fixes D2.)

Add `alert` and `about: []` to the existing rule, leaving `idh.neuro` as its only shift and leaving
`cutoffs: "U"` where it is. The alert says the hyperkinetic reading and its own contradiction: a
fast resting heart rate in a young hypertensive is read by one school as sympathetic overactivity
with a raised stroke volume, and against that stand a thousand-person cohort in which heart rate did
not differ from normotensives and a series in which the amplification phenotype had a slower heart
rate. No cell is lit, because `ish.neuro` is "Supine hypertension", a consensus-defined entity, and
only the rule whose condition is that definition may say its name.

The U tag stays and is a debt worth naming rather than papering over: Present mode strips this rule
whole, so the lecture surface hears nothing about the hyperkinetic young adult. Nothing in section 2
supplies a carded heart rate cut-off for this state, so the tag is honest.

### Edit 3. `ish.vascular` gains a culprit it cannot yet light, declared as such. Grade E for the mechanism, no shift. (Answers the stiffness half of D3.)

Add to `ish.vascular`'s `causes`: `{ id: "early.stiffening", label: "Early large-artery stiffening",
src: "V", cards: [ENIGMA, the Beijing cohort, the ESH position paper] }`, with no `recordedBy` and
no `suspectedBy`, because the engine has no input that records it. Name it in
`tests/pockets.test.ts` among the causes nothing can reach, with the input that would reach it: a
carotid-femoral pulse wave velocity or a non-invasive central systolic pressure. The cell's existing
`teach` already says "Young-adult ISH exists too"; that sentence now has sources behind it.

Do **not** add `openWhen` to `ish.vascular` or `ish.volume` on age. ENIGMA measured a higher aortic
pulse wave velocity in 17 to 27 year olds, so stiffness is not impossible before 60, and nothing has
been tested in a young patient, so nothing is ruled out either. What is wrong in a 22-year-old is the
word "aging" inside two cell names, and names are the owner's.

### Edit 4. One card, absorbed, and the U retired. (Fixes D4.)

Absorb section 2 of this ruling into
`evidence/hypertension/01-measurement/central-bp-pwv.md` as a new numbered section, and rewrite its
section 6 item 2 and `00-INDEX.md` item 16 so neither still says the primary studies are unverified.
Do not create a new card: the ground is already covered and the project's rule is to absorb. Three
caveats travel with the figures and must be written into the card, not left here: Hulsen's female
percentage contradicts its own confidence interval, so only the counts are quoted; MONICA/KORA
states its height hazard ratio one way in its table and another in its text, so neither figure is
quoted as exact; and Yano's pressures were a single casual supine reading.

### Edit 5. One divergence row, because a row that opens at 130 is about to quote cohorts that enrolled at 140.

`pattern.ish` opens the row at systolic 130 or more with diastolic below 80, from the 2025 AHA/ACC
thresholds, and that is right. Every primary study in section 2 defined isolated systolic
hypertension at systolic 140 or more with diastolic below 90: Yano, MONICA/KORA (whose ISHY group
averaged 146 over 82), Tocci and HARVEST. The engine therefore puts a 22-year-old at 132/74 in the
same row as people those cohorts would have counted as high-normal. Add a `divergences` entry,
`topic: "What counts as isolated systolic hypertension"`, `values: { us: "130/80 or higher", eu:
"140/90 or higher" }`, linked to `pattern.ish`, whose note says that the risk evidence for the young
patient was collected at the European pair, so any alert quoting those hazard ratios fires at or
above 140 over 90 or says which definition the figure belongs to. This is the cheapest guard against
the mistake this engine is most likely to make next in this row.

### What is deliberately not built

- No prevalence row. The `prevalence` table holds an entity in a named population, cell by cell, and
  ISHY is the row rather than a cell, so the MONICA/KORA 5.2 percent and Tocci's 144 of 2127 have no
  legal home there. They go in the card and in the `young.workup` neighbourhood, not in the table.
  The table's own shape is the limit, and bending it would be worse than leaving the figures in
  prose.
- No change to how the five ISH cells are held open at rest. That behaviour is correct: in a
  22-year-old at 146/68 with nothing else recorded the engine genuinely does not know which of
  amplification, high stroke volume, early stiffening, white coat or a secondary cause it is
  looking at, and saying so is better teaching than lighting one.

---

## 5. Inputs the engine would need, named plainly

**The one input that would actually open something: a central systolic pressure, or a
carotid-femoral pulse wave velocity.** It is the only thing that splits HARVEST's ISH-low from
ISH-high, which is the only stratification in this literature that changed a prognosis, and it is
the only clue that could light `ish.vascular` before 60. Nothing on the panel reaches it. Age cannot.
BMI cannot. Heart rate cannot. Pulse pressure cannot, and must not be allowed to try: a wide
brachial pulse pressure in a young man is the exact finding that amplification and stiffness both
produce, which is the whole argument.

**This is the genuine tie, and it is the owner's.** On one side the ESH position paper names central
blood pressure as useful for identifying the ISHY patient whose central pressure is normal, which is
an indication in precisely this population, and HARVEST gives its yield. On the other, the 2024 ESC
lists central blood pressure devices among emerging technologies not recommended for routine use
(already carded S), and Sharman 2024 (PMID 38563148, already carded V) showed that change in left
ventricular mass tracked cuff pressure as well as central pressure, so central measurement added
nothing beyond a good cuff for that end point. An input whose guidance says "not routine" in general
and "useful here" in one population is a row this seat will not add on its own authority. It goes to
the ledger with both sides written out.

Three inputs that do **not** earn a row, for the record:

- **Height.** It fails the test twice. MONICA/KORA found men with ISHY no taller than normotensive
  men and women with ISHY shorter than everyone, so the clue does not identify the phenotype; and its
  protective hazard ratio is stated inconsistently inside its own paper. No guideline names height
  as an indication. It would also open no cause the panel cannot reach, since what height is a proxy
  for is amplification, which only a central pressure records.
- **Stroke volume or cardiac index.** There is no column to receive a high-output state, as section
  1 M2 sets out. An input with nowhere to land is a bed nothing can raise, arriving from the other
  direction.
- **Regular endurance training.** The prevalence split that would justify it, 8.8 percent against
  25.7 percent, reaches this base only through a narrative review. If somebody opens the primary
  HARVEST report and it holds, this becomes arguable; today it is secondary-sourced and earns
  nothing.

---

## 6. Genuinely indeterminate, for the owner

1. **Whether the engine ever carries a central pressure or pulse wave velocity input.** Section 5.
   One guideline-level indication in this exact population against one guideline-level "not for
   routine use" and one negative randomised comparison. A real tie.
2. **Three names in the ISH row.** "Salt-sensitive ISH of aging" leads a 24-year-old's differential
   today. "Stiff-aorta ISH" lists "Aging of the aorta" as its culprit while ENIGMA measured raised
   stiffness at 17 to 27. "Diabetes-related stiffness" becomes a class cell under Edit 1 and needs a
   class name. Nothing inherited is canonical and nothing an agent drafts is either, so all three are
   his line edit. "Metabolic ISH" is a draft, offered once.
3. **Whether a hyperkinetic young ISH concept should exist on the map at all.** ENIGMA says the heart
   rate does not differ, Mahmud says it is slower, Palatini says it is raised. Edit 2 keeps it as a
   sentence. If he wants it as a cell, the cell would be `ish.neuro` renamed to its class with supine
   hypertension and the hyperkinetic young adult as two culprits, and this seat does not recommend
   that on grade C evidence that contradicts itself about its own defining sign.
4. **Whether the age floor of 18 on the slider should reach lower.** The newest cohort on this
   question is a childhood one, and childhood ISH is 78.4 percent of childhood hypertension in it.
   The pocket is an adult pocket and the slider starts at 18, which is a reasonable scope decision;
   it is just worth his knowing that the strongest recent "not benign" result sits below the floor.

---

## Sources verified in this pass

All read through PubMed. ESH position paper, Palatini 2018: PMID 29570514,
doi 10.1097/HJH.0000000000001726 (erratum PMID 30234754, doi 10.1097/HJH.0000000000001910).
ENIGMA, McEniery 2005: PMID 15867140, doi 10.1161/01.HYP.0000165310.84801.e0.
Mahmud and Feely 2003: PMID 12620702, doi 10.1016/s0895-7061(02)03255-7.
Hulsen 2006: PMID 16685201, doi 10.1097/01.hjh.0000226191.36558.9c.
Yano 2015: PMID 25634830, doi 10.1016/j.jacc.2014.10.060.
MONICA/KORA 2022: PMID 34650215, doi 10.1038/s41371-021-00619-z, full text PMC9734041.
HARVEST, Saladini 2011: PMID 21659824, doi 10.1097/HJH.0b013e3283481a32.
Tocci 2022: PMID 33589761, doi 10.1038/s41371-021-00493-9.
Beijing Blood Pressure Cohort 2026: PMID 42562870, doi 10.1038/s41440-026-02755-w.
Saladini and Palatini 2017: PMID 28374153, doi 10.1007/s40292-017-0199-y.
Palatini 2022: PMID 34142784, doi 10.23736/S0026-4806.21.07624-2.
Strazzullo 2022: PMID 34586768, doi 10.23736/S0026-4806.21.07740-5.
McEniery pro-side argument 2016: PMID 27324230, doi 10.1161/HYPERTENSIONAHA.116.06547 (no abstract
in PubMed; cited as a position, no figure taken from it).
Barton scoping review 2021: PMID 34127066, doi 10.1186/s40885-021-00169-z.
Bavishi 2016: PMID 27639873, doi 10.1016/j.amjmed.2016.08.032.
Already in the base and used here: Picone 2017 PMID 28750701, Sharman 2024 PMID 38563148,
Ben-Shlomo 2014 PMID 24239664, Mitchell 2010 PMID 20083680.
