# Notes for whoever builds the CKM pocket

Written 16 Dec 2026 from the 2026 AHA/ACC/ADA/ASN CKM guideline cards in this folder. Nothing in `pockets/` was edited. Read this beside `evidence/ckm/00-guideline/00-INDEX.md`.

## What the pocket has to be able to do
Two separate jobs, and they want different inputs:
1. Stage the patient, 0 through 4, with 4a and 4b apart.
2. Run the kidney and metabolic therapy ladders, which are driven by UACR bands and eGFR floors, not by stage.

A single map cannot do both. Staging is a ladder with one answer; the ladders are per-drug gates that several patients pass at once. Suggest the stage comes out as a derived value and the drug gates come out as overlays, so a patient can be stage 2 and still light four therapy rungs.

## Inputs the engine would need, with units and plausible ranges

### Anthropometry and adiposity (stage 1)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| BMI | kg/m2 | 15 to 60 | 0.5 | Stage 1 at 25 (23 if Asian ancestry). Obesity at 30. Drug gates at 27, 30, 35. MBS thresholds at 30 and 35. |
| Waist circumference | cm | 60 to 160 | 1 | Stage 1 at 88 women / 102 men, or 80 / 90 if Asian ancestry. Also a metabolic syndrome criterion. |
| Asian ancestry | toggle | | | Shifts both BMI and waist cuts. A recorded fact, so it may carry `impossibleWhen` logic cleanly. |
| Sex | choice: female, male | | | The waist cut, the hs-cTn cut and the HDL-C cut are all sex-specific. Already needed by the pregnancy items. |

### Glycemia (stages 1 and 2)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| Fasting plasma glucose | mg/dL | 70 to 300 | 1 | 100 to 125 is stage 1; 126 or higher is T2D, stage 2. 100 or higher is a MetS criterion. |
| HbA1c | percent | 4.5 to 14 | 0.1 | 5.7 to 6.4 is stage 1; 6.5 or higher is T2D. 0.5 to 1 above goal adds metformin; 9 or higher prioritises GLP-1; above 10 refers to endocrinology. |

### Blood pressure (stage 2)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| Office systolic | mmHg | 80 to 220 | 2 | 130 or higher is stage 2. |
| Office diastolic | mmHg | 40 to 130 | 2 | 80 or higher is stage 2. |
| On antihypertensive medication | toggle | | | Counts as hypertension for staging whatever the reading is. This is the one that gets forgotten. |

A `couple` is needed here exactly as `cardiorenal` has one: diastolic below systolic, with the gap set to the step. Do not copy cardiorenal's gap of 5 if the step differs.

### Lipids (stage 2 and MetS)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| Triglycerides | mg/dL | 50 to 1000 | 10 | 150 or higher is a stage 2 criterion and a MetS criterion. 500 or higher is severe. |
| HDL-C | mg/dL | 20 to 100 | 1 | MetS criterion, below 40 men and below 50 women. |
| LDL-C | mg/dL | 30 to 250 | 5 | Only for the goals relayed from the dyslipidemia guideline, below 70 and below 55. Those are not this guideline's own recommendations, so tag carefully. |

### Kidney (stages 2 and 3, and the whole therapy ladder)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| eGFR | mL/min/1.73 m2 | 5 to 120 | 5 | CKD below 60. Kidney failure below 15 (stage 4b). Drug floors at 20, 25 and 30. The range must reach below 15, which the existing cardiorenal slider does not. |
| UACR | mg/g | 0 to 3000 | see note | The single most load-bearing input. Bands at 30, 100, 200 and 300. A linear slider wastes its whole travel above 300; suggest a log scale or explicit band stops at 0, 10, 30, 100, 200, 300, 1000, 3000. |
| Albuminuria persistent for 3 months or more | toggle | | | The CKD definition requires 2 measurements 3 months apart. Without this the engine will call a single abnormal UACR CKD, which the guideline does not. |
| On ACEi or ARB at maximum tolerated dose | toggle | | | Second-rung gates read "despite ACEi/ARB and SGLT2i as tolerated". |
| On SGLT2i | toggle | | | Same. |

### Cardiac (stage 3 and 4)
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| CAC Agatston score | score | 0 to 2000 | see note | 100 or higher is stage 3. 1000 or higher changes the LDL-C goal. Same log problem as UACR. |
| NT-proBNP | pg/mL | 0 to 2000 | 5 | 125 or higher is a pre-HF criterion. |
| hs-cTnT | ng/L | 0 to 100 | 1 | 14 women, 22 men. |
| hs-cTnI | ng/L | 0 to 100 | 1 | 10 women, 12 men. Two troponin assays with four sex-specific cuts is a real risk of a mislabelled finding. Consider one `choice` finding naming the assay. |
| Echocardiographic pre-HF abnormality | toggle or choice | | | Table 16 has eight structural criteria and two filling-pressure criteria. Carrying all ten as sliders is not worth it. One toggle, with the ten listed in the reason text, is honest. |
| Clinical CVD | choice: none, CHD, HF, stroke, PAD, AF | | | Stage 4. More than one can be true, so this may need to be several toggles rather than one choice. |
| LVEF | choice: not recorded, reduced, mildly reduced, preserved | | | The HF recommendations split three ways here, not two. Cardiorenal's two-state LVEF is not enough for CKM. |
| Kidney replacement therapy | toggle | | | Stage 4b, alongside eGFR below 15. |

### Risk
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| Age | years | 18 to 95 | 1 | PREVENT is 30 to 79. The FIB-4 cut changes at 65. T2D drug prioritisation uses 50. |
| PREVENT-CVD 10-year | percent | 0 to 50 | 0.5 | 7.5 prescribes, 20 stages. |
| PREVENT-HF 10-year | percent | 0 to 30 | 0.5 | 5 sends you to a biomarker. |
| PREVENT-ASCVD 10-year | percent | 0 to 40 | 0.5 | 3 to 5 and 5 to 10 bands for CAC. Only add this if the CAC recommendation is taught; three risk sliders on one screen is a lot. |

RAMANI never presents itself as a calculator, so these are entered, not computed. The pocket must not implement PREVENT.

### Liver
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| FIB-4 index | index | 0 to 6 | 0.1 | Cuts at 1.3 (under 65), 2.0 (65 and over) and 2.67. |
| Clinically significant liver fibrosis, stage 2 or higher | toggle | | | Gates the GLP-1 class 1 in MASLD. |

### Context
| Finding | Unit | Range | Step | Why |
|---|---|---|---|---|
| Adverse SDOH identified on a validated tool | toggle | | | There is no score anywhere in this guideline. A slider here would invent a threshold, which is the thing this project exists to avoid. Toggle only. |
| OSA diagnosed | toggle | | | Risk enhancer and a COR 1 treatment overlay. |
| Prior adverse pregnancy outcome | toggle | | | Risk enhancer, and the postpartum screening recommendation. Needs `impossibleWhen` on male sex, the same pattern `tests/impossible.test.ts` already holds. |
| Prior gestational diabetes | toggle | | | Same, and drives the postpartum OGTT recommendation. |

## What the existing cardiorenal pocket already has
Read from `pockets/cardiorenal/pocket.json` on 16 Dec 2026, not edited.

Directly reusable, same quantity, same clinical meaning:
- `egfr`, baseline eGFR, mL/min/1.73 m2, 10 to 120 in steps of 5. The quantity matches. The floor of 10 does not reach kidney failure at below 15 usefully and the label says baseline, which is not the CKM question. CKM needs a current eGFR down to 5.
- `sbp` and `dbp`, mmHg, 60 to 200 and 30 to 120 in steps of 5, with the `bp-apart` couple. Reusable as a pattern. The CKM range should start higher than 60, because CKM staging is an ambulatory question, not a shock question, and a systolic of 60 belongs to cardiorenal's map, not this one.
- `potassium`, mmol/L, 2.5 to 7.5 in steps of 0.1. Needed for the 5.5 band and the finerenone 5.0 limit. Directly reusable.
- `lvef`, choice of not recorded, reduced, preserved. The quantity is right but the CKM recommendations split HFrEF, HFmrEF and HFpEF three ways, so the option list is short by one.
- `nsaid`, NSAID or calcineurin inhibitor toggle. Relevant to the above 30 percent eGFR fall workup.

Present but about a different question, do not reuse:
- `creat_delta`, `urine_na`, `chloride`, `bicarb`, `sodium`, `lactate`, `urine_osm`, `cvp`, `loop_dose`, `weight_delta`, `jvp`, `edema`, `orthopnea`, `cold`, `tense_ascites`, `hct_rise`, `oral_only`, `recent_contrast`, `bladder_residual`. These are the acute decongestion and perfusion inputs. None of them appears in any CKM recommendation read here.

Absent entirely, and every one of them is load-bearing for CKM:
BMI, waist circumference, Asian ancestry, sex, fasting glucose, HbA1c, antihypertensive use, triglycerides, HDL-C, LDL-C, UACR, albuminuria persistence, current ACEi or ARB, current SGLT2i, CAC, NT-proBNP, hs-cTnT, hs-cTnI, echocardiographic pre-HF abnormality, clinical CVD entities, kidney replacement therapy, age, all three PREVENT scores, FIB-4, significant fibrosis, adverse SDOH, OSA, adverse pregnancy outcome, gestational diabetes.

So the overlap is five findings out of roughly thirty-five. CKM is a new pocket, not a variant of cardiorenal, and the two share almost nothing but a pressure pair, a potassium and a filtration rate.

## Warnings for the build
- Two sliders with bands at 30, 100, 200, 300 (UACR) and 100, 1000 (CAC) both span three orders of magnitude. A linear slider puts every clinically interesting cut in the first tenth of its travel. Decide the scale before the ranges, not after.
- Four sex-specific troponin thresholds across two assays is the kind of input that produces a finding labelled for the wrong assay. If the engine cannot name the assay, do not card the troponins as sliders.
- There is no SDOH score in this guideline. Anything numeric on that axis would be invented.
- Table 4 and Table 16 give different biomarker sets for pre-HF, and the guideline does not reconcile them. A rule must name which table it reads.
- The 2a SGLT2i band for UACR 30 to 199 without T2D prints no eGFR floor of its own. Do not let a rule borrow the 20 from the neighbouring class 1 row.
- No eGFR floor is printed anywhere for GLP-1-based therapy. A GLP-1 rung gated on eGFR would be a threshold this base does not hold.
- Four of the seven items in `2026-CKM-other-conditions.md` carry no COR or LOE at all. If any of them becomes a cell or an overlay, it has no grade to show.
- `cantMiss` candidates that are actually detectable from the inputs above: kidney failure not recognised (eGFR below 15 or kidney replacement therapy, so stage 4b not 4a); unrecognised stage 3 by PREVENT-CVD 20 percent or higher with no imaging done; severe hypertriglyceridemia at 500 mg/dL or higher with its pancreatitis risk; potassium above 5.5 on a RAAS drug. Each of those has an input that can fire it. Do not list anything whose detecting input is absent, which is the defect CLAUDE.md records against cardiorenal.
