# Expected benefit: relative risk reduction, absolute risk reduction and NNT across risk strata

Source: Khan SS, Ndumele CE, Bhave N, et al. Use of Predicted Risk and Expected Benefit to Guide Decision-Making in Cardiovascular-Kidney-Metabolic Syndrome for the Primary Prevention of Cardiovascular Disease. J Am Coll Cardiol 2026;88(5):589-612. PMID 42263012. DOI 10.1016/j.jacc.2026.05.007 [V metadata via PubMed]. Co-published Circulation 2026;154(4):e159-e180, PMID 42263147.

Status: review-pending. Read from the owner's JACC PDF, 16 Dec 2026. This card holds the arithmetic and the worked cases; the parent card is 2026-Khan-risk-benefit-statement.md.

## The separation the statement insists on
- Preventive drug therapies deliver a similar relative risk reduction across the spectrum of baseline absolute risk. The higher the predicted risk, the greater the absolute risk reduction from the same drug [V p597].
- Therefore relative benefit does not select patients. Absolute benefit does, and absolute benefit is proportional to predicted risk [V p593 and p597].
- The statement's own wording, quoted once: "the greater the benefit or absolute risk reduction (ARR) preventive therapies provide" [V p597, quotation under 15 words].

## The arithmetic, as printed
- ARR = absolute risk untreated minus absolute risk treated [V p599].
- Absolute risk treated = absolute risk untreated x (1 - RRR) [V p599].
- NNT = 1 / ARR [V p599].
- NNT here is the absolute benefit over the 10-year time horizon for the selected cardioprotective CKM therapy [V p599].

## The relative risk reductions assumed
- MACE with high-potency newer GLP-1-based therapy (semaglutide): RRR estimated at 20 percent [S p599, citing trials and meta-analyses not opened here].
- MACE with SGLT2 inhibitors across multiple RCTs: average RRR also estimated at 20 percent, with a greater estimated risk reduction for HF hospitalization [S p599].
- Both figures are modelling inputs chosen by the Writing Group, not a pooled estimate it computed. Treat as [S].

## Table: expected benefit by predicted risk (Figure 5, three hypothetical cases)
All three cases assume a 20 percent RRR for MACE with GLP-1-based therapy or an SGLT2 inhibitor, over 10 years, in adults with diabetes [V p600 Figure 5].

| | Case 1 | Case 2 | Case 3 |
|---|---|---|---|
| Age, sex | 40, male | 50, male | 55, female |
| Total cholesterol, mg/dL | 200 | 210 | 210 |
| HDL-C, mg/dL | 60 | 38 | 30 |
| SBP, mm Hg | 120 | 120 | 140 |
| BMI, kg/m2 | 30 | 28 | 30 |
| eGFR, mL/min/1.73 m2 | 140 | 75 | 55 |
| Type 2 diabetes | yes | yes | yes |
| Smoking | no | no | no |
| On antihypertensive drugs | no | no | yes |
| On lipid-lowering drugs | no | no | yes |
| 10-year PREVENT-CVD risk | 3.0 percent | 7.5 percent | 20 percent |
| 10-year ARR | 0.6 percent | 1.5 percent | 4 percent |
| NNT over 10 years | 167 | 67 | 25 |
| Event rate before, after treatment | 3.0, 2.4 percent | 7.5, 6.0 percent | 20, 16 percent |

All cells [V p600 Figure 5].

Internal check run here: 3.0 x 0.20 = 0.6 and 1/0.006 = 167; 7.5 x 0.20 = 1.5 and 1/0.015 = 67; 20 x 0.20 = 4 and 1/0.04 = 25. The printed ARR, NNT and post-treatment event rates are arithmetically consistent with a 20 percent RRR throughout [V, computed from the figure's own numbers].

Teaching consequence: the same drug, the same relative effect, and a sixfold difference in how many patients must be treated. Case 2 sits exactly on the 7.5 percent threshold the 2026 CKM guideline uses to recommend an SGLT2 inhibitor or GLP-1-based therapy in stage 2 or 3 CKM with type 2 diabetes.

## Why the threshold was set at 7.5 percent
- The 7.5 percent decision threshold in the 2026 CKM guideline was chosen from three inputs: RCT data on the distribution of predicted risk, average treatment effect and expected benefit; population-based predicted risk distributions; and the population-level implications of the selected threshold [V p599].
- Previous CVD prevention guidelines have advocated risk-based thresholds that put NNT around 50 to 75 [S p600]. Case 2 above, at NNT 67, falls inside that band.
- No consensus threshold exists for using NNT to define benefit, and cost and availability also bear on the decision [V p600, stated as a limitation of the approach].
- The 7.5 percent PREVENT-CVD cut aligns with the 7.5 percent used in the 2025 high BP guideline for stage 1 hypertension and is conceptually aligned with the 5 percent PREVENT-ASCVD cut in the 2026 dyslipidemia guideline for lipid-lowering therapy [S p600].

## The trial evidence the statement leans on for similar RRR across strata
- Pivotal cardiovascular outcome trials across CKM drug classes enrolled largely high- or very-high-risk populations, which is why they showed high observed ARR [V p601].
- Preplanned subgroup analyses within GLP-1, SGLT2i and nonsteroidal MRA trials demonstrated similar RRRs across demographic and risk factor subgroups, including by presence or absence of CVD, and secondary versus primary prevention [S p601].
- SOUL (oral semaglutide) is the worked example: MACE hazard ratio 0.86 (95 percent CI 0.77 to 0.96). Prespecified subgroup results quoted are hazard ratio 0.82 (0.65 to 1.04) without coronary heart disease and 0.86 (0.76 to 0.98) with coronary heart disease [S p601 for the subgroups].
  - The SOUL primary result was confirmed independently here against the trial report: McGuire DK, Marx N, Mulvagh SL, et al. N Engl J Med 2025;392(20):2001-2012. PMID 40162642. DOI 10.1056/NEJMoa2501006. N 9650; primary outcome 579/4825 (12.0 percent) vs 668/4825 (13.8 percent); hazard ratio 0.86 (0.77 to 0.96), P = 0.006; mean follow-up 47.5 months [V, PubMed abstract of the primary report].
  - The two subgroup hazard ratios are NOT in that abstract and were not confirmed here [U for the subgroup figures].
- An individual-participant-data meta-analysis of 18 large-scale international RCTs applied the PREVENT equations in 53,002 individuals without baseline CVD, from North America (26 percent), Europe (34 percent) and Asia or other regions (40 percent). Mean 10-year predicted risk was 20 percent or higher in the majority of the included CKM therapy trials [S p601].
  - Underlying report identified and confirmed here: Neuen BL, Major RW, Grams ME, et al; CKD Prognosis Consortium. Multinational validation of the PREVENT and SCORE2 cardiovascular risk equations across 6.4 million individuals. Nat Med 2026;32(7):2629-2638. PMID 42086979. DOI 10.1038/s41591-026-04437-z. 44 observational cohorts and 18 randomized trials; 293,737 PREVENT total CVD events among 6,422,714 individuals; mean follow-up 5.1 years [V, PubMed abstract].
  - The 53,002 subset and the per-trial risk distribution are in the statement's supplement, which was not opened here [S].
- Post hoc analyses of CKM therapy trials in diabetes showed consistent treatment effects with and without elevated cardiac biomarkers or LV hypertrophy, which is the argument that the same RRR applied to a higher baseline risk gives a higher ARR [S p601 and p602].

## Combination therapy modelling
- Modelling analyses suggest stepwise additive benefit in diabetes and CKD when CKM therapies are combined [S p602].
- Adding GLP-1-based therapy to background SGLT2i: estimated 43 percent reduction in HF hospitalization, hazard ratio 0.57 (0.47 to 0.70), assuming lifetime use [S p602].
- Adding a nonsteroidal MRA to both GLP-1-based therapy and SGLT2i: estimated 50 percent reduction in HF hospitalization, hazard ratio 0.50 (0.39 to 0.64) [S p602].
- Both are lifetime modelling estimates, not trial results. More RCT data on additive benefit of combinations are needed [V p602].
- Confidence intervals checked here: both lie entirely below 1 and bracket their point estimates. No inversion.

## Teaching
- Board pearl: ARR equals predicted risk times RRR. At a fixed 20 percent RRR, a 3 percent patient needs 167 treated to prevent one event and a 20 percent patient needs 25.
- Board pearl: trials of CKM drugs enrolled high-risk people, so their observed absolute benefit does not transfer unchanged to a low-risk clinic patient. The relative effect does.
- Misconception corrected: "the trial showed a 20 percent reduction, so my patient gets a 20 percent benefit." The 20 percent is relative. What the patient gets is 20 percent of their own risk.
- Misconception corrected: the 7.5 percent threshold is not an efficacy boundary. It is where the implied NNT lands in the range previous prevention guidelines have accepted.

## Illustration spec
Paired bar chart redrawn from Figure 5. Three groups on the x axis (predicted 10-year CVD risk 3.0, 7.5, 20 percent), two bars each (before treatment, after treatment), y axis 0 to 22 percent. Above each pair, the ARR and the NNT as a two-line label. A single footer reading "assumes 20 percent relative risk reduction for MACE with GLP-1-based therapy or SGLT2i, over 10 years." Caption: "Adapted from Khan SS et al., J Am Coll Cardiol 2026;88:589-612."

## Gaps
- The supplemental tables and figures (Supplemental Tables 1 to 14, Supplemental Figures 1 to 10) were not opened. Every number sourced to them is tagged [S].
- The SOUL subgroup hazard ratios remain [U] until the SOUL full text is read.
- Whether the same 20 percent RRR assumption is appropriate for HF outcomes, where the statement itself notes greater SGLT2i effect, is not quantified for the worked cases [U].

## Sources
- Owner's PDF of the JACC version, read in full.
- PubMed records 42263012, 42263147, 40162642, 42086979.
