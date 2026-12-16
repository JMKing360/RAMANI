# 01-risk-and-ckd: Index

Folder scope: how predicted risk and expected benefit are used to make treatment decisions in CKM syndrome (US side), and how chronic kidney disease is staged, risk-stratified and treated in cardiovascular patients (European side). Compiled 16 Dec 2026 from two sources, both read in full.

All clinical content in this folder is review-pending. Nothing here is attested.

## Files
| File | One-line takeaway | Main source status |
|---|---|---|
| 2026-Khan-risk-benefit-statement.md | The AHA/ACC companion statement to the 2026 CKM guideline: the stage-to-absolute-risk crosswalk, why stage 3 sits at a 20 percent predicted risk, the subclinical CVD thresholds, and the Writing Group's own NHANES analyses | Mixed: [V] where the statement originates the number, [S] where it carries a guideline or trial |
| 2026-expected-benefit-ARR-NNT.md | The arithmetic that makes risk actionable: ARR equals predicted risk times RRR, NNT equals 1 over ARR, with the three worked cases at 3.0, 7.5 and 20 percent giving ARR 0.6, 1.5 and 4 percent and NNT 167, 67 and 25 | Figure 5 cases [V]; the 20 percent RRR assumption and the supporting trials [S] |
| 2026-Khan-CPR-framework-and-limits.md | Calculate, personalize, reclassify; the Figure 4 bands for all three PREVENT equations; the full Table 2 threshold map with the guideline each threshold belongs to; and the statement's own account of where risk prediction fails | Table 1 and Table 2 contents [S], framework and limits [V] |
| 2026-Khan-risk-enhancers.md | Table 3 side by side: CKM progression enhancers against ASCVD enhancers, which are not the same list, with hs-CRP 2 mg/L on both sides and family history of kidney failure on only one | Tabulation [V], underlying associations [S] |
| 2026-ESC-CKD-slide-set-provenance.md | What the CKD deck is: the official ESC slide set for the 2026 ESC/ERA CKD guideline, adapted from the EHJ text as published 28 Aug 2026, frozen before the 26 Oct 2026 correction; plus the ESC four-tier therapy levels and separate prediction-model levels | Deck facts [V], all clinical content [S] |
| 2026-ESC-CKD-staging-heat-map.md | CKD definition, the six eGFR and three albuminuria categories, all 18 heat map cells, the diagnosis and screening recommendations with class and level, and the seven nephrology referral criteria | All [S] |
| 2026-ESC-CKD-risk-equations.md | KFRE for kidney failure (refer above 3 to 5 percent at 5 years, plan access above 40 percent at 2 years) and the SCORE2 family for cardiovascular risk, with the finding that no numeric CV threshold appears anywhere on the deck | All [S] |
| 2026-ESC-CKD-therapy-thresholds.md | Every eGFR and uACR drug threshold in the deck, with class and level: SGLT2i from 20, finerenone from 25, semaglutide from 25, SBP 120 to 129 above eGFR 30, the HF ladder, the anticoagulation bands, dialysis and contrast | All [S] |
| divergences-ESC-2026-vs-US-2026.md | Where the two 2026 frameworks meet, where they do not, and the one question only ESC answers: kidney failure risk | Inherits tags |

## The three things a lecture would take from this folder
1. Absolute benefit is predicted risk times relative risk reduction. The same drug at the same 20 percent RRR needs 167 treated at a 3 percent risk and 25 at a 20 percent risk. That single table is the reason thresholds exist.
2. The two 2026 frameworks ask different first questions. Europe reads eGFR and uACR and dosing follows. America computes a predicted risk and dosing follows. They converge on the same drugs in the same patients.
3. Only the European document predicts a kidney outcome. KFRE, 3 to 5 percent five-year risk to refer, 40 percent two-year risk to plan access. The US statement names the absence as future work.

## Decisions taken in this folder rather than escalated
- Table 2 of the Khan statement prints the PREVENT-HF threshold as "10-y predicted ASCVD risk using PREVENT-HF is 5 percent or higher". Recorded as a typographical slip in the source. Every other statement of the threshold in that document, and the sibling card drawn from the guideline itself, reads PREVENT-HF 10-year HF risk 5 percent or higher. That is the version carried forward. See 2026-Khan-CPR-framework-and-limits.md.
- A slide deck's numbers are tagged [S] throughout, including the recommendation classes and levels, because the deck is an adaptation of the EHJ text and the EHJ text was not opened. Facts about the deck itself are [V]. See 2026-ESC-CKD-slide-set-provenance.md.
- No numeric cardiovascular risk threshold is written into any ESC-side rule, because none appears on the deck. No alert is declared that this base cannot fire.
- On blood pressure in CKD with eGFR 30 or higher, the ESC 2026 CKD guideline is the newest document addressing that exact population and restates systolic 120 to 129 at Class I level A. The existing divergence with KDIGO 2021 and AHA/ACC 2025, both of which prefer below 120, is already recorded in evidence/hypertension/00-guidelines/ and is unchanged. The new item is the explicit eGFR 30 cut-off below which the ESC target becomes individualized.

## Gaps and unverified items [U]
Highest priority first.
1. The 26 October 2026 correction to the 2026 ESC CKD guideline (Eur Heart J 2026;ehag884, PMID 42927774, DOI 10.1093/eurheartj/ehag884) has not been read. The slide set predates it. Until the correction is read, any threshold in the three ESC cards carries the residual risk of having been corrected. Read this first.
2. The European Heart Journal full text of the ESC CKD guideline has not been opened. Doing so would move most of this folder's ESC content from [S] to [V] and would supply the footnotes the slides omit.
3. Khan supplemental material (Supplemental Tables 1 to 14, Supplemental Figures 1 to 10) not opened. Everything sourced to it is [S]: the 53,002-person IPD analysis, the per-trial risk distributions, the 30-year vignette, the cost and value statements, Supplemental Table 4 risk-category counts.
4. SOUL subgroup hazard ratios (0.82, 0.65 to 1.04 without coronary heart disease; 0.86, 0.76 to 0.98 with) are [U]; the primary result was confirmed against the SOUL report's abstract (PMID 40162642).
5. ESC slide footnotes not reproduced on the slides: the definition of attended standardized office BP measurement, the sources of error in creatinine-based eGFR that trigger cystatin C, the eGFR qualifier on the MRA row for LVEF 40 percent or higher, the choice of antiplatelet agent after stroke, the definition of iron deficiency, and the abbreviated DAPT duration footnotes.
6. Which creatinine-based estimating equation the ESC endorses is not named anywhere on the deck.
7. The source meta-analyses behind the deck's Figure 5 (kidney replacement therapy risk after incident CVD) and Figure 6 (eGFR and albuminuria versus CVD outcomes) are not named on the slides. The Figure 5 hazard ratios are read off a logarithmic plot and should not be quoted as values.
8. No weighting, hazard ratio or reclassification rule is attached to any CKM risk enhancer in Khan Table 3.
9. ESC numeric cardiovascular risk categories (what counts as high or very high by SCORE2 with the CKD Add-On) are not on the deck and would come from the 2021 ESC prevention guideline or the EHJ full text.

## Sources opened
- /mnt/user-data/uploads/76499d1e-khan-et-al-2026-use-of-predicted-risk-and-expected-benefit-to-guide-decision-making-in-cardiovascular-kidney-metabolic.pdf, 24 pages, read in full.
- /mnt/user-data/uploads/c30c3ef4-2026_official_slides_CKD.pdf, 83 slides, read in full, with slides 10 and 15 re-rendered at 400 dpi to read the heat map grid, the risk equation panel and the nephrology referral box.
- PubMed records for citation verification: 42263012 and 42263147 (Khan statement, JACC and Circulation), 42265997 (2026 CKM guideline), 42661426 (2026 ESC CKD guideline), 42927774 (its correction), 40162642 (SOUL), 42086979 (Neuen, multinational validation of PREVENT and SCORE2), 37947085 (PREVENT development).

## Related cards elsewhere in the repo, read but not modified
- evidence/ckm/00-guideline/2026-CKM-staging.md and 2026-CKM-PREVENT.md, written by another agent from the 2026 CKM guideline itself. This folder is the companion layer, not a duplicate: the guideline cards hold the staging table and the threshold recommendations, these cards hold the expected-benefit arithmetic behind them and the European CKD counterpart.
- evidence/hypertension/00-guidelines/ for the BP target divergence already on record.
