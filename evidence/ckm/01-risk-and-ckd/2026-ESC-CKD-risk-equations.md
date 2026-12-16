# ESC 2026 CKD: kidney failure and cardiovascular risk equations, and their thresholds

Source: 2026 ESC/ERA official slide set for the 2026 ESC CKD guideline, slides 10, 17, 20, 21, 22. Underlying guideline: Eur Heart J, 28 August 2026, PMID 42661426, DOI 10.1093/eurheartj/ehag098 [V metadata via PubMed].

Status: review-pending. Read from the owner's PDF, 16 Dec 2026. Clinical content [S] per the folder's tagging rule; see 2026-ESC-CKD-slide-set-provenance.md.

## The two-tier structure
ESC separates population-level basic risk stratification (the KDIGO heat map, relative risk) from individualized precise absolute risk stratification (equations) and gives the second tier its own Class I recommendation: use eGFR and albuminuria to improve the accuracy of individualized kidney failure and cardiovascular risk prediction estimates [S slide 10, Figure 3].

## Kidney failure: KFRE
| Recommendation | Class | Level |
|---|---|---|
| Use a validated Kidney Failure Risk Equation (KFRE) in patients with CKD categories G3 to G5, when assessing an individual's absolute risk for progression to requiring KRT, to allow timely referral for nephrology evaluation and management | I | A |

[S slide 17.] The level A here is on the prediction-model scale (derivation plus two or more external validations), not the therapy scale.

KFRE as tabulated [S slide 10, Figure 3]:
- Outcomes: 2-year and 5-year risk of KRT.
- Covariates: age, sex, eGFR, uACR, for patients with CKD stages G3 to G5.
- Uses: patient counselling; nephrology referral at above 3 to 5 percent 5-year risk; dialysis access planning at above 40 percent 2-year risk.

Those two numbers, 3 to 5 percent at 5 years and 40 percent at 2 years, are the only kidney-outcome action thresholds in the document. They have no counterpart anywhere in the US CKM framework.

## Cardiovascular risk: which score for which patient
| Recommendation | Class | Level |
|---|---|---|
| Where available, risk scores incorporating eGFR and albuminuria are recommended for cardiovascular risk assessment in patients with CKD, to provide an accurate estimate | I | B |
| Patients with severe CKD (eGFR below 30 with any level of albuminuria; eGFR 30 to 44 and uACR 3 to 30 mg/mmol; uACR above 30 mg/mmol with any level of eGFR) are recommended to be considered at relatively very high CVD risk, to optimize implementation of primary prevention strategies | I | B |
| Patients with moderate CKD (eGFR 30 to 44 and uACR below 3 mg/mmol; eGFR 45 to 59 and uACR 3 to 30 mg/mmol) without other major risk factors are recommended to be considered at relatively high CVD risk, to optimize implementation of primary prevention strategies | I | B |
| When accurate estimation of absolute risk is required, use SCORE2 (age below 70) or SCORE2-OP (age 70 or older) with the CKD Add-on in patients who have CKD without type 2 diabetes and without symptomatic ASCVD, to estimate 10-year ASCVD risk | I | B |
| When accurate estimation of absolute risk is required, use SCORE2-Diabetes in patients with both CKD and type 2 diabetes but without symptomatic ASCVD, to estimate 10-year ASCVD risk | I | B |
| When accurate estimation of absolute risk is required, use SMART2 in patients who have CKD and pre-existing atherosclerotic vascular disease, to estimate the risk of recurrent vascular events | I | B |

All [S slides 20 and 21].

Note on the severe CKD definition: as printed, "eGFR 30 to 44 and uACR 3 to 30 mg/mmol" sits in the severe group while "eGFR 30 to 44 and uACR below 3 mg/mmol" sits in the moderate group. That is internally consistent with the KDIGO grid (G3b A2 is very high, G3b A1 is high).

## The full score table, as printed [all S slide 22]
| Risk score | Diabetes status | Age criteria | Outcome |
|---|---|---|---|
| Without pre-existing ASCVD | | | |
| SCORE2 + CKD Add-On | without type 2 diabetes | below 70 years | 10-year risk of ASCVD |
| SCORE2-OP + CKD Add-On | without type 2 diabetes | 70 years or older | 10-year risk of ASCVD |
| SCORE2-Diabetes | with type 2 diabetes | 40 years or older | 10-year risk of ASCVD |
| SCORE2-HF | any diabetes status | 40 years or older | incident HF |
| With pre-existing ASCVD and without HF | | | |
| SMART2 | any diabetes status | 40 years or older | recurrent vascular events |
| SMART2-HF | any diabetes status | 40 years or older | incident HF |
| With pre-existing HFpEF | | | |
| LIFE-Preserved | any diabetes status | 40 years or older | any-year or lifetime risk of HF hospitalization or CV death |

## Covariates, where the deck gives them [S slide 10, Figure 3]
- SCORE2 and SCORE2-OP: age, sex, SBP, total cholesterol, HDL-C, LDL-C, smoking, with the CKD Add-On incorporating eGFR and uACR.
- SCORE2-Diabetes: the same as SCORE2 plus eGFR, HbA1c and age at onset of diabetes, minus LDL-C.
- SCORE2-HF: age, sex, SBP, BMI, antihypertensives, HbA1c, age at onset of diabetes, smoking, eGFR. Outcome 10-year risk of incident HF. Class I.
- Uses given for both CVD and HF equations: patient counselling, and individualized prevention strategies. No numeric action threshold is attached to either on these slides.

## What is missing, and it matters for teaching
- The deck gives numeric action thresholds only for KFRE. For SCORE2 with the CKD Add-On, SCORE2-Diabetes, SCORE2-HF, SMART2 and LIFE-Preserved, the uses are stated as counselling and individualized prevention, with no percentage attached on any slide [S slides 10, 20, 21, 22]. The ESC risk categories that would carry such cut-offs live in the 2021 ESC prevention guideline and the 2026 document's own full text, neither opened here [U].
- Consequence for RAMANI: the ESC pocket cannot currently fire a threshold-based alert on a cardiovascular risk score. The KDIGO categorical statement (severe CKD equals relatively very high CVD risk, moderate CKD equals relatively high CVD risk, both Class I level B) is the only rule from this deck that can move a patient on CV risk, and it is categorical, not numeric. Inventing a percentage to fill that gap is exactly the defect this repo exists to avoid.

## The CKD to CVD association data the deck shows
- Figure 6 plots eGFR and albuminuria against subsequent risk of cardiovascular mortality, HF, atrial fibrillation, MI, stroke and PAD, with hazard ratios on a log scale rising steeply as eGFR falls and as albuminuria category rises from A1 to A3 [S slide 23]. Cohort, participant and event counts printed on the panels: cardiovascular mortality 76 cohorts, 26,022,346 participants, 776,441 events; HF 61 cohorts, 24,603,016 participants, 1,132,443 events; atrial fibrillation 50 cohorts, 22,886,642 participants, 1,068,701 events; MI 64 cohorts, 22,838,356 participants, 451,063 events; stroke 68 cohorts, 24,746,436 participants, 461,785 events; PAD 54 cohorts, 24,830,794 participants, 378,924 events [S slide 23]. The underlying meta-analysis is not named on the slide [U].
- Figure 5 shows risk of kidney replacement therapy by time since an incident cardiovascular event. Heart failure carries by far the highest early hazard ratio, around 40 in the first weeks, falling through the first 3 years toward 1. MI, atrial fibrillation and stroke start between about 2 and 4 and fall toward 1 over the same period [S slide 18, read off the plot; the printed axis is logarithmic from 0.5 to 128]. No numeric table accompanies it, so the values above are read from the curve and should be treated as approximate [U for any specific value].

Teaching point available from Figure 5 without quoting a number: of the four incident cardiovascular diagnoses, it is heart failure, not MI or stroke, that is followed by the steepest early rise in the need for kidney replacement therapy, and the excess decays over roughly 3 years.

## Teaching
- Board pearl: ESC gives CKD its own kidney-outcome equation (KFRE) with two action thresholds, referral above 3 to 5 percent at 5 years and dialysis access planning above 40 percent at 2 years. The US CKM framework has no kidney-outcome equation and says so.
- Board pearl: which CVD score depends on three things, diabetes status, age, and whether ASCVD is already present. SCORE2 plus CKD Add-On for CKD without diabetes and without ASCVD; SCORE2-Diabetes when diabetes is present; SMART2 once ASCVD is established.
- Misconception corrected: "severe CKD means calculate the risk score." It does not. Severe CKD is itself a Class I statement of relatively very high CVD risk; the score is for when an accurate absolute estimate is required.

## Gaps
- No numeric CV risk category cut-offs in the deck [U].
- The source meta-analyses behind Figures 5 and 6 are not named on the slides [U].
- The October 2026 correction to the guideline has not been read [U].

## Illustration spec
Two-panel decision card. Left panel, kidney outcome: a single KFRE bar from 0 to 50 percent with two marks, "3 to 5 percent, 5-year: refer" and "40 percent, 2-year: plan access", each with its own horizon stated on the mark. Right panel, cardiovascular outcome: a three-question branch (type 2 diabetes? ASCVD already? age 70 or over?) ending in the named score, with a grey band under the panel reading "no numeric threshold published on these slides". Caption: "Adapted from the 2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease, Eur Heart J 2026, doi 10.1093/eurheartj/ehag098."

## Sources
- Owner's PDF 2026_official_slides_CKD.pdf, slides 10, 15, 17, 18, 20 to 23, with slide 10 re-rendered at 400 dpi.
- PubMed record 42661426.
