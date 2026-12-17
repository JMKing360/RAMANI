# Request register: hypertension

Every instruction and request the owner has made about the hypertension work, in the order it was
made, with where it stands. Written 16 December 2026 so that nothing asked for is lost. Status is
my own account and is to be verified by the panel rather than trusted.

Legend: DONE, verified by a gate or a test. PARTIAL, some of it shipped. OPEN, not started.
RULING, a standing rule rather than a task.

## A. The engine's logic

| # | Request | Status |
|---|---|---|
| A1 | Diastolic may never exceed systolic; the two numbers stay apart; minimum and maximum pulse pressure from science and not guesswork | PARTIAL, corrected by audit. The couple holds at both extremes and is gated. But three of four value-setting paths bypass `applyCouples` (preset, topic, hash), so a future topic pair could produce an illegal couple through a public URL; on the run-stop path the lower value is silently rewritten with nothing said; and the proportional readout exists only in cardiorenal, so this pocket cites a threshold it does not compute. Update 17 Dec 2026: DONE. Every path lays the patient through one function, the load check compares the pair over the defaults, and `tests/couples.test.ts` holds every preset, topic, pair of topics and run stop legal as written, so nothing is silently rewritten. Decided: hypertension computes no proportional pulse pressure, because the threshold was validated at a mean ejection fraction of 18 percent |
| A2 | Proceed with everything doable directly, including the cardiorenal pocket | DONE |
| A3 | Screen the entire logic ground; options that contribute nothing whether selected or not; catch the faults | PARTIAL, corrected by audit. Always-true rules, dead shift targets and unraisable beds verified at zero across both pockets. Dead controls are NOT zero: cardiorenal `orthopnea` is read by nothing. Inert options are more than three: add cardiorenal `lvef` reduced, which behaves identically to not recorded, and `smoking` former. And `sbp_range` is derived, consumed by nothing and printed nowhere, while the rule that should use it fires on any range above zero and calls 2 mmHg wide. Update 17 Dec 2026: orthopnea removed (no rule read it and no card supports wiring it; the owner may want it back with a card), the ejection fraction now has three behaviours, `sbp_range` is read by its rule and printed, the uncarded sodium minus chloride value is gone, and a gate reads every finding and derived value in every pocket. Smoking is left as never, former and current on purpose: that is how the record is kept, and a recorded negative legitimately does nothing |
| A4 | When a comorbidity is selected it must influence the map and the location of cells that apply, and the behaviour of the mosaic | PARTIAL, corrected by audit. Four comorbidities do not move the map, not two: coronary disease and gout are text only, and HFrEF and stroke shift damage only, which by ruling never moves anyone across the map. No finding lights a mosaic factor, though the mosaic does rank pulled profiles by the patient's own cell weight. Update 17 Dec 2026: a recorded comorbidity now marks its cause on a pulled factor, present or suspected, and through the couplings a hormonal or neural patient moves factors no finding touched. Six cells are now mapped to the factor whose own cause already named them (CKD-related resistant hypertension to volume; in cardiorenal the three chloride cells, raised intra-abdominal pressure, over-diuresis and lactate). Still open for the owner: the three metabolic cells, flash pulmonary edema and malignant hypertension belong to no factor, and sleep apnea in a patient who is not resistant lights no neural cell because the matrix has none for it. Later the same day, from two owner reports: a secondary cause named by a fired rule is carried to its own cell when the patient is outside its row, causes in play, damaged beds and detected emergencies are drawn over the map and on the stage, and older combined hypertension and kidney retention in isolated systolic patients no longer leave the map empty. Open for the owner: isolated systolic hypertension before 60 has no cell |
| A5 | On the mosaic, unselected elements are always indirectly moving (volume influences cardiac output); work out the interrelationships, weigh them, reflect them adequately | DONE for hypertension, 17 Dec 2026, review-pending. Nine couplings declared, each with tier, grade, reason and cards, each specific to the cells and entities it is true of, each reached by a named patient in `tests/hypertension.test.ts`. Drawn as a ring in the source factor's colour with a directed line; reasons listed when a factor is pulled. Weights are two ordinal tiers because no coefficient is carded. Not declared for want of a card: angiotensin to sympathetic outflow (contradicted in the base), the stiffness loop (synthesis over two unread reviews), renal nerves to tubular sodium (tagged U). Cardiorenal declares none, with the reason in `tests/pockets.test.ts`: it needs cards for low output driving neurohormonal activation and for neurohormonal drive holding congestion. Owner ruling later the same day: 100 percent is almost always an overstatement, portray as many cells as reasonable and no more than seven, and the same between the mosaic factors. Unevaluated possibilities are now held open at a small weight and close on the result that rules them out; the profile is capped at seven cells; a ring is drawn only where it stands clear of its disc. The open weight is one authoring number for the pocket and wants the owner's eye |
| A6 | That is the depth of logic we need | RULING |
| A7 | Dedicate an agent to catch every fracture of logic in the pearls | DONE. 39 fields straightened, framing only |
| A8 | Get specialized agents to catch oversights and wire in every algorithmic element | DONE and continuing. Four panels have run |
| A9 | Engage the panel on pending items | PARTIAL. Cardiorenal landed; hypertension pending items are below |
| A10 | Empty cells stay empty if they truly have no content they can carry | RULING. Applied to crisis by metabolic, which now says where those emergencies do land |

## B. What the engine must represent

| # | Request | Status |
|---|---|---|
| B1 | Do not lose important elements in pursuit of minimalism; cut and collapse rather than delete | RULING |
| B2 | The mosaic is great | RULING |
| B3 | The map is the key teaching, showing where various patients fit | RULING |
| B4 | Show changes as BP, age, BMI, past history and symptoms are adjusted | DONE |
| B5 | The left panel must align with what medical people know | DONE. Nine clinical sections |
| B6 | Comorbidities are very important | PARTIAL, see A4 |
| B7 | End-organ disease is important | DONE. Four damage beds, scored outside the distribution |
| B8 | Hypertensive heart disease is often not LVH: CKD, retinopathy, reduced strain, diastolic dysfunction | PARTIAL, corrected by audit. True in Explore, false in the mode the room sees: both rules that reach the heart from a normal geometry are tagged U, so Present mode strips them and only an abnormal geometry survives. `tests/damage.test.ts` asserts against the raw pocket and never against `presentable()`, which is why the suite stayed green. Same defect as E26, and this row contradicted it. Update 17 Dec 2026: DONE. Both rules are tagged S, which is what their cards support for the pattern, each reason states what is not shown, and `tests/damage.test.ts` now asserts against `presentable()` |
| B9 | Age, sex, BMI and urine ACR must stand out and be reachable quickly | OPEN. No spine band exists |
| B10 | The left side has sprawled and the interface is cluttered | OPEN |
| B11 | An intentional path to minimalist essential items without cutting out too much | OPEN |
| B12 | Mega nephron with the receptors and the movement of electrolytes, useful for cardiorenal too | OPEN |
| B13 | Hemodynamic foundation, clean and clear, without sprawl | OPEN |
| B14 | The path should carry significant events | DONE. Drug-class arrivals are marked on the timeline |
| B15 | BP technique and standard can drop off | PARTIAL. Technique kept in the engine, not yet off the talk. Assumption stated and not yet ruled on |

## C. Interface and surface

| # | Request | Status |
|---|---|---|
| C1 | The two sides scroll independently | DONE |
| C2 | Each of the three areas can take over the screen | DONE |
| C3 | Pressor substances. Diagnosis seat: one choice of six options by mechanism, with "more than one class" as an option, estrogen and glucocorticoid inside the sodium-retaining class. Causes seat: an input each for estrogen-containing contraceptives and systemic glucocorticoids, because each names one culprit and each explains a result the engine reads, and neither lights Volume | One control and no new row, which is the diagnosis seat's shape. It is a `multi` finding, a new kind in the engine, so two classes are recorded as two classes and not as "more than one". Its six options are the diagnosis seat's four classes with the estrogen contraceptive and the glucocorticoid named apart, which is what the causes seat needed: `drug.estrogen`, `drug.glucocorticoid`, the renin confounder and the cortisol-screen exclusion are all built on it. The sodium-retaining class therefore holds NSAID and licorice only, and the glucocorticoid is filed with the hormonal causes as the causes seat ruled. Dropped from the causes seat's two rules: the `drugs` overlay shift, because the control's own rule already raises that overlay for any option and the fact would have been counted twice |
| C4 | Kidney disease at a preserved eGFR. Causes seat: two findings, urinalysis and kidney imaging, with rules `renal.glomerular` and `renal.cystic`. Diagnosis seat: no such inputs; polycystic disease reached through the family history | NOT BUILT: the two findings and the two rules that read them. Fewest inputs won and no safety alert depends on them. Built from the same ruling without an input: `albuminuria.severe` (alert only), the cause marks, the mosaic no longer marking kidney disease on albuminuria alone, the polycystic cause under Caliber, and every card line. So today a glomerular or cystic cause at a normal eGFR is reached only as suspected, through `fh.pkd` and `autoimmune.glomerular`. OWNER: one row would build the rest. A single `multi` row holding "hematuria on urinalysis" and "polycystic kidneys on imaging" records both results in one row; the rules, weights and wording are in the causes seat's ruling 3 |
| C5 | Found while building. The generic substances alert said "Remove the interfering agent" and the ruled alert for the vasoconstrictor class says "the pressure is treated so the drug can continue": two first steps for one recorded fact | The generic alert now says to deal with the agent and to withdraw it where it can be withdrawn. The diagnosis seat had ruled it unchanged; this is the builder's edit, made under the one-statement rule, and is the owner's to reverse |
| C6 | Several rulings set a shift's `cause` to the id of a culprit inside a cell (withdrawal, cortisol, acromegaly, parenchymal, ras). The schema reads `cause` as an overlay or a cell, and withdraws the shift when that entity is ruled out | Where the culprit has an overlay the overlay id is used (`ppgl`, `renovascular`, `coarctation`); where it has none the field is left off, which changes nothing the engine computes, because a culprit with no overlay cannot be ruled out |
| C7 | Found while building. The ruled reason for caliber to elasticity quotes a systolic range, and a gate refuses any figure in a coupling's reason, because a number there is read as a coefficient | The reason says "a systolic still short of the old threshold for hypertension". The range, 120 to 139, is in the card beside its citation |
| C3 | Sections within each area collapse | DONE |
| C4 | The pocket switcher is a dropdown with one bucket visible | DONE |
| C5 | Clicking a map cell raises a landscape display, pertinent text, no long lines, organised, PMIDs at the foot | DONE. Now also bounded by a character budget so it cannot clip |
| C6 | Colours and contrast: too dark, reads as AI-made | DONE. Three grounds, quiet is default |
| C7 | Both grounds with a toggle | DONE |
| C8 | Text weight optimum so the light surface does not look flimsy | DONE. Measured by CIE L*, paper floor 490 |
| C9 | The central pillar expands to fill the screen | DONE |
| C10 | The cell display is closable and wired in the conventional clinical approach cardiology staff know | DONE |
| C11 | Paper and dark become P and D, the box painted in the active ground, moved to the right corner | DONE |
| C12 | US stays US, Europe becomes EU | DONE |
| C13 | Deterministic hyphenation, no unsanctioned word breaks | DONE. `core/breaks.ts` is the only authority, gated |
| C14 | Crisp, maturely responsive, clean, impeccable | RULING |
| C15 | A URL to interact with | DONE. Artifact plus the single HTML file |
| C16 | Clipped chip screenshots | UNRESOLVED. Could not reproduce at nine widths; awaiting which surface |
| C17 | The phone layout is still a narrower desktop, not a design of its own | OPEN |

## D. Language and evidence

| # | Request | Status |
|---|---|---|
| D1 | The language reads as if written for the public; write for cardiologists | DONE. Recorded as a rule; 23 labels and 39 fields rewritten |
| D2 | A finding label names the thing and stops, as in Nocturnal dipping | DONE |
| D3 | Reading level grade 9 to 12 or higher where needed | DONE |
| D4 | Pearls framed confusingly rather than straightforwardly | DONE |
| D5 | The most recently published guidance that addresses the question wins, every time | RULING. Applied to the out-of-office thresholds |
| D6 | Rule only on what is truly indeterminate; decide the rest and say what was decided | RULING |
| D7 | Judge another AI's review independently | DONE, twice |
| D8 | Find the prior hypertension presentation on Drive or email | DONE. Both decks found and recorded |
| D9 | Finding the strongest way to use the prior matrix and the multiple-diseases concept is extremely important | PARTIAL, corrected by audit in the opposite direction: more is built than I credited. The concept is already the spine of the 10 March route at stops 9, 11 and 17, with `combineTopics` as the mechanism. What is missing is the prior deck's own devices, the wrong-approach panel, the two-patient opening and the three board questions |

## E. Known clinical defects still open

Found by the clinical panel on 15 December, not yet fixed. Numbered as that review numbered them.

| # | Defect | Status |
|---|---|---|
| E5 | Hypertensive encephalopathy and the fundus-defined emergency activate the crisis row but can light no cell, because the crisis row has no brain cell | PARTIAL 17 Dec 2026: a detected encephalopathy is now drawn over the map as a can't-miss item, so the room sees it. The crisis row still has no brain cell, by design: the emergency is defined by the organ, not by a mechanism. The fundus-defined emergency has no can't-miss item of its own yet |
| E13 | `night_fall` subtracts the night mean from the office systolic; dipping is a share of the daytime mean, which the pocket cannot compute | DONE 17 Dec 2026: the derived value is removed, because the pocket holds no daytime mean; the dipping category is the finding |
| E14 | `secondary.aldosteronism` excludes diuretics but not ACE inhibitors or ARBs, so an ARB gives 55 percent renovascular | DONE 17 Dec 2026: a drug that moves a test is declared once on the test (`confoundedBy`), and the rule also excludes an ACE inhibitor, ARB and MRA |
| E15 | `hypok.alkalosis` requires an alkalosis the guideline does not require, so hypokalemia off diuretics with a bicarbonate of 28 raises nothing | DONE 17 Dec 2026: hypokalemia needs no alkalosis; the alkalosis only strengthens |
| E22 | The isolated diastolic row is written for young adults and gated only on the pressure pattern, so a 74-year-old reads as a salt-sensitive young adult | OPEN |
| E23 | A lecture line calls flash pulmonary edema renovascular until shown otherwise, which the cell itself does not claim | OPEN |
| E26 | Present mode strips the hypertensive-heart-disease-without-hypertrophy route, because both its rules are tagged U | DONE 17 Dec 2026, see B8; review-pending |
| E-new | The neurogenic crisis cell was replaced by baroreflex failure; both the owner's decks teach sympathomimetic and withdrawal crisis | OPEN |
| E-new | Refractory hypertension, the resistant prevalence spread, the emergency findings by frequency and the saline suppression washout are all in the delivered deck and absent from the engine | OPEN |

## F. Still awaiting the owner

- Whether the medication panel names drug classes or specific agents.
- Whether technique is deleted from the engine or merely dropped from the talk.
- The cardiorenal map's rows and columns, still my draft.
- The source for the extreme-dipper stroke claim, which is not in the trial the delivered deck cites.
- Attestation of clinical content, which only he can give.


## G. Found by the audit, in no row above

| # | Finding | Status |
|---|---|---|
| G1 | The accumulation beat did not accumulate on the map. At stop 11 the teacher says watch sleep apnea and kidney disease land, and both live in the resistant row, which is gated on the drug count, with the patient on no drugs | FIXED. The engine was right and the stop was wrong: that patient is on treatment, so the stop now says so |
| G2 | Stop 9 loads two topics whose diastolic values both merge as max, so the stiff-artery phenotype contributes nothing to a composite that the script says sits across several boxes | OPEN. The engine has no way to express "lower" in a composite |
| G3 | Matrix-audit fixes CLAUDE.md requires before any cell is shown: fix 4, the volume crisis rename, is not applied and its own rule's alert already disagrees with the cell name; fix 6 is partly applied, with two narrow nicknames kept on broadened cells | OPEN |
| G4 | The verification report and deck corrections both still forbid putting a 2025 numeric PA cut-off on a slide, which the guideline card now carries as verified and the engine says aloud | OPEN. The rule about correcting a number everywhere, in reverse |
| G5 | Colour defects measured in a commit message and never acted on: the accent hex is byte-identical to the volume axis, the stiff-aorta cell retains 2 percent of its chroma, and eight axis pairs separate by chroma alone, which a 4:2:0 encoder discards | OPEN |
| G6 | README promises six tools and three modes; one tool exists and Study mode does not | OPEN |
| G7 | E15 is broader than recorded: both hypokalemia routes to primary aldosteronism require an alkalosis the guideline does not require | DONE 17 Dec 2026 with E15 |
| G8 | The readout labels the night figure "Night fall from day" while computing it from the office systolic, so the label asserts the very thing E13 says is wrong | DONE 17 Dec 2026 with E13; the readout is now declared by the pocket |

## P. Found by the clinical panel on 17 December

Five seats, each reading the engine and the evidence base independently and running the real engine on patients of their own: endocrine and metabolic, renal and cardiorenal, vascular and hemodynamics, therapeutics, diagnostic calibration. About 270 patients probed. SETTLED means the cards and the project rules decide it; OWNER means a genuine tie or a framework decision; NEEDS-CARD means plausible with no card in the base.

| # | Finding | Status |
|---|---|---|
| P1 | A result read without the drug that explains it: renin on an MRA, diuretic, ACE inhibitor, ARB or dihydropyridine ruled primary aldosteronism out and read as renovascular disease; a suppressed renin on a beta blocker kept full weight | DONE 17 Dec. `confoundedBy` on the finding; closures and rule weights inherit it |
| P2 | Hypokalemia needed an alkalosis; three alerts gave three orders for potassium and the screen | DONE 17 Dec. One sentence, from the ES 2025 line in the diagnosis-pathway card |
| P3 | The sleep apnea alert said apnea does not earn an endocrine work-up, against a COR 1 indication. Written by the builder on 17 Dec | DONE 17 Dec |
| P4 | A resistant patient got no instruction to screen for primary aldosteronism | DONE 17 Dec, `resistant.screen` |
| P5 | The fourth-drug line was offered to a patient on an MRA, not taking the drugs, pregnant, or at an eGFR the trial excluded | DONE 17 Dec. Still open: it fires at a controlled office pressure on four drugs and with a controlled home mean |
| P6 | Mosaic: resistance filed under elasticity and stiffness under caliber in two cells; three couplings called obligate against their own cards; obesity cells in no factor; coarctation and an aging aorta unmarkable | DONE 17 Dec |
| P7 | An indication to screen was weighed like a result (hypokalemia alone 49 percent against 53 for a positive screen) | PARTIAL 17 Dec: hypokalemia lowered, indications no longer put an entity in play. Catecholamine crisis at 52 percent on symptoms and a pressure is OWNER |
| P8 | Cardiorenal defaults are read as results: urine sodium 60 fires at rest and lights six cells, weight change 0 fires, CVP 6 prints a perfusion pressure | OPEN, SETTLED. Needs a not-measured state for a number, which is an engine and interface change |
| P9 | Cardiorenal: cold periphery and lactate at 170 over 100 leads with Cardiogenic shock while its alert says the definition is not met; single rules give 100 percent; cells contradict the examination on record; a column lights entities nobody recorded | OPEN, SETTLED |
| P10 | One eGFR fires two rules; CKD is offered as a cause with acute kidney injury on record; albuminuria alone lists hypertensive heart disease as a cause | OPEN, SETTLED |
| P11 | Renovascular: a bruit with flash pulmonary edema leaves the cell at 3 percent; nothing can close it; missing findings are a creatinine rise on RAS blockade, kidney asymmetry, onset after 55, an imaging result | OPEN, SETTLED for the bruit and the imaging finding |
| P12 | `r-hyperkalemia` attaches a hazard ratio to the wrong threshold; `transplant.cni` is graded E on mouse data and prefers a thiazide against KDIGO; `r-resistant` tags 160 mg verified with no card | OPEN, SETTLED |
| P13 | Therapy text beyond its card: pregnancy agents unattributed and a RAS blocker suggested for edema in pregnancy; no lowering rate on three crisis alerts; the CKD target; gout, RALES, AMBER and AB/CD wording; sequential blockade; contrast and NSAID generalised | OPEN, SETTLED. About 150 statements read, about 125 sound |
| P14 | Test me: technique is offered and marked wrong in nearly every patient; two fired can't-miss items are split by file order | OPEN, SETTLED |
| P15 | Calibration: per-cell open weights by carded prevalence tier in place of one flat weight; an entity takes no lane weight; one entity one cell; a ceiling near 90 percent with the remainder unassigned; every open cell names the test that closes it | PARTLY DONE 17 Dec. Open weights now come from the pocket's prevalence table by tier, and no figure is printed, so the ceiling question is retired. Still open: an entity takes no lane weight; one entity one cell; a closing test for every open cell (three have one today). |
| P16 | A controlled patient with a positive screen reads Primary aldosteronism 100 percent, alone, because no row is active | OPEN, SETTLED |
| P17 | Two topics that each set a pressure merge by taking the higher of each, so Older stiff arteries vanishes beside six other topics | OPEN, known as G2. OWNER on how topics should combine |
| P18 | Isolated systolic hypertension before 60 and isolated diastolic after 60 hold age-named cells open | OPEN. Closing them by age is SETTLED at 30 and 60; a cell for young ISH and the cell names are OWNER |
| P19 | The hyperkinetic state is unreachable off the isolated diastolic row, and stripped in Present mode | OPEN, NEEDS-CARD (heart rate threshold) |
| P20 | Mosaic under the owner's ruling: output, elasticity and neural read zero in the untouched patient. Proposed: a standing share for the factors every pressure is made of, and pattern-and-age couplings | OPEN, OWNER, with a carded proposal |
| P21 | Crisis cells and factors: flash pulmonary edema to reactivity or caliber, malignant hypertension to chemical or caliber. Two seats differ | OWNER |
| P22 | Cardiorenal couplings: forward flow to neurohormonal, neurohormonal to tubular, venous pressure to tubular | NEEDS-CARD, PMIDs 7909822, 1840232, 28711449 |
| P23 | Unreachable entities: Cushing and MACS, adrenal incidentaloma, family history, acromegaly, hyperparathyroidism, Gordon, familial hyperaldosteronism. Unrecordable drugs: glucocorticoids, VEGF inhibitors, ESAs, testosterone, MAO inhibitors, SNRIs, estrogen | OWNER, with the medication panel |
| P24 | Percent display: a share is attribution between cells that are not exclusive and will be read as a probability | OWNER |
| P25 | One card contradicts another: 06-physiology/04-raas-and-hormones line 107 against the diagnosis-pathway table on what an unsuppressed renin on a drug means | OPEN, SETTLED |
| P26 | Owner, 17 Dec: 7 percent distributed everywhere is as good as zero; central weighting by epidemiology in the context of the patient; reasonable depiction of actual ranges, not pedantic accuracy | DONE. `prevalence` table in the pocket, seven rows from existing cards, last matching population wins. Debt: no row for the resistant row's four primary cells, hyperthyroid ISH or supine hypertension; cardiorenal has no table. |
| P27 | Owner, 17 Dec: drop the percentages from the boxes; a box lights when it contributes | DONE. Three lit steps, open with tier, ruled out, dark. Figure quoted once on the cell slide with its denominator. Step and tier floors are drawing conventions and are the owner's to move. |
| P28 | Owner, 17 Dec: widen should not take over the entire screen; an adjacent button collapses the right and left columns; icons, not words | DONE. Rails widen beside the map and fold to a strip; only the map takes the frame. Marks drawn in the file. |
| P29 | State-defined archetypes held open without the state (diabetes-related stiffness with no diabetes, obesity cells at a lean BMI) | DONE with `openWhen`. The BMI classes are the WHO's and are carded (P31); metabolic syndrome hypertension is left open at any BMI. |
| P30 | Owner, 17 Dec: primary aldosteronism has hoarded a whole cell; which other cells are held by one cause when there are other culprits | PARTLY DONE 17 Dec. Combined by Endocrine and Combined by Renal are class cells with named causes; a shift speaks for one culprit and goes with it. Still held by one cause: the two thyroid cells and every crisis cell. Hypercortisolism has a bedside input and no result input; acromegaly and hyperparathyroidism are listed with no input. |
| P31 | Owner, 17 Dec: obesity starts at 30 and overweight at 25; start from the canonical cut-off | DONE. WHO classes carded; the obesity rule is tagged V; open from 25, lit at 30. |
| P32 | Owner, 17 Dec: SBP no lower than 85 and DBP no lower than 50; anything lower needs explicit evaluation | DONE in both pockets, with the sentence at the floor and floors on the five ambulatory sliders. Hypertension stops at 86 because it steps in twos. |
| P33 | Owner, 17 Dec: the two empty kidney cells and the two other vacancies against his own matrix | DONE 17 Dec, review-pending. Debts: the toxic crisis has no can't-miss item and its drug sequence is secondary-sourced; PTSD rests on one cross-sectional cohort; the CRIC paper is read at abstract level; none of the four has a prevalence row. |

## Q. Braunwald 12e harvest (17 Dec 2026)

Five reviewers read chapters 26 and 88 against the engine. Full findings with the primary papers to card: `docs/BRAUNWALD-HARVEST.md`. Verdict of all four systemic seats: the engine's cards are newer and more accurate than the chapter almost everywhere; what the chapter exposes is ways in that the engine lacks and a crisis row organised the wrong way round.

| # | Finding | Status |
|---|---|---|
| Q1 | Night threshold: the 2025 table gives 110 over 65; the rule sat at 120 and said "by both" (two seats) | DONE 17 Dec. Rule at 110, tagged V, ESC 120 over 70 named as the divergence. |
| Q2 | The 591 percent night-systolic figure was struck as "in no card"; it is in two cards tagged V | DONE 17 Dec, diagnosis seat ruling 4. Back in `abpm.htn` and nowhere else, named as a ratio of model-fit statistics with the hazard ratios beside it; the reason no longer says the figure is in no card. The chi-square values behind it are carded S until a person opens Tables 2 and 3. |
| Q3 | Crisis row: emergencies are organised by injured organ, which sets the pace; the cell names the driver. `crisis.enceph` gives a pace before imaging while its own card says scan first. Stroke, hemorrhage and acute coronary syndrome have no can't-miss item | DONE 17 Dec, on the therapeutics seat's rulings 1 and 3. Organ emergencies are band and can't-miss only, never cell causes; `ich`, `ais`, `malignant`, `acs` and `tma` added; driver lists on the volume, neurogenic, renal and toxic crisis cells; the renal cell is Renal hypertensive crisis; every neurological alert puts imaging before a pace. New card `00-guidelines/2026-AHA-ASA-AIS.md`. Review-pending. |
| Q4 | Clonidine withdrawal: two alerts give two first steps; the chapter says give the missed dose. Belongs in Neurogenic, which restores part of the owner's original cell | DONE 17 Dec, ruling 4. `crisis.neuro` is Autonomic crisis again with baroreflex failure and central-agent withdrawal; `crisis.withdrawal` reads the central agent and the adherence already on record and says "Give the missed dose back"; clonidine is out of the toxic cell, its rule and the intoxication label. |
| Q5 | The silent zone: recorded organ injury or intoxication below 180 over 120 fires nothing | DONE 17 Dec, ruling 2. The row and the word stay at above 180 or 120. `neuro.below.severe`, `tma.below.severe` and `toxic.below.severe` fire below it and light no crisis cell; a gate sweeps every presenting complaint across the pressure range. Two complaints fall silent below a systolic of 140 on purpose and are named in the gate: pulmonary edema and ischemic chest pain. |
| Q6 | `resistant.endocrine` and `resistant.renal` have no cause lists though their teaching names the culprits; renovascular disease is a leading finding in resistance | DONE 17 Dec, causes seat rulings 2 and 4c. `resistant.endocrine` lists six culprits (the two drug entries arrive with the substances control) and the thyroid results light it; `resistant.renal` is Renal resistant hypertension, a secondary cause holding parenchymal disease, atherosclerotic stenosis and FMD; `resistant.neuro` holds four culprits. Prevalence rows `renal.all` and `renal.resistant` added and three rows extended; a test holds every count and share against the row's cards. |
| Q7 | Coarctation has no cell: the arm and leg sign shifts nothing | DONE 17 Dec, causes seat ruling 1: both. One rule shifts an overlay drawn over the map, the combined vascular cell (native) and the systolic and resistant vascular cells (repaired), and the row gate chooses. The uncarded 20 mmHg left the alert. Not built, as ruled: a history input for a repaired coarctation with no gradient. |
| Q8 | Three findings that discriminate and are not inputs: adrenal mass, family history, creatinine rise over 30 percent on an ACE inhibitor or ARB | DONE 17 Dec, diagnosis seat rulings 1a to 1e. Three rows IN: adrenal mass (toggle), family history (choice from "not taken", four rules), creatinine rise on a RAS blocker (toggle with its confounders declared on the finding). Hematocrit and onset OUT. With dialysis the panel holds 71 rows, 4 more than before the harvest, and a test holds the count. |
| Q9 | Inputs to convert and not add: focal deficit and ischemic chest pain into the existing symptom toggles; substances by mechanism class; endocrine habitus as one choice with acromegaly | DONE 17 Dec, rulings 2a to 2d and 5. Converted with no row added: neurological features and chest pain to choices, pressor substances to one control by mechanism class that records several at once, endocrine habitus to a choice from "not examined" with acromegaly, and the standing test's negative split by baseline. See the conflicts table for how the substances control differs from the ruling as written. |
| Q10 | Zero-input rules on what is already recorded: hyperkalemia with acidosis at a preserved eGFR; a severe pressure with the fundus not examined; masked hypertension suspected from organ damage at a normal office pressure; exogenous glucocorticoid before a cortisol screen | DONE 17 Dec, rulings 3a to 3c. `hyperk.acidosis` at a potassium above 5.0 and a bicarbonate below 22, the Gordon cohort's own reference limits, now carded from its Table 1; `fundus.ask`; `masked.suspect`, graded P. The glucocorticoid before a cortisol screen is built on the substances control. |
| Q11 | Mosaic: obesity is in no factor's cause list; CKD is missing from Neural; the caliber to neural reason says there is no human evidence from the ischemic kidney and there is (Converse 1992, Johansson 1999); caliber to volume through the renal cell is undeclared | DONE 17 Dec, mechanisms seat rulings 5 and 6. Obesity is a cause under Volume, Neural and Chemical, each on a human weight-loss study, marked from the BMI rule; chronic kidney disease is a cause under Neural, labelled exactly as under the other two; the caliber to neural reason now says where the human evidence comes from; caliber to volume is declared through the renal cell. Converse 1992, Hausberg 2002, Grassi 2011 and Johansson 1999 are carded. |
| Q12 | Couplings on thinner evidence: a transient pressor leaving a salt-retaining kidney (animal data); pressure preceding stiffening in midlife (one cohort of 446) | DONE 17 Dec, rulings 2 and 4. RULED: a coupling never rests on animal evidence. Neural to volume is declared on human data (conditional, P) and the rodent work is in the card as mechanism. The stiffness loop is declared as caliber to elasticity (conditional, E) on the SPRINT ancillary, with five cohorts for the other direction; index item 29 is closed. |
| Q13 | The chapter's Figure 26.8 draws RAAS activation into sympathetic activity; the engine declares no such coupling because its own cohort found none, and Grassi 1998 found no sympathetic activation in secondary hypertension | DONE 17 Dec, ruling 1. Chemical to neural is declared for primary aldosteronism alone, conditional and graded C, because two small cohorts disagree. The angiotensin arrow of Figure 26.8 is not declared for essential hypertension: three human studies, one a randomised crossover, found no effect. In renovascular disease and renal failure the link is real and is drawn by caliber to neural. |
| Q14 | Dialysis: the pressure is volume and dry weight comes first; nothing fires below an eGFR of 15. A high sodium intake defeats the RAS blocker first. Heart failure prevention by class is carded and unwired. Diabetes has no treatment alert | PARTIAL 17 Dec. Dialysis is DONE on ruling 5: one history toggle, rule `dialysis` (volume first, 44-hour or home readings, no CKD target carried across) and `ckd.g5.ask` below an eGFR of 15. Not built, because no ruling of 17 Dec carries a BUILD line for them: sodium intake defeating the RAS blocker, heart failure prevention by class, a diabetes treatment alert. |
| Q15 | The autoregulatory floor is individual, which is the reason for the 25 percent cap and pairs with the 85 over 50 ruling | OPEN, SETTLED as a pearl once carded. |
| Q16 | Pulmonary hypertension: left heart disease is the commonest cause and hypertensive heart disease is named; a wedge of 13 to 15 on a diuretic hides it. A pocket map is proposed, six hemodynamic profiles by five clinical groups | NOT STARTED. No pocket has been asked for. Twelve thresholds need the 2022 ESC/ERS guideline before any card. |
| Q17 | Canonical figures: the owner wants them in slides with attribution | RULE STANDS: redraw and caption "Adapted from". Figure 26.8 is the mosaic's own subject, causes into and out of sympathetic activity, and is drawn by the engine once Q11 and Q13 are settled. |
| Q18 | The chapter itself: at least a dozen of its reference numbers point at the wrong paper, and it is wrong on WNK4 direction, 21-hydroxylase, FMD stenting and the pregnancy drug order | RECORDED. The engine is right against it on each. |

### Conflicts between seats, and how the builder resolved them (17 Dec 2026)

The owner's direction: the diagnosis seat's shape wins and the fewest inputs wins, unless a safety alert cannot fire without the input. Each row is a place where two rulings could not both be built as written.

| # | Conflict | Resolution |
|---|---|---|
| C1 | Acute coronary syndrome. Therapeutics seat: a new toggle `ischemia` with rule `crisis.acs` at a systolic of 140 or more and a can't-miss item. Diagnosis seat: fold ischemic pain into a three-option chest pain control, fire at a severe pressure with no figure, and defer the can't-miss item for want of a card | The diagnosis seat's control, the therapeutics seat's rule and item. `aortic_pain` became `chest_pain` with an ischemic option, so no row was added, and the option carries the therapeutics seat's wording (ischemic pain or new ischemic ECG change). The rule fires from 140, cites ESH 2023 Table 24 for the first-hour target at S and AHA/ACC 2025 Table 27 for the agents, and lights no cell. The deferral was a statement about the base, and the therapeutics seat found the card |
| C2 | Neurological features. Therapeutics seat: relabel the toggle to include a focal deficit, one rule. Diagnosis seat: a three-option choice, a second rule `crisis.stroke` and one can't-miss item `stroke` | The diagnosis seat's choice (no row added). `crisis.enceph` reads the encephalopathic option and `crisis.stroke` the focal one, and both alerts carry the therapeutics seat's sentence word for word, imaging first, so no two alerts give different first steps. The can't-miss items are the therapeutics seat's two, `ich` and `ais`, because their windows differ; the single `stroke` item was not authored. Below 180 over 120 one rule speaks for both options |

