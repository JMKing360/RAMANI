# Request register: hypertension

Every instruction and request the owner has made about the hypertension work, in the order it was
made, with where it stands. Written 16 December 2026 so that nothing asked for is lost. Status is
my own account and is to be verified by the panel rather than trusted.

Legend: DONE, verified by a gate or a test. PARTIAL, some of it shipped. OPEN, not started.
RULING, a standing rule rather than a task.

## A. The engine's logic

| # | Request | Status |
|---|---|---|
| A1 | Diastolic may never exceed systolic; the two numbers stay apart; minimum and maximum pulse pressure from science and not guesswork | DONE. The `bp-apart` couple, gap is the measurement increment, no mmHg floor or cap, the proportion read out against Stevenson and Perloff |
| A2 | Proceed with everything doable directly, including the cardiorenal pocket | DONE |
| A3 | Screen the entire logic ground; options that contribute nothing whether selected or not; catch the faults | PARTIAL. 28 found, dead controls and always-true rules now at zero. Inert options remain: `gls` borderline, `diastolic` grade 1 and indeterminate, `dipping` extreme dipper |
| A4 | When a comorbidity is selected it must influence the map and the location of cells that apply, and the behaviour of the mosaic | PARTIAL. Most comorbidities move the map. Coronary disease and gout still produce text only. **No comorbidity touches the mosaic at all** |
| A5 | On the mosaic, unselected elements are always indirectly moving (volume influences cardiac output); work out the interrelationships, weigh them, reflect them adequately | OPEN. The axis coupling does not exist. This is the largest open item |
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
| B8 | Hypertensive heart disease is often not LVH: CKD, retinopathy, reduced strain, diastolic dysfunction | DONE. Normal geometry with reduced strain or a grade 2 filling pattern reaches the heart |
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
| D9 | Finding the strongest way to use the prior matrix and the multiple-diseases concept is extremely important | OPEN. Recommendation given, not yet built |

## E. Known clinical defects still open

Found by the clinical panel on 15 December, not yet fixed. Numbered as that review numbered them.

| # | Defect | Status |
|---|---|---|
| E5 | Hypertensive encephalopathy and the fundus-defined emergency activate the crisis row but can light no cell, because the crisis row has no brain cell | OPEN |
| E13 | `night_fall` subtracts the night mean from the office systolic; dipping is a share of the daytime mean, which the pocket cannot compute | OPEN |
| E14 | `secondary.aldosteronism` excludes diuretics but not ACE inhibitors or ARBs, so an ARB gives 55 percent renovascular | OPEN |
| E15 | `hypok.alkalosis` requires an alkalosis the guideline does not require, so hypokalemia off diuretics with a bicarbonate of 28 raises nothing | OPEN |
| E22 | The isolated diastolic row is written for young adults and gated only on the pressure pattern, so a 74-year-old reads as a salt-sensitive young adult | OPEN |
| E23 | A lecture line calls flash pulmonary edema renovascular until shown otherwise, which the cell itself does not claim | OPEN |
| E26 | Present mode strips the hypertensive-heart-disease-without-hypertrophy route, because both its rules are tagged U | OPEN |
| E-new | The neurogenic crisis cell was replaced by baroreflex failure; both the owner's decks teach sympathomimetic and withdrawal crisis | OPEN |
| E-new | Refractory hypertension, the resistant prevalence spread, the emergency findings by frequency and the saline suppression washout are all in the delivered deck and absent from the engine | OPEN |

## F. Still awaiting the owner

- Whether the medication panel names drug classes or specific agents.
- Whether technique is deleted from the engine or merely dropped from the talk.
- The cardiorenal map's rows and columns, still my draft.
- The source for the extreme-dipper stroke claim, which is not in the trial the delivered deck cites.
- Attestation of clinical content, which only he can give.
