# Topic card: BPLTTC 2021 individual-participant meta-analyses (baseline BP and CVD status; age and BP strata)
Citations:
1. Blood Pressure Lowering Treatment Trialists' Collaboration (writing lead Rahimi K). Pharmacological blood pressure lowering for primary and secondary prevention of cardiovascular disease across different levels of blood pressure: an individual participant-level data meta-analysis. Lancet 2021;397:1625-1636. PMID: 33933205. DOI: 10.1016/S0140-6736(21)00590-0. PMCID: PMC8102467. Correction Lancet 2021;397:1884 (PMID 34022983) [V].
2. Blood Pressure Lowering Treatment Trialists' Collaboration. Age-stratified and blood-pressure-stratified effects of blood-pressure-lowering pharmacotherapy for the prevention of cardiovascular disease and death: an individual participant-level data meta-analysis. Lancet 2021;398:1053-1064. PMID: 34461040. DOI: 10.1016/S0140-6736(21)01921-8. PMCID: PMC8473559 [V].
Scope note: the assignment said "Lancet 2021 drug class and baseline BP." The two 2021 BPLTTC Lancet papers address baseline BP, CVD status, and age. Drug-class comparisons in this folder come from Ettehad 2016 (see 2016-Ettehad-meta-analysis.md); a separate BPLTTC drug-class IPD paper was not located in this pass [U: search further if needed].
Era / place in the timeline: the strongest evidence that BP lowering works in proportion to the mmHg achieved, independent of starting BP (down to below 120/70) and of prior CVD, and into old age.

## The question
Paper 1: Does BP lowering help at normal or high-normal BP, with or without prior CVD? Paper 2: Does it help in people aged 70 and older, especially when BP is not very high? [V]

## Methods
Paper 1 [V]:
- IPD from 48 RCTs (drug vs placebo, vs other class, or more vs less intensive), at least 1000 person-years per arm; excluded HF-only trials and acute-setting trials.
- Data from 51 studies published 1972 to 2013.
- Strata: prior CVD yes or no; 7 SBP categories from below 120 to 170 or more.
- Primary: major CV event (stroke, MI or IHD, HF death or admission).
Paper 2 [V]:
- IPD from 51 RCTs; excluded participants with prior HF.
- Age strata below 55, 55 to 64, 65 to 74, 75 to 84, 85 or older; SBP strata in 10 mm Hg steps from below 120 to 170 or more; DBP from below 70 to 110 or more.
- One-stage fixed-effects Cox models stratified by trial.

## Population
Paper 1: 344,716 participants; with prior CVD n 157,728 (baseline 146/84); without prior CVD n 186,988 (baseline 157/89). SBP below 130 at baseline: 19.8% of those with CVD, 8.0% of those without. Median follow-up 4.15 years [V].
Paper 2: 358,707 participants; age 21 to 105 (median 65); 85 or older n 4788 (1.3%) [V].

## Results
Paper 1 [V]:
- 42,324 (12.3%) had at least one major CV event.
- No prior CVD: 25.9 vs 31.9 events per 1000 person-years (intervention vs comparator).
- Prior CVD: 36.0 vs 39.7 per 1000 person-years.
- Per 5 mm Hg SBP reduction: HR 0.91 (0.89 to 0.94) without prior CVD; 0.89 (0.86 to 0.92) with prior CVD.
- No reliable heterogeneity by CVD status or by baseline SBP category, including below 120.
Paper 2 [V]:
- Per 5 mm Hg SBP reduction, major CV events HR by age: below 55: 0.82 (0.76 to 0.88); 55 to 64: 0.91 (0.88 to 0.95); 65 to 74: 0.91 (0.88 to 0.95); 75 to 84: 0.91 (0.87 to 0.96); 85 or older: 0.99 (0.87 to 1.12). Adjusted P interaction 0.050.
- Absolute risk reductions larger in older groups (P interaction 0.024).
- No meaningful heterogeneity by baseline BP within any age group, down to below 120/70.
Inference: the 85-or-older estimate is imprecise (n 4788) and includes 1.0; it neither proves nor excludes benefit at that age.

## Considerations and limitations
- Trials ran 1972 to 2013, before SPRINT, STEP, ESPRIT, BPROAD; most measured BP conventionally.
- Frailty not captured; trial participants were selected and fit.
- "5 mm Hg" is the achieved randomized difference, not a target.

## What it changed
- Supports risk-based rather than BP-threshold-based treatment decisions; argued for removing age-related BP thresholds [V, authors' interpretation]. 2024 ESC and 2025 AHA/ACC lean on risk-based initiation [S: see 00-guidelines].

## Teaching
- Board pearl: about 10% fewer major CV events per 5 mm Hg SBP reduction, the same in primary and secondary prevention and across baseline SBP from below 120 to 170 or more.
- Misconception corrected: "If BP is normal there is nothing to gain." Relative benefit is constant; absolute benefit tracks baseline risk.
- Second misconception: "Over 75 the benefit disappears." HR 0.91 at 75 to 84; uncertain only at 85 or older.
- Matrix cells: who-to-treat row across all columns; elderly column [owner's Matrix].

## Illustration spec
1. Age-strata forest plot: five rows (below 55: 0.82; 55 to 64: 0.91; 65 to 74: 0.91; 75 to 84: 0.91; 85 or older: 0.99 with wide CI 0.87 to 1.12, grey). Navy squares sized by n (42,960 / 128,437 / 128,506 / 54,016 / 4788).
2. "Flat relative effect" schematic: x-axis baseline SBP categories (below 120, 120 to 129, ..., 170 or more); y-axis HR per 5 mm Hg; a flat navy band near 0.90. Annotation: "Relative effect constant; absolute benefit rises with risk."

## Sources
- PubMed PMIDs 33933205 and 34461040 (abstracts opened).
