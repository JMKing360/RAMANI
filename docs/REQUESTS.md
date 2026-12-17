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
| E14 | `secondary.aldosteronism` excludes diuretics but not ACE inhibitors or ARBs, so an ARB gives 55 percent renovascular | OPEN |
| E15 | `hypok.alkalosis` requires an alkalosis the guideline does not require, so hypokalemia off diuretics with a bicarbonate of 28 raises nothing | OPEN |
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
| G7 | E15 is broader than recorded: both hypokalemia routes to primary aldosteronism require an alkalosis the guideline does not require | OPEN |
| G8 | The readout labels the night figure "Night fall from day" while computing it from the office systolic, so the label asserts the very thing E13 says is wrong | DONE 17 Dec 2026 with E13; the readout is now declared by the pocket |
