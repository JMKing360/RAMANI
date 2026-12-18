# Braunwald 12e harvest: what five reviewers found the engine was missing

Source: Braunwald's Heart Disease, 12th edition, chapter 26 (Systemic Hypertension, Bakris and Sorrentino) and chapter 88 (Pulmonary Hypertension), supplied by the owner on 17 Dec 2026. A textbook is a secondary source here: every item names the primary paper to card, and nothing below enters a rule until that paper is carded. The chapter predates the 2025 AHA/ACC and 2024 ESC guidelines, so where it differs the newer guidance wins and the chapter is recorded as overtaken. Paraphrase only. The ledger of what is done and what is open is `docs/REQUESTS.md`, section Q. Figures are redrawn and captioned "Adapted from", never copied.


## Mechanisms and hemodynamics

### Mechanisms and hemodynamics seat: Braunwald 12e, chapter 26, against the RAMANI hypertension pocket

Source read in full: Definitions, Epidemiology, Pathophysiology and Factors Involved in Predisposition (PDF p1 to p10, print 471 to 480), with the numbered reference list (PDF p28 to p30). Engine read: `engine-digest.md`, `pockets/hypertension/pocket.json` (mosaic factors, couplings, rules), and the cards under `evidence/hypertension/`, each grepped before anything below was called missing. Where a row says "verified", the abstract of the primary paper was opened on PubMed for this review and the DOI is given; "not chapter-cited" marks a primary paper found while checking a chapter reference, which the chapter itself does not list.

### Verdict

The chapter teaches mechanism as interacting systems (kidney and pressure natriuresis, RAAS, sympathetic nervous system, natriuretic peptides, endothelium, arterial stiffness, immune cells) that converge on renal sodium handling, and at the level of mechanism it supports the mosaic lens: it says an abnormal pressure-sodium relationship is "a fundamental step in the pathogenesis of any type of hypertension", names renovascular disease, aldosteronism, glucocorticoid excess, coarctation and pheochromocytoma in the same sentence, calls primary hypertension polygenic with tiny single-variant effects, and closes its obesity section on several mechanisms acting together. It resists the lens only in how it is organised, since the work-up is still split into primary and secondary sections, and through one of its own primary citations, which found sympathetic activation in essential but not in secondary hypertension. On most of this ground the engine's cards are already ahead of the chapter: tissue sodium, the Kurtz and Morris critique (which the chapter omits, staying wholly with Guyton and Hall), microneurography, baroreflex resetting, GWAS yield, and the subtype literature (Franklin, Julius, Lund-Johansen, McEniery). The chapter has no hemodynamic subtype scheme at all: nothing on isolated systolic hypertension in the young, nothing on the hemodynamics of isolated diastolic hypertension, no output-to-resistance natural history. It is silent on skin sodium and the microbiome, and treats baroreflex resetting only as a label in a figure. What it adds is time and a few sourced links between factors: a transient pressor stimulus leaves a kidney that holds salt after the stimulus has gone, which is the textbook reason a patient moves across the map and a removed cause does not always normalise the pressure. Several chapter sentences do not match the papers they cite (rows 5, 8, 9, 14, 15), so the primary reference, not the chapter, is what should be carded.

### Harvest (ranked by teaching value)

| # | What the chapter says (paraphrase, PDF page) | What the engine has now | Kind | Smallest absorption into an existing cell, cause list, factor, coupling or card | Primary reference to card | Confidence |
|---|---|---|---|---|---|---|
| 1 | Sympathetic overactivity makes the kidney salt-avid by two routes. First, renal vasoconstriction from angiotensin II, catecholamines or ageing produces a preglomerular arteriolopathy and tubular ischemia that fix a salt-sensitive state; rats given phenylephrine for 8 weeks returned to normal pressure when it stopped, then became hypertensive on salt, in proportion to tubulointerstitial injury. Second, adrenergic signalling switches on the thiazide-sensitive cotransporter. PDF p4 (print 474) and p6 to p7 (476 to 477). | No card names acquired renal injury or the arteriolopathy (grep: none). No coupling runs into Volume from Neural: the pocket declares neural to caliber and neural to chemical only. Card `06-physiology/07` gives the alpha-1 tubular effect as [U]. | Missing coupling, missing mechanism | Declare `neural` to `volume`, tier conditional, grade P, `through` `resistant.neuro` and `sdh.neuro`, with a `because` that says the evidence is rat and mouse and that sodium loading itself lowers nerve traffic in humans (card 07, Anderson 1989), so the link is injury and tubule, not salt raising tone. Add one section, "A pressor that leaves", to `06-physiology/01-pressure-natriuresis.md`. This is the mechanism behind a patient changing column over years. | Chapter ref 64: Johnson RJ et al., Hypertension 1999;34:151-159, PMID 10406839, verified, [DOI](https://doi.org/10.1161/01.hyp.34.1.151). Ref 41: Johnson RJ et al., N Engl J Med 2002;346:913-923, PMID 11907292, review, no abstract, must be read in full, [DOI](https://doi.org/10.1056/NEJMra011078). Ref 42: Rodriguez-Iturbe B et al., Am J Kidney Dis 2007;50:655-672. Ref 65: see row 14. | High that the chapter says it. Human relevance is inference: animal work plus reviews. |
| 2 | Sympathetic markers are raised in hypertension complicated by kidney disease (PDF p6, print 476, ref 59, a review), and the dialysis section lists sympathetic activation among mechanisms (PDF p23, print 493). The chapter's ref 61 reports the opposite for 13 patients with renovascular disease or pheochromocytoma: nerve traffic was not raised. | Coupling `caliber` to `neural` through `sdh.renal`, whose `because` states that the human evidence comes from denervation "and not from ischemic kidneys". Neural's cause list has no kidney entry, and the CKD cells project to Volume and Elasticity only. | Contradiction (a statement about the literature), missing cause | Correct the `because`: human evidence from diseased kidneys exists. In dialysis patients with native kidneys muscle sympathetic nerve activity was 58 against 23 bursts per minute in controls and 21 after bilateral nephrectomy; in angiographically studied renovascular hypertension norepinephrine spillover was up 100 percent and nerve traffic 60 percent, higher still with renin and angiotensin II above the median. Record ref 61 beside them as the small negative. Add "Chronic kidney disease, afferent renal signal" to Neural's `causes` with `overlay: ckd` and `recordedBy: ["ckd"]`. No new coupling is needed. | Converse RL et al., N Engl J Med 1992;327:1912-1918, PMID 1454086, verified, not chapter-cited, [DOI](https://doi.org/10.1056/NEJM199212313272704). Johansson M et al., Circulation 1999;99:2537-2542, PMID 10330385, verified, not chapter-cited, [DOI](https://doi.org/10.1161/01.cir.99.19.2537). Chapter ref 61: Grassi G et al., Hypertension 1998;31:68-72, PMID 9449393, verified, [DOI](https://doi.org/10.1161/01.hyp.31.1.68). | High. Both positive papers are small and cross-sectional. |
| 3 | The direction between stiffness and pressure depends on age. In Framingham at a mean age of 60, stiffness predicted incident hypertension and pressure did not predict later stiffness; in adults with a baseline age near 36 the order reversed, pressure preceding stiffening. The chapter concludes that early hypertension is largely independent of large-artery stiffness and that stiffness becomes causal later. PDF p8 (print 478). | Card `06-physiology/06` holds Kaess 2012 only and reads it as stiffness upstream; index item 29 leaves the question open. The stiffness loop is undeclared because the base calls it its own synthesis over two unread reviews. The map has no cell for isolated systolic hypertension before 60 and says so. | Missing coupling evidence, bears on the missing subtype | Card the Bogalusa cohort beside Kaess under "Which comes first" and close index item 29 as age-conditional: 446 adults aged 32 to 51 over 7 years, path from pressure to pulse wave velocity 0.20 against 0.07 the other way. The loop then rests on two primary cohorts instead of two reviews. Use it in the `because` of `stiffness` (why the gate sits near 60) and in the sentence the map prints for isolated systolic hypertension before 60 (not a stiff aorta by default). Whether to declare a coupling into Elasticity is the owner's: see rulings. | Chapter ref 93: Chen W et al., Am J Epidemiol 2016;183:599-608, PMID 26960706, verified, [DOI](https://doi.org/10.1093/aje/kwv274). Ref 92: Kaess 2012, already carded [V]. Ref 90: Mitchell GF, Curr Opin Nephrol Hypertens 2015;24:1-7, review. | High. One cohort of 446 per direction. |
| 4 | The sentence quoted in the verdict carries the lens: an abnormal pressure-sodium relationship is held to be necessary for every sustained hypertension, the maintenance phase of renovascular hypertension, aldosteronism, glucocorticoid excess, coarctation and pheochromocytoma included. PDF p4 (print 474). | Card `06-physiology/01` carries Hall's synthesis for salt-sensitive forms [V as a review claim] and the Kurtz and Morris critique. On the mosaic the only way into Volume is `chemical` to `volume` behind the `pa` and `nonaldo` overlays. The `caliber` to `chemical` coupling already says in words that bilateral stenosis turns volume-dependent, and nothing draws it. PASO is carded: 37 percent complete clinical cure after adrenalectomy. | Lens insight, missing coupling | Declare `caliber` to `volume`, conditional, grade P, `through` `sdh.renal`, on the cards the caliber couplings already cite, so a renal artery patient is lent a volume share as the engine's own text says. Add one line to the teach of the "Secondary" badge: once established, the named cause and the kidney hold the pressure together, which is why PASO's clinical cure rate is what it is. Keep the grade at review level and keep Kurtz and Morris beside it, since the chapter does not mention the critique. | Chapter ref 37: Hall ME, Hall JE, Pathogenesis of hypertension, in Hypertension: A Companion to Braunwald's Heart Disease, 3rd ed, 2018:33-51 (a textbook chapter). Refs 38 and 39: Guyton AC, Hypertension 1992;19(suppl I):I2-I8, PMID 1730451; Science 1991;252:1813-1816 (carded). The citable primary-level synthesis is Hall 2016, already carded. | High that the chapter says it. The claim is a physiological argument, contested. |
| 5 | Sympathetic activity is present from the earliest stage, in normotensive offspring, and is more pronounced in men and in the young. The chapter adds that it rises with severity, citing refs 61 and 62. PDF p6 (print 476). | Card 07 has borderline hypertension (Anderson 1989), established hypertension (Schlaich 2004) and resetting as a concept sourced to Guyton. The `neural` to `caliber` coupling says traffic is raised in established hypertension. `idh.neuro` is named for the young. | Lens insight, number, and a chapter sentence its own citation does not support | Add two papers to card 07 section 2. Ref 62 shows an early peak and not a gradient: 75 impulses per 100 beats in borderline, 76 in stage 1, 57 in stages 2 and 3, 33 in normotension, 52 in white-coat. Ref 61 shows a gradient within essential hypertension (40, 56, 68 bursts per 100 beats from normotension to severe) with baroreflex control of nerve traffic reset to the higher pressure and not weakened, which is the human demonstration of resetting the base lacks. Together they support the neural cells being early and young, and they justify the engine's choice to lend nothing from Chemical to Neural. Note ref 61's conclusion against row 2: it is the best evidence in the chapter against the strong form of the thesis. | Chapter ref 62: Smith PA et al., Am J Hypertens 2004;17:217-222, PMID 15001194, verified, [DOI](https://doi.org/10.1016/j.amjhyper.2003.10.010). Ref 61: Grassi 1998 as in row 2. Ref 63: DeLalio LJ et al., Can J Cardiol 2020;36:712-720, review, for sex and age. | High for the numbers. Groups of 12 to 14. |
| 6 | Obesity hypertension is impaired sodium excretion and endothelial dysfunction driven by sympathetic overactivity, RAAS activation and oxidative stress. Leptin drives sympathetic outflow centrally, visceral fat mass tracks aldosterone secretion, adipocyte products release aldosterone, and natriuretic peptides are low. PDF p8 and p10 (print 478, 480). | The three obesity cells project to Volume and Neural, yet obesity appears in no factor's `causes` list, so the disc lights with nothing under it naming why. The `obesity` rule's `because` names RAAS, and no obesity cell reaches Chemical. Card 07 section 5 already holds leptin, renal compression, nerve traffic and peptides; the adipocyte-aldosterone link is not carded. | Missing mechanism (a cause-list gap) | Add "Obesity" to the `causes` of Neural (leptin-driven outflow, less baroreflex restraint) and Volume (renal compression, RAAS), each `recordedBy: ["obesity"]`, on the cards already in 07. Add one line to card 07: human adipocyte-conditioned medium raised aldosterone secretion 7-fold in adrenocortical cells, independent of the AT1 receptor, in vitro. Whether that earns a cause under Chemical is the owner's: see rulings. | Chapter ref 109: Ehrhart-Bornstein M et al., Proc Natl Acad Sci U S A 2003;100:14211-14216, PMID 14614137, verified, [DOI](https://doi.org/10.1073/pnas.2336140100). Ref 105: Hall 2015, already carded. Ref 108: Schinner S et al., Int J Obes 2007;31:864-870. | High for the gap. The aldosterone link is in vitro plus correlation. |
| 7 | Endothelial dysfunction is better read as a consequence than a cause. The larger prospective study found no independent association between flow-mediated dilation and incident hypertension, and dysfunction is heritable and improvable without a pressure change. PDF p7 to p8 (print 477 to 478). | Card `06-physiology/06` section 5 gives one side only: lower flow-mediated dilation predicted incident hypertension in Framingham Offspring, OR 0.80 per SD. The Reactivity factor lists named agents (calcineurin inhibitors, VEGF inhibitors, erythropoiesis-stimulating agents, cocaine, preeclampsia) and no primary endothelial cause. | Contradiction (one-sided card) | Card MESA beside Framingham and mark the direction contested: 3500 participants, 584 incident cases among 1869 over a median 4.8 years, lowest against highest quartile 1.18 (0.97 to 1.44) after adjustment. Leave the Reactivity cause list as it is and say why in the factor's note: the endothelium is a cause where a named agent injures it, and a consequence in primary hypertension on the present evidence. | Chapter ref 84: Shimbo D et al., Hypertension 2010;55:1210-1216, PMID 20308612, verified, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.109.143123). Ref 83: Quyyumi AA, Patel RS, Hypertension 2010;55:1092-1094. Ref 75: Taddei S et al., J Cardiovasc Pharmacol 1992;20(suppl 12):S193-S195, for normotensive offspring. | High. |
| 8 | Natriuretic peptides defend sodium balance and pressure during a salt load, and obese people, obese hypertensives most of all, have less of them. Gene variants that raise peptide levels go with lower pressure, with small and inconsistent effects, and no study links serial peptide levels to incident hypertension. PDF p7 and p10 (print 477, 480). | Cards 04 and 07 carry the obesity paradox (Wang 2004) and the high levels of resistant hypertension. Every cause on the mosaic is a pressor excess; none is a depressor deficit. | Missing mechanism | Name the deficit once, as a cause under Volume: "Low natriuretic peptides in obesity", grade P, `suspectedBy: ["obesity"]`. Add two lines to card 04 section 5: untreated obese hypertensive men had mid-regional proANP of 49.2 against 69.3 pmol/L in lean normotensive men with renin and angiotensin II not suppressed despite a higher sodium intake; and the peptide-raising allele rs5068 went with lower pressure and an odds ratio for hypertension of 0.85 (0.79 to 0.92). Do not take the chapter's ranking of peptide loci above RAAS loci (ref 43): it overstates that paper. | Chapter ref 110: Asferg CL et al., Hypertension 2013;62:147-153, PMID 23670298, verified, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.111.00791). Ref 71: Newton-Cheh C et al., Nat Genet 2009;41:348-353, PMID 19219041, verified, [DOI](https://doi.org/10.1038/ng.328). | High for the numbers. Cross-sectional and genetic association. |
| 9 | Heart rate marks risk and lowering it with a beta blocker does not answer it: in hypertension trials more heart rate reduction on beta blockers went with more death and events, while a resting rate above 80 predicted mortality even at a controlled pressure in a trial the chapter gives as 10,000 patients. Its advice is to find the cause of the overactivity. PDF p7 (print 477). | `hyperkinetic` uses 80 as a stated teaching convenience and says heart rate was never tested as a drug selector. `bb.no.indication` cites Ettehad. `sympathetic.driver` already says to treat the driver. Neither paper is carded. | Number | Add both to `06-physiology/09-clinical-reasoning-map.md` and to the `because` of `hyperkinetic`, from the primary paper and not the chapter: VALUE, 15,193 treated high-risk patients, cardiac events 1.16 (1.12 to 1.20) per 10 beats per minute and 1.73 (1.46 to 2.04) for the top against the bottom fifth, unchanged by good pressure control. Across 9 trials a lower attained rate on beta blockers correlated with more death, infarction and heart failure. The abstract carries no cut-off of 80, and the cohort is older and high-risk, so it supports heart rate as a marker and says nothing about the young. | Chapter ref 67: Julius S et al., Am J Cardiol 2012;109:685-692, PMID 22169130, verified, [DOI](https://doi.org/10.1016/j.amjcard.2011.10.025). Ref 66: Bangalore S et al., J Am Coll Cardiol 2008;52:1482-1489, PMID 19017516, verified, [DOI](https://doi.org/10.1016/j.jacc.2008.06.048). | High. The chapter's 10,000 and its cut-off of 80 are not in the abstract. |
| 10 | In sodium-sensitive states the steady-state rise in extracellular fluid volume is small, about 3 to 5 percent, and the sustained pressure is carried by systemic vascular resistance. PDF p4 (print 474). | The `volume` to `caliber` coupling (grade C) says this in words; no figure is carded (grep: none). | Number | One line in `06-physiology/05-volume-and-fluids.md` and in the coupling's `because`: a volume cell is not a wet patient, which is also why the `edema` rule asks for another cause. Tag it S until the Guyton paper is opened, since the chapter takes the figure from a textbook chapter. | Chapter ref 37 (textbook) and ref 38: Guyton AC, Hypertension 1992;19(suppl I):I2-I8, PMID 1730451, citation matched only, not read. | Moderate. Primary not opened. |
| 11 | Innate and adaptive immunity take part in the mechanisms above: macrophages in angiotensin, aldosterone and nitric oxide blockade models, T cells that carry the AT1 receptor and are required for angiotensin II hypertension, and agonistic autoantibodies to adrenergic receptors, calcium channels and the AT1 receptor. Suppressing inflammation can lower pressure. PDF p8 (print 478). | Card `06-physiology/01` cites one review naming immune mechanisms [S] and the macrophage work on skin sodium. No immune paper is carded. The `autoimmune` input feeds a glomerular rule only. | Missing mechanism | A short paragraph in card `01` (it already houses the macrophage and skin sodium material), and nothing on the mosaic: mice without lymphocytes had blunted angiotensin II and DOCA-salt hypertension, restored by T cell transfer and prevented by etanercept; the human evidence is 8 patients with stage 1 hypertension given mycophenolate for psoriasis or rheumatoid arthritis, whose pressure fell on treatment, uncontrolled. Immunity is a mediator inside couplings the pocket already draws, not a ninth factor, and no coupling can rest on it. The chapter gives no reference for the autoantibodies. | Chapter ref 97: Guzik TJ et al., J Exp Med 2007;204:2449-2460, PMID 17875676, verified, [DOI](https://doi.org/10.1084/jem.20070657). Ref 99: Herrera J et al., J Am Soc Nephrol 2006;17:S218-S225, PMID 17130265, verified, [DOI](https://doi.org/10.1681/ASN.2006080918). Ref 95: Rodriguez-Iturbe B et al., Am J Hypertens 2014;27:1327-1337, review. | High for content. Clinical use: none yet. |
| 12 | Risk is continuous: each 20 mm Hg of systolic pressure doubles cardiovascular death; lifetime risk of hypertension from age 55 to 65 is above 90 percent; after 60, systolic pressure alone stages almost everyone correctly. PDF p1 (print 471). | None of the three papers is carded (grep: none). The `primary.share` row says the division between archetypes has not been measured, and the owner's ruling that high-resistance hypertension is close to universal has no figure beside it. | Number | Lines in `06-physiology/06` section 2, or the guideline comparison card: no threshold down to 115 over 75, twofold vascular death per 20 systolic or 10 diastolic at ages 40 to 69 and about half as steep at 80 to 89; residual lifetime risk 90 percent at both 55 and 65; systolic alone staged 99 percent correctly above 60 and 95 percent at 60 or below. The lifetime figure is the canonical number behind holding the primary cells open. Divergence to record: all three use 140 over 90 or JNC VI stages, so the proportions are not those of the 2025 thresholds. | Chapter ref 4: Lewington S et al., Lancet 2002;360:1903-1913, PMID 12493255, verified, [DOI](https://doi.org/10.1016/s0140-6736(02)11911-8). Ref 15: Vasan RS et al., JAMA 2002;287:1003-1010, PMID 11866648, verified, [DOI](https://doi.org/10.1001/jama.287.8.1003). Ref 16: Lloyd-Jones DM et al., Hypertension 1999;34:381-385, PMID 10489380, verified, [DOI](https://doi.org/10.1161/01.hyp.34.3.381). | High. |
| 13 | Table 26.1 gives the night threshold as 110 over 65 on the US side and 120 over 70 on the European side. PDF p2 (print 472). The table is from 2017 and 2018. | `nocturnal.htn` fires at a night mean of 120 and its `because` says this is nocturnal hypertension by both the European and the ambulatory thresholds. The engine's own card `00-guidelines/2025-AHA-ACC.md` records that Table 7 keeps 110 over 65 as the night value corresponding to an office 130 over 80. `home.htn` and `abpm.htn` use the US corresponding values. | Divergence to rule on (the newer document, not the chapter's number) | No number is proposed from the chapter. The `because` is inaccurate against the engine's own 2025 card, since 120 is the European threshold and not the US corresponding value, and a night mean of 110 to 119 passes in silence while a home mean of 130 and a 24-hour mean of 125 fire. Either reword the `because` to the standing ruling (ESC 2024 defines nocturnal hypertension because the 2025 document gives a corresponding value and no definition) and add the pair to the `out.of.office` divergence, or move the rule to 110. Owner's ruling. | Engine card `00-guidelines/2025-AHA-ACC.md` (Table 7, e130) and ESC 2024. Chapter refs 5 to 7 are the superseded 2017 and 2018 documents. | High that the inconsistency exists. Which way to resolve it is not mine. |
| 14 | Sympathetic overactivity causes salt sensitivity by lowering the activity of WNK4, which raises sodium uptake through the thiazide-sensitive cotransporter. PDF p6 to p7 (print 476 to 477), Fig. 26.8. | Card `06-physiology/02` states the current model: WNK1 and WNK4 phosphorylate SPAK and OSR1, which activate the cotransporter. On that model less WNK4 would mean less transport. | Contradiction (the chapter carries an older model; the engine's card is right) | Do not align the card to the chapter. Card the direction that replicates, norepinephrine activates the cotransporter, in the `because` of the coupling in row 1, and leave the WNK4 step out: the chapter's source found beta-2 receptor signalling lowering WNK4 transcription in rodents, and a later study found the effect acting through beta-1 receptors in the distal convoluted tubule and OSR1, without SPAK. | Chapter ref 65: Mu S et al., Nat Med 2011;17:573-580, PMID 21499270, verified, two published corrections, [DOI](https://doi.org/10.1038/nm.2337). Terker AS et al., Hypertension 2014;64:178-184, PMID 24799612, verified, not chapter-cited, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.114.03335). | High that the two models conflict. Rodent data on both sides. |
| 15 | Every monogenic hypertension with a known mechanism is a defect of renal sodium handling (PDF p8, print 478). Table 26.3 (PDF p9 to p10) nevertheless lists the phosphodiesterase 3A form with brachydactyly, which is vascular, and gives congenital adrenal hyperplasia as 11-beta-hydroxylase or 21-hydroxylase deficiency. The chapter's ref 87 shows a cullin-3 mutation raising pressure and stiffness through vascular smooth muscle. | `05-secondary-other/topic-monogenic-hypertension.md` opens with "every well-characterized Mendelian hypertension" acting on the distal nephron and lists the PDE3A form as vascular [S] further down, so it carries the same tension; card `06-physiology/02` says "nearly all". The screening grid gives the hypertensive forms as 11-beta and 17-alpha. | Contradiction, in the engine's favour on the enzyme | Change "every" to "nearly all" in the monogenic card's first line and add one line under Gordon syndrome: the cullin-3 deletion expressed only in smooth muscle raised RhoA signalling, pressure and stiffness in mice, so even a single-gene tubular hypertension has a vascular half. Do not take 21-hydroxylase from the table: that deficiency wastes salt, and the hypertensive forms are the two the engine already names (standard endocrinology, stated from knowledge and not from a source in this chapter). The table also runs Geller syndrome and the brachydactyly syndrome into one row. | Chapter ref 87: Agbor LN et al., JCI Insight 2016;1:e91015, PMID 27882355, verified, [DOI](https://doi.org/10.1172/jci.insight.91015). Table 26.3 carries no references; the PDE3A paper has to be found (the engine's card holds it as [S]). | High. |
| 16 | On subtypes the chapter says only this: systolic pressure predicts better than diastolic after 50 (PDF p1); stiffness explains isolated systolic hypertension of ageing (PDF p8); sympathetic activity is greater in the young (PDF p6); pressure precedes stiffening in younger adults (PDF p8); hypothyroid hypertension is mainly diastolic (PDF p17, outside this seat). Its refs 9 and 12 (Franklin 2001 and 1997) sit in the reference list and are used only for general statements. | Rows defined by the 2025 thresholds. No cell for isolated systolic hypertension before 60, which the map states. Isolated diastolic cells named for young adults. Cards already hold Franklin 1997, 2001 and 2005, Julius, Lund-Johansen and McEniery 2005. | Missing subtype (nothing to harvest) | None from this chapter. A cell for isolated systolic hypertension in the young cannot be sourced from Braunwald 12e chapter 26, and the chapter neither supports nor contradicts naming the isolated diastolic row for young adults. The engine's own cards are the better source, and rows 3 and 5 are the only chapter material that bears on the gap. It stays the owner's to rule on. | None new. | High that the chapter is silent. |

### Not worth absorbing

- Angiotensin to sympathetic outflow: the chapter's only support is an unreferenced arrow in Fig. 26.8 (PDF p7). The engine's null result in essential hypertension stands, and the renovascular case (row 2) is already drawn by the two couplings that leave Caliber.
- Skin sodium, baroreflex resetting as a topic, the microbiome: the chapter is silent. Its one microbiota reference (ref 73) is attached to a sentence about nitric oxide. The engine's cards are ahead on the first two.
- Genetics figures (heritability 31 to 68 percent, single variants worth 0.5 to 1 mm Hg, 1 to 2 percent of variance explained, 107 loci, 9.3 mm Hg between risk-score fifths; refs 100 and 101): the engine carries a newer yield (PMID 33219353), so these are older numbers.
- Hydrogen sulfide, the (pro)renin receptor, ACE2 and angiotensin 1 to 7, endothelin: experimental, or already carded. The chapter's reference for endothelin antagonists lowering pressure in humans (ref 80) is a comment on an aliskiren and amlodipine trial; the engine has the trial evidence.
- Uric acid, smoking and dietary sodium as causes of arteriolopathy or stiffness: review-level, and the chapter's own citation for salt and stiffness (ref 86, ELSA-Brasil) reports the association as mediated through pressure, so it cannot carry a coupling from Volume to Elasticity.
- Plasma catecholamines as a consistent marker (PDF p6) and the US surveillance figures for 2011 to 2014: the first is contradicted by primary data the engine already holds (identical plasma norepinephrine with doubled nerve traffic, and no correlation in Converse 1992); the second is superseded and already a recorded divergence.

### For the owner to rule on

1. Row 13: the night threshold. Reword the `because` and record the divergence, or move the rule to the 2025 corresponding value of 110.
2. Row 3: whether an age-conditional coupling into Elasticity (pressure load preceding stiffening before midlife) is worth declaring on one cohort of 446, or whether carding it and using it in the `stiffness` reason is enough. The second is the smaller step.
3. Row 1: whether a coupling may be declared on animal evidence when it is graded P and says so. If not, the mechanism is carded and the coupling waits.
4. Row 6: whether obesity earns a cause under Chemical on in vitro evidence, or stays under Volume and Neural only.
5. Row 5 against row 2: the chapter's ref 61 found no sympathetic activation in secondary hypertension, and a larger study found it in renovascular disease. The thesis that "secondary" excludes nothing is supported for the kidney's share (row 4) and is contested for the neural share, and the engine should say which.


## Diagnosis, measurement and evaluation

### Diagnosis, measurement and evaluation seat: Braunwald 12e chapter 26 against the RAMANI hypertension pocket

Read-only review. Nothing under `/home/claude/ramani` was changed. Source: chapter 26, the sections from "A Diagnostic Approach to Primary Hypertension" through "Renin Profiling" (PDF pages 10 to 14), Tables 26.1, 26.3, 26.4 and 26.5, and the passages the chapter itself points to for when to look for a cause (PDF pages 14 to 19). Engine: `pockets/hypertension/pocket.json` and the cards under `evidence/hypertension/`, each claim below checked by search before it was written.

### Verdict

On measurement the engine is ahead of the chapter almost everywhere: it already holds the 2025 thresholds, the cuff and technique errors, the registry outcomes for white coat and masked patterns, the orthostatic trial data and the nocturnal evidence, and where the chapter's numbers differ (ESC 2018 out-of-office values, resistance defined at 140 over 90, renin cut at 0.65, three readings with the first discarded) the chapter is the older document and loses. What the chapter adds is ways in, and almost no numbers. Its history, examination and routine panel point at causes and emergencies that the engine already names in a cause list, an alert or a spoken line and has no input to record: a focal deficit, ischemic chest pain, an adrenal mass, a family history, a creatinine that jumps on a RAS blocker, a hematocrit, a urinalysis, an acromegalic habitus. There is one threshold question inside the engine's own cards (the night mean), and one contested reading the chapter states one-sidedly (extreme dipping). Of the 18 items, 8 need no input at all, 5 convert an existing input without adding a row, and 5 would add rows (seven rows at the most); of those I would take three (adrenal mass, family history, creatinine rise) and let the rest wait. A caution for whoever cards these: the chapter's reference numbers in this section are unreliable (reference 115 printed for the fundus study is a headache paper, 143 for ambulatory monitoring is an essay on nitrates, 145 for a phone application is a metformin paper, 36 for the orthostatic definition is a resistant hypertension survey), so the "primary" column gives the paper that actually carries the claim, matched in PubMed, beside the number the chapter prints.

### Items, ranked by teaching value

| # | What the chapter says (paraphrase, PDF page) | What the engine has now | Kind | Smallest absorption into an existing input, rule, cause list or card | Primary reference to card | Confidence |
|---|---|---|---|---|---|---|
| 1 | Table 26.1 (p 2) puts the US night mean at 110 over 65 beside the European 120 over 70, in the same set as home 130 over 80 and 24-hour 125 over 75. | `nocturnal.htn` fires at a night systolic of 120, cut-offs tagged S, and its reason says the value holds "by both" thresholds. The engine's own cards carry 110 over 65 as the night equivalent of office 130 over 80 and 120 over 70 as the equivalent of 140 over 90 (`00-guidelines/2025-AHA-ACC` line 55, tagged V, e130 Table 7; `01-measurement/abpm` line 18). The `out.of.office` divergence lists home and 24-hour only. So a night mean of 110 to 119 passes in silence in an engine that pairs home and 24-hour at the 130 over 80 equivalents. | Threshold divergence, inside the engine | No input. Settled by the cards and needing no ruling: correct the `because` (120 is the European definition and the US equivalent of 140 over 90, not both), tag the cut-off from the card, and add the night row to `out.of.office`. For the owner: whether a night mean of 110 to 119 is read out in the alert as high on the US table, or the rule moves to 110 with 120 recorded as the loser. The 2025 document defines high out-of-office pressure by awake and 24-hour values and gives the night only as a corresponding value, which is why this is a real tie. | 2025 AHA/ACC Table 7, already carded V. Chapter prints ref 7: Bakris, Ali, Parati, J Am Coll Cardiol 2019;73:3018, PMID 31196460. | High on the facts |
| 2 | The history section (p 10) cites an emergency department series for the symptoms seen at very high pressures. The source separates them, which the chapter does not: without organ injury, headache 22%, epistaxis 17%, faintness or agitation 10%; with organ injury, chest pain 27%, dyspnea 22%, neurological deficit 21%. The injuries were cerebral infarction 24%, pulmonary edema 23%, encephalopathy 16%, hemorrhage 4.5%. | `neuro_sx` is encephalopathic features only and `aortic_pain` is tearing pain with a pulse deficit. No input records a focal deficit or ischemic chest pain, the two commonest emergency presentations in the cited series. Can't-miss holds six items with neither stroke nor an acute coronary syndrome, which CLAUDE.md lists as an open debt. At 200 over 120 with a hemiparesis only `severe` fires. The acute stroke thresholds are already carded (2025 card lines 156 to 160). | Missing input, folded; missing clue-to-cause | No added row. `neuro_sx` becomes a choice (none, encephalopathic, focal deficit) and `aortic_pain` becomes Chest pain (none, ischemic, tearing with pulse deficit). A focal deficit at a severe pressure says image first and quotes the carded stroke thresholds, so the 25 percent instruction is never the default for an infarct. New can't-miss items are the owner's to rule. Likely overlaps the emergency seat. | Ref 111: Zampaglione et al, Hypertension 1996;27:144, PMID 8591878, [DOI](https://doi.org/10.1161/01.hyp.27.1.144) | High |
| 3 | Renovascular clues (p 18 to 19): an older patient with known atherosclerotic disease, hypertension with renal insufficiency or with episodes of heart failure; fibromuscular dysplasia in a younger woman, or one presenting with carotid disease or stroke; a fall in renal function on an ACE inhibitor or ARB larger than expected (the expected creatinine rise is under 30 percent) points to bilateral stenosis. | The Renal cell's `ras` cause is suspected only by `secondary.aldosteronism` and `exam.bruit`. The `secondary.aldosteronism` alert names "a creatinine that rises on RAS blockade" and flash pulmonary edema as the red flags that earn imaging, and no input can record the first while `crisis.pe` does not mark the cause. The 30 percent figure is stated in `albuminuria` and `monitor.chem` as the expected rise. Card `topic-atherosclerotic-renal-artery-stenosis` lines 15 and 39 hold the clue tagged S. | Missing input; clue the engine words and does not wire | One toggle in Routine labs, "Creatinine rise over 30% after ACEi or ARB", read by one rule: alert to exclude volume depletion and an NSAID and then image for bilateral disease or a stenosed solitary kidney, with `ras` and `fmd` suspected. Add `crisis.pe` to `ras.suspectedBy`, since the crisis cell's own teaching already says bilateral stenosis predisposes. No cell lit: an indication to look is not evidence. | Chapter prints refs 181 (Van der Niepen, Curr Hypertens Rep 2017;19:5, PMID 28150134) and 185 (Dworkin and Cooper, N Engl J Med 2009;361:1972, PMID 19907044), both reviews. The 30 percent threshold traces to Bakris and Weir, Arch Intern Med 2000;160:685, PMID 10724055 (matched by citation, abstract not opened). | High on the gap, medium on the primary |
| 4 | An adrenal mass found incidentally in a hypertensive carries primary aldosteronism in about 1 to 10% (p 14), and with hypertension it is one of four reasons to suspect a pheochromocytoma, beside an exaggerated pressor response to anesthesia, unexplained cardiomyopathy and a familial syndrome (p 16). Imaging never makes the diagnosis, because most adenomas are silent. | No input. The pocket mentions an adrenal mass only in the `pa.who` divergence and one spoken line that recites the screening list. Cards already hold it: 2025 card line 108 (COR 1 for aldosteronism), `topic-pheochromocytoma-paraganglioma` line 15 (metanephrines for every incidentaloma), `topic-hypercortisolism` and `2025-CATALYST`. Cortisol excess can be reached only through `cushingoid`, so mild autonomous cortisol secretion has no way in. | Missing input | One toggle in Targeted tests, "Adrenal mass on imaging". One rule, alert only: aldosterone and renin, plasma metanephrines, 1 mg dexamethasone test. Marks `pa`, `ppgl` and `cortisol` suspected in the Endocrine cell. No new card needed. | Chapter prints refs 154 (Kayser, Br J Gen Pract 2018;68:e114, PMID 29335324, a primary care prevalence study that does not carry the incidentaloma figure), 155 and 159 (textbook chapters) and 161 (Lenders 2014, already carded). Use the cards already in the base. | High |
| 5 | A detailed family history is essential (p 10): hypertension at a young age, and clustering of endocrine disease (pheochromocytoma, MEN, primary aldosteronism) or renal disease (polycystic kidneys). Table 26.3 (p 9 to 10) pairs each heritable cause with its clue. Genetic testing for familial hyperaldosteronism is advised when the diagnosis is made before 20 or there is a family history of aldosteronism or of stroke before 30 (p 15). | No input. `young.workup` fires on age under 30 alone. The `pa.who` divergence and a spoken line name family history as an indication the engine cannot record. Cards hold the content: 2025 card line 108, `04-primary-aldosteronism/familial-and-variants`, `topic-monogenic-hypertension`, `topic-renal-parenchymal-disease` line 16. | Missing input | One choice in the Patient group: "Family history: not taken, none relevant, hypertension or stroke before 40, known heritable cause (aldosteronism, PPGL or MEN, polycystic kidneys)". One rule, alert only (COR 1 indication to screen for aldosteronism), marking `ppgl`, `nonaldo` and `parenchymal` suspected. The neurocutaneous syndromes live in the last option and get no row of their own. | Ref 113: Peixoto, Clin J Am Soc Nephrol 2014;9:2164, PMID 25092599 (matched, abstract not opened) | High |
| 6 | Table 26.3 (p 10): hyperkalemia with metabolic acidosis and normal renal function in a hypertensive is Gordon syndrome, the mirror of the hypokalemic alkalosis of Liddle syndrome and apparent mineralocorticoid excess. | The mirror is half built. `alkalosis.mineralocorticoid` reads low potassium with a high bicarbonate. `hyperkalemia` (5.5 or more) only cautions about an MRA. `transplant.cni` describes the phenotype and needs the transplant toggle. The inputs exist (`k`, `hco3`, `egfr`) and the card states the pearl (`topic-monogenic-hypertension` lines 12 to 15 and 38; `2011-CNI-HTN`). | Missing clue-to-cause, no input | One rule on existing inputs: raised potassium with a low bicarbonate, eGFR 60 or more, off a RAS blocker, an MRA and an NSAID. Alert: sodium chloride cotransporter overactivity, Gordon syndrome or a calcineurin inhibitor, and a thiazide is the matched drug. Small shift to the volume cell, graded P. The bicarbonate cut-off needs a card or the same "teaching convenience" wording the alkalosis rule carries. | Ref 113 as above for the table. Thiazide reversal is already carded V (Boyden 2012 in `topic-monogenic-hypertension`). | High |
| 7 | Measure orthostatic pressure at the first visit, especially in older patients, where a fall is found in 8 to 34%, and in diabetes, kidney disease and Parkinson disease (p 12). Best done after 5 minutes supine, then standing for up to 3 minutes, with heart rate. A seated baseline with 1 minute of standing is acceptable and less sensitive, and then a fall of 15 over 7 is the threshold. | `standing_drop` has three positions (not measured, under 20/10, 20/10 or more) with the baseline posture unstated, is read by one rule and only when positive, and nothing asks for it. The card `orthostatic-hypotension-treated` notes that trials measured seated to standing and under-detect, and holds no sit-to-stand threshold. A seated negative is therefore entered as "under 20/10" and read as a negative supine test. | Measurement trap | No added row. Name the baseline in the label ("Standing fall from supine") and say in the alert that a seated baseline uses 15 over 7 with a sensitivity near 80%. Add a rule that asks for the measurement while it is "not measured", which ESC 2024 already supports at the first visit (card line 4, V). | Shaw et al, J Hypertens 2017;35:1019, PMID 28129252, [DOI](https://doi.org/10.1097/HJH.0000000000001265): 831 people, sit-to-stand systolic fall of 15 or more, sensitivity 80.2%, specificity 88.9%; diastolic 7 or more, 87.2% and 87.2%. The chapter prints refs 121 (Freeman 2011, the 20/10 consensus, PMID 21431947) and 36 (unrelated). Prevalence: ref 118, Shibao et al, J Am Soc Hypertens 2013;7:317, PMID 23721882, [DOI](https://doi.org/10.1016/j.jash.2013.04.006), figure not in the abstract. | High |
| 8 | The basic set for every new patient is renal function, electrolytes, calcium, glucose, hemoglobin, lipids, urinalysis and an ECG (p 13). The history asks about hematuria and flank pain (p 10), and Table 26.3 pairs proteinuria with hematuria and a low eGFR for glomerular disease and multiple cysts for polycystic kidneys. | `bedside.panel` recites CBC, calcium and urinalysis, and Routine labs hold potassium, bicarbonate, eGFR, UACR and thyroid status. Three results the engine tells the fellow to order cannot be entered. Hematocrit: the Viscosity factor lists four causes and only sleep apnea can be suspected, while card `topic-erythrocytosis-viscosity` line 28 advises a hematocrit before a fourth drug. Urinalysis: the `autoimmune.glomerular` alert names hematuria with proteinuria, and parenchymal disease is recorded only by an eGFR under 60. Calcium: primary hyperparathyroidism sits in the Endocrine cell and the Chemical factor with nothing able to mark it. | Missing input | Ranked inside the item, states only and no number. First, hematocrit as a choice (not measured, normal, raised, low): raised marks the erythrocytosis causes suspected, low is anemia for the Output factor. Second, urinalysis (not done, bland, hematuria), marking parenchymal disease suspected above an eGFR of 60. Third, calcium, which I would leave out unless the owner wants hyperparathyroidism reachable. | 2025 AHA/ACC Table 6, carded V. Chapter prints ref 5, the 2017 ACC/AHA guideline. | High on the gap, medium on the value |
| 9 | A fundus examination is recommended, most of all when hypertension has lasted more than 5 to 10 years; acute changes appear within hours to days and chronic ones take years (p 11). In an emergency department study a phone-mounted device found hemorrhages, exudates and papilledema that conventional ophthalmoscopy in inexperienced hands did not, in about half the time. | `retinopathy` has "not examined" and `crisis.retina` fires only on an examined abnormal fundus, so at a severe pressure with the fundus unexamined nothing asks for it. `hhd.absent` leans on a "normal fundus" in its reason. Narrowing and nicking are recorded as damage and carry no dating inference of the kind `hhd.present` gives hypertrophy. | Organ damage; measurement trap | No input. A rule at a severe pressure with the fundus "not examined" that asks for it, as the cardiorenal pocket asks for the neck. One teach line that "normal" by direct ophthalmoscopy in untrained hands is weak evidence of a normal retina. Optionally let chronic change date the exposure as hypertrophy does, graded P. | Muiesan et al, J Hypertens 2017;35:1660, PMID 28306635, [DOI](https://doi.org/10.1097/HJH.0000000000001354): 52 consecutive patients; conventional examination by a student found nothing relevant, the device images showed abnormal findings in 17 and 19 by two readers; 130 against 74 seconds. Printed as refs 114 and 115, and 115 is a different paper. | High |
| 10 | Masked hypertension means out-of-office measurement is needed in people whose office pressure looks normal or controlled (p 12); ambulatory and home pressure track hypertrophy and proteinuria better than office pressure (p 12); echocardiography helps decide treatment at borderline pressures (p 13). | `masked` can fire only once a home mean exists. `hhd.absent` covers the opposite case, a high office pressure with an undamaged heart. No rule reads recorded damage beside an office pressure under threshold with no out-of-office reading, which is the patient the masked rule was written for and cannot yet see. | Measurement trap, no input | One rule on existing inputs: office under 130 over 80, home and 24-hour means not recorded, and any of abnormal LV geometry, UACR 30 or more, or retinal signs. Alert to measure out of office before reassuring. No shift, since damage never moves the map. | Ref 123: Bliziotis, Destounis, Stergiou, J Hypertens 2012;30:1289, PMID 22499289 (matched, not opened). The 2025 wording on who to screen for masked hypertension is tagged U in `white-coat-masked` line 51 and should be opened for this. | Medium |
| 11 | The examination looks for the habitus of cortisol excess, thyroid disease and acromegaly (frontal bossing, enlarged jaw, dental separation, acral enlargement, carpal tunnel) (p 11). Hypertension is common in acromegaly and worsened by sleep apnea; IGF-1 is the screen (p 17). | `cushingoid` is a toggle. Acromegaly is a named cause in the Endocrine cell and the Chemical factor with nothing able to mark it. Cards exist (`topic-acromegaly-rare-endocrine`, `screening-grid`). The card's 20 to 30% from a 2021 review is newer than the chapter's "over 40%" and stands. | Missing input, folded | No added row. `cushingoid` becomes "Endocrine habitus: not examined, none, cushingoid, acromegalic". Acromegalic raises an alert for IGF-1 and a look for sleep apnea and marks the cause suspected. It also gives an examination sign its third position, which CLAUDE.md asks of any sign that carries reassurance. | Ref 163: Melmed et al, Pituitary 2013;16:294, PMID 22903574 (consensus). The card's source is the better one. | Medium |
| 12 | The ECG is specific and insensitive for hypertrophy: about 18% of hypertensives by ECG against about 40% by echocardiography; systolic dysfunction is found in about 4% (p 13). | `bedside.panel` lists an ECG and there is no ECG input, which is right. Nothing says that a normal ECG leaves the geometry unknown, so a fellow can reasonably move `lvh` off "not imaged" on the strength of one. No card on ECG accuracy. | Organ damage, measurement trap | No input. One sentence in `hhd.absent` and the `lvh` teaching: a normal ECG is not normal geometry. Card the systematic review in `09-end-organ-damage`. | Chapter prints ref 146 (Santos and Shah, Curr Hypertens Rep 2014;16:428, PMID 24639061, a review). Primary: Pewsner et al, BMJ 2007;335:711, PMID 17726091, [DOI](https://doi.org/10.1136/bmj.39276.636354.AE): 21 studies, 5608 patients, median negative likelihood ratio 0.85 to 0.91, so a negative ECG moves a 33% pre-test probability to 31%. | High on the source |
| 13 | Tempo matters throughout: the fundus is worth most after 5 to 10 years (p 11), cure after adrenalectomy and success of angioplasty in fibromuscular dysplasia go with a short duration (p 15, p 19), and new-onset severe hypertension is a reason to consider revascularization (p 19). | The engine dates the disease from the heart (`hhd.present`, `hhd.absent`) and has no history input for tempo. Of the 2025 triggers for a secondary work-up carded at line 104 (sudden onset, loss of previous control, onset before 30, damage out of proportion) only age under 30 can fire. | Missing input | One choice in Presentation: "Onset: not established, long-standing and stable, abrupt onset or loss of previous control". One rule: the secondary work-up alert, with `ras` and the drug causes suspected, and adherence asked first. If the owner will not spend a row, drop it; nothing else on the panel can stand in for it. | 2025 AHA/ACC section 3.2.3, carded V e133. Chapter prints ref 185 (Dworkin and Cooper, as in item 3). | Medium |
| 14 | Arm cuffs are preferred, finger cuffs are inaccurate, and wrist cuffs fail mostly on technique but can be accurate and are useful where the arm is very large (p 13). | One option, "cuffless or wrist device", and the alert that fires speaks only of watches under Class 3. The card keeps a validated wrist cuff as the fallback when no arm cuff fits and tags the guideline wording U (`devices-wrist-cuffless-validated` lines 17 to 19). The engine therefore dismisses the one device that answers its own CuffSZ alert for the arm no cuff fits. | Measurement trap, worded differently | No added row. Relabel the option "cuffless wearable or finger device". Put the validated wrist cuff, held at heart level, into `technique.cuff` as the fallback, with the carded 5.2 mmHg difference. Resolve the U on card line 19 from the 2025 text. | Chapter prints ref 144 (Parati and Omboni, Blood Press Monit 2010;15:285, PMID 21084882, a telemonitoring review that is unlikely to carry the claim). The card's own sources are better. | Medium |
| 15 | A night fall of 20% or more went with fewer fatal and nonfatal events than a smaller fall, and no fall at all with the worst outcome (p 12). | The option "extreme dipper, 20% or more" exists and no rule reads it. The card has Ohasama, where extreme dippers did not differ from dippers (`abpm` line 28). The chapter's own reference list holds the meta-analysis that explains the disagreement, and the chapter does not use it. | Clue worded differently; contested | No input. Card the meta-analysis. One alert on the extreme option, no shift and no figure on a slide: the meaning of an extreme fall turned on treatment status, and is taught as a state. | Ref 134: Fagard et al, J Hum Hypertens 2009;23:645, PMID 19225527, [DOI](https://doi.org/10.1038/jhh.2009.9) (3468 patients, lower mortality in extreme dippers). Ref 131: Salles et al, Hypertension 2016;67:693, PMID 26902495, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.115.06981) (17,312 patients; untreated extreme dippers HR 1.92 for cardiovascular events, treated 0.72 and borderline). | High on the sources |
| 16 | Table 26.5 (p 14) sorts drug-induced hypertension by mechanism: mineralocorticoid or renin-angiotensin activation (glucocorticoids, licorice, azole antifungals, abiraterone, estrogen with progestin), direct vasopressor (alcohol, calcineurin inhibitors, erythropoietin, VEGF pathway drugs), sympathetic (cocaine, amphetamines, decongestants, ephedra, several antidepressants, appetite suppressants, modafinil) and mixed (antiretrovirals, NSAIDs). Hypertension from an oral contraceptive usually resolves weeks to months after stopping (p 17). | One toggle, `substances`, labelled NSAID, decongestant, stimulant, licorice. Estrogen, abiraterone and the azoles appear nowhere in the pocket. CLAUDE.md already records this toggle as a class standing for several members. Card `topic-drug-substance-induced-hypertension` exists. | Missing clue-to-cause, folded | No added row. The toggle becomes a choice by mechanism class, so the mosaic lights Volume, Neural or Reactivity and not all three, and estrogen with progestin joins the sodium-retaining class. Probably also raised by the secondary-causes seat; take whichever version is smaller. | Chapter prints ref 152 (Elliott, J Clin Hypertens 2006;8:731, not matched in PubMed by citation). The NSAID meta-analysis is already carded. | Medium |
| 17 | Headache in hypertensive patients did not track office or ambulatory pressure (p 10). | `complaint.headache` says this, graded C, and is carded only to the 2025 guideline. | Clue the engine has, weakly sourced | No input and no change of wording. Card the primary study in `01-measurement` and cite it from the rule. | Ref 112: Gus et al, Arch Intern Med 2001;161:252, PMID 11176740, [DOI](https://doi.org/10.1001/archinte.161.2.252): 76 patients on ambulatory monitoring, 25 with headache during it; pressure during the headache 139.4 over 85.0 against a 24-hour mean of 137.0 over 83.3, no difference. | High |
| 18 | Renin profiling (p 13 to 14) proposes matching the drug to the renin and removing drugs of the opposite kind, because paradoxical pressure rises are reported when the kind is wrong. | `lowrenin.volume`, `drug.renin.suppressors` and `bb.no.indication` hold the renin logic, and `2009-RTGT` and `2010-PEAR-renin` are carded. No card on pressor responses. The engine's suppressed renin (1 or less) follows the 2025 Endocrine Society definition and stands over the chapter's 0.65. | Missing clue-to-cause, no input | No input. One sentence in the `lowrenin.volume` teaching: a pressure that rises after an ACE inhibitor or beta blocker in a low-renin patient is a mechanism mismatch to consider before calling it nonadherence or resistance. Graded C, because the cohort had no placebo arm and regression and variability are not excluded. | Chapter prints refs 147 and 148 (Laragh; Blumenfeld and Laragh, 1993 and 1998, opinion). Primary: Alderman et al, Am J Hypertens 2010;23:1031, PMID 20725055, [DOI](https://doi.org/10.1038/ajh.2010.114): 945 previously untreated patients on monotherapy; a systolic rise of 10 or more in 11% on a beta blocker or ACE inhibitor against 5% on a diuretic or calcium blocker, and 17% in the lowest renin third. | Medium |

Panel budget if everything were taken: 5 items that add rows (items 3, 4, 5, 8, 13; 7 rows if all three panel results in item 8 were taken, 5 with hematocrit alone), 5 conversions of an existing input with no added row (items 2, 7, 11, 14, 16), 8 with no input at all (items 1, 6, 9, 10, 12, 15, 17, 18). Recommended: the three new rows of items 3, 4 and 5, then hematocrit from item 8 if a fourth is wanted.

### Not worth absorbing

- The chapter's thresholds that the newer guidance has replaced: ESC 2018 out-of-office values, resistance defined at 140 over 90, the 2017 cuff table, three readings with the first discarded, and a plasma renin activity of 0.65 as "suppressed". All lose to cards already tagged V.
- The claim that no trial has shown better control with out-of-office management (refs 136 to 139, the 1997 and 2004 Staessen trials and Verberk 2007). TASMINH2 and TASMINH4 are carded and are newer.
- Short or broken sleep under 6 hours as a cause of paroxysmal pressure and lost dipping (refs 167, 172, 174). Pilot-grade evidence, and `dipping.blunted` already says to read dipping beside sleep quality.
- Coarctation detail (a thigh pressure more than 30 lower, a left arm that reads low when the lesion is proximal to the subclavian, rib notching, bicuspid valve, Turner syndrome). All in `topic-coarctation` already. The only edit worth making is the words "in the right arm" in the `exam.arm.leg` alert.
- White coat and aldosteronism prevalence figures (the 14-study white coat meta-analysis at ref 129, the 40 to 51% white coat effect in resistance, aldosteronism at 2, 8 and 13% by pressure grade). The base holds newer and larger sources: Cohen 2019, the Spanish registry at 38%, Brown 2020.
- Neurocutaneous stigmata, virilization and the Geller phenotype as their own inputs. Too rare for a row; they belong inside the family history option of item 5. The chapter is silent on pseudohypertension, automated office measurement and which arm to prefer, so there is nothing to harvest on those.

### For the owner

1. Item 1: does a night mean of 110 to 119 get a reading, or does the rule move to 110. The card and the divergence fix do not need a ruling.
2. Item 2: whether stroke and an acute coronary syndrome become can't-miss items once a focal deficit and ischemic chest pain can be recorded.
3. How many new rows the left panel may take. My order is adrenal mass, family history, creatinine rise, hematocrit, then onset.
4. Item 6: the cut-offs for the hyperkalemic acidosis rule. Potassium can reuse the carded 5.5; the bicarbonate has no card.

### Found while checking, not from the chapter

- CLAUDE.md and the `abpm.htn` reason both say the figure of 591 percent for night systolic "appears in no card in this base and is not a quantity that can exist". It is in two cards tagged V: `01-measurement/abpm.md` line 47 and `01-measurement/2023-SPANISH-ABPM-REGISTRY.md` line 30, as the relative informativeness of night systolic against clinic systolic for all-cause death in Staplin 2023. One side is wrong and they should be reconciled before either is quoted.
- The article details and DOIs above come from PubMed. Nine abstracts were opened (PMIDs 8591878, 11176740, 28129252, 20725055, 28306635, 19225527, 26902495, 17726091, 23721882); the other PMIDs were matched by citation only and their content was not read.


## Identifiable causes

### Identifiable causes seat: Braunwald 12e chapter 26 against the RAMANI hypertension pocket

Source read in full: chapter 26, Diagnostic Approach for Secondary Hypertension (PDF pages 14 to 20), Table 26.3 Genetic Causes (pages 9 to 10), Table 26.5 Drug-Induced Hypertension (page 14), the history, examination and laboratory paragraphs that name causes (pages 10, 11, 13) and the opening of Resistant Hypertension (page 24). Checked against `pockets/hypertension/pocket.json` and the cards in `evidence/hypertension/04-primary-aldosteronism/` and `05-secondary-other/`. Nothing under `/home/claude/ramani` was changed.

### Verdict

The chapter adds almost no evidence the base lacks: on every cause it covers, the cards are newer, better sourced and in several places more accurate than the chapter (2025 Endocrine Society pathway, PASO, PRESCRIPT, the FMD registry, the monogenic card). What the chapter does expose is a gap between the cards and the pocket. The cards already know these culprits, clues and tests, and the map cannot show them: two resistant-row cells are still written as one entity while their own teaching names several, coarctation has no cell at all, and three findings that separate the culprits inside the class cells (family history, an adrenal incidentaloma, an estrogen-containing contraceptive) are not inputs. Most of the absorptions below are therefore a cause-list entry or one clause in an existing alert that cites a card the base already holds; five need a new card or a new line in one, and three need an input. Where the chapter disagrees with the engine, the engine is right in every case I checked, either because newer guidance addresses the question or because the chapter's own reference does not say what the chapter says. In the fourth column, "card exists" means the evidence is already in the base and only the pocket is silent.

### Items, ranked by teaching value

| # | What the chapter says (paraphrase, PDF page) | What the engine has now | Kind | Smallest absorption | Primary reference to card | Confidence |
|---|---|---|---|---|---|---|
| 1 | Patients who stay resistant carry more identifiable causes than others, and the chapter names sleep apnea, aldosterone excess and renovascular disease first (p. 13). Aldosteronism is put at 17 to 23% of resistant series (p. 14). A catecholamine tumour is said often to look like essential or resistant hypertension (p. 15), and acromegaly is called an unusual cause of resistance (p. 17). | `resistant.endocrine` "Hidden endocrine cause" has no `causes` list, so the digest reads it as a single entity, while its own teach names four culprits. Its prevalence row speaks only of aldosteronism. | Missing culprit (a class cell written as one cause) | Give `resistant.endocrine` a `causes` list reusing the `sdh.endocrine` entries: primary aldosteronism (`recordedBy` `pa.in.resistant`), hypercortisolism (`suspectedBy` `cortisol.screen`), pheochromocytoma or paraganglioma (`suspectedBy` `pheo.screen`), thyroid disease. Extend the `endocrine.resistant` row text with the carded figures: thyroid 0.8% and no pheochromocytoma in 125 (Pedrosa), a positive dexamethasone test in 27.3% [S], which the card treats as a screening flag and not a diagnosis. No new card. | Chapter ref 158, Carey 2018, Hypertension 72:e53. Carded already: Pedrosa 2011, PMID 21968750. | High |
| 2 | Renovascular disease is named among the commonest findings in resistant patients (p. 13), as a common nonendocrine cause of resistance (p. 14), and as a cause of refractory pressure; the chapter's first trigger to look for it is resistance on three drugs with a thiazide (pp. 18 to 19). | `resistant.renal` is single-entity CKD, kind primary. Renal artery stenosis and FMD live only in `sdh.renal`. `exam.bruit` and `secondary.aldosteronism` shift `sdh.renal` alone, so in a resistant patient they arrive "off its row". | Missing culprit | `causes` on `resistant.renal`: CKD (`recordedBy` `ckd`), renal artery stenosis (`suspectedBy` `exam.bruit`, `secondary.aldosteronism`). Give both rules a `resistant.renal` shift beside the `sdh.renal` one. A prevalence row for the cell from the carded series: stenosis 2.4%, parenchymal disease 1.6% of 125 resistant patients. Card exists. | Chapter ref 181, Van der Niepen 2017, Curr Hypertens Rep 19:5; ref 185, Dworkin and Cooper 2009, N Engl J Med 361:1972. Carded already: Pedrosa 2011. | High |
| 3 | Coarctation is to be sought in a younger patient with unexplained, hard-to-treat hypertension, by arm and thigh pressures and femoral pulses (p. 11); it is listed as a cause of resistance (p. 14); after a technically good repair hypertension persists in 25 to 68%, predicted by age at repair, age at follow-up and type of intervention (pp. 19 to 20). | No cell holds it. `exam.arm.leg` has an empty `shift`, so the finding raises an alert and moves nothing. It sits only in the mosaic's caliber factor. The audit (section 2.6) already lists it among entities with no cell. The alert quotes 25 to 44% from three carded series. | Missing culprit | Put coarctation in a Vascular cell's `causes`, `suspectedBy` `exam.arm.leg`, and give that rule a shift to it. Which cell is the owner's (see rulings). Widen the alert and the card to the systematic review: median 32.5%, range 25 to 68%, in a review of 26 papers. | Chapter ref 189, Canniffe 2013, Int J Cardiol 167:2456, PMID 23041096 (abstract verified through PubMed). | High on the gap, medium on the cell |
| 4 | Family history is called essential: early onset, clustering of pheochromocytoma, MEN or aldosteronism, and polycystic or other inherited kidney disease; Table 26.3 is offered as the guide for the young patient with a hypertensive family (p. 10; table pp. 9 to 10). About 30% of catecholamine tumours are familial; under 10% of FMD. | No family history finding. The COR 1 indication to screen for aldosteronism on a family history of early hypertension or stroke before 40 is written in the `pa.who` divergence and in a spoken line, and no rule can fire on it. | Missing discriminating clue | One choice finding, each option naming one culprit so a class does not stand for its members: not asked; none; early hypertension or stroke before 40 (suspects `pa`); pheochromocytoma, paraganglioma or MEN (suspects `ppgl`); cystic or other inherited kidney disease (suspects `parenchymal`). One alert rule. Cards exist (AHA/ACC 2025, ES 2014 PPGL, monogenic). | Chapter ref 113, Peixoto 2014, Clin J Am Soc Nephrol 9:2164, PMID 25092599. | High |
| 5 | An incidentally found adrenal mass in a hypertensive carries aldosteronism in 1 to 10% (p. 14); it is also a reason to suspect a catecholamine tumour, and imaging alone settles nothing because most adrenal nodules secrete nothing (pp. 15 to 16). | Not an input. It appears only inside the `pa.who` divergence text. The cards hold all three consequences: aldosterone and renin (COR 1), metanephrines, and a 1 mg dexamethasone test in every incidentaloma (ESE/ENSAT 2023). | Missing discriminating clue | One toggle, "Adrenal incidentaloma", and one rule that suspects `pa`, `ppgl` and `cortisol` together and says the three tests in one alert. This is the single finding that opens three culprits of one cell at once, which is the cell-as-location thesis in one click. Card exists. | Chapter refs 154 (Kayser 2018, Br J Gen Pract 68:e114) and 155 (book chapter). Carded already: ESE/ENSAT 2023, PMID 37318239; AHA/ACC 2025. | High |
| 6 | The triad of headache, palpitations and sweating is very common and usually is not a tumour; most raised metanephrines are not a tumour either; tricyclics, decongestants, levodopa, buspirone and clonidine withdrawal raise them (p. 16). In the other direction, many catecholamine tumours give a sustained pattern that looks essential or resistant, and other reasons to test are a pressor crisis under anaesthesia, an unexplained cardiomyopathy and a syndromic examination, neurofibromas pointing to both pheochromocytoma and renal artery stenosis (pp. 11, 15, 16). Poor sleep is also said to produce paroxysmal pressure (p. 17). | `paroxysms` is the only door to `ppgl`, and `pheo.screen` lights Endocrine cells only. The commoner explanations for paroxysms (panic, withdrawal, a sympathomimetic) sit in `sdh.neuro` and are reached only through the separate `stressor` toggle. The `ppgl` cause entry has no note. | Missing discriminating clue | `pheo.screen`: add a small shift to `sdh.neuro` and say in `because` that the neurogenic neighbours are the commoner explanation; add to the alert the card's own pearl that a tricyclic or SNRI is the usual reason for a mildly raised normetanephrine. `ppgl` cause `note`: often sustained and not paroxysmal; test also for an adrenal mass, a crisis under anaesthesia, unexplained cardiomyopathy or a hereditary syndrome. The chapter gives no figure for how seldom paroxysms are a tumour, so none is said until one is carded. | Chapter ref 161, Lenders 2014, J Clin Endocrinol Metab 99:1915 (carded). Ref 159 is a book chapter. | Medium |
| 7 | Most Cushing syndrome today is iatrogenic, from prescribed glucocorticoid. Screening is by any of urinary free cortisol, late-night salivary cortisol or the overnight dexamethasone test, and a positive screen goes to endocrinology for a second test before any imaging (p. 16). Glucocorticoids raise pressure by dose, less so the ones with little mineralocorticoid activity (p. 17). | `cortisol.screen` alert orders a 1 mg dexamethasone test and says nothing about exogenous steroid. "Glucocorticoids" sits in the Volume factor with no `suspectedBy`, and the `substances` label names NSAID, decongestant, stimulant and licorice only. | Test differs; missing culprit | Alert wording: exclude exogenous glucocorticoid first; then one of the three screening tests; a second, different test before imaging. `cortisol` cause `note`: exogenous glucocorticoid is the commonest cause. Card exists (hypercortisolism card, section 1 and 4). | The chapter cites no reference for these lines. Carded already: Nieman 2008, PMID 18334580. | High |
| 8 | Table 26.5 files drug causes by mechanism, and the four groups are the engine's own columns: mineralocorticoid or renin-angiotensin (glucocorticoids, licorice, azole antifungals, abiraterone, estrogen with progestin); direct vasopressor (alcohol, calcineurin inhibitors, erythropoietin, VEGF pathway inhibitors); sympathetic (cocaine, amphetamines, decongestants, ephedra, venlafaxine, bupropion, MAO inhibitors, tricyclics, appetite suppressants, modafinil); mixed (the antiretrovirals lopinavir and ritonavir, NSAIDs and COX-2 inhibitors) (p. 14). SNRIs can give a severe response in some (p. 17). | Drugs are an overlay and one toggle. `sdh.neuro` lists pain, anxiety, withdrawal, PTSD and job strain and no drug. The `nonaldo` note names licorice as its only exogenous agent. The drug card has abiraterone [S] and modafinil; it has no line for bupropion, tricyclics as pressors, azoles or antiretrovirals. | Missing culprit | (i) `sdh.neuro` `causes`: "Sympathomimetic or antidepressant drug", `suspectedBy` `substances`. (ii) `nonaldo` note: add abiraterone and azole antifungals. (iii) Four new lines in the existing drug card. No new input. | Chapter ref 152, Elliott 2006, J Clin Hypertens 8:731. For the azole, a case report retrieved from PubMed shows the pattern (low renin, low aldosterone, hypokalemia, proposed 11-beta-HSD2 inhibition): Kuriakose 2018, PMID 29530850. | Medium to high |
| 9 | Oral contraceptives cause hypertension, far less often with low-estrogen pills, and stopping the pill resolves it over weeks to months in most women (p. 17). The table files estrogen with progestin under renin-angiotensin activation (p. 14). | Nothing in the pocket: no cell, no cause entry, no input. The cards have it: relative risk 1.8 for incident hypertension in current users [V] and 1.6% of a resistant series [V]. | Missing culprit | Cause entry in `sdh.endocrine`, "Estrogen-containing contraceptive", `impossibleWhen` male or postmenopausal. In a woman of reproductive age it is commoner than any tumour in that cell. An input is the owner's call (see rulings). Card exists. | The chapter cites no reference for these lines. Carded already: Chasan-Taber 1996, PMID 8759093. | High |
| 10 | Table 26.3 names the parenchymal culprits and their clues: polycystic kidney disease by multiple cysts, glomerulonephritis including Alport and familial IgA by proteinuria and hematuria (pp. 9 to 10). CKD exists at an eGFR above 60 when albuminuria is heavy (p. 18). | `parenchymal` is `recordedBy` `ckd` alone, that is, an eGFR below 60. Albuminuria is routed as damage and lights no renal cell; `autoimmune.glomerular` moves the CKD overlay by 0.5. A 28-year-old with cystic kidneys, or with hematuria and an ACR of 800 at an eGFR of 95, sits on the map with no renal cause. | Missing culprit; touches the damage rule at its edge | `parenchymal` cause `note`: polycystic kidney disease; glomerular disease, read from hematuria with proteinuria. Add `suspectedBy` `autoimmune.glomerular`. Whether a glomerular pattern or known cystic disease lights the renal cell at a preserved eGFR is the owner's to rule. The card's line that hypertension precedes GFR loss in polycystic disease is [S] and needs a primary. | Chapter ref 113, Peixoto 2014 (above); ref 182, Levey 2011, Kidney Int 80:17. | High on the gap |
| 11 | A creatinine that rises by more than the expected 30% on an ACE inhibitor or ARB suggests hemodynamically significant bilateral stenosis; atherosclerotic disease is also to be considered with hypertension plus episodes of heart failure (p. 19). | The 30% figure is said twice as reassurance (`albuminuria`, `monitor.chem`), and "a creatinine that rises on RAS blockade" is named as a red flag in one alert. Nothing records it, and `crisis.pe` does not suspect `ras` although the `crisis.volume` teach says bilateral stenosis predisposes. | Missing discriminating clue | `monitor.chem` alert: one clause, a fall beyond 30% is the reason to image the renal arteries for bilateral disease or a single functioning kidney. Add `crisis.pe` to `ras.suspectedBy`. Card exists (renal artery stenosis card, which also holds Pickering 1988 on recurrent pulmonary edema). | Chapter ref 185, Dworkin and Cooper 2009, N Engl J Med 361:1972. | High |
| 12 | Short or poor sleep apart from apnea (insomnia, restless legs, fewer than six hours) is presented as a cause of raised and variable pressure through sympathetic activation and lost slow-wave sleep (p. 17). Aldosterone excess travelling with sleep-disordered breathing is put at about 20% of resistant hypertension and said to answer to spironolactone (pp. 14 to 15). | `resistant.neuro` holds sleep apnea alone. Short sleep is in no card as a cause. The aldosterone link is carded (Calhoun, Gaddam) and alerted. | Missing culprit, with a caution on the chapter | Add "Short sleep without apnea" to `sdh.neuro` `causes`, graded C, with a note that it is an association; one new card. Name aldosterone excess in the `resistant.neuro` teach as the culprit inside the apneic patient that a drug reaches. Do not carry the chapter's mechanism: of its three references opened through PubMed, the cohort supports incident hypertension (5 hours or less, hazard ratio 2.10, 1.58 to 2.79, ages 32 to 59), the resistant study found poor sleep quality tied to resistance in women only (odds ratio 5.3, 1.1 to 27.6) and no link with short duration, and the slow-wave study found blunted early-night dipping with no change in catecholamines, daytime pressure or muscle sympathetic activity. | Chapter ref 173, Gangwisch 2006, Hypertension 47:833, PMID 16585410; ref 167, Bruno 2013, Sleep Med 14:1157, PMID 23993872; ref 174, Sayk 2010, Am J Physiol 298:R191, PMID 19907004. | Medium |
| 13 | Causes in the endocrine cell arrive together: MEN2A pairs pheochromocytoma (about half of carriers) with parathyroid adenomas (pp. 15 to 16); acromegaly's hypertension is worsened by the sleep apnea it produces (p. 17); sleep apnea and aldosterone excess overlap (pp. 14 to 15). | Each cause is marked on its own and nothing says that finding one leaves the others open. MEN2 is not in the pocket. The cards hold cortisol co-secretion in 5 to 15% of aldosteronism with an adenoma, and the MEN2 link [S]. | Missing discriminating clue (the lens stated inside a cell) | One sentence in the `sdh.endocrine` teach: finding one culprit does not close the cell, with the three carded pairs (aldosterone with cortisol, pheochromocytoma with hyperparathyroidism, acromegaly with sleep apnea). No rule. Card exists. | Chapter ref 163, Melmed 2013, Pituitary 16:294; ref 158; ref 159 (book chapter). Carded already: ES 2025. | Medium to high |
| 14 | Acromegaly is recognised by acral overgrowth and screened with IGF-1 (pp. 11, 17). Hyperparathyroidism is sought through hypercalcemia, and calcium is in the basic test set (pp. 10, 13). | Both are in the `sdh.endocrine` list and nothing can reach either: `acromegaly` has no note, no clue and no first test in the pocket; calcium is named in the reasoning of `bedside.panel` and is not an input. | Missing discriminating clue; test missing from the pocket | `note` on each: acromegaly, ring and shoe size, coexisting sleep apnea, IGF-1 first; hyperparathyroidism, the serum calcium on the routine panel is the only routine test that reaches it. No input. Card exists. | Chapter ref 163 (above). Carded already: Kamenicky 2021, PMID 33168155; Pepe 2026, PMID 41239190. | High |
| 15 | Hyperkalemia with metabolic acidosis and normal renal function is the signature of Gordon syndrome, against hypokalemia with alkalosis and low renin and aldosterone for Liddle, apparent mineralocorticoid excess and the hypertensive adrenal hyperplasias (Table 26.3, p. 10). | The hypokalemic side has several rules. The hyperkalemic side has one, `hyperkalemia`, which moves nothing and speaks only about the MRA. `transplant.cni` calls calcineurin hypertension "acquired Gordon". The inputs needed already exist (`k`, `hco3`, `egfr`, the drug toggles). | Missing discriminating clue on routine labs | One clause in the `hyperkalemia` alert: with a low bicarbonate, a preserved eGFR and no RAS blocker, MRA or calcineurin inhibitor, think familial hyperkalemic hypertension, which a thiazide reverses. If `sdh.volume` is given a `causes` list, it belongs there beside the calcineurin inhibitor, since both act through the thiazide-sensitive cotransporter. Rare, so the value is the symmetry. No bicarbonate cut-off is carded, so the clause states a pattern and no number. Card exists (Boyden 2012 [V]). | Chapter ref 113 (above). Carded already: Boyden 2012, PMID 22266938. | Medium |
| 16 | Prevalence figures the chapter offers: pheochromocytoma about 0.2% of hypertensives (p. 15); Cushing syndrome 0.5 to 1.0% of hypertensives in two large series (p. 16); renovascular disease 1 to 5% (p. 18); aldosteronism rising with severity, 2%, 8% and 13% across three pressure strata (p. 14). It gives no figure for hyperthyroid ISH, for CKD as a cause, or for the resistant row's primary cells. | No row quotes pheochromocytoma or hypercortisolism, though the cards hold both from one prospective series (0.6% and 1.1%, with 1.0% preclinical). `renovascular.all` is a range of 0.5 to 0.5 from that same single series. | Prevalence row | Extend the `pa.all` row text for `sdh.endocrine` with the two carded figures; the tier does not move. The chapter's own figures cannot be carded from it: the first cites a book chapter and the other two cite nothing. The severity gradient can: the chapter credits refs 154 and 155, and the numbers are Mosso 2003 (1.99%, 8.02% and 13.2% of 301, 187 and 121, fludrocortisone confirmed, 36 of 37 normokalemic), which sits under Brown 2020 as the same gradient by the gated method. Say in the `renovascular.all` text that it is one series. | Mosso 2003, Hypertension 42:161, PMID 12796282 (abstract verified through PubMed). Carded already: Omura 2004, PMID 15080378. | High that the rows are missing; low that the chapter supplies them |
| 17 | Divergences where newer guidance addresses the question and wins. The chapter screens with a ratio of 30 and prefers an aldosterone above 15, weighing 12 to 15 case by case (p. 14); moves patients to verapamil, hydralazine or an alpha blocker before sampling (p. 14); confirms every positive screen before imaging (p. 14); says no guideline recommends routine TSH (p. 17); sets the alcohol threshold above 4 to 5 drinks a day (p. 17); localises extra-adrenal tumours with MIBG and accepts urinary catecholamines (p. 16). | The engine follows ES 2025 and AHA/ACC 2025 on each: aldosterone 10 or more with a ratio above 20 or 30; screen on current drugs except an MRA; suppression testing only at intermediate probability; TSH on the basic panel; more than 2 drinks a day in men and 1 in women; metanephrines and PET. | Divergence | None. Do not carry the older numbers. `pa.ratio`, `pa.drugs` and the card's own flag on "30 plus 15" already record the first three. | Chapter refs 157, 162 (Berta 2019), 160. | High |
| 18 | Chapter statements the base's verified cards contradict. Angioplasty with stenting as the treatment of choice for renal FMD (p. 19). FMD as a disease of women aged 15 to 50 with a possible smoking link (p. 18). 21-hydroxylase deficiency listed as a hypertensive adrenal hyperplasia; familial hyperaldosteronism types II and III as unknown defects; Geller syndrome and hypertension with brachydactyly merged in one row (Table 26.3, pp. 9 to 10). Hypertension "cured" in about half after adrenalectomy (p. 15). CKD at a preserved eGFR only above 300 mg/g (p. 18). | Angioplasty without a stent, stent complications 57.9% [V]; registry mean age 52 and no smoking excess [V]; 21-hydroxylase deficiency is salt wasting and 17-alpha is the other hypertensive form; CLCN2 and KCNJ5; complete clinical success 37% in PASO [V]; KDIGO albuminuria from 30 mg/g. | Contradiction (the engine is right) | None. Listed so that nobody absorbs them from the chapter later. | Chapter refs 113, 185; no reference for the others. | High |

### The three single-cause cells: what else the chapter would put there

| Cell | Held today | Other culprits the chapter names for that pattern and mechanism | Reading |
|---|---|---|---|
| Isolated systolic by Endocrine | Hyperthyroidism | None. The chapter gives a wide pulse pressure with a fast pulse to hyperthyroidism alone (p. 17), calls the thyroid literature inconsistent, and describes the catecholamine tumour as labile or sustained and not as systolic (p. 15). | Stays single on this source. The chapter supplies no prevalence figure for it either. |
| Isolated diastolic by Endocrine | Hypothyroidism | None. It calls the link less clear than for hyperthyroidism and describes the pressure as predominantly diastolic and mild (p. 17; the paragraph cites ref 162, a review). It assigns no diastolic signature to cortisol or aldosterone excess. | Stays single on this source. The base's own grade B rests on Streeten 1988, which is stronger than anything the chapter cites. |
| Resistant by Neurogenic | Sleep apnea | Aldosterone excess with sleep-disordered breathing, about 20% of resistance by the chapter's estimate (pp. 14 to 15, ref 158). Short or poor sleep without apnea, insomnia and restless legs (p. 17, refs 167, 169, 172 to 174; item 12 for what those references support). Sympathomimetic and antidepressant drugs (Table 26.5, p. 14, ref 152). Renal sympathetic overactivity, the target of denervation (p. 25, refs 276 to 277; another seat's section). | Not a single-cause cell on this source. The first and third are carded already. |

### Rulings the owner is asked for

1. Coarctation's cell. Isolated systolic by Vascular fits the pattern in the young (upper-body, predominantly systolic, a fixed proximal obstruction with a stiff proximal aorta), and that cell's teach already says young-adult ISH exists while the map has no clue for ISH before 60. Combined by Vascular fits if the diastolic is raised, and the carded mechanism includes renin from low renal perfusion. The chapter does not state the pattern, so the sources do not settle it.
2. The kidney as a cause at a preserved eGFR. The standing rule is that albuminuria is damage and never moves the patient toward the renal column. Polycystic disease and glomerulonephritis are causes while the eGFR is still above 60, and the second announces itself through proteinuria with hematuria. Either a named exception (a glomerular pattern or known cystic disease lights the renal cell) or the rule stands and the cause is named in a note only.
3. Three inputs: family history, adrenal incidentaloma, estrogen-containing contraceptive. Each is a finding and not a cause-list edit, so each costs rail space. The first two are COR 1 triggers the engine quotes and cannot fire.
4. Whether `resistant.renal` keeps the kind "primary" and the name "CKD-related resistant hypertension" once renal artery disease is listed in it.

Decided here, because the 17 December ruling that a cell is a location already settles them: items 1, 2, 7, 8, 11, 13 and 14 are cause-list or wording changes that need no ruling. Item 8 also adds four lines to the existing drug card.

### Not worth absorbing

- Confirmatory test protocols, CT and adrenal vein sampling accuracy, lateralisation ratio (pp. 14 to 15): the base holds the 2025 Endocrine Society pathway and SPARTACUS, which are newer and read at source.
- Phenoxybenzamine dosing and the order of imaging in pheochromocytoma (p. 16): superseded in the base by PRESCRIPT and the 2025 PET comparison.
- Cushing subtype shares, ACTH cut-offs and dynamic testing (pp. 16 to 17): endocrinology's step after the screen; it changes no cell and no first test.
- Hypothyroid diastolic usually under 100 (p. 17, ref 162) and hypertension in more than 40% of acromegaly (p. 17, ref 163): single secondary-sourced lines; the second disagrees with the card's 20 to 30% [S] and neither moves a cell. Worth one check of a primary before the acromegaly figure is ever shown.
- A thigh pressure more than 30 mmHg below the arm as the coarctation sign (p. 11): uncited, and the base already marks its own 20 mmHg as conventional.
- Renin profiling (pp. 13 to 14, refs 147 to 149), adipocyte-driven aldosterone in obesity (p. 10, refs 107 to 109), volume in dialysis (pp. 22 to 23) and sodium per added drug in stage 4 CKD (p. 22, ref 229): outside this seat's section.

### References verified through PubMed for this report

According to PubMed, the abstracts of the following were opened to check what the chapter attributes to them; every other reference above is given as the chapter prints it and was not opened.

- Mosso L, et al. Primary aldosteronism and hypertensive disease. Hypertension 2003;42:161. [DOI](https://doi.org/10.1161/01.HYP.0000079505.25750.11)
- Canniffe C, et al. Hypertension after repair of aortic coarctation, a systematic review. Int J Cardiol 2013;167:2456. [DOI](https://doi.org/10.1016/j.ijcard.2012.09.084)
- Gangwisch JE, et al. Short sleep duration as a risk factor for hypertension. Hypertension 2006;47:833. [DOI](https://doi.org/10.1161/01.HYP.0000217362.34748.e0)
- Bruno RM, et al. Poor sleep quality and resistant hypertension. Sleep Med 2013;14:1157. [DOI](https://doi.org/10.1016/j.sleep.2013.04.020)
- Sayk F, et al. Effects of selective slow-wave sleep deprivation on nocturnal blood pressure dipping and daytime blood pressure regulation. Am J Physiol Regul Integr Comp Physiol 2010;298:R191. [DOI](https://doi.org/10.1152/ajpregu.00368.2009)
- Peixoto AJ. A young patient with a family history of hypertension. Clin J Am Soc Nephrol 2014;9:2164. [DOI](https://doi.org/10.2215/CJN.02240314)
- Kuriakose K, et al. Posaconazole-induced pseudohyperaldosteronism. Antimicrob Agents Chemother 2018;62(5). [DOI](https://doi.org/10.1128/AAC.02130-17) A single case report, not in the chapter's list; offered as the starting point for the azole line.

### Limits of this review

- Abstract level only for the seven papers above; none was read in full, which is the base's own standard for [V] on an abstract-stated figure and no more.
- The chapter's text was read from the extracted file, where two-column pages interleave (pheochromocytoma and the aldosteronism work-up on pages 15 to 16, kidney and renovascular disease on pages 18 to 19). Page numbers are the PDF page of the extracted block.
- Statements about the pocket come from `pocket.json` and the digest as they stood on 17 December 2026; no test or build was run, and nothing here was checked in Present mode.


## Therapeutics, subgroups and crisis

### Therapeutics, subgroups and crisis seat: Braunwald 12e chapter 26 against the RAMANI hypertension pocket

Source read in full: chapter 26 (Bakris and Sorrentino), PDF pages 20 to 28 (book pages 490 to 498), plus the reference list on PDF pages 28 to 31. Engine read: `engine-digest.md`, `pockets/hypertension/pocket.json` (crisis cells, rules, can't-miss items, divergences), and the cards under `00-guidelines/`, `02-targets-outcomes/`, `03-drugs-resistant/`, with `07-matrix-audit/cell-audit.md` and `PRIOR-DECK.md` for the crisis row's history. Read-only: nothing under `/home/claude/ramani` was changed.

### Verdict

The chapter's therapy, subgroup and crisis text is written to the 2017 ACC/AHA and 2018 ESC/ESH documents, and on drugs, resistant hypertension and devices it is thinner and older than the engine's own base: the engine agrees with it wherever both speak and is ahead of it wherever 2023 to 2025 guidance has moved. The chapter has no separate text on coronary disease, stroke prevention or Black patients, and pregnancy gets one paragraph inside the emergency section, so the subgroup harvest is small: dialysis, a diabetes alert the pocket never wrote, and heart failure prevention by class. The real harvest is the crisis row. The chapter organises emergencies by the injured organ, which sets the pace and the parenteral agent, and then names three states that are handled by their driver and not their organ (catecholamine excess, withdrawal of a drug, pregnancy). That is the engine's own lens applied to an emergency, the pocket does not say it, and reading the crisis rules against it exposed three faults in the pocket: the encephalopathy alert gives a pace before the scan that its own INTERACT4 card says must come first, clonidine withdrawal gets two different first steps from two alerts, and a recorded organ injury below 180/120 fires nothing at all. One caution governs every row below: the chapter's reference numbers in these sections are unreliable (at least eight citations point at the wrong paper), so each primary was matched in PubMed before it was listed, and two of the chapter's numbers turned out not to be in the paper it cites.

### Table 1. What to absorb, ranked by teaching value

PDF page is the page of the 31-page chapter file; the book page is in brackets. "Chapter ref" is the number in the chapter's own list. PMIDs and DOIs are from PubMed.

| # | What the chapter says (paraphrase, PDF page) | What the engine has now | Kind | Smallest absorption into an existing cell, cause list, rule or card | Primary reference to card | Confidence |
|---|---|---|---|---|---|---|
| 1 | Hypertensive encephalopathy is a diagnosis of exclusion. Acute stroke is set apart from every other emergency: in ischemic stroke, lowering is debated and kept for thrombolysis candidates or very high readings; every other emergency comes down by about a quarter, gradually. PDF p27 (497). | `crisis.enceph` fires on confusion, seizure or visual loss above 180/120 and says to lower by no more than 25% in the first hour "and image the brain", in that order. No rule, cell or can't-miss item for intracerebral hemorrhage or acute ischemic stroke. The INTERACT4 card's own pearl says treat after imaging, and the 2025 AHA/ACC card (section 16, V) holds three different paces. | contradiction (an alert against the engine's own card) and crisis cell | Reword the `crisis.enceph` alert so the scan comes first and sets the pace, using three statements already carded V: encephalopathy, no more than 25% in the first hour; hemorrhage with systolic 150 to 220, to 130 to under 140; ischemic stroke without reperfusion, no acute lowering below 220/120, and under 185/110 before thrombolysis. Add hemorrhage and ischemic stroke to `cantMiss` with `detectedBy: crisis.enceph`, each saying the pocket cannot tell the three apart without imaging. In Test me, imaging is the right first step. | No new card. The chapter prints number 292 (a European hemorrhage guideline) where the trial is its ref 291, Anderson 2013, INTERACT2, N Engl J Med 368:2355, PMID 23713578; for ischemic stroke it prints 268, which is a BPLTTC risk meta-analysis and not a stroke trial. Use the carded 2025 AHA/ACC e165 and INTERACT4. | High |
| 2 | An emergency is acute, ongoing organ injury. The text then runs organ by organ for pace and agent (aorta fastest, then brain, heart, kidney) and closes with three states treated by their driver: catecholamine excess, a withdrawn drug, pregnancy. PDF p27 to p28 (497 to 498). | Six single-entity crisis cells, and a band over the map for organ injury. Nothing in the pocket says how the cell and the band relate. PRIOR-DECK records that the owner's slide 66 (which parenteral drug for which injured organ, with targets) is not held. | crisis cell | No new cell. Give each crisis cell a `causes` list (Table 2) and add one sentence to the row's teach: the cell names what drove the pressure, the band names what it injured, the injured organ sets the pace and the agent, and the driver sets the antidote. ESH 2023 Table 24 and 2025 AHA/ACC e180 are already carded for every pace this needs. | The chapter cites nothing for the scheme or for the 25% figure. Carded ESH 2023 Table 24 and 2025 AHA/ACC section 6.2 carry it. | High for the reading of the chapter. The mapping onto six mechanism columns is this seat's inference (P) and is the owner's to rule. |
| 3 | Severe hypertension from sudden withdrawal of an antihypertensive such as clonidine is managed by giving a dose of the missed drug. PDF p27 (497). | Two alerts, two first steps. The `stressor` toggle reaches `sympathetic.driver` (treat the driver, a missed dose included). The `intoxication` toggle, whose label also names clonidine withdrawal, reaches `crisis.toxic`: a benzodiazepine, a nitrate, a calcium channel blocker or phentolamine first. The cause `clonidine` sits in `crisis.metabolic`, carded to ReHOT, which is a fourth-drug trial and says nothing about withdrawal. | contradiction and crisis cell | One sentence for one statement: in `crisis.toxic`, split the clause so that withdrawal of a central agent is answered by the missed dose. Move the `clonidine` cause from `crisis.metabolic` to `crisis.neuro`, where the mechanism (rebound central sympathetic outflow) belongs; this also gives back part of the owner's original "Sympathetic Surge" cell that PRIOR-DECK lists as a regression. Replace the ReHOT card on that cause. | None cited in the chapter. Candidates this seat found in PubMed, abstracts not opened: Hansson 1973, Am Heart J 85:605, PMID 4697628; Reid 1977, Lancet 1:1171, PMID 68274. | High on the teaching; the primary has to be opened before the tag rises above S. |
| 4 | Organ ischemia can follow a pressure fall that never reads as hypotension, because each patient's autoregulatory floor is different and unknown until it is crossed. Short-acting nifedipine capsules have caused precipitous falls with stroke, infarction and death; the FDA wording quoted is that they "should be used with great caution, if at all". PDF p28 (498). | The 25% cap is stated in `crisis.enceph` without its reason. `severe` says oral and not parenteral. The slider floor ruling (17 Dec) says a low number can be a patient's baseline; the converse, that a normal number can be too low for a chronically severe hypertensive, is said nowhere. Autoregulation appears in cards only for the retina. | mechanism-matched therapy (the mechanism behind the pace) | A pearl, and one clause in the `because` of `severe`: in long-standing severe hypertension the floor of organ perfusion sits higher, so the cap on the first hour and the avoidance of short-acting agents are the same rule. It pairs with the owner's 85 over 50 floor: the floor is a property of the patient and not of the scale. Tag U until carded, which is legal on a pearl. | None cited in the chapter. Candidates found in PubMed, abstracts not opened: Strandgaard 1973, Br Med J 1:507, PMID 4692673 (cerebral autoregulation in severe hypertension); Grossman 1996, JAMA 276:1328, PMID 8861992 (sublingual nifedipine). | High that the physiology is canonical; Medium until a primary is opened. |
| 5 | On dialysis the pressure is almost entirely volume, so dry weight and sodium come before any drug; readings around the session mislead and the home pressure the morning after dialysis is the representative one; in a randomized trial an atenolol-based regimen had fewer serious cardiovascular events than a lisinopril-based one; some beta blockers are removed by dialysis. PDF p22 to p23 (492 to 493). | Nothing. `ckd.advanced` covers eGFR 15 to under 30, and below 15 no alert fires. The KDIGO card states that its targets do not apply on dialysis. No card holds a dialysis trial. | subgroup and mechanism-matched therapy | One sentence in the `ckd` overlay teach and an alert on the existing eGFR input below 15 that names dialysis as a state the pocket cannot see: here volume is the pressure, the first treatment is dry weight, and the KDIGO target does not carry over. New card for the trial, read with its limits: open label, stopped early on safety, the primary outcome (LV mass) showed no difference. | Chapter ref 242: Agarwal 2014, Nephrol Dial Transplant 29:672, PMID 24398888, DOI 10.1093/ndt/gft515 (abstract read: 200 patients with LVH; serious cardiovascular events 20 against 43, incidence rate ratio 2.36, 1.36 to 4.23). Chapter ref 233: Sarafidis 2017 consensus, J Hypertens 35:657, PMID 28157814. | High |
| 6 | A patient who does not restrict sodium suppresses the renin system and so blunts ACE inhibitors and ARBs in particular; in advanced kidney disease more sodium went with more drugs for the same control; unreduced sodium is named as a cause of resistance. PDF p20 (490) and p22 (492). | `sodium.high` says the regimen is being tested against the diet and does not say which class fails first. `resistant.sodium` names sodium retention as the driver. No card states the sodium and RAS-blocker interaction; the drug-induced card only says NSAIDs blunt RAS blockers. | mechanism-matched therapy | One clause in the `sodium.high` alert: a high intake defeats the RAS blocker first, because it removes the renin the drug works against, and restriction or a diuretic gives it back. Graded P until a trial is carded. For the count of drugs, card the cohort as an association, not as a dose rule. | Chapter ref 229: Boudville 2005, Am J Hypertens 18:1300, PMID 16202852, DOI 10.1016/j.amjhyper.2004.08.031 (abstract read: 141 patients, eGFR under 30, drugs per sodium tertile 2.00, 2.61, 2.77, control equal, retrospective). The chapter's figure of one more drug for each 400 mg above 3000 mg a day is not in that abstract: do not print it. The mechanism sentence is uncited; candidates found, abstracts not opened: Slagman 2011, BMJ 343:d4366, PMID 21791491; Vogt 2008, J Am Soc Nephrol 19:999, PMID 18272844. | Medium to high |
| 7 | Aortic dissection gets the fastest response of any emergency, with the beta blocker given to reduce shear on the tear and a vasodilator after it; the chapter itself says the speed and the target rest on weak evidence. PDF p27 (497). | `crisis.vascular` and `crisis.aas` give the order (beta blocker, then vasodilator), the target and the heart rate from the 2022 aortic guideline. Neither says why the order is what it is. | mechanism-matched therapy | One clause in the `crisis.vascular` teach: what extends the tear is the rate of rise of pressure and not its level, so the drug that slows that rise comes first and a vasodilator alone speeds it. This is the row's cleanest case of the mechanism choosing the drug. | None in the chapter (it points to chapter 42). The engine's 2022 ACC/AHA aortic guideline citation (V) already carries the order. | High |
| 8 | For preventing heart failure the classes are not equal: thiazide-type diuretics do best, ACE inhibitors and ARBs next, and calcium channel blockers, beta blockers and alpha blockers least; each 10 mm Hg of systolic lowering cut heart failure by about a quarter. PDF p24 (494). | Carded, not wired. The Ettehad card states the class effect [V] and the ALLHAT card has the heart failure rates, but no rule in the pocket names a class when the heart is the organ at risk: `complaint.dyspnea`, `hhd.present`, `dm.heart.geometry` and `hf.preserved` say nothing about drugs. | mechanism-matched therapy (the organ at risk also chooses the drug) | One sentence in the `complaint.dyspnea` or `dm.heart.geometry` alert: with the heart as the damaged bed, a regimen without a diuretic is the least protective against heart failure. Optional new card for the network estimate. | Chapter ref 259: Sciarretta 2011, Arch Intern Med 171:384, PMID 21059964, DOI 10.1001/archinternmed.2010.427 (abstract read: 223,313 patients; diuretics against placebo OR 0.59, 0.47 to 0.73; diuretics against calcium channel blockers 0.71, 0.60 to 0.86). Ettehad 2016 and ALLHAT are already carded. | High |
| 9 | A hypertensive emergency has no diagnostic pressure level: the organ injury makes it one. PDF p27 (497). | Five rules are gated above 180/120 (`crisis.enceph`, `crisis.renal`, `crisis.retina`, `crisis.pheo`, `crisis.toxic`), which is the 2025 AHA/ACC definition [V]. Yet `crisis.pe` fires from 140 and its reason says the injury makes the emergency whatever the reading, `crisis.aas` has no pressure condition, and pregnancy uses 160/110. Consequence checked in the pocket: at 170/110, recorded AKI or hemolysis, encephalopathic features and stimulant intoxication are each read by no rule that fires. | divergence, and an inconsistency inside the pocket | The 2025 definition is the newer guidance, so the thresholds stay. Add the chapter's position as a sentence in the existing `emergency` divergence and in the `severe` alert: the number is the guideline's convention and the injury is the emergency. The silent zone below 180/120 is for the owner: an alert that asks for evaluation, without opening the crisis row, would end the silence without moving a threshold. | None cited in the chapter. 2025 AHA/ACC e180 and ESC 2024 are carded. | High |
| 10 | When the kidney is the injured organ, function often falls further even with correct lowering; what predicts dialysis is the kidney function and albuminuria the patient arrived with, not the pressure; the need for dialysis is often precipitated by the pressure reduction itself in stage 3 to 5 disease, and long-term control lets many avoid it. PDF p27 (497). | The `crisis.renal` alert is the hemolysis work-up and the ACE inhibitor in scleroderma renal crisis. Nothing on the expected course of the creatinine, which is the cardiorenal pocket's central lesson and is absent here. | crisis cell | One sentence in the `crisis.renal` teach: a creatinine that rises while the pressure is lowered correctly is the expected course and not a reason to let the pressure back up. Tag U and keep it on the cell slide's removable line until carded. | None cited in the chapter for any sentence of this paragraph. No candidate offered: this needs a search, not a guess. | Medium |
| 11 | Severe pressure without organ injury often falls on its own after about half an hour of quiet rest; no acute oral agent is better than another; the act that matters is a reliable route into ongoing care. Two cohorts found very low event rates whether or not the pressure was treated acutely. PDF p27 to p28 (497 to 498). | `severe` says oral treatment and close follow-up. The 2025 card holds the spontaneous fall (e181, V) and the inpatient Class 3 Harm. Neither cohort is carded, so the alert rests on the guideline alone. | crisis cell (severe hypertension) | One clause in the `severe` alert: re-measure after rest before acting on the first reading. Card both cohorts so the retired "urgency" has primaries behind it. The chapter still uses "urgency": keep the engine's term. | Chapter ref 290 (printed as 291): Patel 2016, JAMA Intern Med 176:981, PMID 27294333, DOI 10.1001/jamainternmed.2016.1509 (abstract read: 58,535 office patients; matched 852 sent home against 426 sent to hospital, major events at 7 days 0 against 0.5%, at 6 months 0.9% in both). Chapter ref 289 (printed as 290): Levy 2015, Am J Emerg Med 33:1219, PMID 26087706, DOI 10.1016/j.ajem.2015.05.036 (abstract read: 1016 emergency department patients, 30-day mortality 0.2% in both groups). | High |
| 12 | In a pregnancy emergency the chapter ranks magnesium, methyldopa and hydralazine first and labetalol and nifedipine second, and lists nitroprusside, ACE inhibitors and ARBs as contraindicated. PDF p27 (497). | `pregnancy.severe` follows 2025 (below 160/110 within 30 to 60 minutes; labetalol or nicardipine with magnesium). The `pregnancy` alert lists ACE inhibitors, ARBs and MRAs to avoid; the 2025 card (e171, Class 3 Harm) also lists nitroprusside, atenolol and direct renin inhibitors, which the alert leaves out. | divergence, plus a subgroup line the pocket states short | Do not take the chapter's drug order: 2025 makes labetalol and extended-release nifedipine preferred, Class 1. Do complete the `pregnancy` alert from the card already held: nitroprusside, atenolol and direct renin inhibitors. Nitroprusside matters most in the crisis row, where it is otherwise the default parenteral agent. | Chapter ref 293: Podymow and August 2011, Semin Nephrol 31:70, PMID 21266266, a review and overtaken. No new card: 2025 AHA/ACC e171. | High |
| 13 | In diabetes a RAS blocker has an advantage only when nephropathy or albuminuria is present; ACCORD's intensive arm showed no benefit. PDF p22 (492). | The `diabetes` rule has no alert at all: the toggle teaches arterial stiffness and nothing about treatment. The cards hold the newer answer (2025 section 15: all first-line classes useful, RAS blocker with albuminuria of 30 mg/g or more or eGFR under 60, systolic below 130 with below 120 encouraged, BPROAD). | subgroup, and a divergence on the target | Give `diabetes` an alert from the card already held: any first-line class, the RAS blocker earns its place through albuminuria or a reduced eGFR, and the target is the one in the `sbp120-2025` change. Record the chapter's reading that nothing is gained below 130/80 as overtaken by BPROAD; do not print it. | Chapter refs 232 (ACCORD BP, carded), 239 (Chavers 1989) and 240 (Mauer 2009, N Engl J Med 361:40), neither opened. No new card needed. | High |
| 14 | Catecholamine excess states (pheochromocytoma, an MAO inhibitor crisis, cocaine) are treated as one group: a parenteral alpha blocker such as phentolamine first, a beta blocker added later if needed. PDF p27 (497). | `crisis.endocrine` says the acute crisis drugs are not yet carded; `crisis.toxic` is graded C and secondary-sourced. | crisis cell | Nothing can be absorbed from this source: the sentence carries no reference, so the debt the cell already declares stands. Two things the pocket can say today from cards it holds: the 2025 guideline does not treat a pheochromocytoma crisis as a compelling condition for the first-hour targets (e181), and the chapter's grouping supports keeping tumour and toxin in neighbouring cells with one sequence. | None cited. | High that the chapter says it; it does not raise the grade. |
| 15 | Before RAS blockade or an MRA in kidney disease, the predictors of hyperkalemia are an eGFR under 45 and a potassium already above 4.5; the chapter adds a BMI under 25. PDF p22 (492). | `hyperkalemia` reacts at 5.5. `resistant.sodium` checks eGFR of 45 or more and asks for potassium before and after. No rule reads a baseline potassium between 4.5 and 5.5 as a warning. | mechanism-matched therapy (a safety predictor) | One clause in the `resistant.renal` teach or the `resistant.sodium` alert: a starting potassium above 4.5 with an eGFR under 45 predicts the rise. No new threshold rule until a primary is carded. | Chapter ref 217: Lazich and Bakris 2014, Semin Nephrol 34:333, PMID 25016403, DOI 10.1016/j.semnephrol.2014.04.008. It is a review (abstract read: the two predictors are stated for patients off RAS blockers; BMI is not in the abstract). The primary behind it has to be found. | Medium |
| 16 | Resistant hypertension is defined against 140/90 on three maximally tolerated drugs, one a diuretic appropriate for kidney function; the common causes are nonadherence, volume from poor kidney function and sodium; a mineralocorticoid antagonist is the fourth drug. PDF p24 to p25 (494 to 495). | Richer and newer on every step (130/80, pseudoresistance, aldosterone screening, PATHWAY-2, SPARE, CLICK). One gap: the `diuretic` toggle does not ask whether the diuretic fits the eGFR, although the resistant algorithm card already says chlorthalidone or a loop below 30. | resistant sequence and divergence | Keep the engine's sequence. Add four words to the `resistant` alert: a diuretic that fits the eGFR. Record 140/90 as overtaken. | The chapter prints ref 152 for the definition, which is a paper on drug interactions. Refs 272 to 274 (DENERHTN, PATHWAY-2, Prague-15) are known to the base. No new card. | High |
| 17 | In preserved ejection fraction the trials of ARBs were neutral and spironolactone cut heart failure admissions by about a sixth without meeting its primary endpoint; the chapter concludes that no drug carries a top-class recommendation, so treat the pressure and the volume. PDF p23 to p24 (493 to 494). | `hf.preserved` names the entity and gives no treatment. TOPCAT is not carded. The 2025 card names SGLT2 inhibitors for heart failure indications (e160, e162). | subgroup and divergence | One clause in `hf.preserved`: when a fourth drug is needed in a hypertensive with preserved ejection fraction, the MRA answers both problems, with the potassium rules the pocket already states. Record the chapter's conclusion that no agent is recommended as written before SGLT2 inhibitors. | Chapter ref 266: Pitt 2014, TOPCAT, N Engl J Med 370:1383, PMID 24716680 (not opened in this pass). | Medium |
| 18 | Electrical activation of the carotid baroreflex lowered pressure in resistant hypertension, and switching the device off let the pressure climb back toward baseline at once; the pivotal trial missed its short-term efficacy and procedural safety endpoints. PDF p26 to p27 (496 to 497). | Nothing: no card and no mention. `crisis.neuro` teaches baroreflex failure, the same reflex lost. | mechanism-matched therapy (physiology for the neurogenic column) | One line in the `06-physiology/07-autonomic-and-airflow` card and one clause in the `crisis.neuro` teach: the reflex can be driven as well as lost, and the on and off response is the human demonstration that it carries pressure. No recommendation: the engine's guideline cards list none. | Chapter ref 284: Bisognano 2011, Rheos Pivotal, J Am Coll Cardiol 58:765, PMID 21816315, DOI 10.1016/j.jacc.2011.06.008 (abstract read: 265 patients, endpoints for acute response and procedural safety not met). Chapter ref 283: Wustmann 2009, Hypertension 54:530, PMID 19620513 (not opened). | Medium |
| 19 | The chapter closes by saying the term "malignant hypertension" should be retired because the prognosis has changed since 1927. PDF p28 (498). | `crisis.renal` is named Malignant hypertension. The ESH 2023 card (Table 24) uses the term for one of its six emergencies. | contradiction, settled by the newer guidance | Keep the cell's name: the most recent guidance that addresses the question still uses the term. If anything is added, it is a history line on the cell slide saying the name describes the untreated course. | None cited. ESH 2023 Table 24 is carded. | High |
| 20 | Statements overtaken since the chapter was written: a caution against low targets in older patients with a pulse pressure above 90; ACE inhibitors and ARBs described as less effective in younger Black patients; a kidney target held at 130/80 with below 120 rejected; a first-hour fall of 10 to 15%, dissection treated within 20 minutes, thrombolysis above 180/110; no renal denervation device approved; no new antihypertensive since 2007. PDF p20 to p22, p25, p27 (490 to 492, 495, 497). | Each is already answered by a newer card: no age-banded targets and benefit held in SPRINT's lowest diastolic fifth; no race-based first-line choice in 2025 (the engine carries the mechanism as renin and holds no race input); the `ckd.target` divergence; the 2025 pacing and 185/110; FDA approvals of November 2023; aprocitentan and baxdrostat. | divergence | Nothing enters a rule. If the owner wants the record, one line each in the existing `target` and `emergency` divergences is the place, written as overtaken and never as a number to use. | Chapter refs 22, 207, 208 (older adults), 203 (ALLHAT), 222 (kidney target). No new card. | High |

### Table 2. The six crisis cells by column

"Chapter would place here" is the chapter's own grouping carried onto the engine's columns. Causes marked (P) are this seat's inference about the column and are not in the chapter.

| Column | Cell today | Emergencies the chapter would place here | Proposed cause list | What the chapter gives for pace and drug, and what wins |
|---|---|---|---|---|
| Volume | Flash pulmonary edema | Pulmonary edema, which the chapter treats as the heart's emergency; the volume overload of kidney failure on dialysis | Hypertensive acute heart failure with flash pulmonary edema; bilateral renal artery stenosis or stenosis to a solitary kidney behind it (already in the teach and carded); interdialytic or kidney-failure volume overload (new, needs the dialysis consensus card) | Chapter: nitroglycerin, clevidipine, nicardipine or nitroprusside, with an ACE inhibitor for the failing ventricle. Carded and newer: systolic below 140 in the first hour, nitrate with a loop diuretic (ESH Table 24, 2025 e180). The cell's vasodilator-first line stands. |
| Neurogenic | Baroreflex failure | Sudden withdrawal of clonidine or another antihypertensive | Baroreflex failure; autonomic dysreflexia (uncarded, as the cell already says); abrupt withdrawal of a central sympatholytic (moved from Metabolic); acute ischemic stroke, where the pressure is largely the response to the injury (P) | Chapter: give the missed dose. For ischemic stroke the chapter withholds lowering except before thrombolysis or at very high readings; 2025 wins on the numbers (220/120 without reperfusion, 185/110 before thrombolysis). |
| Vascular | Acute aortic syndrome | Aortic dissection; hypertensive encephalopathy; hemorrhagic stroke; cardiac ischemia or infarction | Acute aortic syndrome; hypertensive encephalopathy or PRES, an autoregulatory breakthrough (P); intracerebral hemorrhage, where the pressure extends the injury (P); acute coronary syndrome (P; no input can detect it today, so it is listed and never lit) | Chapter: dissection fastest, beta blocker for shear then a vasodilator; all others about a quarter. Carded and newer: dissection below 120 in the first hour; encephalopathy no more than 25% in the first hour; hemorrhage to 130 to under 140; coronary event below 140 with nitroglycerin. |
| Endocrine | Catecholamine crisis | Catecholamine excess from a tumour | Pheochromocytoma; paraganglioma; a crisis precipitated in an unrecognised tumour by a beta blocker alone, a glucocorticoid or metoclopramide (already in the pheochromocytoma card) | Chapter: parenteral alpha blocker first, beta blocker later, uncited. 2025: not a compelling condition for the first-hour targets. The acute drugs stay a declared debt. |
| Renal | Malignant hypertension | The emergency involving the kidney, most often on stage 3 to 5 disease | Malignant hypertension with thrombotic microangiopathy or acute kidney injury; scleroderma renal crisis; severe hypertension with acute injury on advanced chronic kidney disease | Chapter: expect the creatinine to worsen despite correct lowering; some prefer fenoldopam, uncited. Carded: mean pressure down 20 to 25% over several hours with labetalol or nicardipine (ESH Table 24); ACE inhibitor in scleroderma renal crisis. |
| Metabolic | Toxic and drug-interaction crisis | An MAO inhibitor crisis and cocaine, which the chapter files with the tumour as catecholamine excess | Cocaine; amphetamines; MAO inhibitor with tyramine or a sympathomimetic (clonidine withdrawal leaves for Neurogenic) | Chapter: the same alpha-first sequence as the tumour, uncited. It does not contradict the cell's line and does not raise its grade from C. |

Pregnancy is not in this table on purpose. The chapter treats it as its own category, the engine holds it as an overlay with two can't-miss detectors, and the audit already places its mechanism in the vascular column. If the owner wants it in a cell, Vascular is the only column the cards support.

### Not worth absorbing

1. The claim that calcium channel blockers, and diuretics less so, offset the NSAID pressor effect (PDF p20, ref 201). The cited cohort does not show it: Ishiguro 2008, PMID 18469490, DOI 10.2188/jea.je2007413, found attenuation significant only with ACE inhibitors (3.85 mm Hg, 1.16 to 6.66), and the intervals for calcium channel blockers and diuretics crossed zero.
2. A dialysis systolic window of 120 to 150 (PDF p23, ref 244). Port 1999, PMID 10070915, DOI 10.1016/s0272-6386(99)70188-5, reports excess mortality at a predialysis systolic under 110 and none with predialysis hypertension; the window is not in the abstract.
3. Parenteral agent pharmacology (nitroprusside and cyanide, the clevidipine emulsion, fenoldopam, nimodipine; PDF p27). Uncited, at the level of dosing, and the engine does not issue orders; ESH Table 24 already gives agent by organ.
4. The claim that spironolactone and eplerenone lower arterial stiffness (PDF p22, ref 218). One prospective comparison with hydrochlorothiazide on a surrogate; the stiffness cells' statement that no class changes outcomes by de-stiffening stands.
5. The combination table and the logic of blocking the counter-regulation a first drug provokes, with ACCOMPLISH (PDF p3 and p20, refs 25 and 194). Carded, and PRIOR-DECK already lists it as deck content the pocket does not hold; the chapter adds nothing to that debt.
6. Nebivolol's metabolic neutrality and the advice that older adults drink more on a RAS blocker (PDF p22, refs 215 and 216, the second uncited). A review, a small study and an opinion; the ESC card already prefers vasodilating beta blockers.

### Reference reliability

The chapter's numbering in these sections cannot be trusted as printed. Found while reading: the resistant hypertension definition points at a drug-interaction paper (152); ACCOMPLISH's kidney outcome points at a sleep apnea paper and a potassium paper (212, 213); ACCORD and the dialysis consensus are cross-wired with unrelated papers (233, 246); a dialysis beta-blocker hazard ratio points at a renal denervation paper (241); the dialysis meta-analysis points at a measurement review (245); the three "urgency" citations are each shifted by one (289 to 291); and the two stroke citations name a risk meta-analysis and a guideline (268, 292). Sixteen of the chapter's citations were matched in PubMed by journal, year, volume and page, and nine abstracts were read; those are the ones marked "abstract read" above. Six further papers the chapter does not cite were confirmed to exist in PubMed and are marked as candidates, abstracts not opened.

### For the owner to rule

1. Whether organ-defined emergencies enter cells as causes (Vascular would then hold four) or stay in the band with only the `crisis.enceph` alert corrected. Row 1 is worth doing under either answer.
2. Clonidine withdrawal: move it from Metabolic to Neurogenic, which partly restores the original "Sympathetic Surge" cell.
3. Acute ischemic stroke in Neurogenic (pressure as the response) and hemorrhage in Vascular (pressure as the injury): an inference that fits INTERACT4 and is in no source as a classification.
4. The silent zone: recorded organ injury or intoxication below 180/120 fires nothing. The 2025 definition keeps the threshold; whether an evaluation alert fires below it is his.
5. Dialysis: named inside an alert below an eGFR of 15, or given an input of its own.
6. The name "Malignant hypertension" for the renal crisis cell, which the chapter would retire and ESH 2023 keeps.

Source of bibliographic checks: PubMed (National Library of Medicine). DOIs are given above for every article whose abstract was read.


## Pulmonary hypertension (chapter 88)

### Pulmonary hypertension seat: Braunwald 12e, chapter 88 (Maron)

Read-only review; nothing under `/home/claude/ramani` was changed. The whole chapter was read (26 PDF pages, book pages 1656 to 1677). Page references are PDF page of 26 with the book page in brackets; reference numbers are the chapter's own. Braunwald is a secondary source, so every figure below needs a card from the primary paper before it reaches a rule.

### Part 1. What bears on the systemic and cardiorenal pockets as they stand

1. **Left heart disease is the default explanation, and the hypertensive heart is named in it.** The pulmonary hypertension a cardiologist meets most often is post-capillary: LV systolic or diastolic dysfunction, valve disease, a stiff left atrium, PDF p3 [1658]. In the reduced ejection fraction paragraph, hypertensive cardiomyopathy is among those with a higher mean PA pressure at diagnosis, PDF p5 [1659], paragraph reference 18 (Guha, Prog Cardiovasc Dis 2016;59:3). In HFpEF, by some estimates about four in five have an echo PASP above 35 mmHg, with about 30 percent more mortality per 10 mmHg, and catheter studies put more than half above a mean of 25 mmHg with a 33 percent higher heart failure admission rate, PDF p5. Those figures carry no reference of their own (nearest is 19, Shah, JACC 2019;74:2858) and must be traced. Bearing: `complaint.dyspnea` and `hf.preserved` reach the heart through geometry, strain and filling pattern, and an estimated PASP is not an input. Whether pulmonary pressure enters the Heart bed as a state or stays out of the systemic pocket is the owner's to rule.

2. **A primary HFpEF score counts the antihypertensive drugs.** For unexplained exertional dyspnea without resting pulmonary hypertension, the chapter lists what makes HFpEF likely enough to avoid a catheter: obesity, atrial fibrillation, age over 60, two or more antihypertensive drugs, E/e′, echo PASP above 35, a left atrium above 4.4 cm, PDF p20 [1671], ref 58 (Reddy, Circulation 2018;138:861). The systemic pocket already holds four of these (`bmi`, `drugs`, `af`, `age`), and its dyspnea rule rests on HFA-PEFF alone, a consensus whose cut-offs its own card embargoes. Reddy is a derivation against an invasive standard. Card it from the primary: the chapter's list adds a left atrial diameter and gives E/e′ no cut-off, so it is not the published score as written.

3. **A wedge on a diuretic can hide the left heart.** The patient with HFpEF risk factors, a wedge of 13 to 15 mmHg and standing diuretic therapy is the one most easily misfiled as pre-capillary. The chapter describes 500 mL of saline over 5 minutes, with a wedge above 18 pointing to left heart disease, and says no criteria are agreed, PDF p17 [1670], ref 55 (Vachiery, Eur Respir J 2019;53:1801897). The wedge is read at end expiration, because respiratory swings bias toward pre-capillary disease, same page. Invasive exercise testing made the HFpEF diagnosis in 20 percent of those referred, PDF p17, section reference 56 (Oldham, Circ Res 2018;122:864). Bearing: this is the engine's `confoundedBy` idea outside the renin. The treated hypertensive with dyspnea is on the drug that normalizes the reading, and the cardiorenal row "Decongested, creatinine rising" is the state in which a catheter under-reads the left atrium. The 18 is contested by the chapter itself: a state, never a number.

4. **Sleep apnea and obesity enter on both sides of the capillary, and apnea alone rarely explains more than mild pulmonary hypertension.** Sleep apnea is a risk factor through left heart disease, PDF p3 [1658], and a pre-capillary group 3 cause, Table 88.1 and Figure 88.10, PDF p3 and p20. Chronic pulmonary hypertension from sleep apnea is called uncommon, almost always mild and possibly reversible with noninvasive ventilation, and rising obesity is why it is an overlooked risk factor, PDF p8 [1662]. No reference sits on those sentences (the chapter points to its Chapter 89; the section reference is 36, Nathan, Eur Respir J 2019;53:1801914). A sleep study is advised in otherwise unexplained pulmonary hypertension, PDF p13 to p14, and sleep apnea is called common to both left heart and lung disease, PDF p23 [1674]. Differential point for the `osa` overlay: more than mild pulmonary hypertension in an apneic hypertensive is not explained by the apnea, so the left heart, hypoventilation, lung disease and thromboembolic disease stay open. Caution: the chapter attributes the hypoxemia of sleep apnea to hypoventilation, which merges two entities; do not card the mechanism from here.

5. **Echo and ECG signs that separate left atrial hypertension from pulmonary vascular disease.** A left atrial diameter above 4.4 cm goes with left atrial hypertension. A notch in the RV outflow Doppler envelope with a short acceleration time and a normal left atrium suggests a resistance above 3 Wood units. LV hypertrophy and left atrial enlargement on the ECG lean toward left heart disease. All PDF p13 [1667], with no reference on the sentences (nearest is 38, the 2015 ESC/ERS guideline). Echo PASP correlates with catheter at r 0.60 to 0.77, and a third of patients with proven pulmonary hypertension have no measurable tricuspid jet, PDF p13, ref 47 (O'Leary, J Am Heart Assoc 2018;7:e009362). Bearing: `lvh`, `diastolic`, and the left atrial volume index of 34 mL/m2 in `af.substrate`. The chapter's linear diameter and the pocket's indexed volume measure one thing two ways: record the divergence, do not adopt the diameter.

6. **Cardiorenal: a failing right ventricle produces the same picture, and more quietly than expected.** Kidney injury leads the chapter's list of systemic consequences of right heart failure, through low output and raised right atrial pressure, PDF p11 [1665], ref 2 (Rosenkranz, Circulation 2020;141:678), and renal failure is called an event that should change therapy, PDF p22 [1673]. REVEAL 2.0 scores eGFR at 60 and systemic systolic at 110, PDF p19, ref 57 (Benza, Chest 2019;156:323); the comparators were lost in extraction and the direction is inferred. Pulmonary arterial hypertension carries secondary hyperaldosteronism and raised catecholamines that track hemodynamics, PDF p11, ref 45 (Maron and Leopold, Circulation 2015;131:2079), and a third of trial patients were on a potassium-sparing diuretic, PDF p21, same reference. When the right ventricle fails, PA pressure may be only mildly raised despite severe remodeling, PDF p11, unreferenced. Bearing: the cardiorenal pocket holds `cvp`, `jvp` and a preserved `lvef` and has no input saying the congestion is right-sided from pulmonary vascular disease. Congested with a rising creatinine and a preserved ejection fraction has this in its differential, and a modest PASP does not close it. The chapter's low-output figure here is a cardiac index below 2.1, PDF p22, ref 38, beside the pocket's 2.2 from Stevenson: two numbers answering two questions. For the slider ruling: the chapter's one systemic pressure condition is a systolic above 85 before vasodilator challenge in transplant assessment, PDF p23 [1674], ref 55. It is a coincidence and not a source for the floor.

### Part 2. Does the chapter's framing support the owner's lens?

Largely yes, with one hard boundary. The chapter runs two classifications at once and titles its first table as the overlap between them: three hemodynamic categories, each listing several clinical groups that can occupy it, with miscellaneous causes under all three, PDF p3 [1658], Table 88.1, after ref 12 (Simonneau, Eur Respir J 2019;53:1801913). All three require a mean PA pressure above 20 mmHg; then a wedge of 15 or below with a resistance of 3 Wood units or more is pre-capillary, a wedge above 15 with a resistance below 3 is isolated post-capillary, and a wedge above 15 with a resistance of 3 or more is combined. Combined disease is called "an overlapping pathophenotype": a post-capillary process that has remodeled the arteries, about 15 percent of all pulmonary hypertension, sharing its risk factors with the isolated form (diabetes, ischemic and valvular disease, HFpEF) and supported by autopsy evidence of venous arterialization in HFpEF and HFrEF, PDF p3, p5 and p8, refs 12, 39 (Assad, JACC 2016;68:2525) and 8 (Fayyaz, Circulation 2018;137:1796). Left heart and lung disease together are called common, PDF p13, and managing group 2 starts by looking for undiagnosed group 3 disease and the reverse, PDF p23. Group 5 is multifactorial by name: sickle cell disease is given three mechanisms in one patient (pre-capillary, post-capillary from LV dysfunction, thromboembolic in up to a quarter of those with pulmonary hypertension), PDF p25, ref 67 (Gladwin, Lancet 2016;387:2565), and sarcoidosis two, ref 66. Wood's 1950s scheme had six mechanisms, the sixth multifactorial, PDF p2, ref 11 (Newman, Chest 2020). So a hemodynamic category as a location that holds several named causes is faithful to the chapter's own table. Three limits have to be built in. Some combinations are incompatible, and pulmonary arterial hypertension excludes post-capillary disease, PDF p3, ref 1: group 1 is reached by exclusion, and two cells are empty by definition, not held open. The location is a reading under conditions: diuresis, a failing right ventricle, exercise and a fluid load each move the patient between categories. And unlike the systemic pocket, the cause decides whether a drug class helps or harms: vasodilators repurposed to left heart or lung disease gave negative or mixed results, PDF p23, ref 64 (Maron and Ryan, Circulation 2019;139:1861), and in veno-occlusive disease they can cause pulmonary edema, PDF p21. The map can hold several causes in a cell; it cannot blur which one licenses targeted therapy.

### Part 3. If a pulmonary hypertension pocket is asked for: one map

**Axes.** Rows are the hemodynamic profile at catheterization; columns are the five clinical groups as cause classes. Six rows by five columns, 30 cells: 22 hold an entity the chapter names or describes, 8 are vacant with a reason. The four resting rows partition every triplet of mean PA pressure, wedge and resistance, as the systemic pattern rules partition every pressure pair.

| Row | 1 Arterial | 2 Left heart | 3 Lung, hypoxia | 4 Obstruction | 5 Multifactorial |
|---|---|---|---|---|---|
| At rest mPAP 20 or less, symptomatic | Exercise-unmasked vascular disease | Occult HFpEF | Exertional hypoxemia, ventilatory limit | Thromboembolic disease without PH | Extraction disorder, low filling |
| mPAP over 20, wedge 15 or less, PVR under 3 | Shunt or portal high output | Left heart, wedge lowered by diuresis | vacant | vacant | Anemia, sickle cell, pregnancy, athlete |
| Pre-capillary: wedge 15 or less, PVR 3 or more | PAH class cell, veno-occlusive included | Left heart phenotype, normal wedge (contested) | COPD, fibrosis, sleep-disordered breathing, altitude | CTEPH | Sickle cell, sarcoid |
| Isolated post-capillary: wedge over 15, PVR under 3 | vacant by definition | HFpEF, HFrEF, valve, stiff left atrium, obstructive HCM | vacant | vacant | Sarcoid, sickle cell LV dysfunction |
| Combined: wedge over 15, PVR 3 or more | vacant by definition | Left heart with arterial remodeling | Lung disease or apnea on a raised wedge | vacant | Multifactorial, raised wedge |
| Right ventricle failing (gated) | Syncope, angina, low index | Left heart with RV failure | Decompensated cor pulmonale | CTEPH with right heart failure | vacant |

The second row has no name in Table 88.1; the text describes it (high flow, anemia, pregnancy, athletes, PDF p3) and it is Wood's hyperkinetic type. Wood's mechanisms are the historical source for a mosaic layer, as Page is for the systemic pocket, carded from Wood and not from the chapter.

**Minimum inputs, thresholds as the chapter gives them.** Catheter: mean PA pressure above 20 mmHg supine at rest (refs 12, 13); wedge above 15, or 12 as the conservative alternative, at end expiration (ref 12); resistance 3.0 Wood units or more (ref 12); cardiac index with method (ref 54); right atrial pressure 8 and 14, index 2.0 and 2.5, mixed venous saturation 60 and 65 percent as risk bands (ref 38); diastolic gradient 7 or more (ref 55); vasoreactivity as a fall of 10 or more to 40 or less (ref 1). Resistance and the gradients are derived values, and wedge below mean PA pressure is a `couple`. Echo as states: estimated PASP, RV size and function, right atrial area, effusion, outflow notch, left atrial size, LV geometry and filling grade. History and tests: prior embolism, connective tissue disease, HIV, liver disease, shunt, family history, drug or toxin exposure, lung disease, sleep apnea, obesity, hypertension with drug count, atrial fibrillation, sickle cell, sarcoid, altitude, pregnancy, current diuretic; DLCO, V/Q scan, chest CT, oximetry, walk distance, natriuretic peptide.

**Can't miss.** Thromboembolic disease: a V/Q scan was done in 16 percent of 340 patients with severe pulmonary hypertension, PDF p14, ref 49. Left heart disease read as arterial disease. Veno-occlusive disease before a vasodilator, PDF p21 to p22, Table 88.6 after Montani 2016. An intracardiac shunt. The vasoreactive 5 percent. Pregnancy in arterial disease, PDF p25.

**Emergency states.** Syncope, angina, hypotension with cool limbs or altered mentation, cardiac index below 2.1, PDF p11 and p22, ref 38. Pulmonary edema after a vasodilator. General anesthesia, PDF p25, ref 68. High-altitude pulmonary edema, PDF p24, ref 65.

**Flagged: the chapter predates the 2022 ESC/ERS guideline and the 7th World Symposium. Each needs a card from the newer document; none is resolved here.**
- Resistance of 3 Wood units, for pre-capillary and for the isolated versus combined split. The chapter itself reports risk from about 2.2, PDF p3 to p4, ref 17.
- The wedge cut-off of 15 and the alternative of 12.
- Whether newer guidance names the row 2 combination.
- Exercise pulmonary hypertension: the chapter uses age-specific peak values (Table 88.5, ref 56) and says no criteria are agreed.
- The fluid challenge volume and the wedge of 18; the diastolic gradient of 7.
- Vasoreactivity criteria and agents.
- Risk stratification (2015 three-stratum table, REVEAL 2.0) and the low-risk goals.
- The Table 88.2 subgroups, including where sleep-disordered breathing and hypoventilation sit.
- Treatment: 14 approved agents, initial dual oral therapy, warfarin preferred in thromboembolic disease, the term CTED.
- The echo probability step in Figure 88.10, which gives no thresholds at all.
- Transplant figures (resistance above 5, gradient above 16) need their own primary source.

**Carding cautions.** The text extraction dropped every comparator in Figure 88.10 and both risk tools; read them from the PDF. TAPSE is 1.7 cm or less in the text and below 1.8 in Table 88.4. Vasoreactivity is printed with a fall or no change in cardiac output, which reads as a misprint. Fractional area change is printed over the end-systolic area. Veno-occlusive incidence is 0.1 to 0.2 per million on PDF p8 and 1 to 2 per million in Table 88.6. Reference 31 carries the journal citation of reference 30; references 48 and 61 are one paper.

# Rulings of the panel (17 Dec 2026)

The owner directed that the respective members of the panel rule on the open questions from evidence. Each ruling names its primary source, the level it was read at, and the exact change to build. Where two seats differ on the shape of the left panel, the fewest inputs wins unless a safety alert needs the input.


## Rulings: Therapeutics and crisis

### Therapeutics and crisis seat: rulings from evidence

Panel seat: therapeutics and crisis. Date: 17 Dec 2026. Repo read-only; nothing under `/home/claude/ramani` was changed. Each ruling below is decided. Nothing is handed back as a tie. Two residual notes for the owner are at the end, each with the default already applied.

How each source was read is stated beside it. "Full text" means the text itself was opened: the 2025 AHA/ACC guideline from the local extraction of the owner's Circulation PDF (`/home/claude/work/aha.txt`), the 2026 AHA/ASA stroke guideline from its PDF, and three papers through PubMed Central. "Abstract" means the PubMed abstract only. Bibliographic data and abstracts are from PubMed (National Library of Medicine); DOIs are given for every article used.

Shorthand for existing cards, all under `/home/claude/ramani/evidence/hypertension/`:
- AHA25 = `00-guidelines/2025-AHA-ACC.md` (Jones 2025, PMID 40811497, DOI 10.1161/CIR.0000000000001356)
- ESH23 = `00-guidelines/2023-ESH.md` (Mancia 2023, PMID 37345492, DOI 10.1097/HJH.0000000000003480)
- ESC24 = `00-guidelines/2024-ESC.md` (McEvoy 2024, PMID 39210715, DOI 10.1093/eurheartj/ehae178)
- I4 = `02-targets-outcomes/2024-INTERACT4.md` (Li 2024, PMID 38752650, DOI 10.1056/NEJMoa2314741)
- AUDIT = `07-matrix-audit/cell-audit.md`

New sources opened for these rulings:

| Tag | Source | PMID, DOI | Level read |
|---|---|---|---|
| AIS26 | Prabhakaran 2026, AHA/ASA guideline for early management of acute ischemic stroke, Stroke 57:e316 | 41582814, 10.1161/STR.0000000000000513 | Full text of sections 2.3 and 4.3 (ahead-of-print PDF). A correction exists, PMID 42507797; its content was not reviewed |
| BIHS23 | Kulkarni 2023, British and Irish Hypertension Society position on hypertensive crisis, J Hum Hypertens 37:863 | 36418425, 10.1038/s41371-022-00776-9 | Full text (PMC10539169) |
| ESC19 | van den Born 2019, ESC Council on Hypertension position on hypertensive emergencies, Eur Heart J Cardiovasc Pharmacother 5:37 | 30165588, 10.1093/ehjcvp/pvy032 | Abstract (PMC returns no full text) |
| AHA24 | Bress 2024, AHA scientific statement, elevated BP in the acute care setting, Hypertension 81:e94 | 38804130, 10.1161/HYP.0000000000000238 | Abstract |
| JAHA22 | Boulestreau 2022, malignant hypertension perspectives, J Am Heart Assoc 11:e023397 | 35289189, 10.1161/JAHA.121.023397 | Full text with its definitions table (PMC9075423) |
| JACC24 | Boulestreau 2024, malignant hypertension as a systemic disease, J Am Coll Cardiol 83:1688 | 38658108, 10.1016/j.jacc.2024.02.037 | Abstract |
| HAMA24 | Boulestreau 2024, first 302 patients of the HAMA cohort (ESH working group), J Hypertens 42:2131 | 39351849, 10.1097/HJH.0000000000003851 | Abstract |
| MAISONS26 | Maisons 2026, renal histology in malignant hypertension, systematic review, Hypertension 83:177 | 41185998, 10.1161/HYPERTENSIONAHA.125.25069 | Abstract |
| HALIMI22 | Halimi 2022, blood pressure in 563 adjudicated thrombotic microangiopathies, BMC Nephrol 23:39 | 35057750, 10.1186/s12882-022-02672-3 | Abstract. Already cited V in AUDIT item 29 |
| FUGATE10 | Fugate 2010, 120 cases of PRES, Mayo Clin Proc 85:427 | 20435835, 10.4065/mcp.2009.0590 | Abstract |
| QURESHI07 | Qureshi 2007, pressure at presentation in 563,704 strokes, Am J Emerg Med 25:32 | 17157679, 10.1016/j.ajem.2006.07.008 | Abstract |
| DRIP | Agarwal 2009, dry-weight reduction in hypertensive hemodialysis patients, Hypertension 53:500 | 19153263, 10.1161/HYPERTENSIONAHA.108.125674 | Abstract |
| HDPAL | Agarwal 2014, atenolol or lisinopril on hemodialysis, Nephrol Dial Transplant 29:672 | 24398888, 10.1093/ndt/gft515 | Abstract |
| AGARWAL06 | Agarwal 2006, dialysis-unit against interdialytic ambulatory pressure, Clin J Am Soc Nephrol 1:389 | 17699236, 10.2215/CJN.01891105 | Abstract |
| EURECA17 | Sarafidis 2017, ERA-EDTA and ESH consensus on hypertension in dialysis, J Hypertens 35:657 | 28157814, 10.1097/HJH.0000000000001283 | Abstract |
| KDIGO20 | Flythe 2020, KDIGO Controversies Conference on BP and volume in dialysis, Kidney Int 97:861 | 32278617, 10.1016/j.kint.2020.01.046 | Full text, measurement and target sections (PMC7215236) |
| GEYSKES79 | Geyskes 1979, clonidine withdrawal, mechanism and frequency, Br J Clin Pharmacol 7:55 | 760743, 10.1111/j.1365-2125.1979.tb00897.x | Abstract |
| REID77 | Reid 1977, clonidine withdrawal and noradrenaline, Lancet 1:1171 | 68274, 10.1016/s0140-6736(77)92715-5 | Abstract |
| HUNYOR73 | Hunyor 1973, clonidine withdrawal and its management, Br Med J 2:209 | 4700009, 10.1136/bmj.2.5860.209 | Abstract |
| HOUSTON81 | Houston 1981, abrupt discontinuation of antihypertensive therapy, South Med J 74:1112 | 6116286, 10.1097/00007611-198109000-00026 | Abstract |

Not opened and therefore not relied on: Qureshi 2008 (Circulation 118:176, PMID 18606927) and Hansson 1973 (Am Heart J 85:605, PMID 4697628), neither of which has an abstract in PubMed. ESC24 section 10.1.1 was read through a fetch tool's summary of the publisher page and not directly, so it is used at S and never for a number.

---

### 1. Organ-defined emergencies: cells or band

**RULING.** They stay in the band over the map and in the can't-miss list and do not enter the crisis cells as causes: every guideline that defines an emergency names the injured organ as the damage that sets the pace and the agent, and the cells answer the other question, what drove the pressure.

**EVIDENCE.**
- AHA25, full text, e180: an emergency is a pressure above 180 or 120 with acute target-organ damage, and the synopsis lists pulmonary edema, encephalopathy, intracerebral hemorrhage, ischemic stroke, acute kidney injury and dissection as forms of that damage. Figure 9 (e185) adds PRES, retinal hemorrhage, papilledema and acute coronary syndrome to the same list. Card holds the definition (section 11, V); the list of injuries and the figure legend are not yet in the card.
- AHA25, full text, e181, section 6.2.1: treatment depends on "the causal condition or emergency consequences". The guideline itself keeps two axes. Table 27 (e183) has one row per injured organ and a separate row for a driver, acute sympathetic discharge or catecholamine excess, and Table 26 (e182) lists the causal states for phentolamine: pheochromocytoma, an MAO inhibitor interaction, cocaine, amphetamine and clonidine withdrawal. Not in the card.
- ESC19, abstract: the type of acute organ damage is the principal determinant of the drug, the target and the time frame. ESH23 Table 24 (carded V-am) is built the same way, one row per injured organ.
- BIHS23, full text: in ischemic stroke and subarachnoid hemorrhage the pressure rise may not be the immediate cause of the emergency state but coexists with it.
- No source read classifies an organ emergency by a mechanism column. Entering encephalopathy under Vascular as a cause would state that the encephalopathy raised the pressure, and the project rule that damage is never a cause already forbids it.

**BUILD.**
1. No organ-defined emergency is added to any cell's `causes`. The earlier proposal from this seat (Table 2 of `therapy.md`, Vascular holding four) is withdrawn.
2. Finding `neuro_sx`: relabel "Acute neurological features: confusion, seizure, visual loss or focal deficit". No new input.
3. `cantMiss`, add:
   - `ich`: label "Intracerebral hemorrhage"; window "After imaging: a systolic of 150 to 220 comes to 130 to under 140 and is held for 7 days"; cue "Focal deficit, headache, vomiting or a falling level of consciousness. Only the scan separates it from an ischemic stroke"; `detectedBy` ["crisis.enceph", "neuro.below.severe"]; src V; cards AHA25, I4.
   - `ais`: label "Acute ischemic stroke"; window "After imaging: no acute lowering below 220 over 120 unless reperfusion is planned, and below 185 over 110 before thrombolysis"; cue "Focal deficit. The pressure is in part the response to the stroke and falls on its own over days"; `detectedBy` ["crisis.enceph", "neuro.below.severe"]; src V; cards AHA25, I4, the new AIS26 card.
   - `malignant`: label "Malignant hypertension"; window "Several hours: mean pressure down 20 to 25 percent"; cue "Hemorrhages, exudates or papilledema at a severe pressure, often with no symptoms. Look for hemolysis and acute kidney injury"; `detectedBy` ["crisis.retina"]; src S; cards ESH23, AUDIT. Today `crisis.retina` says "Can't miss" and no item answers to it.
   - `acs`: label "Acute coronary syndrome"; window "First hour: systolic below 140"; cue "Ischemic chest pain or a new ischemic ECG change with a raised pressure"; `detectedBy` ["crisis.acs"]; src S; cards ESH23, AHA25. This one costs an input, because an item nothing can detect is forbidden: finding `ischemia`, toggle, group Presentation, label "Ischemic chest pain or new ischemic ECG change"; rule `crisis.acs`, when `ischemia` and systolic 140 or more, shift crisis row 2 and no cell, station 2, priority 1, grade E, cutoffs S, alert "Can't miss: acute coronary syndrome with a raised pressure. Systolic below 140 in the first hour with nitroglycerin, esmolol or labetalol, and no beta blocker with pulmonary edema." Its `because` says what `crisis.pe` already says of its own floor: 140 is the ESH target used as a floor, and it only separates this from a coronary syndrome at a normal pressure. Without it the engine's only chest pain at a severe pressure is aortic.
   - `tma`: see ruling 2.
   - `pheo` (existing): add "crisis.toxic" and "crisis.withdrawal" to `detectedBy`. Its cue already names stimulants and MAO inhibitors, which its one detecting rule never reads, and AHA25 Table 26 groups all of them as catecholamine excess.
4. Driver lists for the crisis cells. A cell is a location and holds more than one culprit, and these are culprits of the pressure, never injured organs.
   - `crisis.volume`, name unchanged. Causes: "Afterload rise with fluid redistribution" (`suspectedBy` crisis.pe; AUDIT, PMID 18279771); "Bilateral renal artery stenosis or stenosis to a solitary kidney" (overlay renovascular; `suspectedBy` crisis.pe, exam.bruit; `05-secondary-other/topic-atherosclerotic-renal-artery-stenosis`, AUDIT PMID 2900930); "Interdialytic volume overload" (overlay ckd; `suspectedBy` the new `dialysis` rule of ruling 5).
   - `crisis.neuro`: see ruling 4.
   - `crisis.vascular`: unchanged, single entity.
   - `crisis.endocrine`: single entity stays. Replace "Acute crisis drugs are not yet carded" with "For the crisis itself the 2025 guideline lists phentolamine, nicardipine or clevidipine, and does not make the tumour a reason for the first-hour targets." Add AHA25 to its cards.
   - `crisis.renal`: see ruling 6.
   - `crisis.metabolic`: causes become Cocaine, Amphetamines, MAO inhibitor with tyramine or a sympathomimetic. Clonidine leaves (ruling 4), and the ReHOT card leaves with it. Add AHA25 (Table 26). The alert of `crisis.toxic` becomes "Sympathomimetic or MAO inhibitor crisis: a benzodiazepine first for a stimulant, then phentolamine, nicardipine or clevidipine, and no beta blocker alone." The benzodiazepine line is BIHS23 Table 13, full text; the three agents are AHA25 Tables 26 and 27; the beta blocker caution stays classic teaching at S. The sentence in the cell's teach that calls the sequence secondary-sourced can go.
5. One pearl, src V, cards AHA25: "In a hypertensive emergency the injured organ sets the pace and the agent, and what drove the pressure sets the specific treatment. The band names the first and the cell names the second."
6. Card lines. AHA25 section 11, add: "Common forms of acute target-organ damage: pulmonary edema, encephalopathy, intracerebral hemorrhage, ischemic stroke, acute kidney injury, dissection [V e180 synopsis]; Figure 9 adds PRES, retinal hemorrhage, papilledema and acute coronary syndrome [V e185]. Table 26: phentolamine for catecholamine excess, named as pheochromocytoma, an MAO inhibitor interaction, cocaine, amphetamine and clonidine withdrawal; nitroprusside to be avoided in acute cerebrovascular disease [V e182]. Table 27: aortic dissection esmolol or labetalol with beta blockade before a vasodilator; pulmonary edema clevidipine, nitroglycerin or nitroprusside with beta blockers contraindicated; acute coronary syndrome esmolol, labetalol, nicardipine or nitroglycerin; acute kidney injury clevidipine, fenoldopam or nicardipine; acute sympathetic discharge or catecholamine excess clevidipine, nicardipine or phentolamine [V e183]." `PRIOR-DECK.md` can then mark slide 66, the agent by organ table, as carded.

**CONFIDENCE.** High. The definition and both tables were read in full text; the design follows the guideline's own two axes and the project's damage rule.

---

### 2. The silent zone below 180 over 120

**RULING.** The crisis row and the word emergency stay at above 180 or 120, which is the newest definition that addresses the question, and a recorded organ injury or intoxication below it fires an evaluation alert in the can't-miss band that lights no crisis cell and says what the pressure does not explain.

**EVIDENCE.**
- AHA25, full text, e180: the definition carries the number, and its own footnote sends stroke and pregnancy to other sections where treatment starts lower: intracerebral hemorrhage from a systolic of 150 (e165, carded V), a thrombolysis candidate from 185 over 110 (e165, carded V), pregnancy from 160 over 110 (carded V), dissection with a target and no floor. So within the newest guideline the threshold defines a term and does not bound the injuries that need a pace.
- BIHS23, full text: sets no pressure cut-off for an emergency, on the ground that "there cannot be a single cut off value of BP that is too low" to injure an organ, and gives preeclampsia at 160 over 100 as its example. Older than AHA25, so it is recorded as the divergence and does not move the row.
- ESC19 and AHA24, abstracts: both define the emergency by acute organ damage and put no number in the definition as abstracted. ESC24 (card, V-text) uses 180 over 110.
- FUGATE10, abstract: in 120 cases of PRES the peak systolic ranged from 160 to 268 and the peak diastolic from 60 to 144; hypertension was the etiology in 61 percent, cytotoxic drugs in 19, sepsis in 7 and preeclampsia or eclampsia in 6, and 45 percent had autoimmune disease.
- HALIMI22, abstract: of 563 adjudicated thrombotic microangiopathies 43.1 percent presented with a normal pressure; 17 of 18 patients with TTP were normotensive or grade 1; and pressure could not separate isolated malignant hypertension (median 220 over 132) from malignant hypertension with atypical HUS (223 over 131).
- The pocket's own pearl `urgency-retired` already says the injured organ and not the number makes the emergency. Five rules then stay silent on a recorded injury at 170 over 110, and a toggle that changes nothing is the defect the file names under "Nothing on the panel is there for show".

**BUILD.** Three rules, each the complement of an existing pressure-gated rule. Each has shift none on the crisis row, station 2, priority 2, grade E, cutoffs V.
1. `neuro.below.severe`: when `neuro_sx` and not (systolic above 180 or diastolic above 120). Alert: "Acute neurological features below 180 over 120: not a hypertensive emergency by the 2025 definition, and the brain still needs imaging now. Intracerebral hemorrhage is treated from a systolic of 150 and a thrombolysis candidate from 185 over 110, and PRES occurs below severe range with cytotoxic drugs, autoimmune disease, sepsis and eclampsia." Detects `ich`, `ais` and `enceph`. Cards AHA25, I4, `06-physiology/08-target-organs`.
2. `tma.below.severe`: when `aki_hemolysis`, not `scleroderma`, and not severe. Alert: "AKI or microangiopathic hemolysis below 180 over 120: the pressure does not explain it. Of 563 adjudicated thrombotic microangiopathies 43 percent presented with a normal pressure, and 17 of 18 with TTP were normotensive or grade 1. Send ADAMTS13 with the smear, and think TTP, complement-mediated HUS, HELLP or a drug before malignant hypertension." Cards AUDIT.
3. `toxic.below.severe`: when `intoxication` and not severe. Shift overlay `drugs` 2. Alert: "Stimulant intoxication or an MAO inhibitor interaction below 180 over 120: treat the syndrome and not the number, a benzodiazepine first for a stimulant, and no beta blocker alone." Station 3. Cards `05-secondary-other/topic-drug-substance-induced-hypertension`, AHA25.
4. New can't-miss item `tma`: label "Primary thrombotic microangiopathy"; window "Hours"; cue "AKI or microangiopathic hemolysis, at any pressure. Pressure does not separate malignant hypertension from complement-mediated HUS"; `detectedBy` ["tma.below.severe", "crisis.renal"]; src V once the card line below is in.
5. Divergence `emergency`: append to the European value "; BIHS 2023 sets no cut-off, the organ injury defines it", and add the three new rule ids to `links`. `00-guidelines/comparison-table.md`, row "Emergency definition", gets the same clause with [V, BIHS23 full text].
6. Card lines. AUDIT item 29, add the three HALIMI22 figures above (the card today holds only the last). `06-physiology/08-target-organs.md` section 6, add the FUGATE10 pressure ranges and etiologies, tagged V at abstract level.
7. Gate: `tests/pockets.test.ts` should sweep every Presentation toggle of every pocket across the pressure range and fail on one that fires nothing at some pressure, so the zone cannot reopen with the next toggle. `tests/overcall.test.ts` keeps holding that none of the three lights the crisis row.

**CONFIDENCE.** High that an alert must fire and that the row stays closed. Medium on the two alert figures until the HALIMI22 full text is opened; the abstract states all three.

---

### 3. Acute stroke: placement, pace and the encephalopathy alert

**RULING.** Stroke sits in the band and in the can't-miss list and never in a cell, the scan comes before any pace because the three diagnoses behind one presentation take three different paces, and the alert is rewritten so imaging leads.

**EVIDENCE.** Paces, each from the newest guidance that addresses it.

| Diagnosis | Pace | Source |
|---|---|---|
| Ischemic stroke, IV thrombolysis | Below 185 over 110 before, COR 1 B-NR; below 180 over 105 for at least 24 hours after, COR 1 B-R; a systolic target below 140 after thrombolysis adds nothing, COR 3 No Benefit B-R | AIS26 section 4.3, full text; AHA25 e165 agrees, carded V |
| Ischemic stroke, thrombectomy | At or below 185 over 110 before, COR 2a; at or below 180 over 105 during and for 24 hours after, COR 2a; after successful recanalization a systolic target below 140 for 72 hours is harmful, COR 3 Harm A | AIS26 4.3, full text; AHA25 e165 to e166, carded V |
| Ischemic stroke, no reperfusion | Below 220 over 120, starting or restarting drugs in the first 48 to 72 hours does not prevent death or dependency, COR 3 No Benefit A; at 220 over 120 or higher the benefit is uncertain, COR 2b C-EO, and the text advises an initial fall of 15 percent if treated; a coronary event, heart failure, dissection or preeclampsia overrides, COR 1 C-EO; the pressure falls on its own in about 75 percent within days | AIS26 4.3, full text. AHA25 gives the 15 percent as 2b C-LD: same class, and the newer wording wins |
| Before the scan | Intensive lowering in the ambulance to a systolic of 130 to 140 does not improve outcome, COR 3 No Benefit B-R; prehospital nitroglycerin is potentially harmful, COR 3 Harm A | AIS26 section 2.3, full text; the trial is I4, carded V: better in hemorrhage, OR 0.75, worse in ischemia, OR 1.30 |
| Intracerebral hemorrhage | Systolic 150 to 220: to 130 to under 140, held at least 7 days, stopping drugs below 130, COR 2a A; above 220, never below 130, COR 3 Harm | AHA25 e165, carded V. AIS26 does not address hemorrhage |
| Encephalopathy or PRES | No compelling condition: systolic down by no more than 25 percent in the first hour, then below 160 over 100 over 2 to 6 hours, then 130 to 140 over 24 to 48 hours, COR 1 C-LD | AHA25 e180, carded V. ESH23 Table 24: mean pressure down 20 to 25 percent at once |

- QURESHI07, abstract: more than 60 percent of 563,704 patients with stroke had a raised systolic on arrival. With the 75 percent spontaneous fall this is the evidence that in stroke the injured organ is also driving the pressure, which is why its pace is the slowest on the list.
- BIHS23, full text: hypertensive encephalopathy is a diagnosis of exclusion. ESC24 section 10.1.1, at S: focal signs are rare in encephalopathy and should raise stroke.
- The present alert gives the encephalopathy pace before the scan. Applied to an unimaged ischemic stroke below 220 over 120 that is a fall the newest guideline grades No Benefit, in the direction the carded trial found harmful.

**BUILD.**
1. `crisis.enceph` alert becomes: "Can't miss: acute neurological features at a severe pressure. Image the brain before setting a pace, because the scan chooses between three: hemorrhage with a systolic of 150 to 220, down to 130 to under 140; ischemic stroke, no lowering below 220 over 120 unless reperfusion is planned, then below 185 over 110; neither, hypertensive encephalopathy or PRES, no more than 25 percent in the first hour." Add I4 and the AIS26 card to its cards. Its `because` gains: "The same presentation is three diagnoses with three paces, and lowering before imaging helped hemorrhage and harmed ischemia in INTERACT4."
2. `cantMiss.enceph`: window becomes "After imaging excludes stroke: no more than 25 percent in the first hour"; cue becomes "Confusion, seizure or visual loss with pressure above 180 or 120, and no focal deficit. A diagnosis of exclusion".
3. Test me: for a patient in whom `crisis.enceph` or `neuro.below.severe` leads, imaging is the correct first step and any pace offered before it is a distractor.
4. One new card, `00-guidelines/2026-AHA-ASA-AIS.md`, holding the eleven recommendations in the table above with section, COR and LOE, tagged V, and a line that the published correction has not been reviewed. Add it to `00-guidelines/00-INDEX.md`. In I4, "What it changed" moves from S to V with "AIS26 section 2.3: field lowering to 130 to 140, COR 3 No Benefit, B-R". In AHA25 section 16, add one line: "For ischemic stroke AIS26 is newer and agrees; it grades lowering at 220 over 120 or higher 2b C-EO."
5. `stroke.secondary` already says the high pressure belongs to the acute phase. No change.

**CONFIDENCE.** High. Every pace was read in guideline full text or is carded V.

---

### 4. Clonidine withdrawal

**RULING.** Neurogenic: it is rebound central sympathetic outflow, the pocket already files it there in the systolic and diastolic row, and the first step is to give the missed dose back.

**EVIDENCE.**
- GEYSKES79, abstract: in 14 patients stopped abruptly, urinary noradrenaline rose in step with pressure and heart rate, renin fell at first, and the authors attribute the syndrome to sympathetic overactivity without the renin system; beta blockers did not prevent the pressure rise.
- REID77, abstract: pressure returned to pretreatment levels within 24 to 48 hours, symptoms began 18 to 20 hours after the last dose, and plasma noradrenaline and urinary catecholamines rose at 24 to 72 hours.
- HUNYOR73, abstract: the rebound was reproducible, came with a rise in urinary catecholamines, and was controlled promptly with intravenous phentolamine and propranolol together.
- HOUSTON81, abstract: when a discontinuation syndrome develops, giving the stopped drug again is the most appropriate treatment. It is a review, so this stays S.
- AHA25, full text: abrupt discontinuation gives rebound hypertension with a noradrenaline surge (e184); clonidine must be tapered (Table 13); severe hypertension without organ injury is treated by reinstating or intensifying oral drugs (e180); phentolamine is listed for clonidine withdrawal among the catecholamine excess states (Table 26, e182).
- Inside the pocket: `sdh.neuro` lists "Alcohol, sedative or clonidine withdrawal" as a sympathetic driver while `crisis.metabolic` lists "Abrupt clonidine withdrawal" carded to ReHOT, a fourth-drug trial that reports nothing on withdrawal. Two rows, two columns, one mechanism, and two first steps from two alerts.

**BUILD.**
1. `crisis.neuro`: rename "Autonomic crisis", the owner's original name for this cell and the class name a cell with several causes requires. Entity grade stays C. Causes:
   - "Baroreflex failure after neck irradiation or carotid surgery": `suspectedBy` ["crisis.baroreflex"]; src S; cards AUDIT (PMID 12034659), AHA25 (Table 27 names post-endarterectomy status under acute sympathetic discharge).
   - "Abrupt withdrawal of a central alpha-2 agonist": `recordedBy` ["crisis.withdrawal"]; src S; cards `03-drugs-resistant/drug-classes`, AHA25.
   - Autonomic dysreflexia is not authored as a cause until it has a card (AUDIT tags it U). The teach sentence that names it stays.
   Teach: "Pressure driven by autonomic outflow with the brake gone. Baroreflex failure gives volatile pressure with hypotensive valleys. Rebound after a central alpha-2 agonist is stopped comes with a noradrenaline surge, and its treatment is the missed dose. Neither answers to escalating generic drugs. Autonomic dysreflexia follows a trigger below a cord lesion; its management is not yet carded."
2. New rule `crisis.withdrawal`: when `central` is on, `adherence` is "gaps reported" or "not taking", and the pressure is above 180 or 120. Shift crisis row 2 and `crisis.neuro` 4 with `cause` set to the withdrawal cause. Station 2, priority 1, grade E, cutoffs V. Alert: "Central-agent withdrawal at a severe pressure: rebound sympathetic outflow. Give the missed dose back. With acute organ injury, phentolamine or labetalol, and never a beta blocker alone." Cards `03-drugs-resistant/drug-classes`, AHA25. It reads recorded facts the engine already holds, so no new input.
3. Finding `intoxication`: relabel "Stimulant intoxication or MAOI interaction". `crisis.toxic` because: strike clonidine withdrawal.
4. `sdh.neuro`, cause `withdrawal`: replace the ReHOT card with `03-drugs-resistant/drug-classes`.
5. One statement, one sentence: "Give the missed dose back" is the phrase in `crisis.withdrawal`; `sympathetic.driver` already says a missed dose is the driver to treat; `drug.central.rebound` is unchanged.
6. Card lines, `03-drugs-resistant/drug-classes.md` section 11, add: "Withdrawal: pressure back to pretreatment within 24 to 48 h, symptoms from 18 to 20 h, noradrenaline up at 24 to 72 h [V abstract, REID77]; noradrenaline excretion tracks pressure and heart rate, renin falls, beta blockers do not prevent the rise [V abstract, GEYSKES79]; controlled with phentolamine plus propranolol [V abstract, HUNYOR73]; re-administration of the stopped drug is the treatment [S, HOUSTON81 review]; phentolamine listed for clonidine withdrawal [V, AHA25 e182]; noradrenaline surge and tapering [V, AHA25 e184, Table 13]." `PRIOR-DECK.md`: mark the "Sympathetic Surge" regression as partly restored.

**CONFIDENCE.** High on the column. Medium to high on the first step: guideline text and a review support it, and no trial compares re-administration with a parenteral agent.

---

### 5. Dialysis

**RULING.** A new input: dialysis is a recorded fact that an eGFR cannot carry, it changes which reading counts, the mechanism, the first treatment and the target at once, and the eGFR below 15 gets only the alert that asks for it.

**EVIDENCE.**
- DRIP, abstract: 150 hypertensive patients on long-term hemodialysis, 100 randomized to have the dry weight probed and 50 to control. Post-dialysis weight fell 0.9 kg at 4 weeks with interdialytic ambulatory pressure changing by -6.9 over -3.1 mmHg, and 1 kg at 8 weeks with a systolic change of -6.6 mmHg (-12.2 to -1.0) and a diastolic change of -3.3; the odds ratio for a systolic fall of 10 or more was 2.24 (1.32 to 3.81). Write the interval with its negative bounds in the card, as `tests/evidence-numbers.test.ts` requires. This is randomized evidence that volume is the pressure in a treated dialysis patient.
- EURECA17, abstract: sodium and volume excess is the prominent mechanism, treating it is fundamental, and drugs follow if pressure stays high; dialysability matters.
- AGARWAL06, abstract: pre-dialysis systolic overestimated ambulatory pressure with limits of agreement from 41.7 above to 25.2 below, and post-dialysis underestimated it with limits as wide.
- KDIGO20, full text: unit readings should not be used alone to diagnose or manage; 44-hour ambulatory pressure is the reference and home pressure the substitute; a definition of hypertension and a treatment target for dialysis have not been determined, with one pilot trial.
- HDPAL, abstract: 200 patients, home pressure treated below 140 over 90 with drugs, dry weight and sodium; stopped early on safety; serious cardiovascular events 20 on atenolol against 43 on lisinopril, incidence rate ratio 2.36 (1.36 to 4.23); the primary outcome, LV mass index, did not differ. Open label and stopped early, so it is an association with a regimen and no class rule.
- AHA25, full text, e164: its CKD recommendations refer to CKD not requiring dialysis. The KDIGO 2021 card already says its targets do not apply on dialysis (V).
- Why the eGFR input cannot do this: an eGFR below 15 is a class with two different patients in it. Off dialysis the CKD rules still hold. On dialysis the estimating equation is no measurement, the office reading is not the pressure, and a rule that lit volume on the number alone would put a member of a class in the patient.

**BUILD.**
1. Finding `dialysis`: toggle, group "Past medical history", label "Maintenance dialysis", initial false. A history toggle, recorded whole, so two positions are honest.
2. Rule `dialysis`: when `dialysis`. Shift overlay `ckd` 2, `sdh.volume` 2, `ish.volume` 2, `resistant.volume` 2. Station 6, grade E. No number is compared, so no cutoffs tag and never U. Alert: "On dialysis the pressure is volume first: probe the dry weight and the sodium before adding a drug. Judge control on home or 44-hour interdialytic readings, because readings in the unit agree poorly with them, and carry no CKD target across: KDIGO 2021 and the 2025 CKD recommendations exclude dialysis." Because: "In DRIP lowering dry weight by about 1 kg lowered interdialytic ambulatory pressure by 6.6 over 3.3 mmHg at eight weeks in patients already on drugs. An eGFR is not a measurement on dialysis, and neither is the reading taken in the unit." Cards `05-secondary-other/topic-renal-parenchymal-disease`, `00-guidelines/KDIGO-2021-BP-CKD`, AHA25.
3. Rule `ckd.g5.ask`: when eGFR below 15 and not `dialysis`. No shift. Station 4, grade E, cutoffs V. Alert: "eGFR below 15: record whether the patient is on dialysis. Off dialysis the CKD rules still apply, beyond the entry limits of SPRINT at 20 and of CLICK's stage 4; on dialysis the eGFR is not a measurement and the plan is a different one." This closes the zone below 15 where `ckd.advanced` stops and nothing speaks.
4. Overlay `ckd` teach, add: "None of this carries to dialysis, where volume is the pressure and the target is undetermined."
5. Mosaic, Volume factor: add cause "Dialysis-dependent kidney failure", `recordedBy` ["dialysis"].
6. Card lines, `05-secondary-other/topic-renal-parenchymal-disease.md`: a new section "5. Dialysis" holding the six sources above with their figures, each tagged V at the level read, and HDPAL with its limits written beside the number. No new card file.
7. Not built: a dialysis pressure target, a beta blocker preference, or a dialysability rule. No source read supports a number for any of them.

**CONFIDENCE.** High on the mechanism and the measurement. Medium on input over alert as a design call; the deciding fact is that the eGFR cannot record dialysis.

---

### 6. The name "Malignant hypertension" on the renal crisis cell

**RULING.** Rename the cell "Renal hypertensive crisis" and keep "Malignant hypertension" as a named cause inside it and as the name the fundus alert uses: every recent document that addresses the term keeps it and defines it as a fundus-defined, multi-organ microangiopathy, which makes it a live term and the wrong title for a kidney cell.

**EVIDENCE.**
- The term is in use after the chapter that would retire it: ESH23 Table 24 (carded V-am) lists malignant hypertension with or without acute kidney injury as one of six emergencies; BIHS23, full text, treats it as a distinct entity whose diagnosis rests on the fundus; ESC24 section 10.1.1 (at S) defines it as extreme pressure with microangiopathy of kidney, retina and brain; JACC24 and MAISONS26, abstracts, use it without qualification; the ESH working group's HAMA cohort is built on it. AHA25, full text searched, never uses the term and so neither keeps nor retires it. The newest guidance that addresses the term is ESC24, and it keeps it.
- JAHA22, full text, definitions table: ISH 2020, NICE 2019 and ESC/ESH 2018 all define it by severe pressure with advanced retinopathy, NICE from 180 over 120, and the 2018 European consensus adds acute kidney failure or thrombotic microangiopathy.
- HAMA24, abstract: in 302 patients the eye was involved in 86.7 percent, the kidney in 58.6, the heart in 50, the brain in 32.8, with thrombotic microangiopathy in 15.6. As a title for the Renal column the name is wrong for about four patients in ten.
- MAISONS26, abstract: in 1781 biopsied patients nephrosclerosis accounted for 68.4 percent, IgA nephropathy for 11.8, focal segmental glomerulosclerosis for 6.9 and atypical HUS for 4.1. A third had a kidney disease other than nephrosclerosis behind the crisis.
- The cell's own teach already holds scleroderma renal crisis, which is not malignant hypertension. AUDIT item 29 asked for this retitle, the can't-miss item is already labelled "Renal hypertensive crisis", and `PRIOR-DECK.md` shows the owner's cell was scleroderma renal crisis, so the present name was the builder's and both entities survive the change.

**BUILD.**
1. `crisis.renal`: name "Renal hypertensive crisis"; the note stays. Causes:
   - "Malignant hypertension with thrombotic microangiopathy": `suspectedBy` ["crisis.renal", "crisis.retina"]; note "Term kept by ESH 2023 and ESC 2024 and absent from the 2025 AHA/ACC text"; src S; cards ESH23, AUDIT.
   - "Scleroderma renal crisis": `suspectedBy` ["crisis.renal"]; cards AUDIT (PMID 2382917).
   - "Glomerular disease behind the crisis": `suspectedBy` ["crisis.renal", "autoimmune.glomerular"]; src S; cards AUDIT.
   - "Complement-mediated HUS presenting as malignant hypertension": `suspectedBy` ["crisis.renal"]; src S; cards AUDIT.
   Teach: "The kidney in a crisis is a class. Malignant hypertension with thrombotic microangiopathy needs a hemolysis work-up, and pressure does not separate it from complement-mediated HUS. A third of biopsied cases have a glomerular disease behind them. ACE inhibitors transformed survival in scleroderma renal crisis."
2. `crisis.retina` alert: "Can't miss: look at the fundus. Hemorrhages, exudates or papilledema at this pressure meet the fundus definition of malignant hypertension, a hypertensive emergency, and the patient may have no symptoms at all." It keeps lighting no cell: the definition is the eye, and the kidney is involved in about six in ten.
3. Card lines, AUDIT item 29, add: the HAMA24 organ shares, the MAISONS26 histology shares, and "Term: kept by ESH 2023 Table 24, BIHS 2023 and ESC 2024; not used in AHA/ACC 2025; Braunwald 12e chapter 26 would retire it, and is overtaken [S for ESC24, V for the rest at the level read]."

**CONFIDENCE.** High on keeping the term. High on the rename, which rests on the project's class-cell rule and the cohort's organ shares.

---

### Residual notes for the owner, defaults already applied

1. `crisis.volume` and `crisis.vascular` are themselves named for an injured organ, which ruling 1 would not allow a new cell to be. They are his kept cells and the audit already flagged both, so they are left as they stand, with drivers listed in the first and nothing changed in the second.
2. Ruling 1 adds one input for acute coronary syndrome and ruling 5 one for dialysis. If either input is refused, the matching can't-miss item or rule is simply not authored; nothing else in these rulings depends on them.

### Reading limits that bear on a tag

- AIS26 was read from the ahead-of-print PDF; its published correction (PMID 42507797) was not reviewed.
- ESC24 section 10.1.1 was read through a summarizing fetch and is used at S only.
- HALIMI22, FUGATE10, DRIP, HDPAL and the four clonidine papers were read at abstract level, which is this base's stated standard for V on a figure the abstract states.


## Rulings: Identifiable causes

### Identifiable causes seat: rulings from evidence (17 Dec 2026)

Seat: endocrine, renal, renovascular, aorta, drugs. Nothing under `/home/claude/ramani` was changed. Every ruling below is decided; none is handed back. Where a default had to be chosen, it is the one that keeps the engine from saying more than a source holds.

How the evidence was read. According to PubMed, the abstracts of the papers listed under each ruling were opened for this report, and two were read in full text through PubMed Central (Egbe 2021, Sim 2013). KDIGO 2024 Table 1 and Table 3 were read through a summarising fetch of the first part of the guideline PDF, which is not the same as opening the table, so its lines are tagged S until a person confirms them. "Carded" means the figure is already in `evidence/hypertension/` and was not reopened. Every figure quoted in a BUILD line is in the abstract, the full text or the card named beside it.

Card paths are relative to `evidence/hypertension/`. Deltas are authoring weights, as everywhere in the pocket.

---

### 1. Coarctation of the aorta: which cell

**RULING.** Combined by Vascular is the home of the arm-over-leg sign, because an adult with a native coarctation is usually raised in both phases, and Isolated systolic by Vascular holds the same cause after repair, because the hypertension that persists is systolic; one rule shifts both and the row gate chooses.

**EVIDENCE.**

| Source | Level read | What it holds |
|---|---|---|
| Egbe 2021, Hypertension 78:672. PMID 34247510. [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.121.17515). PMC8363521 | Full text | 172 adults repaired for native coarctation at one centre, median age 38. Right arm pressure before repair averaged 149 over 89 (men 154 over 92, women 142 over 87), with 84% of the followed group on drugs. In the 128 followed, the diastolic fell to 80 and 76 at one year and 78 and 75 at three years (men, women) while the systolic stayed at 132 to 138. Stage 1 or 2 hypertension was present in 78% before repair, 70% at one year and 73% at three. Of 176 identified, 146 were found by echocardiography, and in 108 of those the echocardiogram had been ordered for hypertension that had not responded to treatment. |
| Johnson 1998, Eur Heart J 19:638. PMID 9597414. [DOI](https://doi.org/10.1053/euhj.1997.0804) | Abstract | Ambulatory monitoring after repair: daytime systolic hypertension in 20% of recordings within ten years of surgery and 49% beyond ten years; no diastolic hypertension was recorded. |
| Bald 2000, Blood Press Monit 5:163. PMID 10915229. [DOI](https://doi.org/10.1097/00126097-200006000-00004) | Abstract | 78 patients aged 3.6 to 22.8 years after repair: daytime systolic hypertension in 29% on ambulatory monitoring; diastolic hypertension rare. |
| Sendzikaite 2020, Pediatr Nephrol 35:2147. PMID 32529324. [DOI](https://doi.org/10.1007/s00467-020-04645-w) | Abstract | 90 children after repair with an arm-leg difference under 20 mmHg: 46.7% hypertensive; isolated systolic hypertension in 25 of the 29 with uncontrolled or masked hypertension (86.2%). |
| Canniffe 2013, Int J Cardiol 167:2456. PMID 23041096. [DOI](https://doi.org/10.1016/j.ijcard.2012.09.084) | Abstract | Systematic review of 26 papers, selected on reporting of systolic pressure: median prevalence of hypertension late after a satisfactory repair 32.5%, range 25 to 68%. |
| Trojnarska 2011, Clin Res Cardiol 100:447. PMID 21161708. [DOI](https://doi.org/10.1007/s00392-010-0263-2) | Abstract | 85 repaired adults: in the 47 who were normotensive, pulse wave velocity was 6.8 against 5.4 m/s in controls, and residual stenosis did not change resting pressure or stiffness. |
| Carded already | `05-secondary-other/topic-coarctation.md`, `1989-COARCTATION-OUTCOMES.md` | Late hypertension 25%, 35% and 44% in three surgical cohorts [V]. The 20 mmHg gradient is [S] and stays [S]. |

Reasoning. The one adult series that reports both pressures before repair puts the mean diastolic at 89, which is a combined pattern by the 2025 thresholds; with a standard deviation of 15 a minority of native cases will sit below 80, so the rule must reach the systolic cell too. After repair four independent sources agree that what persists is systolic and that diastolic hypertension is rare or absent, and the stiffness data say why. The Mayo series adds a third location: most of those adults were found while being worked up for hypertension that had not responded to treatment.

**BUILD.**

1. New overlay, so the cause is drawn over the map when no Vascular cell is in a row the patient is in (the two Vascular cells are primary and are not carried off their row):
   `{"id":"coarctation","label":"Coarctation of the aorta","axes":["tone"],"teach":"A fixed obstruction beyond the left subclavian with a proximal aorta that stays stiff after repair. Right arm and leg pressures in every young hypertensive; after repair the pressure is treated for life and the aorta is imaged for recoarctation and aneurysm.","cards":["hypertension/05-secondary-other/topic-coarctation","hypertension/05-secondary-other/1989-COARCTATION-OUTCOMES"]}`
   No `impossibleWhen`: a recorded "no gradient" does not exclude a repaired coarctation.
2. Rule `exam.arm.leg`:
   - `shift`: `[{"overlay":"coarctation","delta":3},{"node":"sdh.vascular","delta":1.5,"cause":"coarctation"},{"node":"ish.vascular","delta":1.5,"cause":"coarctation"},{"node":"resistant.vascular","delta":1,"cause":"coarctation"}]`, `"about":["coarctation"]`.
   - `alert`: "Arm systolic above leg systolic with radiofemoral delay is coarctation until imaging says otherwise. Adults found late are usually raised in both phases, 149 over 89 on average before repair in a series of 172, and 108 of the 146 found by echocardiography were being investigated for hypertension that had not responded to treatment. After repair the hypertension that persists is systolic, a median of 32.5 percent across 26 reports, range 25 to 68."
   - `because`: "Leg systolic normally runs above arm systolic, so the reversal is the finding. The pattern follows the state: combined before repair, systolic after it, because the proximal aorta stays stiff."
   - Drop the 20 mmHg sentence from the alert. With no number compared, the rule needs no `cutoffs` tag.
3. Cause lists (the cells keep kind "primary"; the archetype leads and the named cause sits beside it):
   - `sdh.vascular`: `{"id":"remodeling","label":"Small-artery remodeling","suspectedBy":["resistance.sdh","resistance.sdh.older"],"cards":["hypertension/06-physiology/06-vessels-and-stiffness"]}`, `{"id":"coarctation","label":"Coarctation of the aorta, native or recurrent","overlay":"coarctation","suspectedBy":["exam.arm.leg"],"src":"V","cards":["hypertension/05-secondary-other/topic-coarctation"]}`.
   - `ish.vascular`: `{"id":"aging","label":"Aging of the aorta","suspectedBy":["stiffness"],"cards":["hypertension/06-physiology/06-vessels-and-stiffness"]}`, `{"id":"coarctation","label":"Coarctation of the aorta, repaired or native","overlay":"coarctation","suspectedBy":["exam.arm.leg"],"note":"After repair the gradient may be gone and the hypertension is systolic","src":"V","cards":["hypertension/05-secondary-other/topic-coarctation"]}`.
   - `resistant.vascular`: the same two entries as `ish.vascular`.
4. Mosaic: on the caliber factor's existing "Coarctation of the aorta" add `"overlay":"coarctation"`. Add to the elasticity factor `{"label":"Coarctation of the aorta","grade":"E","src":"V","overlay":"coarctation","suspectedBy":["exam.arm.leg"],"cards":["hypertension/05-secondary-other/topic-coarctation"]}`. The label is identical in both factors on purpose, so the shared-overlay gate reads one cause and not two.
5. Card `05-secondary-other/topic-coarctation.md`, new section "Pressure pattern", lines to add:
   - "Native coarctation in adults (Mayo, 172 repaired, median age 38): right arm pressure before repair 149 over 89; diastolic 80 and 76 at one year (men, women) with systolic 138 and 133; hypertension stage 1 or 2 in 78%, 70% and 73% at baseline, one and three years; 108 of 146 found by echocardiography were investigated for hypertension unresponsive to treatment [V, full text, Egbe 2021, PMID 34247510]."
   - "After repair the hypertension is systolic: no diastolic hypertension on ambulatory monitoring [V, Johnson 1998, PMID 9597414]; diastolic hypertension rare [V, Bald 2000, PMID 10915229]; isolated systolic in 25 of 29 hypertensive children (86.2%) [V, Sendzikaite 2020, PMID 32529324]."
   - "Systematic review of 26 papers: median late hypertension 32.5%, range 25 to 68% [V, Canniffe 2013, PMID 23041096]."
   - "Normotensive repaired adults: pulse wave velocity 6.8 against 5.4 m/s in controls [V, Trojnarska 2011, PMID 21161708]."
   - In `screening-grid.md`, the coarctation trap cell: replace "late HTN 25% to 44%" with "late HTN median 32.5%, range 25% to 68% [V, 23041096]".
6. Limit stated, not built: a repaired coarctation with no gradient has no input, so in that patient the entry is a culprit to think of. No history toggle is ruled in.

**CONFIDENCE.** High that the pattern differs by state and that both cells are needed. Medium on the native pattern as a number: one centre, treated patients, office pressures. The resistant shift rests on the referral reasons in that same series.

---

### 2. Cause lists for `resistant.endocrine` and `resistant.renal`; renovascular disease; the kind

**RULING.** Both cells take the lists below; renovascular disease belongs in `resistant.renal` with the carded 2.4%; and that cell becomes kind "secondary" and is retitled "Renal resistant hypertension", with two rule edits that keep the resistant row from being carried out of itself.

**EVIDENCE.**

| Source | Level read | What it holds |
|---|---|---|
| Pedrosa 2011, Hypertension 58:811. PMID 21968750. [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.111.179788). Carded in `05-secondary-other/screening-grid.md` | Abstract, reopened | 125 consecutive resistant patients, mean age 52, worked up for every listed cause whatever the symptoms: sleep apnea 64.0%, primary aldosteronism 5.6%, renal artery stenosis 2.4%, renal parenchymal disease 1.6%, oral contraceptives 1.6%, thyroid disorders 0.8%, none identified 34.4%, two causes together 6.4%. Coarctation, Cushing syndrome and pheochromocytoma were sought and are not among the causes found. |
| Martins 2012, J Hypertens 30:967. PMID 22406465. [DOI](https://doi.org/10.1097/HJH.0b013e3283521484) | Abstract | 423 resistant patients: 1 mg dexamethasone test positive in 26.5% (22.0 to 31.9); hypercortisolism confirmed on two late-night salivary cortisols in 8.0% (5.7 to 11.2); no overt Cushing syndrome. |
| Benjamin 2014, Am J Cardiol 113:687. PMID 24342757. [DOI](https://doi.org/10.1016/j.amjcard.2013.10.046) | Abstract | 285 consecutive resistant patients, mean age 72.5, who underwent renal angiography: stenosis in 24.2%; peripheral vascular disease carried an odds ratio of 5.15. A group defined by having been sent for angiography. |
| Sim 2013, Mayo Clin Proc 88:1099. PMID 24079679. [DOI](https://doi.org/10.1016/j.mayocp.2013.06.017). PMC3909733 | Full text | 470,386 hypertensive adults in one health system, 60,327 resistant: an eGFR under 60 in 52% of the resistant against 30% of the rest; adjusted odds ratio 1.84 (1.78 to 1.90). |
| AHA/ACC 2025, carded in `00-guidelines/2025-AHA-ACC.md` | Card, V e134 | Table 10 lists CKD and renovascular disease among the common secondary causes. |
| `04-primary-aldosteronism/2008-DOUMA-RESISTANT-HTN.md`, `2020-BROWN-PA-CONTINUUM.md`, `05-secondary-other/topic-atherosclerotic-renal-artery-stenosis.md` | Cards | Aldosteronism 5.6 to 22% of resistant series; Pickering 1988 on recurrent pulmonary edema with bilateral stenosis. |

On the kind. Every culprit the cell can hold is a secondary cause in the guideline's own table, its three sister cells in the renal column are already "secondary", and the project rule calls a reduced eGFR the kidney as a cause. The engine consequence is the off-row carry, which applies to secondary cells: `albuminuria` and `ckd.advanced` each name `resistant.renal` and no other cell, so once the kind changes each would light a resistant cell in a patient who is not resistant. Both are edited below; the first edit is one the damage rule already requires.

**BUILD.**

1. `resistant.endocrine`, `causes` (acromegaly and hyperparathyroidism are left out: no card holds either in a resistant series, and Pedrosa screened for neither):
   - `{"id":"pa","label":"Primary aldosteronism","overlay":"pa","recordedBy":["pa.screen","pa.in.resistant"],"suspectedBy":["resistant.screen","hypok.alkalosis","complaint.weakness","af.unexplained"],"cards":["hypertension/04-primary-aldosteronism/2008-DOUMA-RESISTANT-HTN","hypertension/04-primary-aldosteronism/2020-BROWN-PA-CONTINUUM"]}`
   - `{"id":"nonaldo","label":"Non-aldosterone mineralocorticoid excess","overlay":"nonaldo","recordedBy":["nonaldo.mineralocorticoid"],"note":"Licorice, Liddle, apparent mineralocorticoid excess, DOC excess","cards":["hypertension/06-physiology/04-raas-and-hormones"]}`
   - `{"id":"cortisol","label":"Hypercortisolism","suspectedBy":["cortisol.screen"],"note":"Confirmed in 8.0% of 423 resistant patients; none had overt Cushing syndrome","src":"V","cards":["hypertension/05-secondary-other/topic-hypercortisolism"]}`
   - `{"id":"ppgl","label":"Pheochromocytoma or paraganglioma","overlay":"ppgl","suspectedBy":["pheo.screen"],"note":"None among 125 resistant patients screened systematically","cards":["hypertension/05-secondary-other/topic-pheochromocytoma-paraganglioma","hypertension/05-secondary-other/screening-grid"]}`
   - `{"id":"hypothyroid","label":"Hypothyroidism","recordedBy":["thyroid.hypo"],"cards":["hypertension/05-secondary-other/topic-thyroid-parathyroid"]}`
   - `{"id":"hyperthyroid","label":"Hyperthyroidism","recordedBy":["thyroid.hyper"],"cards":["hypertension/05-secondary-other/topic-thyroid-parathyroid"]}`
   - Plus the two drug entries from ruling 5.
   - Rules: `thyroid.hypo` and `thyroid.hyper` each add `{"node":"resistant.endocrine","delta":1}`, so a resistant patient's thyroid result lights the cell that lists it and the pattern cell is not carried off its row beside it.
   - `teach`: "Hormone excess behind resistance. Aldosterone and renin in every resistant patient; cortisol where the examination or an adrenal mass asks for it; metanephrines for paroxysms; TSH on the routine panel. One culprit found does not close the cell."
2. `resistant.renal`: `"name":"Renal resistant hypertension"`, `"kind":"secondary"`, grade and note unchanged, `causes`:
   - `{"id":"parenchymal","label":"Renal parenchymal disease","overlay":"ckd","recordedBy":["ckd"],"note":"An eGFR under 60 in 52% of 60,327 resistant hypertensives in one health system, against 30% of the rest","src":"V","cards":["hypertension/05-secondary-other/topic-renal-parenchymal-disease","hypertension/03-drugs-resistant/2021-CLICK"]}`
   - `{"id":"ras","label":"Atherosclerotic renal artery stenosis","overlay":"renovascular","suspectedBy":["secondary.aldosteronism","exam.bruit","crisis.pe"],"cards":["hypertension/05-secondary-other/topic-atherosclerotic-renal-artery-stenosis","hypertension/05-secondary-other/2014-CORAL"]}`
   - `{"id":"fmd","label":"Fibromuscular dysplasia","overlay":"renovascular","suspectedBy":["exam.bruit"],"cards":["hypertension/05-secondary-other/topic-fibromuscular-dysplasia"]}`
   - Add `crisis.pe` to the `ras` entry's `suspectedBy` in `sdh.renal` as well; the card already holds Pickering 1988.
   - `teach`: keep the present text and append "Renal artery disease sits in the same cell: recognise it, treat medically, and intervene only for the red flags."
3. Rule edits that go with the kind:
   - `exam.bruit` and `secondary.aldosteronism`: add `{"node":"resistant.renal","delta":1,"cause":"renovascular"}`.
   - `albuminuria`: remove `{"delta":1,"node":"resistant.renal"}`. Albuminuria is damage and moves nothing on the map; today it lights this cell.
   - `ckd.advanced`: add `{"node":"sdh.renal","delta":1}`, `{"node":"ish.renal","delta":1}`, `{"node":"idh.renal","delta":1}` beside its existing `resistant.renal` shift, so the rule always names a cell in the patient's own row.
4. Prevalence rows:
   - New `renal.resistant`: cells `["resistant.renal"]`, population "resistant hypertension", low 1.6, high 2.4, src V, text "In 125 consecutive resistant patients worked up systematically, renal artery stenosis was the cause in 2.4% and renal parenchymal disease in 1.6%.", cards `["hypertension/05-secondary-other/screening-grid"]`. Tier: uncommon.
   - Not a row: Sim's 52% and Benjamin's 24.2%. The first is a state the engine already records, and an open cell always coexists with an eGFR of 60 or more on the slider, so it is not the denominator for an open weight; it goes in the cause note above. The second is anatomy in a group selected by referral for angiography; it goes in the card and not in a tier.
   - `endocrine.resistant`: range unchanged (5.6 to 22, the commonest culprit sets the tier of a class cell). Append to `text`: "Hypercortisolism was confirmed in 8.0% of 423 resistant patients after a positive dexamethasone test in 26.5%, with no overt Cushing syndrome." Add card `hypertension/05-secondary-other/topic-hypercortisolism`.
5. Card lines:
   - `05-secondary-other/topic-hypercortisolism.md`, section 3: "Resistant hypertension, 423 patients: 1 mg DST positive 26.5% (22.0 to 31.9); confirmed on two late-night salivary cortisols 8.0% (5.7 to 11.2); none overt [V, Martins 2012, PMID 22406465]. This is the primary figure; MOMENTUM's 27.3% stays [S]."
   - `05-secondary-other/topic-atherosclerotic-renal-artery-stenosis.md`: "Resistant hypertension sent for renal angiography, 285 consecutive, mean age 72.5: stenosis 24.2%; peripheral vascular disease OR 5.15 [V, Benjamin 2014, PMID 24342757]. Selected by referral; anatomy, not cause."
   - `05-secondary-other/topic-renal-parenchymal-disease.md`, section 1: "eGFR under 60 in 52% of 60,327 resistant hypertensives against 30% of the non-resistant, among 470,386 in one health system; adjusted OR 1.84 (1.78 to 1.90) [V, full text, Sim 2013, PMID 24079679]."

**CONFIDENCE.** High on the lists and on renovascular disease belonging in the cell. High that the kind should be "secondary"; the two rule edits are a reading of `core/profile.ts` and were not run.

---

### 3. Kidney disease at a preserved eGFR

**RULING.** Yes: the evidence supports a cause signal at a preserved eGFR, through two recordable findings that hypertension does not produce, polycystic kidneys on imaging and blood in the urine with albuminuria; albuminuria alone stays damage at any magnitude, and the damage rule is not broken but completed.

**EVIDENCE.**

| Source | Level read | What it holds |
|---|---|---|
| Kelleher 2004, Am J Hypertens 17:1029. PMID 15533729. [DOI](https://doi.org/10.1016/j.amjhyper.2004.06.020) | Abstract | 516 people with polycystic kidney disease, a normal creatinine and no dipstick proteinuria: hypertension was in clear excess of the US population at ages 20 to 34. The authors conclude that creatinine and urinalysis would seldom find the disease and that ultrasound in a young hypertensive should be considered. |
| Chapman 1990, N Engl J Med 323:1091. PMID 2215576. [DOI](https://doi.org/10.1056/NEJM199010183231602) | Abstract | Hypertension in 50 to 75% early in the disease; renin activity higher in hypertensive polycystic patients than in matched essential hypertensives, most after converting-enzyme inhibition, at comparable renal function. |
| Schrier 2014 (HALT-PKD A), N Engl J Med 371:2255. PMID 25399733. [DOI](https://doi.org/10.1056/NEJMoa1402685) | Abstract | A trial population of 558 hypertensive polycystic patients aged 15 to 49, all with an eGFR above 60. |
| Vivante 2011, JAMA 306:729. PMID 21846854. [DOI](https://doi.org/10.1001/jama.2011.1141) | Abstract | 1,203,626 people aged 16 to 25; persistent isolated microscopic hematuria in 0.3%. Over about 22 years, adjusted hazard ratio 18.5 (12.4 to 27.6) for treated end-stage disease and 32.4 (18.9 to 55.7) for end-stage disease from primary glomerular disease. |
| KDIGO 2024 CKD guideline, Kidney Int 105(4S):S117. [DOI](https://doi.org/10.1016/j.kint.2023.10.018) | Table 1 and Table 3 through a summarising fetch of the PDF; tag S | CKD is a GFR under 60 or a marker of kidney damage for at least three months. The markers named include albuminuria of 30 mg/g or more, urine sediment abnormalities, persistent hematuria, and structural abnormalities on imaging. A3 is above 300 mg/g. |
| AHA/ACC 2025, carded | Card, V e128 Table 6 and V e133 | Urinalysis is on the routine panel. Target-organ damage out of proportion to the duration or severity of hypertension is a trigger to look for a secondary cause. |

Reasoning. The canonical definition already separates the two questions the project separates. Albuminuria is a marker that hypertension itself produces, so it cannot say which came first. Cysts and glomerular hematuria are markers hypertension does not produce, so each is the kidney as a cause whatever the eGFR. The polycystic data are direct: the pressure rises with a normal creatinine and a clean dipstick, which means neither the eGFR nor the albumin ratio can ever see it. No source in the base gives a level of albuminuria that turns damage into cause, so none is written; the severe category raises an alert and moves nothing.

**BUILD.**

1. Two findings, each a choice that starts at "not done" (the engine already orders a urinalysis in `young.workup` and cannot record its result):
   - `{"id":"urinalysis","label":"Urinalysis","group":"Routine labs","kind":"choice","options":["not done","no hematuria","hematuria"],"initial":"not done"}`
   - `{"id":"kidney_imaging","label":"Kidney imaging","group":"Targeted tests","kind":"choice","options":["not done","normal","polycystic kidneys"],"initial":"not done"}`
2. Rules:
   - `renal.glomerular`: `when` `{"all":[{"f":"urinalysis","eq":"hematuria"},{"f":"uacr","op":">=","v":30}]}`; `shift` `[{"overlay":"ckd","delta":2},{"node":"sdh.renal","delta":1.5},{"node":"ish.renal","delta":1.5},{"node":"idh.renal","delta":1.5},{"node":"resistant.renal","delta":1}]`; grade P; `cutoffs` V; station 5; `alert` "Blood with albumin in the urine is a glomerular pattern and not hypertensive damage. Nephrology before the next antihypertensive."; `because` "Hypertension produces albuminuria and does not produce glomerular hematuria, so the pairing is the kidney as a cause at any eGFR. Isolated hematuria is left to its urological differential and moves nothing."; cards `["hypertension/05-secondary-other/topic-renal-parenchymal-disease","hypertension/00-guidelines/KDIGO-2021-BP-CKD"]`.
   - `renal.cystic`: `when` `{"f":"kidney_imaging","eq":"polycystic kidneys"}`; same `shift`; grade E; station 5; `alert` "Polycystic kidney disease raises pressure before the eGFR falls and with a clean dipstick: among 516 patients with a normal creatinine and no proteinuria, hypertension was already in excess of the general population at 20 to 34. RAS blockade first, and ask about the family."; `because` "Cyst expansion activates renin while filtration is still preserved, so imaging is the only routine test that reaches it."; cards `["hypertension/05-secondary-other/topic-renal-parenchymal-disease"]`.
   - `albuminuria.severe`, alert only: `when` `{"all":[{"f":"uacr","op":">","v":300},{"not":{"f":"pregnant","is":true}}]}`; `shift` `[]`; grade E; `cutoffs` S; `alert` "Albuminuria above 300 mg/g is the severe category. Damage out of proportion to the duration or severity of the hypertension is a guideline reason to look for a secondary cause: urinalysis for blood, and kidney imaging."; `because` "Magnitude does not turn damage into a cause, so nothing moves on the map; it changes what is ordered next."; cards `["hypertension/00-guidelines/2025-AHA-ACC","hypertension/00-guidelines/KDIGO-2021-BP-CKD"]`.
3. Cause marks. The `parenchymal` entry in `sdh.renal` and `resistant.renal`: `"recordedBy":["ckd","renal.glomerular","renal.cystic"]`, `"suspectedBy":["autoimmune.glomerular"]`, `"note":"Polycystic and glomerular disease raise pressure before the eGFR falls"`.
4. Mosaic, which today marks chronic kidney disease "in this patient" on albuminuria alone:
   - Volume factor, "Chronic kidney disease": `"recordedBy":["ckd","renal.glomerular"]`.
   - Elasticity factor, "Chronic kidney disease": `"recordedBy":["ckd"]`.
   - Caliber factor, new cause `{"label":"Polycystic kidney disease","grade":"P","cards":["hypertension/05-secondary-other/topic-renal-parenchymal-disease"],"recordedBy":["renal.cystic"]}`.
   - The `albuminuria` rule keeps its `ckd` overlay shift, because the overlay is also a modifier that changes drug choice, and loses its cell shift (ruling 2).
5. Wording for the rule in `CLAUDE.md`, for whoever holds the file: "A reduced eGFR is the kidney as a cause, and so is a finding hypertension does not produce: blood with albumin in the urine, or polycystic kidneys on imaging. Albuminuria alone is damage at any magnitude."
6. Card lines:
   - `05-secondary-other/topic-renal-parenchymal-disease.md`, section 2, replacing the [S] line on polycystic disease: "ADPKD: among 516 with a normal creatinine and no dipstick proteinuria, hypertension exceeded the US population at ages 20 to 34 [V, Kelleher 2004, PMID 15533729]; hypertension in 50 to 75% early, with renin activity above matched essential hypertensives [V, Chapman 1990, PMID 2215576]; HALT-PKD A enrolled 558 hypertensive patients with an eGFR above 60 [V, PMID 25399733]."
   - Same card, section 3: "Persistent isolated microscopic hematuria at 16 to 25: adjusted HR 18.5 (12.4 to 27.6) for treated ESRD and 32.4 (18.9 to 55.7) for ESRD from primary glomerular disease over about 22 years [V, Vivante 2011, PMID 21846854]."
   - `00-guidelines/KDIGO-2021-BP-CKD.md`, new line: "CKD criteria (KDIGO 2024 CKD guideline, Table 1): GFR under 60, or one or more markers of damage for at least 3 months, among them ACR 30 mg/g or more, urine sediment abnormalities, persistent hematuria and structural abnormalities on imaging. A1 under 30, A2 30 to 300, A3 above 300 mg/g [S, read through a summary of the PDF; open the table before promoting]. DOI 10.1016/j.kint.2023.10.018."

**CONFIDENCE.** High for polycystic disease. Medium to high for the glomerular pairing: the definition is canonical and the hematuria cohort is large, but hematuria with albuminuria as a cause of the hypertension is an inference, which is why the rule is graded P.

---

### 4. The three single-cause cells

### 4a. Isolated systolic by Endocrine

**RULING.** Single is correct: hyperthyroidism is the only endocrine cause with evidence for a high-output isolated systolic pattern, and the other high-output states are not endocrine and already sit on the mosaic's output factor.

**EVIDENCE.** Marcisz 2012, Neuro Endocrinol Lett 33:81, PMID 22467117 (abstract; no DOI in the PubMed record): of 61 hyperthyroid premenopausal women, 28 had isolated systolic hypertension, which the authors attribute to a raised output and a lowered peripheral resistance; pressure correlated with the cardiac and resistance indices. Prisant 2006, J Clin Hypertens 8:596, PMID 16896276, [DOI](https://doi.org/10.1111/j.1524-6175.2006.05180.x) (abstract, review): the same hemodynamics, and systolic pressure, rate and output fall with treatment. The card `05-secondary-other/topic-thyroid-parathyroid.md` holds the pattern as [S]. Hyperparathyroidism has a stiffness figure in that card and no pattern evidence; acromegaly points the other way (4b).

**BUILD.** No change to the cell. Card line in `topic-thyroid-parathyroid.md`, section 1: "Isolated systolic hypertension in 28 of 61 hyperthyroid premenopausal women, attributed by the authors to raised output and lowered resistance [V, Marcisz 2012, PMID 22467117]", which lets the pattern line move from [S] to [V].

**CONFIDENCE.** High that no second endocrine culprit is supported. The primary study is small.

### 4b. Isolated diastolic by Endocrine

**RULING.** Single is correct: hypercortisolism has no diastolic signature in any source read, and acromegaly's diastolic predominance is a difference in means from one retrospective series, which earns a note on its existing entry and not a second culprit in this cell.

**EVIDENCE.** Vitale 2005, Clin Endocrinol 63:470, PMID 16181242, [DOI](https://doi.org/10.1111/j.1365-2265.2005.02370.x) (abstract): 200 acromegalic patients and 200 matched controls; hypertension in 46% against 25%; among the hypertensive, systolic was lower and diastolic higher than in hypertensive controls. That is not isolated diastolic hypertension as a presenting pattern. The cell's grade B rests on Streeten 1988 (carded, PMID 3338842), where inducing hypothyroidism raised the diastolic and thyroxine reversed it, which is stronger than an association. Adding a culprit would also force the cell's TSH closure to be rebuilt as a class cell, a cost one grade C series does not justify.

**BUILD.** `sdh.endocrine`, the `acromegaly` entry: `"note":"Diastolic-predominant in one controlled series of 200; IGF-1 is the first test"`. Card `05-secondary-other/topic-acromegaly-rare-endocrine.md`: "Hypertension in 46% of 200 acromegalic patients against 25% of matched controls; diastolic higher and systolic lower than in hypertensive controls [V, Vitale 2005, PMID 16181242]. The card's 20 to 30% is [S]; record the two as a divergence between sources."

**CONFIDENCE.** High.

### 4c. Resistant by Neurogenic

**RULING.** Not single: beside sleep apnea the cell holds a sympathomimetic or noradrenergic drug, alcohol above the limit, and the sympathetic overactivity of true resistance, which has direct evidence and no bedside marker; short sleep without apnea is not added.

**EVIDENCE.** Dell'Oro 2019, Hypertension 74:903, PMID 31378103, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.119.13009) (abstract): muscle sympathetic nerve traffic 89.2 bursts per 100 beats in 38 patients with true resistance, 74.8 in 32 with apparent resistance and 69.7 in 44 controlled hypertensives, with impaired baroreflex function in the first group only and plasma norepinephrine no different. The abstract does not say whether sleep apnea was excluded. Drugs: `05-secondary-other/topic-drug-substance-induced-hypertension.md`, sections 2, 3 and 13 [V]. Alcohol: AHA/ACC 2025 Table 10 (carded) and the Neural factor's own entry. Short sleep: of the three references opened for the first report, one supports incident hypertension, one ties poor sleep quality to resistance in women only, and one found no change in catecholamines or sympathetic activity, so it stays out.

**BUILD.**

- `causes`:
  - `{"id":"osa","label":"Obstructive sleep apnea","overlay":"osa","recordedBy":["osa"],"cards":["hypertension/05-secondary-other/topic-obstructive-sleep-apnea"]}`
  - `{"id":"sympathomimetic","label":"Sympathomimetic, stimulant or SNRI","suspectedBy":["substances"],"cards":["hypertension/05-secondary-other/topic-drug-substance-induced-hypertension"]}`
  - `{"id":"alcohol","label":"Alcohol above the guideline limit","recordedBy":["alcohol.excess"],"cards":["hypertension/00-guidelines/2025-AHA-ACC"]}`
  - `{"id":"traffic","label":"Sympathetic overactivity without apnea","note":"Nerve traffic 89 against 75 bursts per 100 beats in apparent resistance; no bedside marker selects it","src":"V","cards":["hypertension/06-physiology/07-autonomic-and-airflow","hypertension/03-drugs-resistant/renal-denervation"]}`
- No new node shifts. `substances` is a class that also holds an NSAID and licorice, so it suspects and does not light; and a cell shift on `alcohol.excess` would carry this secondary cell off its row in every drinker who is not resistant.
- `teach`, appended: "After apnea is treated, look for a drug or alcohol driving the same pathway. What is left is the overactivity denervation is aimed at."
- Card `06-physiology/07-autonomic-and-airflow.md`, section 2: "True against apparent resistance: MSNA 89.2 (true, n 38), 74.8 (apparent, n 32), 69.7 (controlled, n 44) bursts per 100 beats; baroreflex impaired in true resistance only; plasma norepinephrine no different [V, Dell'Oro 2019, PMID 31378103]. Sleep apnea status not stated in the abstract."

**CONFIDENCE.** High for the drug and alcohol entries. Medium for the fourth: a real state, measured in one small study, and not a diagnosis a clinician can make.

---

### 5. Estrogen-containing contraceptives and exogenous glucocorticoids

**RULING.** An input each. Each names one culprit, each explains a result the engine already reads, and the existing substances toggle is a class that can only ever suspect its members; both light the Endocrine cells and the Chemical factor, and neither lights Volume.

**EVIDENCE.**

| Source | Level read | What it holds |
|---|---|---|
| Chasan-Taber 1996, PMID 8759093. Carded in `05-secondary-other/topic-drug-substance-induced-hypertension.md` | Card, V | Relative risk 1.8 (1.5 to 2.3) for incident hypertension in current users against never users; 1.2 in past users. |
| Pedrosa 2011, as above | Abstract | Oral contraceptives were the identified cause in 1.6% of 125 resistant patients. |
| Sinclair 1987, Arch Intern Med 147:1289. PMID 3606286 (no DOI in the PubMed record) | Abstract | 3783 clinic hypertensives: the pill was the reversible cause in 38, the largest reversible group, ahead of renovascular disease in 27 and aldosteronism in 10. |
| Ahmed 2011, J Clin Endocrinol Metab 96:1797. PMID 21411552. [DOI](https://doi.org/10.1210/jc.2010-2918) | Abstract | Ethinylestradiol with drospirenone for three weeks in 17 women raised aldosterone and renin activity and lowered direct renin concentration (median 22 to 14 mU/L), so the ratio rose only when computed from the concentration (6.6 to 29.8). A subdermal progestin changed nothing. |
| ES 2025 and ESC 2024, carded in `00-guidelines/2025-EndoSoc-PA.md` and `2024-ESC.md` | Cards | Estrogen-progestin lowers renin concentration and raises renin activity; combined contraception is to be avoided in hypertensive women when there is an alternative. |
| Nieman 2008, PMID 18334580. Carded in `05-secondary-other/topic-hypercortisolism.md` | Card, V | Exogenous glucocorticoid is the commonest cause of Cushing features and is excluded first. Estrogen gives a false positive dexamethasone test [S]. |
| Mebrahtu 2020, CMAJ 192:E295. PMID 32392512. [DOI](https://doi.org/10.1503/cmaj.191012) | Abstract | 71,642 adults with chronic inflammatory disease: incident hypertension rose with cumulative prednisolone-equivalent dose, adjusted hazard ratios 1.14, 1.20 and 1.30 across three dose bands; no gradient with daily dose. |
| Kelly, Mangos, Williamson and Whitworth 1998, Clin Exp Pharmacol Physiol 25 Suppl:S51. PMID 9809193. [DOI](https://doi.org/10.1111/j.1440-1681.1998.tb02301.x) | Abstract; a review by the group that ran the human studies | Oral cortisol at 80 to 200 mg a day raised systolic pressure by about 15 mmHg within a day. Sodium was retained, yet spironolactone did not prevent the rise, sympathetic activity was unchanged or lower, and suppressed nitric oxide is offered as a preliminary mechanism. |

Why not fold. The project rule is that a class in play does not put its members in the patient, and the one toggle already lumps an NSAID, a decongestant and licorice. A confounder has to be declared on the test it explains: the class toggle cannot carry the estrogen effect on renin without accusing a decongestant of it. Two toggles in "Drugs and substances" are the cost.

Why not Volume for the glucocorticoid. The human evidence says sodium retention accompanies the rise and is not what causes it. The mosaic files "Glucocorticoids" under Volume at grade E; that grade is not supported.

**BUILD.**

1. Findings, group "Drugs and substances":
   - `{"id":"estrogen","label":"Estrogen-containing contraceptive","kind":"toggle","initial":false}`
   - `{"id":"glucocorticoid","label":"Systemic glucocorticoid","kind":"toggle","initial":false}`
2. Rule `drug.estrogen`: `when` `{"all":[{"f":"estrogen","is":true},{"not":{"f":"sex","in":["male","female, postmenopausal"]}}]}`; `shift` `[{"overlay":"drugs","delta":2},{"node":"sdh.endocrine","delta":1.5},{"node":"resistant.endocrine","delta":1}]`; grade E; station 8; `alert` "An estrogen-containing contraceptive raises pressure in a minority and the effect reverses on stopping: relative risk 1.8 for incident hypertension in current users, 1.2 in past users. Offer a progestin-only or non-hormonal method. Read a renin and a dexamethasone test with the pill in mind."; `because` "Estrogen raises hepatic angiotensinogen, so the cause sits with the hormonal ones, and it is the commonest reversible cause a clinic series found."; cards drug topic and `2024-ESC`.
3. Rule `drug.glucocorticoid`: `when` `{"f":"glucocorticoid","is":true}`; same `shift`; grade E; station 8; `alert` "A prescribed glucocorticoid is the commonest cause of Cushing features: exclude it before any cortisol test. Incident hypertension rose with cumulative dose across 71,642 patients with inflammatory disease, hazard ratio 1.14 to 1.30 by dose band. Lowest dose, shortest course, and treat the pressure on its merits."; `because` "Exogenous cortisol excess is hormonal hypertension. Sodium is retained, but mineralocorticoid receptor blockade did not prevent the rise in the human studies, so the engine does not call it a volume state."; cards drug topic and hypercortisolism topic.
4. `cortisol.screen`: `when` becomes `{"all":[{"f":"cushingoid","is":true},{"not":{"f":"glucocorticoid","is":true}}]}`, so no dexamethasone test is ordered for features a prescription explains.
5. Cause entries in `sdh.endocrine` and in `resistant.endocrine`:
   - `{"id":"estrogen","label":"Estrogen-containing contraceptive","recordedBy":["drug.estrogen"],"src":"V","cards":["hypertension/05-secondary-other/topic-drug-substance-induced-hypertension"]}`
   - `{"id":"steroid","label":"Exogenous glucocorticoid","recordedBy":["drug.glucocorticoid"],"note":"Exclude before any cortisol test","src":"V","cards":["hypertension/05-secondary-other/topic-hypercortisolism","hypertension/05-secondary-other/topic-drug-substance-induced-hypertension"]}`
6. Confounder on the `renin` finding: `{"id":"renin.estrogen","when":{"f":"estrogen","is":true},"values":["suppressed","not suppressed","high"],"weight":0.5,"text":"An estrogen-progestin preparation lowers a direct renin concentration and raises renin activity. A suppressed concentration may be a false positive and an unsuppressed activity a false negative: repeat with the other assay or off the preparation.","cards":["hypertension/00-guidelines/2025-EndoSoc-PA","hypertension/04-primary-aldosteronism/diagnosis-pathway"]}`.
7. Mosaic:
   - Chemical factor, new cause `{"label":"Estrogen-containing contraceptive","grade":"E","src":"V","recordedBy":["drug.estrogen"],"cards":["hypertension/05-secondary-other/topic-drug-substance-induced-hypertension"]}`.
   - Chemical factor, "Cortisol excess": relabel "Glucocorticoid excess, endogenous or prescribed"; add `"recordedBy":["drug.glucocorticoid"]`, `"suspectedBy":["cortisol.screen"]`.
   - Volume factor, "Glucocorticoids": grade E to C, label "Glucocorticoids, where sodium is retained but MR blockade did not prevent the rise". No mark.
   - The chemical-to-volume coupling stays as it is, limited to the two mineralocorticoid overlays, which is already the correct reading.
8. Card lines:
   - Drug topic, section 7: "Ethinylestradiol with drospirenone lowered direct renin concentration (22 to 14 mU/L) and raised renin activity, so the ratio rose only by concentration (6.6 to 29.8); a subdermal progestin had no effect [V, Ahmed 2011, PMID 21411552]." And "The pill was the reversible cause in 38 of 3783 clinic hypertensives [V, Sinclair 1987, PMID 3606286]."
   - Drug topic, section 12, replacing "magnitude [U]": "Incident hypertension by cumulative prednisolone-equivalent dose in 71,642 patients: HR 1.14 (1.09 to 1.19), 1.20 (1.14 to 1.27), 1.30 (1.25 to 1.35); no gradient with daily dose [V, Mebrahtu 2020, PMID 32392512]. Oral cortisol 80 to 200 mg a day raised systolic pressure about 15 mmHg; spironolactone did not prevent it; sympathetic activity unchanged or lower [V as a review claim, Kelly 1998, PMID 9809193]."
   - `04-primary-aldosteronism/diagnosis-pathway.md`, interference table: the oestrogen row moves from [U] to [V, Ahmed 2011].

**CONFIDENCE.** High for the estrogen input and its confounder. High that the glucocorticoid is its own input; medium on its mechanism, which rests on a review abstract by the investigators, so the Volume entry is regraded and not deleted.

---

### 6. Prevalence rows the table lacks

**RULING.** Rows or row text are supported for hypercortisolism in general and in resistant hypertension, for pheochromocytoma and for renal parenchymal disease; hyperthyroidism gets no row.

A row sets one cell's tier and a class cell takes the tier of its commonest culprit, so a rarer culprit's figure is absorbed as text on that cell's existing row, quoted once with its denominator, and the range does not move. Only the renal cells need a new range.

**EVIDENCE.** Anderson 1994, J Hypertens 12:609, PMID 7930562, [DOI](https://doi.org/10.1097/00004872-199405000-00015) (abstract): 4429 consecutively referred patients given a one-day protocol; renovascular 3.1%, aldosteronism 1.4%, Cushing syndrome 0.5%, pheochromocytoma 0.3%, primary hypothyroidism 3.0%, creatinine above 2.0 mg/dL 1.8%. Sinclair 1987, PMID 3606286 (abstract): 3783 clinic patients; renal parenchymal disease in 210 (5.6%). Omura 2004, Hypertens Res 27:193, PMID 15080378, [DOI](https://doi.org/10.1291/hypres.27.193) (abstract, reopened; carded): 1020 unselected outpatients; aldosteronism 61, renovascular 5, Cushing syndrome 11, preclinical Cushing 10, pheochromocytoma 6. Martins 2012 and Pedrosa 2011 as in ruling 2.

**BUILD.**

| Entity | Low | High | Population | Sentence (only figures the sources hold) | Source, PMID, level | Where it goes |
|---|---|---|---|---|---|---|
| Hypercortisolism, general | 0.5 | 1.1 | Referred and unselected hypertensive outpatients | "Cushing syndrome in 0.5% of 4429 referred and 11 of 1020 unselected hypertensive outpatients, with preclinical Cushing in a further 10." | Anderson 1994, 7930562; Omura 2004, 15080378; abstracts | Appended to `pa.all` text for `sdh.endocrine`; range stays 3.2 to 12.7. Card line in `topic-hypercortisolism.md` section 3: "Cushing syndrome 0.5% of 4429 referred [V, Anderson 1994, PMID 7930562]." |
| Hypercortisolism, resistant | 8.0 | 8.0 | Resistant hypertension | "Hypercortisolism was confirmed in 8.0% of 423 resistant patients after a positive dexamethasone test in 26.5%, with no overt Cushing syndrome." | Martins 2012, 22406465; abstract | Appended to `endocrine.resistant` text; range stays 5.6 to 22. Card line given in ruling 2. |
| Pheochromocytoma, general | 0.3 | 0.6 | Referred and unselected hypertensive outpatients | "Pheochromocytoma in 0.3% of 4429 referred and 6 of 1020 unselected hypertensive outpatients." | Anderson 1994; Omura 2004; abstracts | Appended to `pa.all` text. Card line in `topic-pheochromocytoma-paraganglioma.md`: "0.3% of 4429 referred [V, Anderson 1994, PMID 7930562]." |
| Pheochromocytoma, resistant | no row | | | Already said in `endocrine.resistant`: none among 125. No second series was found. | Pedrosa 2011 | No change. |
| Renal parenchymal and renovascular disease, general | 0.5 | 5.6 | Clinic and referred hypertension | "Renal parenchymal disease in 5.6% of 3783 clinic hypertensives and a creatinine above 2.0 mg/dL in 1.8% of 4429 referred. Renovascular hypertension in 0.5% of 1020 unselected outpatients and 3.1% of the referred." | Sinclair 1987, 3606286; Anderson 1994; Omura 2004; abstracts | Replaces `renovascular.all` as `renal.all`: cells `["sdh.renal","ish.renal","idh.renal"]`, `shared: true`, src V, cards `screening-grid` and `topic-renal-parenchymal-disease`. Tier moves from rare to uncommon, which is what "the commoner" in the cell's own teach already claims. `renovascular.older` stays as the specific row for `sdh.renal`. Card lines in `topic-renal-parenchymal-disease.md` section 1, replacing "commonly quoted 2% to 10% [S]": "5.6% of 3783 clinic hypertensives [V, Sinclair 1987, PMID 3606286]; creatinine above 2.0 mg/dL in 1.8% of 4429 referred, 8.0% with atherosclerosis [V, Anderson 1994, PMID 7930562]." |
| Renal causes, resistant | 1.6 | 2.4 | Resistant hypertension | Given in ruling 2. | Pedrosa 2011 | New row `renal.resistant`. |
| Hyperthyroidism | no row | | | Anderson measured thyroxine and TSH in all 4429 and the abstract reports hypothyroidism only; Pedrosa's 0.8% does not say which direction; no series of hypertensives with a hyperthyroid figure was found. | | `ish.endocrine` keeps no row and is weighted as rare, which is a debt and is said as one. |
| Hypothyroidism (bonus, one clause) | 1.2 | 3.6 | Referred hypertension | Append to `hypothyroid.referred` text: "Primary hypothyroidism in 3.0% of 4429 referred in a second series." | Anderson 1994 | Range unchanged. |

**CONFIDENCE.** High that each figure is in its abstract. These are referral and clinic series from 1987 to 2004 and one prospective outpatient series; they order magnitudes and nothing finer, which is all a tier asks of them.

---

### Found while ruling (not asked, each one line)

- `albuminuria` shifts `resistant.renal` by 1, and the mosaic marks chronic kidney disease present on albuminuria alone. Both contradict the project rule that albuminuria moves nothing on the map. Fixed inside rulings 2 and 3.
- AHA/ACC 2025 Table 10 carries a prevalence column for each secondary cause. The card holds the list and not the figures; a person with the PDF can card them in one sitting and they would outrank the 1987 to 2004 series under the newest-guidance rule.
- The coarctation gradient of 20 mmHg is still [S]. It was taken out of the alert in ruling 1 and was not verified.
- KDIGO 2024 Table 1 is tagged S here on purpose; the two renal rules need only the 30 mg/g threshold, which is already [V] in the base.

### Limits

- Abstract level except where full text is stated. No pooled estimate was computed and no figure was derived by arithmetic; where an abstract gives a count and no percent, the count is quoted.
- The engine consequences in rulings 1 and 2 come from reading `core/profile.ts` and `core/schema.ts`. No test or build was run, and nothing was checked in Present mode. Every new rule compares either no number or a number tagged V or S, so none is stripped from the lecture surface.
- Every new clinical line is review-pending until the owner attests it.


## Rulings: Diagnosis and evaluation

### Diagnosis and evaluation seat: rulings from evidence

Read-only on `/home/claude/ramani`. Nothing in the repository was changed. Every paper below was matched in PubMed in this session and its DOI is the one PubMed returned; the level at which each was read is stated beside it. Two PMIDs I had carried from memory were wrong when checked and are not used. Guideline statements come from the cards already in the base unless a line says otherwise. Build text is written in the pocket's own dialect and is a specification, not a patch.

Final count: **3 new rows** on the left panel (adrenal mass, family history, creatinine rise on a RAS blocker). Hematocrit and onset are ruled out. Five existing controls convert with no row added. Three zero-input rules are ruled in. One can't-miss item is added (acute stroke) and one is deferred with its reason (acute coronary syndrome).

The test applied to every proposed input: it earns a row only if (a) a guideline names it as an indication or a primary study gives its yield, and (b) it opens a cause that no input already on the panel can reach, or it is the one clue the engine already words in an alert and cannot record.

---

### 1. New left-panel inputs

### 1a. Adrenal mass on imaging

**RULING: IN.** One toggle, one rule. It is a guideline indication for three separate tests and it is the only way in to mild autonomous cortisol secretion, which has no habitus.

**EVIDENCE**
- 2025 AHA/ACC 3.2.3.1: hypertension with an incidental adrenal mass is a COR 1, LOE C-EO indication to screen for primary aldosteronism. Carded V, `evidence/hypertension/00-guidelines/2025-AHA-ACC.md` line 108.
- ESE/ENSAT 2023 incidentaloma guideline (Fassnacht et al, Eur J Endocrinol 2023;189:G1, PMID 37318239, [DOI](https://doi.org/10.1093/ejendo/lvad066)), abstract read: every patient gets plasma or urinary metanephrines and a 1 mg dexamethasone test at a cut-off of 50 nmol/L; a post-dexamethasone cortisol above it without overt features is named MACS and should prompt a look for hypertension and diabetes. Carded V in `05-secondary-other/topic-hypercortisolism.md` lines 5 and 48 and `topic-pheochromocytoma-paraganglioma.md` line 15.
- ESC 2024, body text read through an automated reader of the OUP page (class not captured): an adrenal incidentaloma with hypertension warrants a basic secondary work-up.
- Yield, primary. Prete et al, Ann Intern Med 2022;175:325, PMID 34978855, [DOI](https://doi.org/10.7326/M21-1737), abstract read: 1305 benign adrenal tumours at 14 centres; nonfunctioning 49.7 percent, possible MACS 34.6, definite MACS 10.7, Cushing syndrome 5.0; adjusted prevalence ratio for hypertension 1.15 (1.04 to 1.27) in definite MACS and 1.37 (1.16 to 1.62) in Cushing syndrome; for three or more antihypertensives 1.31 (1.02 to 1.68) and 2.22 (1.62 to 3.05). Mantero et al, J Clin Endocrinol Metab 2000;85:637, PMID 10690869, [DOI](https://doi.org/10.1210/jcem.85.2.6372), abstract read: 1004 incidentalomas, 85 percent nonsecretory, 9.2 percent subclinical Cushing, 4.2 percent pheochromocytoma, 1.6 percent aldosteronoma; only 43 percent of the pheochromocytomas were hypertensive. Pelsma et al, Eur J Endocrinol 2023;189:S88, PMID 37801655, [DOI](https://doi.org/10.1093/ejendo/lvad134), abstract read: MACS against nonfunctioning, relative risk of hypertension 1.24 (1.16 to 1.32), adjusted mortality hazard ratio 1.54 (1.27 to 1.81), with the authors' own caution about heterogeneity.
- ESH 2023 (card, V-am): aldosteronism in 1.6 to 4.3 percent of incidentalomas.

**BUILD**
- Finding, group `Targeted tests`: `{"id":"adrenal_mass","label":"Adrenal mass on imaging","kind":"toggle","initial":false}`. A toggle on purpose: normal adrenal imaging excludes none of the three, so no rule may read the off position and the alert says so.
- Rule `adrenal.mass`: `when {"f":"adrenal_mass","is":true}`; `shift [{"node":"sdh.endocrine","delta":1,"cause":"cortisol"},{"node":"resistant.endocrine","delta":1}]`, the same weight `cortisol.screen` gives a habitus; no overlay shift, because the indication for aldosterone and metanephrines is a reason to look and not a result. `about: []`, since the alert outlives the exclusion of any one of the three. Grade E, source V, station 5.
- Alert: "Adrenal mass with hypertension: aldosterone and renin, plasma free metanephrines and a 1 mg dexamethasone suppression test, whatever its size. About half of benign adrenal tumours fail to suppress cortisol, and normal adrenal imaging excludes none of the three."
- Because: "An incidental adrenal mass is a COR 1 indication to screen for aldosteronism, and the European incidentaloma guideline asks for metanephrines and a dexamethasone test in every patient. Cortisol autonomy is common enough in these tumours to move the cell a little; aldosteronism and pheochromocytoma are marked suspected and move nothing until a result is recorded."
- Cause marks in `sdh.endocrine`: add `adrenal.mass` to `suspectedBy` of `pa`, `cortisol` and `ppgl`. Mosaic, Chemical factor: `Cortisol excess` gains `suspectedBy:["adrenal.mass"]`.
- Card line to add, `05-secondary-other/topic-hypercortisolism.md`: "Prete 2022 (Ann Intern Med 175:325, PMID 34978855): 1305 benign adrenal tumours, 14 centres; nonfunctioning 49.7%, possible MACS 34.6%, definite MACS 10.7%, Cushing syndrome 5.0%; hypertension aPR 1.15 (1.04 to 1.27) in definite MACS, 1.37 (1.16 to 1.62) in Cushing; three or more antihypertensives aPR 1.31 and 2.22 [V abstract]. Mantero 2000 (JCEM 85:637, PMID 10690869): 1004 incidentalomas; 85% nonsecretory, 9.2% subclinical Cushing, 4.2% pheochromocytoma, 1.6% aldosteronoma; 43% of the pheochromocytomas hypertensive [V abstract]."

**CONFIDENCE: High.** Two guidelines and three cohorts agree. The weight of 1 is an authoring weight.

### 1b. Family history

**RULING: IN.** One choice, starting at "not taken". It is a guideline indication and it opens three causes nothing else can reach: familial aldosteronism, hereditary PPGL without paroxysms, and polycystic kidney disease at a preserved eGFR.

**EVIDENCE**
- 2025 AHA/ACC 3.2.3.1: family history of early-onset hypertension, or of stroke before 40, is a COR 1, LOE C-EO indication to screen for aldosteronism. Carded V, same line 108. The guideline gives a number for the stroke and none for "early-onset", so the option carries 40 for stroke only.
- Endocrine Society 2016 and 2025, carded V in `04-primary-aldosteronism/familial-and-variants.md` lines 25 and 26: test for type I familial disease when aldosteronism is confirmed before 20 or there is a family history of aldosteronism or of stroke before 40; genetic screening of first-degree relatives.
- Mulatero et al (PATOGEN), Hypertension 2011;58:797, PMID 21876069, [DOI](https://doi.org/10.1161/HYPERTENSIONAHA.111.175083), abstract read: 300 consecutive patients with primary aldosteronism; type I in 2 (0.66 percent), and of 199 informative families 12 (6 percent) had type II. This is yield among patients who already have aldosteronism. No study in this search gives the yield of screening on family history alone, which is why the option raises an alert and moves nothing.
- PPGL: up to 40 percent carry a germline variant, carded V (`topic-pheochromocytoma-paraganglioma.md` line 11). ESC 2024 body text (automated reader): suspect PPGL where there is a family history of it.
- Polycystic kidney disease: Chapman, Stepniakowski and Rahbari-Oskoui, Adv Chronic Kidney Dis 2010;17:153, PMID 20219618, [DOI](https://doi.org/10.1053/j.ackd.2010.01.001), review abstract read: most adults with ADPKD are hypertensive before any loss of kidney function. A review, so tagged S.
- Monogenic forms: Liddle syndrome in 0.91 percent of early-onset hypertension and 1.72 percent with onset before 30, carded V (Liu 2018, `topic-monogenic-hypertension.md`).

**BUILD**
- Finding, group `Patient`: `{"id":"family_hx","label":"Family history","kind":"choice","options":["not taken","none relevant","early hypertension, stroke before 40 or aldosteronism","PPGL, MEN2, VHL, NF1 or SDHx","polycystic kidney disease"],"initial":"not taken"}`.
- Rule `fh.aldosteronism`: `when` the third option; `shift []`; `about ["pa"]`; grade E, source V, station 5. Alert: "Family history of early hypertension, stroke before 40 or aldosteronism is a COR 1 indication to screen: aldosterone and renin on current drugs. If aldosteronism is confirmed, test for a germline cause." Because: "The 2025 guideline lists it on expert opinion. Among 300 patients with primary aldosteronism 0.66 percent had type I familial disease and 6 percent of families type II, which is yield after the diagnosis and not before it, so the history raises the question and moves nothing on the map." Marks `pa` and `nonaldo` suspected.
- Rule `fh.ppgl`: `when` the fourth option; `shift [{"overlay":"ppgl","delta":1},{"node":"sdh.endocrine","delta":1,"cause":"ppgl"}]`; `about ["ppgl"]`; grade P for the weight, a Mendelian inference. Alert: "Family history of PPGL or a syndrome that carries it: plasma free metanephrines whatever the symptoms. Up to 40 percent of PPGL carry a germline variant." Marks `ppgl` suspected.
- Rule `fh.pkd`: `when` the fifth option; `shift [{"node":"sdh.renal","delta":1,"cause":"parenchymal"}]`; grade P, source S. Alert: "Family history of polycystic kidney disease: renal ultrasound. Most adults with ADPKD are hypertensive before any loss of kidney function, so a normal eGFR does not clear the kidney." Add `fh.pkd` to `parenchymal.suspectedBy`, which today can be reached only through an eGFR below 60.
- Rule `fh.ask`, the rule that makes "not taken" do work: `when {"all":[{"f":"family_hx","eq":"not taken"},{"any":[{"f":"age","op":"<","v":30},{"all":[{"f":"renin","eq":"suppressed"},{"f":"aldo","eq":"10 or more"}]},{"f":"paroxysms","is":true}]}]}`; `shift []`; grade E. Alert: "Take the family history: early hypertension, stroke before 40, aldosteronism, PPGL and its syndromes, polycystic kidneys." Because: "Onset before 30, a positive aldosterone screen and paroxysms each have a heritable cause whose only bedside clue is the family."
- Card lines to add. `04-primary-aldosteronism/familial-and-variants.md`: "PATOGEN (Mulatero 2011, Hypertension 58:797, PMID 21876069): 300 consecutive PA patients; FH-I 2 (0.66%); FH-II in 12 of 199 informative families (6%) [V abstract]." `05-secondary-other/topic-renal-parenchymal-disease.md`: "ADPKD: most adults are hypertensive before any loss of kidney function (Chapman 2010 review, PMID 20219618) [S]."
- Neurocutaneous stigmata, virilization and the Geller phenotype get no option. They stay in teaching text.

**CONFIDENCE: High** that it earns the row; **medium** on the two P-graded weights.

### 1c. Creatinine rise over 30 percent on an ACE inhibitor or ARB

**RULING: IN.** One toggle with its confounders declared on the finding. It is the red flag the engine already names in the `secondary.aldosteronism` alert and cannot record, and it is the renovascular clue with a measured sensitivity.

**EVIDENCE**
- The 30 percent ceiling is guideline text and already carded V: KDIGO 2021 practice point 3.2.5 (`00-guidelines/KDIGO-2021-BP-CKD.md` line 44) and 2025 AHA/ACC (card line 150).
- Origin of the number: Bakris and Weir, Arch Intern Med 2000;160:685, PMID 10724055, [DOI](https://doi.org/10.1001/archinte.160.5.685), abstract read: 12 randomized trials, 1102 patients on an ACE inhibitor; a rise of up to 30 percent that stabilizes within 2 months went with long-term preservation of renal function, and withdrawal is advised only beyond 30 percent or with a potassium of 5.6 or more.
- Diagnostic accuracy: van de Ven et al, Kidney Int 1998;53:986, PMID 9551408, [DOI](https://doi.org/10.1111/j.1523-1755.1998.00840.x), abstract read: 108 patients at risk, controlled ACE inhibitor exposure, angiography in all; a rise of 20 percent or more found all 52 with severe bilateral disease or a stenosed solitary kidney, sensitivity 100 percent and specificity 70 percent, in a selected high-risk group, with no acute renal failure. Note the study's threshold is 20 and the guideline's ceiling is 30; the rule says which is which.
- The competing explanations: Schmidt et al, BMJ 2017;356:j791, PMID 28279964, [DOI](https://doi.org/10.1136/bmj.j791), abstract read: 122,363 patients starting an ACE inhibitor or ARB; 2078 (1.7 percent) rose 30 percent or more, and they were more often women, older, with cardiorenal disease, and on an NSAID, a loop or a potassium-sparing diuretic; incidence rate ratios 3.43 for end-stage renal disease and 1.84 for death.
- ESC 2024 body text (automated reader): RAS blockers can cause acute renal failure with tight bilateral stenoses or a stenosed solitary kidney.

**BUILD**
- Finding, group `Routine labs`, after `egfr`: `{"id":"cr_rise_rasi","label":"Creatinine rise over 30% on an ACEi or ARB","kind":"toggle","initial":false,"confoundedBy":[{"id":"cr.rise.other.cause","when":{"any":[{"f":"diuretic","is":true},{"f":"substances","in":["sodium-retaining: NSAID, glucocorticoid, licorice, estrogen","more than one class"]},{"f":"hf","in":["HFrEF","HFmrEF"]}]},"values":["true"],"weight":0.5,"text":"A diuretic, an NSAID or a low-output state explains a creatinine rise on a RAS blocker without any stenosis. Among 122,363 patients starting one, the 1.7 percent who rose 30 percent or more were more often on a loop or potassium-sparing diuretic or an NSAID. Correct the volume, stop the NSAID and repeat before imaging.","cards":["hypertension/05-secondary-other/topic-atherosclerotic-renal-artery-stenosis"]}]}`.
- Rule `ras.creatinine.rise`: `when {"f":"cr_rise_rasi","is":true}`; `shift [{"overlay":"renovascular","delta":1},{"node":"sdh.renal","delta":0.5,"cause":"ras"}]`, below the bruit's weights because the bruit is the more specific sign; `about ["renovascular"]`; grade E, source V, station 5.
- Alert: "A creatinine rise beyond the expected 30 percent on a RAS blocker is a renovascular clue once volume depletion, an NSAID and low output are excluded: bilateral stenosis or a stenosed solitary kidney. In a high-risk cohort a 20 percent rise on a controlled ACE inhibitor challenge found every case of severe bilateral disease, at a specificity of 70 percent."
- Because: "Filtration beyond a tight stenosis is held by efferent tone, which the drug removes, and with both kidneys or the only kidney behind a stenosis there is no reserve. The 30 percent is the guidelines' ceiling for an expected rise; the diagnostic study used 20 percent, in patients already suspected."
- Cause marks: add `ras.creatinine.rise` to `ras.suspectedBy` and `fmd.suspectedBy`. Add `crisis.pe` to `ras.suspectedBy`, since the Pickering series is carded V in the same file and the crisis cell's own teaching says bilateral stenosis predisposes.
- Card lines to add, `05-secondary-other/topic-atherosclerotic-renal-artery-stenosis.md` section 3, replacing the S tag on line 15: "Creatinine rise on a RAS blocker: expected ceiling 30% (KDIGO 2021 PP 3.2.5; Bakris and Weir 2000, PMID 10724055) [V]. van de Ven 1998 (Kidney Int 53:986, PMID 9551408): 108 at-risk patients, controlled ACE inhibitor challenge, rise of 20% or more 100% sensitive and 70% specific for severe bilateral disease or a stenosed solitary kidney, n 52 [V abstract]. Schmidt 2017 (BMJ 356:j791, PMID 28279964): 122,363 starters, 1.7% rose 30% or more, more often on NSAIDs, loop or potassium-sparing diuretics [V abstract]."

**CONFIDENCE: High.**

### 1d. Hematocrit

**RULING: OUT.** No guideline attaches a decision to it and no study gives its yield for a cause of hypertension; the one intervention-grade signal belongs to a drug, which converts into item 2c at no cost in rows.

**EVIDENCE**
- 2025 AHA/ACC Table 6 lists a CBC in the routine panel with no action tied to the result (card line 59, V).
- The base's own card, `05-secondary-other/topic-erythrocytosis-viscosity.md`: the population data are cross-sectional correlations near 0.27 to 0.29; polycythemia vera and the erythrocytosis of sleep apnea are marked physiological inference, not to be taught as established; the trial evidence is testosterone (24-hour systolic up 3.8 mmHg with a hematocrit rise of 3.2 points, White 2021, PMID 34191621; office systolic 13.2 mmHg against placebo, Olesen 2024, PMID 38088425), where the recordable fact is the androgen.

**BUILD.** No finding. The Viscosity factor's androgen cause becomes recordable through the `androgen` option in 2c. The card's bedside line, check a hematocrit before and after testosterone, is said by that option's alert.

**CONFIDENCE: High.**

### 1e. Onset or tempo

**RULING: OUT as an input.** It has guideline support and a place in one prediction rule, and it opens no cause the panel cannot already reach, so the evidence does not compel a row.

**EVIDENCE**
- 2025 AHA/ACC 3.2.3 names sudden onset and loss of previous control among triggers, on expert opinion (card line 104, V). ESH 2023 Table 13 does the same (card line 61, V-am).
- Krijnen et al, Ann Intern Med 1998;129:705, PMID 9841602, [DOI](https://doi.org/10.7326/0003-4819-129-9-199811010-00005), abstract read: 477 patients referred for angiography; recent onset of hypertension is one of nine predictors of renal artery stenosis, area under the curve 0.84. Of the other eight the panel already holds age, sex, atherosclerotic disease, smoking, BMI and bruit, and after 1c it holds the creatinine response.
- The cause tempo points to, renovascular disease, is reachable through four inputs after this ruling (bruit, creatinine rise, flash pulmonary edema, high renin with high aldosterone), and drug causes through 2c.

**BUILD.** No finding. Default that keeps the engine honest: no alert may speak as if tempo had been assessed; `hhd.absent` stays the only dating inference and already says it is one. If the owner later wants it, the control is one choice in `Presentation` ("not established / long-standing and stable / abrupt onset or loss of previous control") and it would be row four.

**CONFIDENCE: Medium.** This is the closest call of the five. The evidence for it is real and of the same level as family history; what separates them is that it adds no reachable cause.

---

### 2. Conversions without a new row

### 2a. Neurological features: focal deficit folded in

**RULING: CONVERT.** The toggle becomes a three-option choice, a focal deficit gets its own emergency rule, and acute stroke becomes a can't-miss item because its window is already carded.

**EVIDENCE**
- Zampaglione et al, Hypertension 1996;27:144, PMID 8591878, [DOI](https://doi.org/10.1161/01.hyp.27.1.144), abstract read in the first pass: among emergencies, neurological deficit in 21 percent, and cerebral infarction the commonest injury at 24 percent.
- 2025 AHA/ACC 5.3.9.1 and 5.3.9.2, carded V at lines 156 to 160: thrombolysis below 185 over 110; no reperfusion, lower by 15 percent only from 220 over 120, and below that starting drugs within 48 to 72 hours carries COR 3, no benefit; hemorrhage with a systolic of 150 to 220, aim for 130 to under 140.

**BUILD**
- Finding `neuro_sx`: `label "Acute neurological features"`, `kind "choice"`, `options ["none","encephalopathic: confusion, seizure, visual loss","focal deficit"]`, `initial "none"`. It starts at "none" and not at "not assessed" because every input in `Presentation` is the complaint as volunteered and `complaint.silent` reads the group as a whole; one input with a third state would make that rule inconsistent.
- What each option lights. "none": nothing, and `complaint.silent` reads it. "encephalopathic": `crisis.enceph`, unchanged except `{"f":"neuro_sx","eq":"encephalopathic: confusion, seizure, visual loss"}`. "focal deficit": new rule `crisis.stroke`, `when` that option and the severe pair (`sbp > 180` or `dbp > 120`); `shift [{"row":"crisis","delta":2}]` and no cell, since an emergency is defined by the organ injured; grade E, cut-offs V, station 2, priority 1.
- Alert: "Can't miss: a focal deficit at a severe pressure is a stroke until imaging says otherwise, and the type sets the pressure. Thrombolysis needs below 185 over 110; with no reperfusion, lower only from 220 over 120, and by 15 percent; in hemorrhage with a systolic of 150 to 220, aim for 130 to under 140."
- Because: "Neurological deficit and cerebral infarction led the emergency department series. The 25 percent first-hour rule belongs to encephalopathy; in an infarct below 220 over 120 early lowering has shown no benefit, so the same instruction given to both is wrong for one of them."
- Can't-miss item: `{"id":"stroke","label":"Acute stroke","window":"Image before lowering; the type sets the threshold","cue":"Focal deficit with pressure above 180 or 120","detectedBy":["crisis.stroke"],"src":"V","cards":["hypertension/00-guidelines/2025-AHA-ACC"]}`.
- `complaint.silent`: `{"f":"neuro_sx","eq":"none"}`.

**CONFIDENCE: High.**

### 2b. Chest pain: ischemic pain folded in

**RULING: CONVERT.** The aortic toggle becomes a three-option chest pain choice. Ischemic pain at a severe pressure activates the crisis row. The acute coronary syndrome can't-miss item is deferred: the base holds no card with its window, and an alert may quote no figure that is not in a card.

**EVIDENCE**
- Zampaglione 1996, as above: chest pain was the most frequent sign in emergencies, 27 percent.
- ESC 2024 body text (automated reader, class not captured): myocardial ischaemia is named with aortic dissection, eclampsia and heart failure among the presentations that need urgent pressure reduction.
- No card in `evidence/hypertension/` carries a pressure target or a time window for an acute coronary syndrome (searched `00-guidelines/` and `07-matrix-audit/cell-audit.md`).

**BUILD**
- Finding: rename `aortic_pain` to `chest_pain`, `label "Chest pain"`, `kind "choice"`, `options ["none","ischemic","tearing or interscapular, with pulse deficit"]`, `initial "none"`.
- What each option lights. "tearing": `crisis.aas`, unchanged except its condition. "ischemic": new rule `crisis.acs`, `when` that option and the severe pair; `shift [{"row":"crisis","delta":2}]`; grade E, source S, station 2, priority 1. Alert: "Ischemic chest pain at a severe pressure is acute target-organ injury: ECG and troponin now, and the acute coronary syndrome pathway sets the drugs." No number in it. Because: "Chest pain was the commonest sign of a hypertensive emergency in the emergency department series. The pocket holds no card for coronary pressure targets, so the rule names the injury and gives no figure."
- Four references to update: `crisis.aas`, `complaint.silent` (`eq "none"`), the `aortic` topic's values, and `bb.no.indication`, whose exclusion list should count both tearing and ischemic pain as a reason for the beta blocker.
- Deferred, with the debt named: a can't-miss item `acs` waits for a card from the acute coronary syndrome or chest pain guideline carrying the window. I did not open that guideline, so nothing from it is asserted here.

**CONFIDENCE: High** on the conversion; the deferral is a statement about this base and not about the literature.

### 2c. Pressor substances, by mechanism class

**RULING: CONVERT.** One choice by mechanism, so the mosaic lights the factor the drug acts through and not three at once. It also repairs a defect found while checking: `pheo.screen` is withheld by any pressor substance, so an NSAID silences the metanephrine screen in a patient with paroxysms.

**EVIDENCE**
- Grossman and Messerli, Am J Med 2012;125:14, PMID 22195528, [DOI](https://doi.org/10.1016/j.amjmed.2011.05.024), review abstract read: the agents sort into sodium retention or volume expansion, sympathetic activation, and direct action on arteriolar smooth muscle, with a remainder of undefined mechanism. That is the class structure used here.
- Members and sizes are already carded in `05-secondary-other/topic-drug-substance-induced-hypertension.md`: NSAIDs, mean pressure up 5.0 mmHg and beta blocker antagonism [V]; licorice [V]; estrogen-containing contraception, relative risk 1.8 for incident hypertension [V]; bevacizumab, all-grade hypertension 23.6 percent [V]; ESA acting by vasoconstriction independent of red cell mass [V]; calcineurin inhibitors through NCC [V]. Testosterone in `topic-erythrocytosis-viscosity.md` [V].
- Sympathomimetics, tricyclics and SNRIs as causes of a falsely raised normetanephrine: `topic-pheochromocytoma-paraganglioma.md` section 5.
- ESC 2024 body text (automated reader) names corticosteroids, calcineurin inhibitors, NSAIDs, tyrosine kinase inhibitors, combined oral contraception and cold medication.

**BUILD**
- Finding `substances`: `label "Pressor substance, by mechanism"`, `kind "choice"`, `options ["none","sodium-retaining: NSAID, glucocorticoid, licorice, estrogen","sympathomimetic: decongestant, stimulant, SNRI","vasoconstrictor: calcineurin inhibitor, VEGF inhibitor, ESA","androgen","more than one class"]`, `initial "none"`.
- Rule `substances`, kept: `when {"not":{"f":"substances","eq":"none"}}`, overlay `drugs` +3, alert unchanged.
- One small rule per class, because a cause is marked by a rule id and never by a condition. Each fires on its own option or on "more than one class", which marks suspected and never recorded.
  - `substances.sodium`: marks the Volume causes `NSAIDs`, `Licorice, apparent mineralocorticoid excess, Liddle` and `Glucocorticoids` suspected. Alert: "Sodium-retaining agent: it blunts diuretics and RAS blockers, NSAIDs raising mean pressure about 5 mmHg in pooled trials, and licorice mimics mineralocorticoid excess with renin and aldosterone both low." Source V.
  - `substances.sympathetic`: marks the Neural cause `Stimulants, decongestants, SNRIs` suspected. Alert: "Sympathomimetic or SNRI on board: it can produce the paroxysms and raise normetanephrine, so remove it before screening for pheochromocytoma." Source S.
  - `substances.vasoconstrictor`: marks the Reactivity causes `Calcineurin inhibitors`, `VEGF pathway inhibitors` and `Erythropoiesis-stimulating agents` suspected. Alert: "Calcineurin inhibitor, VEGF pathway inhibitor or ESA: the pressure is treated so the drug can continue." Source S.
  - `substances.androgen`: marks the Viscosity cause `Testosterone and androgenic steroids` recorded, since the option names it. Alert: "Testosterone raised 24-hour systolic by about 4 mmHg in trials and the rise tracked the hematocrit: check a hematocrit before and after." Source V.
- `pheo.screen`: replace `{"f":"substances","is":true}` in its exclusion with `{"f":"substances","in":["sympathomimetic: decongestant, stimulant, SNRI","more than one class"]}`.
- Mosaic: move `suspectedBy:["substances"]` on `Cocaine`, `NSAIDs` and `Licorice` to the class rules above; cocaine sits with the sympathomimetic class.
- No card line is needed for the members. Add to `topic-drug-substance-induced-hypertension.md`: "Mechanism classes follow Grossman and Messerli, Am J Med 2012;125:14, PMID 22195528 [S, review abstract]."

**CONFIDENCE: Medium to high.** The classes are a review's and not a guideline's; the member data are verified.

### 2d. Endocrine habitus, with acromegalic features

**RULING: CONVERT.** One choice with "not examined" as its start, which also gives the sign the third position an examination needs.

**EVIDENCE**
- Hypertension in about 20 to 30 percent of acromegaly, through sodium retention and sleep apnea: `05-secondary-other/topic-acromegaly-rare-endocrine.md`, tagged S (Kamenicky 2021 review, PMID 33168155).
- IGF-1 as the test: the same card, tagged S. The Endocrine Society guideline (Katznelson et al, J Clin Endocrinol Metab 2014;99:3933, PMID 25356808, [DOI](https://doi.org/10.1210/jc.2014-2700)) was matched and its abstract read; the abstract does not state the individual recommendations, so the IGF-1 line stays S.
- No yield figure exists for screening hypertensive patients on habitus. The conversion is justified by cost, none, and by the cause list, where acromegaly is named in the Endocrine cell and the Chemical factor and nothing can mark it.

**BUILD**
- Finding: rename `cushingoid` to `endocrine_habitus`, `label "Endocrine habitus"`, `kind "choice"`, `options ["not examined","none","cushingoid","acromegalic"]`, `initial "not examined"`.
- What each option lights. "not examined" and "none": nothing, and no rule may read either as reassurance. "cushingoid": `cortisol.screen`, unchanged except its condition. "acromegalic": new rule `acromegaly.screen`, `shift [{"node":"sdh.endocrine","delta":1,"cause":"acromegaly"},{"node":"resistant.endocrine","delta":1}]`, grade E, source S, station 5. Alert: "Acral enlargement, frontal bossing, macroglossia or a widening jaw: measure IGF-1, and look for sleep apnea." Because: "The habitus is a reason to test and not a diagnosis. Hypertension accompanies acromegaly in about a quarter, through sodium retention and sleep apnea."
- Cause marks: `acromegaly.suspectedBy:["acromegaly.screen"]` in `sdh.endocrine` and on the Chemical factor.

**CONFIDENCE: Medium.** Sound and free; rests on secondary sources.

---

### 3. Zero-input rules

### 3a. Hyperkalemia with metabolic acidosis at a preserved eGFR, off the drugs that cause it

**RULING: IN, with a citable number.** The rule uses a potassium above 5.0 and a bicarbonate below 22, which are the reference limits of the Gordon syndrome cohort itself, and says in its reason that a normal bicarbonate does not exclude the syndrome.

**EVIDENCE**
- Boyden et al, Nature 2012;482:98, PMID 22266938, [DOI](https://doi.org/10.1038/nature10814), full text read in PubMed Central (PMC3278668), Table 1: 52 kindreds, 126 affected, defined by renal hyperkalemia with otherwise normal renal function; hypertension in 71 percent and acidosis in 82 percent. Reference ranges printed in the table: potassium 3.5 to 5.0, bicarbonate 22 to 28. Means by genotype, potassium and bicarbonate: CUL3 7.5 and 15.5; KLHL3 recessive 6.8 and 17.6; KLHL3 dominant 6.2 and 17.2; WNK4 6.4 and 20.8; WNK1 5.8 and 22.4. Thiazides reverse the phenotype. The base's card held the genetics and the thiazide reversal at abstract level; these numbers are new to it.
- Calcineurin inhibitors as the acquired form: `05-secondary-other/2011-CNI-HTN.md`, V.
- A second citable anchor for the lower limit: Kraut and Madias, Clin J Am Soc Nephrol 2018;13:343, PMID 29339355, [DOI](https://doi.org/10.2215/CJN.11941017), abstract read: the expected normal range of venous total CO2 at sea level is 23 to 30, and laboratories often report limits as low as 18 to 20. So 22 is conservative against that range and identical to the cohort's.
- Why not the 5.5 already in the pocket: it answers when to hold an MRA (AMBER, KDIGO). The WNK1 kindreds average 5.8 with a standard deviation of 0.8, so a share of them sit between 5.0 and 5.5. Two numbers, two questions.
- The differential in diabetes, hyporeninemic hypoaldosteronism: DeFronzo, Kidney Int 1980;17:118, PMID 6990088, [DOI](https://doi.org/10.1038/ki.1980.14), matched by citation only; PubMed holds no abstract and I did not read the paper. It is therefore worded as a differential, tagged S, with no figure.

**BUILD**
- Rule `hyperk.acidosis`: `when {"all":[{"f":"k","op":">","v":5.0},{"f":"hco3","op":"<","v":22},{"f":"egfr","op":">=","v":60},{"not":{"f":"ras_blocker","is":true}},{"not":{"f":"mra","is":true}},{"not":{"f":"substances","in":["sodium-retaining: NSAID, glucocorticoid, licorice, estrogen","more than one class"]}}]}`; `shift [{"node":"sdh.volume","delta":0.5},{"node":"resistant.volume","delta":0.5}]`, half of what `transplant.cni` gives; grade P, cut-offs V, station 5.
- Alert: "Potassium above 5.0 with a bicarbonate below 22 at a preserved eGFR, off a RAS blocker, an MRA and an NSAID: think sodium chloride cotransporter overactivity, Gordon syndrome or a calcineurin inhibitor, where a thiazide is the matched drug. In diabetes hyporeninemic hypoaldosteronism is the commoner explanation, and the pocket cannot see trimethoprim, heparin, amiloride or a hemolysed sample."
- Because: "Hyperkalemia with otherwise normal renal function defined the syndrome in 126 affected members of 52 kindreds; acidosis was present in 82 percent and mean bicarbonate ran from 15.5 to 22.4 by genotype, so a normal bicarbonate does not exclude it. Both cut-offs are that cohort's reference limits and not treatment thresholds: the 5.5 in the hyperkalemia rule answers when to hold an MRA, which is a different question."
- Mosaic, Volume factor: add cause `{"label":"Gordon syndrome (NCC overactivity)","grade":"E","suspectedBy":["hyperk.acidosis"],"cards":["hypertension/05-secondary-other/topic-monogenic-hypertension"]}`; add `hyperk.acidosis` to the Reactivity factor's `Calcineurin inhibitors` `suspectedBy`.
- Card line to add, `05-secondary-other/topic-monogenic-hypertension.md` section 2: "Boyden 2012 Table 1 (full text, PMC3278668): 52 kindreds, 126 affected; hypertension 71%, acidosis 82%; reference ranges K 3.5 to 5.0, HCO3 22 to 28; mean K and HCO3 by genotype CUL3 7.5 and 15.5, KLHL3 recessive 6.8 and 17.6, KLHL3 dominant 6.2 and 17.2, WNK4 6.4 and 20.8, WNK1 5.8 and 22.4; 94% of CUL3 hypertensive by 18 [V full text]."

**CONFIDENCE: High** on the thresholds and their source; **medium** on the sentence about diabetes until that paper is read.

### 3b. Severe pressure with the fundus not examined

**RULING: IN.** At a pressure above 180 or 120 with the fundus "not examined", the engine asks for it. The retina is the one route to the emergency call that needs no symptom, and it is the examination that is usually skipped.

**EVIDENCE**
- ESC 2024 body text (automated reader, class in Recommendation Table 10 not captured): fundoscopy is recommended in the work-up of malignant hypertension and hypertensive emergencies and in hypertensive patients with diabetes, and a screening pressure above 180 over 110 requires exclusion of an emergency.
- Bruce et al (FOTO-ED), N Engl J Med 2011;364:387, PMID 21268749, [DOI](https://doi.org/10.1056/NEJMc1009733), full text of the letter read in PubMed Central: 350 emergency department patients with headache, focal deficit, visual change or a diastolic of 120 or more; emergency physicians performed ophthalmoscopy in 48 (14 percent); photography found relevant findings in 44 (13 percent), including 10 with grade 3 or 4 hypertensive retinopathy; of 33 findings not already known, 27 were found by photography alone, and in the 5 of those 33 who had been examined by an emergency physician the fundus was recorded as normal.
- Henderson et al, West J Emerg Med 2012;13:529, PMID 23359839, [DOI](https://doi.org/10.5811/westjem.2011.10.6755), abstract read: 21 patients with a diastolic of 120 or more, 7 (33 percent) with grade III or IV retinopathy, median age 33 against 50. Small, and the alert gives the count and not only the percentage.
- Muiesan et al, J Hypertens 2017;35:1660, PMID 28306635, [DOI](https://doi.org/10.1097/HJH.0000000000001354), abstract read in the first pass: a phone-mounted device found what conventional ophthalmoscopy by a trainee did not.

**BUILD**
- Rule `fundus.ask`: `when {"all":[{"any":[{"f":"sbp","op":">","v":180},{"f":"dbp","op":">","v":120}]},{"f":"retinopathy","eq":"not examined"}]}`; `shift []`; grade E, cut-offs V (the pocket's severe pair, which lies inside the European 180 over 110), station 2, priority after the can't-miss band.
- Alert: "Severe pressure with the fundus not examined: look, or photograph it. Hemorrhages, exudates or papilledema make this an emergency with no symptom at all, and 7 of 21 emergency department patients with a diastolic of 120 or more had them."
- Because: "The emergency call can rest on the retina alone, and it is the examination most often skipped: emergency physicians looked in 14 percent of 350 patients who warranted it, and recorded a normal fundus in all 5 they examined among those with a relevant finding. A fundus called normal by direct ophthalmoscopy in untrained hands is weak evidence of a normal retina."
- Card lines to add, `09-end-organ-damage/2007-eye-in-hypertension.md`, new section "Who looks": the three studies above with the figures as written, each tagged with the level read.

**CONFIDENCE: High.**

### 3c. Masked hypertension suspected from organ damage at a normal office pressure

**RULING: IN.** Recorded damage beside an office pressure below 130 over 80 with no out-of-office reading raises an alert to measure out of office. No shift, because damage never moves the map. The rule is graded P: it reads an association backwards and says so.

**EVIDENCE**
- Cuspidi et al, Am J Hypertens 2015;28:806, PMID 25468808, [DOI](https://doi.org/10.1093/ajh/hpu231), abstract read: 12 studies, 4884 untreated people; left ventricular mass index 79.2 in normotension, 91.6 in masked hypertension and 102.9 in sustained hypertension, each step significant.
- Outcome: masked hypertension 1.24 (1.12 to 1.37) for all-cause death, equal to sustained, in the Spanish registry; 56 to 62 percent of clinic-controlled SPRINT participants uncontrolled out of office. Both carded V and already quoted by the `masked` alert, so this alert quotes neither.
- Guideline. ESH 2023, card V-am: out-of-office measurement in high-normal office pressure to detect masked hypertension, class I, level B. ESC 2024 body text (automated reader): the threshold for acting on a screening office pressure should be lower where there are markers of organ damage. The 2018 ESC/ESH table that lists a normal office pressure with organ damage as a setting for masked hypertension was not opened in this session and is not relied on. The 2025 AHA/ACC wording on who to screen is still tagged U in `01-measurement/white-coat-masked.md` line 51 and I could not open the guideline text to settle it; the rule does not cite it.

**BUILD**
- Rule `masked.suspect`: `when {"all":[{"f":"sbp","op":"<","v":130},{"f":"dbp","op":"<","v":80},{"not":{"f":"home_sbp","op":">","v":0}},{"not":{"f":"abpm_sbp","op":">","v":0}},{"any":[{"f":"lvh","in":["concentric remodelling","eccentric hypertrophy","concentric hypertrophy"]},{"f":"uacr","op":">=","v":30},{"f":"retinopathy","in":["arteriolar narrowing or AV nicking","hemorrhages or exudates","papilloedema"]},{"f":"wmh","eq":"present"}]}]}`; `shift []`; grade P, cut-offs V, station 3.
- Alert: "Organ damage at an office pressure below 130 over 80 with no out-of-office reading: measure at home or over 24 hours before reassuring. The office cuff cannot see masked hypertension, and it carries the risk of the sustained kind."
- Because: "Left ventricular mass in masked hypertension sat between true normotension and sustained hypertension across 4884 untreated people, so damage beside a normal office reading makes it more likely that the office reading is not the patient's pressure. That reads an association backwards and is an inference: the damage may have another cause, and the out-of-office reading is what tells them apart."
- A reduced eGFR is left out of the damage list on purpose: in this pocket it is the kidney as a cause.
- Card line to add, `01-measurement/white-coat-masked.md` section 2: "Cuspidi 2015 (Am J Hypertens 28:806, PMID 25468808): 12 studies, 4884 untreated; LVMI 79.2 normotensive, 91.6 masked, 102.9 sustained [V abstract]."

**CONFIDENCE: Medium to high.** The association is solid; the US guideline wording remains open and is the one thing here worth a person opening the document for.

---

### 4. The 591 percent figure

**RULING: IN. It returns to the `abpm.htn` alert, in one sentence that names what the number is and gives the hazard ratios beside it.**

**EVIDENCE**
- Staplin et al, Lancet 2023;401:2041, PMID 37156250, [DOI](https://doi.org/10.1016/S0140-6736(23)00733-X). Abstract read in PubMed: with clinic systolic set at 100 percent, night systolic was the most informative measure for all-cause death (591 percent) and cardiovascular death (604 percent); per 1 SD, 24-hour systolic 1.41 (1.36 to 1.47) against clinic 1.18 (1.13 to 1.23). Carded V in `01-measurement/2023-SPANISH-ABPM-REGISTRY.md` line 30 and `abpm.md` line 47.
- What the number is. Read from the open-access copy of the full text through an automated reader, not by eye: informativeness is 100 times the Wald chi-square of the measure's adjusted Cox model over that of clinic systolic, 361.7 against 61.2 for all-cause death; night systolic 1.42 (1.37 to 1.47) per SD of 11.5 mmHg. These three values are not yet in a card and are tagged S until a person opens Tables 2 and 3.
- So the figure exists, is verified, and is a ratio of model-fit statistics. It is neither a hazard ratio nor a probability, which is exactly how a number followed by "percent" will be heard unless the sentence stops it.

**BUILD**
- `abpm.htn` alert, using only figures already tagged V: "A 24-hour mean at or above 125 systolic is high out-of-office pressure by the 2025 AHA/ACC definition; ESC 2024 sets it at 130. Read the night first: in the Spanish registry of 59,124 adults the model-fit statistic for night systolic was 5.9 times that for clinic systolic (relative informativeness 591 against 100). That ranks the measurements; it is not a hazard ratio or a probability. Per standard deviation the hazard ratios for death were 1.41 for the 24-hour mean and 1.18 for clinic."
- `abpm.htn` because: strike the sentence that says the figure is in no card and cannot exist, and replace it with: "Informativeness is the Wald chi-square of each measure's model relative to clinic systolic. It says which reading sorts patients by risk best and says nothing about how much risk a given night pressure carries."
- Card line to add, `01-measurement/2023-SPANISH-ABPM-REGISTRY.md` under Results: "Informativeness = 100 x Wald chi-square of the measure / Wald chi-square of clinic SBP; all-cause death 361.7 night against 61.2 clinic; night SBP HR 1.42 (1.37 to 1.47) per 1 SD of 11.5 mmHg, top four fifths [S, read through an automated reader of the open-access PDF; open Tables 2 and 3 to promote to V]." Once promoted, the alert's last sentence can give night 1.42 in place of the 24-hour 1.41.
- One statement, one sentence: the figure lives in `abpm.htn` only. `nocturnal.htn` cites the card and does not repeat it. The card's own board pearl, "about 6 times as informative", should carry the same qualifier.

**CONFIDENCE: High.**

---

### 5. Orthostatic measurement

**RULING: The 15 over 7 criterion is citable to one derivation study and is not a guideline criterion, so it is taught in one sentence and never becomes the engine's threshold. The control should name its baseline: CONVERT, no row, by splitting the negative.**

**EVIDENCE**
- Shaw et al, J Hypertens 2017;35:1019, PMID 28129252, [DOI](https://doi.org/10.1097/HJH.0000000000001265), abstract read: 831 patients and controls at one autonomic centre; against supine-to-standing 20 over 10 as reference, a seated-to-standing systolic fall of 15 or more had sensitivity 80.2 percent and specificity 88.9 percent, and a diastolic fall of 7 or more 87.2 and 87.2 percent.
- Juraschek et al, AHA scientific statement, Hypertension 2024;81:e16, PMID 38205630, [DOI](https://doi.org/10.1161/HYP.0000000000000236), full text read in PubMed Central: the recommended protocol is 5 to 10 minutes supine and then within 3 minutes of standing; seated protocols are an accepted alternative at the cost of sensitivity; the 15 over 7 threshold is noted as a suggestion that "has not been replicated in frailer or older populations".
- ESC 2024 body text (automated reader): 20 over 10 at 1 and or 3 minutes after 5 minutes seated or lying, at the first visit and when symptoms arise, with lying described as possibly more sensitive and less practical. So the newest guidance that addresses the threshold keeps 20 over 10 from either baseline, and the engine's threshold stands.
- The base's card already records that the trials measured seated to standing and under-detect (`01-measurement/orthostatic-hypotension-treated.md`, Juraschek 2021 limitations).

**BUILD**
- Finding `standing_drop`: `label "Standing BP fall at 1 and 3 min"`, `options ["not measured","under 20/10, supine baseline","under 20/10, seated baseline","20/10 or more"]`, `initial "not measured"`. A positive is a positive from either baseline; only the negative needs its baseline, because only the negative differs in meaning.
- `orthostasis.asymptomatic`: unchanged, still `eq "20/10 or more"`.
- New rule `orthostasis.seated.negative`: `when {"all":[{"f":"standing_drop","eq":"under 20/10, seated baseline"},{"f":"orthostasis","in":["light-headedness on standing","syncope or near-syncope on standing"]}]}`; `shift []`; grade E, cut-offs S, station 6. Alert: "A seated baseline under-detects: repeat after 5 minutes supine before calling these symptoms something else. From seated, a fall of 15 over 7 found supine-defined orthostatic hypotension with a sensitivity near 80 percent in one autonomic clinic cohort, a threshold not replicated in older or frailer patients." Because: "The 20 over 10 definition was built on a supine baseline. A seated negative in a symptomatic patient is a less sensitive test read as a negative one."
- No rule reads either negative as reassurance.
- Card lines to add, `01-measurement/orthostatic-hypotension-treated.md` under Definition: "Seated baseline: Shaw 2017 (J Hypertens 35:1019, PMID 28129252), 831 people at one autonomic centre; sit-to-stand SBP fall 15 or more, sensitivity 80.2%, specificity 88.9%; DBP fall 7 or more, 87.2% and 87.2%, against supine 20/10 [V abstract]. AHA 2024 statement (PMID 38205630): supine 5 to 10 min then within 3 min standing is recommended; seated is an alternative with lower sensitivity; 15/7 noted as unreplicated in older or frailer patients [V full text]."

**CONFIDENCE: High.**

---

### Summary

| Item | Ruling | Rows added |
|---|---|---|
| 1a Adrenal mass | IN, toggle, `adrenal.mass` | 1 |
| 1b Family history | IN, choice from "not taken", four rules | 1 |
| 1c Creatinine rise on a RAS blocker | IN, toggle with `confoundedBy`, `ras.creatinine.rise` | 1 |
| 1d Hematocrit | OUT; androgen becomes an option in 2c | 0 |
| 1e Onset or tempo | OUT; opens no cause the panel cannot reach | 0 |
| 2a Focal deficit | CONVERT `neuro_sx` to three options; `crisis.stroke`; stroke is a can't-miss item | 0 |
| 2b Ischemic chest pain | CONVERT to `chest_pain`, three options; `crisis.acs`; can't-miss item deferred, no card | 0 |
| 2c Pressor substances | CONVERT to six options by mechanism; repairs `pheo.screen` | 0 |
| 2d Endocrine habitus | CONVERT to four options from "not examined"; `acromegaly.screen` | 0 |
| 3a Hyperkalemic acidosis | IN; potassium above 5.0, bicarbonate below 22, from Boyden Table 1 | 0 |
| 3b Fundus at a severe pressure | IN; `fundus.ask` | 0 |
| 3c Masked from organ damage | IN, graded P; `masked.suspect` | 0 |
| 4 The 591 percent | IN, `abpm.htn` only, named as a ratio of model-fit statistics | 0 |
| 5 Orthostatic baseline | 15 over 7 is one study and stays a sentence; control splits its negative by baseline | 0 |

New rows on the left panel: **3**. New rules: 17. New can't-miss items: 1 (acute stroke).

### Found while checking

- `pheo.screen` is withheld whenever `substances` is true, so an NSAID suppresses the metanephrine screen in a patient with paroxysms. The exclusion was meant for sympathomimetics. Fixed by 2c.
- `bb.no.indication` reads `aortic_pain`; it must follow the rename in 2b.
- The `abpm.htn` reason still asserts that the 591 percent figure is in no card. CLAUDE.md has been corrected and the rule has not.
- The base's monogenic card held Gordon syndrome at abstract level. The full text is open in PubMed Central and carries the cohort's potassium and bicarbonate by genotype, which is what settled item 3a.

### What was not read, stated plainly

- The 2025 AHA/ACC guideline text itself (PMIDs 40811497, 40811516, 40815242) is not in PubMed Central and was not opened; every statement attributed to it comes from the base's V-tagged card. Its wording on who to screen for masked hypertension remains U.
- ESC 2024 was read as body text through an automated reader of the journal page, three segments of about 100,000 characters each out of roughly 650,000. Its recommendation tables, and so its classes and levels, did not come through.
- The Staplin chi-square values and the night hazard ratio were read by the same kind of reader from the open-access PDF, not by eye.
- DeFronzo 1980 was matched by citation only; PubMed holds no abstract for it. Katznelson 2014, Grossman 2012, Chapman 2010 and the ESE/ENSAT guideline were read at abstract level.


## Rulings: Mechanisms and the mosaic

### Mechanisms and hemodynamics seat: rulings

Seat: mechanisms and hemodynamics. Owner direction: rule from evidence, escalate only a genuine tie.
Binding rules read first: `/home/claude/ramani/CLAUDE.md` (couplings declared only where a card supports them, tier obligate or conditional, grade E, P or C, `through` naming the source's own cells, no coefficient), `/home/claude/braunwald/engine-digest.md`, this seat's earlier report `out/mechanisms.md`, and the `mosaic` block of `pockets/hypertension/pocket.json`.

Level read is stated per paper: "abstract" means the PubMed abstract was opened for this review; "full text" means the PubMed Central article was opened. All PubMed metadata and abstracts in this file came from PubMed.

One discipline applies throughout and is worth stating once, because it decides three of these rulings: the engine's null card is about **angiotensin II and sympathetic indices in essential hypertension** (PMID 14610101). That is one question. It does not answer whether aldosterone drives sympathetic outflow, whether a diseased kidney does, or whether angiotensin II does so in renovascular disease or in renal failure, and those are the questions the Braunwald figure is actually asking.

---

### 1. Chemical to neural (RAAS activation driving sympathetic outflow)

**RULING.** Declare `chemical` to `neural`, conditional, grade C, held to primary aldosteronism (`ifOverlay: ["pa"]`), on Kontak's reversible sympathetic overactivity after adrenalectomy; the angiotensin-to-sympathetic arrow of Figure 26.8 is **not** declared for essential hypertension, because three human studies including a randomised crossover found no effect, and the renovascular case is already drawn by `caliber` to `neural`.

**EVIDENCE.**
- For the coupling: Kontak AC et al., J Clin Endocrinol Metab 2010;95:4756-4761. PMID 20660053. [DOI](https://doi.org/10.1210/jc.2010-0823). Cross-sectional microneurography in 14 patients with biochemically proven primary aldosteronism against 20 with essential hypertension and 18 normotensive controls, with 7 adenoma patients restudied a month after unilateral adrenalectomy. Nerve traffic was higher than normotensive (40 plus or minus 3 against 30 plus or minus 2 bursts per minute, P = 0.014) and no different from essential hypertension; after adrenalectomy it fell to 27 plus or minus 4 (P = 0.01) with aldosterone and pressure. Abstract read; the PubMed Central record returned no full text on request, so the within-patient numbers above are the abstract's own. Not carded.
- Against, and why the grade is C: Miyajima E et al., Hypertension 1991;17:1057-1062. PMID 1828457. [DOI](https://doi.org/10.1161/01.hyp.17.6.1057). Microneurography in 8 renovascular and 11 primary aldosteronism patients against 20 essential hypertensives and 20 normotensives: traffic was **lower** in aldosteronism than in essential hypertension (P less than 0.01). Abstract read. Two small cohorts disagree about the same entity, which is what C is for.
- Against the essential-hypertension arrow: Schlaich MP et al., Hypertension 2004;43:169-175. PMID 14610101 (already carded, `06-physiology/07`); Krum H et al., Am J Physiol Heart Circ Physiol 2006;290:H1706-H1712. PMID 16284232. [DOI](https://doi.org/10.1152/ajpheart.00885.2005), a randomised three-way placebo-controlled crossover in 19 essential hypertensives in which two angiotensin receptor blockers lowered pressure by about 11 over 6 mm Hg and changed neither nerve firing nor whole-body norepinephrine spillover; Grassi G et al., J Hypertens 1998;16:1789-1796. PMID 9869013. [DOI](https://doi.org/10.1097/00004872-199816120-00012), lisinopril for 2 months in 9 patients, renin up sixfold, pressure down 11 mm Hg, nerve traffic unchanged. Abstracts read.
- The one human experiment that does show angiotensin II raising nerve traffic needed the baroreflex taken out of the way: Matsukawa T et al., Am J Physiol 1991;261:R690-R696. PMID 1887957. [DOI](https://doi.org/10.1152/ajpregu.1991.261.3.R690). In normal volunteers, infused angiotensin II lowered traffic on its own and raised it only when nitroprusside held arterial and central venous pressure at baseline. Abstract read. That is a pressor-independent central or reflex action in health, not a statement about an untreated hypertensive, so it belongs in the card and under no coupling.

**BUILD.**

```json
{
  "from": "chemical",
  "to": "neural",
  "tier": "conditional",
  "through": ["sdh.endocrine", "resistant.endocrine"],
  "ifOverlay": ["pa"],
  "grade": "C",
  "because": "In primary aldosteronism muscle sympathetic nerve activity sat at essential-hypertensive levels and fell after adrenalectomy with the aldosterone, so the mineralocorticoid signal is read as sympathoexcitatory in this entity alone. An earlier cohort found the opposite, lower traffic in aldosteronism than in essential hypertension, which is why this is taught as contested. Angiotensin II itself is not drawn into Neural: plasma concentrations tracked no sympathetic index, and neither an ACE inhibitor nor two angiotensin receptor blockers changed nerve firing in essential hypertension."
}
```
Cards: `hypertension/06-physiology/07-autonomic-and-airflow`, `hypertension/06-physiology/04-raas-and-hormones`, `hypertension/04-primary-aldosteronism/...` (whichever file the seat for causes keeps the PA physiology in).

Card line to add, `evidence/hypertension/06-physiology/07-autonomic-and-airflow.md`, section 2, after the established-hypertension paragraph:

> **Aldosteronism.** Microneurography in 14 patients with proven primary aldosteronism, 20 with essential hypertension and 18 normotensive controls: traffic 40 plus or minus 3 against 30 plus or minus 2 bursts per minute in the normotensive group (P = 0.014) and no different from essential hypertension at 41 plus or minus 3; in 7 adenoma patients restudied one month after unilateral adrenalectomy it fell from 38 plus or minus 5 to 27 plus or minus 4 bursts per minute (P = 0.01) with aldosterone from 72.4 to 11.4 ng/dL and pressure from 155/94 to 117/77 mm Hg [V] (Kontak AC et al., J Clin Endocrinol Metab 2010;95:4756-4761. PMID 20660053. DOI 10.1210/jc.2010-0823). N 14 and 7, uncontrolled before and after. An earlier series reported traffic **lower** in aldosteronism than in essential hypertension (Miyajima E et al., Hypertension 1991;17:1057-1062. PMID 1828457) [V], so the direction is contested and is taught as such.
>
> **Angiotensin II is a separate question with a separate answer.** Infused angiotensin II lowered nerve traffic in normal volunteers through the baroreflex and raised it only when nitroprusside held arterial and central venous pressure constant [V] (Matsukawa T et al., Am J Physiol 1991;261:R690-R696. PMID 1887957). In patients, chronic ACE inhibition left traffic unchanged while renin rose sixfold [V] (PMID 9869013), and in a randomised placebo-controlled crossover two angiotensin receptor blockers lowered pressure without changing nerve firing or norepinephrine spillover [V] (PMID 16284232). The engine therefore lends nothing from Chemical to Neural in primary hypertension, and says why.

**CONFIDENCE.** High that the coupling as written is honest; moderate that it should exist at all, since it rests on one before-and-after study of 7 patients against a contradicting cohort of 11. The grade and the `ifOverlay` carry that.

---

### 2. Neural to volume (sympathetic drive producing sodium retention and salt sensitivity)

**RULING.** Declare `neural` to `volume`, conditional, grade P, on human evidence and not on the rat work: graded sympathetic activation in healthy men cut sodium excretion through the proximal tubule, mental stress cut sodium and fluid excretion in men at risk, and renal denervation raised fractional sodium excretion in resistant hypertension.

**RULING on the standing question the earlier report escalated (may a coupling rest on animal evidence at grade P).** No. A coupling is declared only on human evidence; animal work goes in the card and supplies mechanism, never a line on the map. Grade P already means physiological inference from human measurement, and letting P absorb "true in rats" would make the grade unreadable: the room cannot tell a P resting on human lithium clearance from a P resting on a minipump in a rat. Where only animal data exist, card the mechanism and leave the coupling undeclared, as the pocket already does for the stiffness loop. The question is moot for this coupling because human data exist, and that is the point: it was escalated one search too early.

**EVIDENCE.**
- Würzner G et al., Kidney Int 2001;60:1469-1476. PMID 11576361. [DOI](https://doi.org/10.1046/j.1523-1755.2001.00950.x). Ten healthy men, three levels of lower body negative pressure to -22.5 mm Hg for an hour each in a triple crossover. Sodium excretion fell only at -22.5, with no change in glomerular filtration rate, and the fall was carried by proximal reabsorption on endogenous lithium clearance (P less than 0.05); the neurohormonal response preceded the tubular one, which preceded any renal hemodynamic change. Abstract read. This is the human counterpart of DiBona's frequency hierarchy, which card 07 currently holds as [U].
- Light KC et al., Science 1983;220:429-431. PMID 6836285. [DOI](https://doi.org/10.1126/science.6836285). Competitive mental tasks reduced urinary sodium and fluid excretion in young men with one or two hypertensive parents or borderline hypertension, the degree of retention tracking the heart-rate rise. Abstract read.
- Campese VM et al., Kidney Int 1982;21:371-378. PMID 7069999. [DOI](https://doi.org/10.1038/ki.1982.32). Twenty essential hypertensives and 10 controls at 10, 100 and 200 mEq sodium a day. Plasma norepinephrine fell on high sodium in controls and in salt-resistant patients and did not fall in the 12 salt-sensitive patients, with sodium retention and weight change no different between groups. Abstract read. This is the hinge: salt sensitivity went with failure to switch the sympathetic system off, not with retaining more salt.
- Pöss J et al., Clin Res Cardiol 2015;104:672-678. PMID 25715938. [DOI](https://doi.org/10.1007/s00392-015-0832-5). 137 patients with resistant hypertension: six months after renal denervation, estimated 24-hour sodium excretion rose 13 percent (236 plus or minus 9 to 268 plus or minus 9 mmol a day, P less than 0.003) and fractional excretion from 1.19 to 1.64 percent (P less than 0.0001), independent of diuretic or MRA use. Abstract read. Uncontrolled, and sodium excretion was estimated from a formula, so it supports direction and not magnitude.
- Named and not used: Johnson RJ et al., Hypertension 1999;34:151-159. PMID 10406839, the phenylephrine minipump rats, and the two rodent cotransporter papers (PMID 21499270, PMID 24799612). Abstracts read. They are the mechanism in the card and carry no coupling, per the ruling above.

**BUILD.**

```json
{
  "from": "neural",
  "to": "volume",
  "tier": "conditional",
  "through": ["sdh.neuro", "resistant.neuro", "sdh.metabolic", "idh.metabolic", "resistant.metabolic"],
  "grade": "P",
  "because": "Graded sympathetic activation in healthy men cut sodium excretion through proximal reabsorption with no change in filtration, mental stress cut sodium and fluid excretion in men at familial risk, and denervating the kidney raised fractional sodium excretion in resistant hypertension. It is conditional because the traffic itself falls when humans are salt loaded, so this is the nerve holding sodium and not salt raising the nerve."
}
```
Cards: `hypertension/06-physiology/01-pressure-natriuresis`, `hypertension/06-physiology/07-autonomic-and-airflow`.

Card lines to add, `evidence/hypertension/06-physiology/07-autonomic-and-airflow.md`, section 3, under the efferent nerves, which is where the [U] frequency hierarchy sits:

> **The human version of the tubular effect.** Ten healthy men underwent three levels of lower body negative pressure (0 to -22.5 mm Hg) for one hour each in a triple crossover. Sodium excretion fell significantly only at -22.5 mm Hg, independently of glomerular filtration rate, and was mediated by increased proximal reabsorption (fall in lithium clearance, P less than 0.05); the sequence was neurohormonal first, then tubular, then renal hemodynamic [V] (Würzner G et al., Kidney Int 2001;60:1469-1476. PMID 11576361. DOI 10.1046/j.1523-1755.2001.00950.x). N 10, healthy. This is the evidence the frequency hierarchy above is standing in for, at least for the tubular step, and it is human.
>
> **Stress and the kidney.** Competitive mental tasks reduced urinary sodium and fluid excretion in young men with one or two hypertensive parents or with borderline hypertension, the retention proportional to the heart-rate rise [V] (Light KC et al., Science 1983;220:429-431. PMID 6836285).
>
> **Salt sensitivity as a failure to switch off.** At 10, 100 and 200 mEq of sodium a day, plasma norepinephrine fell on high sodium in normal subjects and in salt-resistant hypertensives and did not fall in the 12 salt-sensitive patients, with no difference in sodium retention or weight change between the groups [V] (Campese VM et al., Kidney Int 1982;21:371-378. PMID 7069999). Read it beside Anderson 1989 in section 2: sodium loading lowers nerve traffic in people whose pressure does not rise with salt.
>
> **Taking the nerve away.** Six months after renal denervation in 137 patients with resistant hypertension, estimated 24-hour sodium excretion rose 13 percent and fractional sodium excretion from 1.19 plus or minus 0.11 to 1.64 plus or minus 0.14 percent (P less than 0.0001), independently of diuretic or MRA use [V] (Pöss J et al., Clin Res Cardiol 2015;104:672-678. PMID 25715938). Uncontrolled, with excretion estimated from a formula, so direction only. A sham-controlled trial found no denervation effect on salt sensitivity (de Beus E et al., J Clin Hypertens 2017;19:1125-1133. PMID 28929577) [V], and tissue sodium in muscle and skin did not change after denervation (Ott C et al., Clin Res Cardiol 2018;107:42-48. PMID 28845508) [V], so the claim stops at urinary handling.

**CONFIDENCE.** High for the coupling. The controlled denervation evidence cuts against any stronger claim, which is why the tier is conditional and the card carries the two negative studies.

---

### 3. Neural to caliber, and neural to reactivity

**RULING.** `neural` to `caliber` is already declared (obligate, P) and is supported by a human experiment better than the microneurography its `because` cites; add that card and leave the entry otherwise alone. Declare `neural` to `reactivity` as well, conditional, grade P: sympathetic activation at a physiological level halves flow-mediated dilation by an alpha-adrenergic mechanism, and the endothelial arrow of Figure 26.8 is therefore supportable as an acute consequence of drive and not as a cause of primary hypertension.

**EVIDENCE.**
- For caliber: Egan B et al., J Clin Invest 1987;80:812-817. PMID 3040806. PMC442307. [DOI](https://doi.org/10.1172/JCI113138). Twenty-four men with mild hypertension and 18 matched controls. Arterial norepinephrine was higher in the hypertensives (199 plus or minus 24 against 134 plus or minus 11 pg/mL, P less than 0.02), the concentration of intra-arterial norepinephrine needed to raise forearm resistance 30 percent was no different (P greater than 0.3), and the fall in resistance on phentolamine was larger in the hypertensives (-21.3 plus or minus 1.8 against -14.9 plus or minus 1.2 units, P less than 0.02). Abstract read. Normal receptor sensitivity with more alpha tone means the drive, not the receptor, is doing it, which is exactly what the obligate tier asserts.
- For reactivity: Hijmering ML et al., J Am Coll Cardiol 2002;39:683-688. PMID 11849869. [DOI](https://doi.org/10.1016/s0735-1097(01)01786-7). Sixteen healthy volunteers, flow-mediated dilation with and without baroreceptor unloading by lower body negative pressure: dilation fell from 8.3 plus or minus 3.4 to 3.6 plus or minus 3.4 percent (P less than 0.01), and in 8 of them intra-arterial phentolamine abolished the attenuation entirely while leaving baseline dilation and the nitroglycerin response alone. Abstract read. Within-subject, with the mechanism identified by blockade.
- Ghiadoni L et al., Circulation 2000;102:2473-2478. PMID 11076819. [DOI](https://doi.org/10.1161/01.cir.102.20.2473). In 10 healthy men a standardised mental stress test reduced flow-mediated dilation at 30 and 90 minutes (5.0 plus or minus 2.1 to 2.8 plus or minus 2.3 and 2.3 plus or minus 2.4 percent, P less than 0.01), recovering by 4 hours, with no change in the nitrate response and no change on a day without stress. Abstract read. N 10.
- Against making the endothelium a cause: MESA (PMID 20308612) already in the earlier report, and the engine's own one-sided Framingham card. The direction stays contested and the coupling is the only thing declared.

**BUILD.** Add `hypertension/06-physiology/07-autonomic-and-airflow` to the cards of the existing `neural` to `caliber` coupling and append to its `because`: "Alpha-receptor sensitivity to infused norepinephrine was normal in mild hypertensives while the fall in forearm resistance on phentolamine was larger, so the raised tone is drive and not receptor."

```json
{
  "from": "neural",
  "to": "reactivity",
  "tier": "conditional",
  "through": ["sdh.neuro", "resistant.neuro", "idh.neuro"],
  "grade": "P",
  "because": "Unloading the baroreceptors in healthy volunteers more than halved flow-mediated dilation and intra-arterial phentolamine abolished that effect, so sympathetic drive degrades endothelial vasodilation through the alpha receptor. It is conditional and graded P because the measurements are acute and in health, and because the larger prospective cohort found endothelial dysfunction to be a consequence of the pressure rather than a cause of it."
}
```
Cards: `hypertension/06-physiology/07-autonomic-and-airflow`, `hypertension/06-physiology/06-vessels-and-stiffness`.

Card lines, `evidence/hypertension/06-physiology/06-vessels-and-stiffness.md`, section 5, beside the Framingham and MESA pair:

> **Drive degrades the measurement.** In 16 healthy volunteers, sympathetic stimulation by lower body negative pressure cut flow-mediated dilation from 8.3 plus or minus 3.4 to 3.6 plus or minus 3.4 percent (P less than 0.01); loco-regional phentolamine left baseline dilation unchanged and abolished the attenuation, and the endothelium-independent nitroglycerin response did not differ across conditions [V] (Hijmering ML et al., J Am Coll Cardiol 2002;39:683-688. PMID 11849869). A standardised mental stress test reduced dilation for up to 4 hours in 10 healthy men with no change in the nitrate response [V] (Ghiadoni L et al., Circulation 2000;102:2473-2478. PMID 11076819). Teaching point for a flow-mediated dilation result in a tense or stressed patient: part of what the number reports is adrenergic tone on the day.

**CONFIDENCE.** High for both, with the caveat that neither says the endothelium initiates primary hypertension, which the engine already declines to claim.

---

### 4. The stiffness loop into elasticity

**RULING.** Declare `caliber` to `elasticity`, conditional, grade E, and close index item 29 as settled in both directions: stiffness precedes pressure (five cohorts including two in young adults) and pressure stiffens the aorta load-dependently (a randomised trial), while structural stiffening did not fall with treatment. The loop is real, it is age-conditional, and the half the engine was missing is the one with the trial behind it.

**EVIDENCE.**
- The direction already carded, stiffness to pressure: Kaess 2012 (PMID 22948697, carded). Reinforced and no longer alone: Liao D et al., Hypertension 1999;34:201-206. PMID 10454441 ([DOI](https://doi.org/10.1161/01.hyp.34.2.201)), 6992 normotensive adults aged 45 to 64 in ARIC over 6 years, a standard-deviation fall in arterial elasticity carrying 15 percent greater risk of incident hypertension independent of baseline pressure; Najjar SS et al., J Am Coll Cardiol 2008;51:1377-1383. PMID 18387440 ([DOI](https://doi.org/10.1016/j.jacc.2007.10.065)), Baltimore Longitudinal Study of Aging, 449 volunteers, hazard ratio 1.10 per 1 m/s of pulse wave velocity for incident hypertension; Koivistoinen T et al., Hypertension 2018;71:451-456. PMID 29311251 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.117.10368)), 1449 Finnish adults aged 30 to 45, odds ratio 1.96 per standard deviation for incident hypertension four years later; Agbaje AO et al., Hypertension 2022;79:159-169. PMID 34784721, PMC8654123 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.121.18449)), 3862 adolescents followed from 17.7 to 24.5 years, where in the cross-lagged model stiffness at baseline predicted both pressures at follow-up and neither pressure predicted later stiffness. Abstracts read for the first three; full text read for the last, which is where the one-way direction is stated plainly.
- The direction the engine lacked, pressure to stiffness: Chen W et al., Am J Epidemiol 2016;183:599-608. PMID 26960706 (already proposed in the earlier report; abstract read, PubMed Central returned no full text); AlGhatrif M et al., Hypertension 2013;62:934-941. PMID 24001897 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.113.01445)), 777 Baltimore participants with 2 to 9 serial measurements over 25 years, in whom a systolic of 120 to 139 as well as 140 or above went with steeper rates of stiffening than below 120, and no traditional risk factor other than waist circumference in women predicted the longitudinal rise; Wu S et al., Hypertension 2019;73:893-899. PMID 30776974 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.118.12396)) and Keehn L et al., Hypertension 2023;80:361-369. PMID 36408690, the second reporting progression of stiffness tracking contemporaneous rather than historic mean pressure in 2037 female twins, which is bidirectional. Abstracts read.
- The trial, and the reason the grade is E: Pewowaruk R et al., Hypertension 2025;82:1004-1011. PMID 40260539, PMC12124415 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.124.24816)). In the SPRINT pulse wave velocity ancillary, 605 participants (median age 73 and 74) measured at 0, 1, 2 and 3 years, intensive control slowed total stiffness at 3 years (-0.49 m/s, -0.02 to -0.96, P = 0.042), and that difference was carried entirely by load-dependent stiffness (-0.71 m/s, -0.58 to -0.85, P less than 0.001) with structural stiffness no different between groups (+0.20, -0.26 to +0.66, P = 0.40) and rising throughout in both. Full text read: the components are computed by adjusting measured velocity to a common 120 over 80 reference with participant-specific models, which is a model and not a measurement, and the authors say remodeling was not measured directly. A companion report puts the pressure fall needed for a 1 m/s reduction at about 11 mm Hg systolic (DeConne T et al., Am J Physiol Heart Circ Physiol 2026;331:H1608-H1617. PMID 42788285; abstract read).

**BUILD.**

```json
{
  "from": "caliber",
  "to": "elasticity",
  "tier": "conditional",
  "through": ["sdh.vascular", "idh.vascular"],
  "grade": "E",
  "because": "A raised mean pressure distends the aorta onto its stiffer collagen, so measured stiffness rises with the load it is measured under. Lowering pressure in a randomised trial slowed total stiffness entirely through that load-dependent component and left structural stiffening rising in both arms, and in cohort data a systolic as low as 120 to 139 went with steeper stiffening. The resistance cell therefore lends Elasticity a share, and treating the pressure does not de-stiffen the wall."
}
```
Cards: `hypertension/06-physiology/06-vessels-and-stiffness`, `hypertension/07-matrix-audit/cell-audit`.

Card lines, `evidence/hypertension/06-physiology/06-vessels-and-stiffness.md`, replacing the closing sentence of "Which comes first" and extending it:

> **Which comes first: both, at different ages and by different mechanisms.** Stiffness predicts later pressure in five cohorts: Framingham Offspring at a mean age of 60 (PMID 22948697), ARIC in 6992 normotensive adults aged 45 to 64, where a standard-deviation lower elasticity carried 15 percent greater risk of incident hypertension independent of baseline pressure [V] (Liao D et al., Hypertension 1999;34:201-206. PMID 10454441), the Baltimore Longitudinal Study of Aging (hazard ratio 1.10 per 1 m/s) [V] (PMID 18387440), 1449 Finns aged 30 to 45 (odds ratio 1.96 per SD at 4 years) [V] (PMID 29311251), and 3862 adolescents from 17.7 to 24.5 years, in whom the cross-lagged path ran from stiffness to both pressures and not back [V] (PMID 34784721).
>
> Pressure also stiffens the aorta, and here there is a trial. In the SPRINT pulse wave velocity ancillary (n = 605, median age 73 to 74, measurements at 0, 1, 2 and 3 years), intensive control slowed total stiffness at 3 years by 0.49 m/s (95 percent CI 0.02 to 0.96, P = 0.042), driven wholly by load-dependent stiffness (0.71 m/s lower, 0.58 to 0.85, P less than 0.001), while structural stiffness did not differ between arms (+0.20, -0.26 to +0.66, P = 0.40) and rose throughout in both [V] (Pewowaruk R et al., Hypertension 2025;82:1004-1011. PMID 40260539. DOI 10.1161/HYPERTENSIONAHA.124.24816). The split into load-dependent and structural is computed by adjusting measured velocity to a 120 over 80 reference with participant-specific models, so it is a modelled decomposition and not two measurements; wall remodeling was not measured. In observational data the same direction appears at ordinary pressures: a systolic of 120 to 139, not only 140 or more, went with steeper longitudinal stiffening over 25 years, and apart from waist circumference in women no other traditional risk factor predicted it [V] (AlGhatrif M et al., Hypertension 2013;62:934-941. PMID 24001897).
>
> What to say in the room: before midlife the pressure load leads and the aorta follows, after it the aorta leads, and antihypertensive treatment unloads the wall rather than rebuilding it. Index item 29 is closed on that basis.

Index change, `evidence/hypertension/06-physiology/00-INDEX.md`, item 29: replace with a closure noting both directions are carded, the trial evidence is for the load-dependent component only, and the gap that remains is isolated systolic hypertension before 60, which is the owner's cell to rule on.

**CONFIDENCE.** High. Grade E rests on a randomised comparison for the load-dependent half; the structural half is explicitly a null, and the card says so.

---

### 5. Caliber to volume through the renal cell, and CKD as a cause under Neural

**RULING.** Both confirmed from the primary papers. Declare `caliber` to `volume`, conditional, grade P, through `sdh.renal`. Add chronic kidney disease to Neural's causes, grade E, recorded by the `ckd` rule, and correct the `caliber` to `neural` reason, which currently tells the room that the human evidence does not come from diseased kidneys. It does, three times over.

**EVIDENCE.**
- Caliber to volume: Pickering TG et al., Lancet 1988;2:551-552. PMID 2900930. [DOI](https://doi.org/10.1016/s0140-6736(88)92668-2). Eleven patients with atheromatous renovascular hypertension and recurrent pulmonary edema, 7 with bilateral stenosis, 2 with a stenosis to a solitary kidney, 2 unilateral with an intact contralateral kidney; revascularisation in all 11 improved pressure and renal function and practically abolished the edema, and in a second consecutive series of 55 azotemic patients, edema occurred in 13 (23 percent) and was predicted by bilateral rather than unilateral disease and by coronary disease, not by pressure or renal function. Abstract read; already carded in the renal artery stenosis topic. The clinical syndrome is the volume-dependent state made visible: with no kidney downstream of a normal perfusion pressure, nothing natriureses.
- CKD under Neural: Converse RL et al., N Engl J Med 1992;327:1912-1918. PMID 1454086 ([DOI](https://doi.org/10.1056/NEJM199212313272704)), 18 hemodialysis patients with native kidneys at 58 plus or minus 3 bursts per minute against 23 plus or minus 3 in 11 controls (P less than 0.01) and 21 plus or minus 6 in 5 patients after bilateral nephrectomy, with calf vascular resistance and mean pressure higher in the group with native kidneys and no correlation between nerve traffic and either plasma norepinephrine or plasma renin activity. Hausberg M et al., Circulation 2002;106:1974-1979. PMID 12370222 ([DOI](https://doi.org/10.1161/01.cir.0000034043.16664.96)): traffic stayed elevated in transplant recipients with excellent graft function and retained native kidneys (34 to 44 bursts per minute against 21 plus or minus 3 in controls) and was low in 16 recipients after bilateral nephrectomy (20 plus or minus 3); in 6 studied before and after removal of the second native kidney it fell in every one. Grassi G et al., Hypertension 2011;57:846-851. PMID 21300663 ([DOI](https://doi.org/10.1161/HYPERTENSIONAHA.110.164780)): 42 hypertensive patients with a mean eGFR of 40.7 against 31 age-matched controls with preserved function, 60.0 plus or minus 2.1 against 45.7 plus or minus 2.0 bursts per 100 beats (P less than 0.001), rising across eGFR quartiles and inversely correlated with eGFR (r = -0.59, P less than 0.0001). Abstracts read. Taken together: the signal comes from the diseased kidney itself, is independent of uremia and of circulating renin, and is present well before dialysis.
- Also relevant to the earlier report's open question 5 (whether "secondary" excludes sympathetic activation): Johansson M et al., Circulation 1999;99:2537-2542. PMID 10330385, 65 angiographically studied renovascular patients with norepinephrine spillover up 100 percent and nerve traffic up 60 percent, higher still above the median renin and angiotensin II; Miyajima 1991 (PMID 1828457) with traffic falling after angioplasty in 5 patients; Matsukawa T et al., J Clin Invest 1993;92:25-28. PMID 8325991, PMC293521, in which accelerated hypertension carried higher traffic that fell on captopril while benign hypertension's did not. Abstracts read. Against: Grassi 1998 (PMID 9449393), 13 patients. The weight of human evidence is that sympathetic activation is present in renovascular and renal hypertension, and the engine should say so.

**BUILD.**

```json
{
  "from": "caliber",
  "to": "volume",
  "tier": "conditional",
  "through": ["sdh.renal"],
  "grade": "P",
  "because": "With a stenosis on both sides or to a solitary kidney, no nephron sits downstream of a normal perfusion pressure, so the state turns volume dependent and renin can normalize. That is the setting in which recurrent flash pulmonary edema clusters and in which revascularization abolishes it."
}
```
Cards: `hypertension/05-secondary-other/topic-atherosclerotic-renal-artery-stenosis`, `hypertension/06-physiology/01-pressure-natriuresis`.

Neural cause entry, appended to `mosaic.factors[neural].causes`. Label must be exactly "Chronic kidney disease", matching the entries under Volume and Elasticity: `tests/pockets.test.ts` refuses one overlay standing for two differently named causes, and a third label for the same entity under the same `ckd` overlay would trip that gate for no gain. The afferent-nerve content goes in the cards and in the card text, not in the label.

```json
{
  "label": "Chronic kidney disease",
  "grade": "E",
  "cards": [
    "hypertension/05-secondary-other/topic-renal-parenchymal-disease",
    "hypertension/06-physiology/07-autonomic-and-airflow"
  ],
  "overlay": "ckd",
  "recordedBy": ["ckd"]
}
```

Correction to the existing `caliber` to `neural` coupling: replace the final clause of its `because` with "The human evidence runs from denervation in resistant hypertension, where traffic to the leg fell, and from diseased kidneys themselves: nerve traffic is raised in renovascular disease and in renal failure at every stage, and falls to normal after bilateral nephrectomy."

Card lines, `evidence/hypertension/06-physiology/07-autonomic-and-airflow.md`, section 3, replacing the [S] paragraph on the afferent arm's clinical consequences:

> **The human evidence for the afferent arm, from kidneys rather than catheters.** Peroneal microneurography in 18 hemodialysis patients with native kidneys gave 58 plus or minus 3 bursts per minute against 23 plus or minus 3 in 11 normal subjects (P less than 0.01), while 5 patients on dialysis after bilateral nephrectomy sat at 21 plus or minus 6; calf vascular resistance and mean pressure were higher in the group with native kidneys, and traffic correlated with neither plasma norepinephrine nor plasma renin activity [V] (Converse RL et al., N Engl J Med 1992;327:1912-1918. PMID 1454086). Transplantation does not fix it and nephrectomy does: recipients with excellent graft function and retained native kidneys ran 34 to 44 bursts per minute against 21 plus or minus 3 in controls, those after bilateral nephrectomy 20 plus or minus 3, and in all 6 patients studied before and after removal of the second native kidney traffic fell [V] (Hausberg M et al., Circulation 2002;106:1974-1979. PMID 12370222). It is not a dialysis phenomenon: in 42 hypertensive patients with a mean eGFR of 40.7, traffic was 60.0 plus or minus 2.1 against 45.7 plus or minus 2.0 bursts per 100 beats in 31 controls with preserved function, rose across eGFR quartiles and correlated inversely with eGFR (r = -0.59, P less than 0.0001) [V] (Grassi G et al., Hypertension 2011;57:846-851. PMID 21300663).
>
> In renovascular disease the same arm is active and is partly angiotensin dependent: in 65 angiographically studied patients, whole-body norepinephrine spillover was doubled and muscle traffic up 60 percent against 15 age-matched controls, with higher spillover above the median renin and angiotensin II [V] (Johansson M et al., Circulation 1999;99:2537-2542. PMID 10330385); traffic fell within 4 to 10 days of successful angioplasty in 5 patients, with renin and angiotensin II [V] (PMID 1828457); and in accelerated essential hypertension, where renin and angiotensin II were high, captopril lowered traffic, which it did not do in benign hypertension [V] (Matsukawa T et al., J Clin Invest 1993;92:25-28. PMID 8325991). One cohort of 13 found no activation in secondary hypertension (PMID 9449393), and it is the minority report. In chronic renal failure, ACE inhibition normalised traffic (35 plus or minus 17 to 23 plus or minus 10 bursts per minute) while amlodipine lowered pressure and raised traffic to 56 plus or minus 14 [V] (Ligtenberg G et al., N Engl J Med 1999;340:1321-1328. PMID 10219067), enalapril and losartan reduced it equally [V] (PMID 12538743), and adding moxonidine to an angiotensin blocker took it the rest of the way down [V] (PMID 15504943), so part of the drive is angiotensin dependent and part is not.
>
> Teaching consequence: the sentence "sympathetic activation is a feature of primary and not secondary hypertension" is wrong as stated. It holds for aldosteronism in one cohort and fails for the kidney, where the evidence is as strong as anywhere in this file.

**CONFIDENCE.** High. Three independent human designs, including a within-patient nephrectomy comparison, agree.

---

### 6. Obesity: which factors' cause lists it belongs in

**RULING.** All three: Volume, Neural and Chemical, each on a human primary source, each `recordedBy: ["obesity"]`. This settles the earlier report's open question 4 in favour of including Chemical, and it does so on weight-loss studies in people rather than on the in vitro adipocyte work.

**EVIDENCE.**
- Volume: Rocchini AP et al., N Engl J Med 1989;321:580-585. PMID 2668763. [DOI](https://doi.org/10.1056/NEJM198908313210905). Sixty obese and 18 non-obese adolescents through two weeks of high salt (over 250 mmol a day) and two of low (under 30): mean arterial pressure fell 12 plus or minus 1 mm Hg in the obese group against a rise of 1 plus or minus 2 in the non-obese (P less than 0.001). Of 51 who entered a 20-week weight-loss programme, the 36 who lost more than 1 kg became salt resistant (change -1 plus or minus 1 mm Hg) while the other 15 stayed salt sensitive (-11 plus or minus 3). Abstract read. Salt sensitivity that weight loss removes is as close to a human intervention on this link as the literature offers.
- Neural: Grassi G et al., Circulation 1998;97:2037-2042. PMID 9610534. [DOI](https://doi.org/10.1161/01.cir.97.20.2037). Twenty obese normotensive subjects; in the 10 who completed a 16-week hypocaloric diet with normal sodium, muscle sympathetic nerve activity fell from 50.0 plus or minus 5.1 to 32.9 plus or minus 4.6 bursts per 100 beats (P less than 0.01) and plasma norepinephrine from 356 to 258 pg/mL (P less than 0.05), with baroreflex control of nerve traffic improved by 124.5 plus or minus 22 percent and glucose uptake up 60.8 percent; nothing changed in the 10 not restricted. Abstract read. The cross-sectional half (PMID 7721398) is already carded; this is the reversibility.
- Chemical: Engeli S et al., Hypertension 2005;45:356-362. PMID 15630041. [DOI](https://doi.org/10.1161/01.HYP.0000154361.47683.d3). Nineteen obese and 19 lean menopausal women; in 17 who reduced intake by 600 kcal a day for 13 weeks, a 5 percent weight loss went with angiotensinogen down 27 percent, renin 43 percent, aldosterone 31 percent and ACE activity 12 percent, adipose angiotensinogen expression down 20 percent, and ambulatory systolic pressure 7 mm Hg lower; the fall in plasma angiotensinogen correlated with the fall in waist circumference (r = 0.74, P less than 0.001). Supported by Tuck ML et al., N Engl J Med 1981;304:930-933. PMID 7010165 ([DOI](https://doi.org/10.1056/NEJM198104163041602)), where 12 weeks of dieting in 25 obese patients lowered renin activity (P less than 0.01) and aldosterone (P less than 0.05) regardless of sodium intake, with the pressure fall tracking weight loss (r = 0.56). Abstracts read.
- Not used for a cause entry: Ehrhart-Bornstein 2003 (PMID 14614137), the adipocyte-conditioned-medium study the earlier report offered for Chemical. In vitro. It goes in the card as mechanism beneath a cause that now rests on human data.

**BUILD.** Three entries, one per factor, all `recordedBy: ["obesity"]` so the mark reads "In this patient" only when the BMI rule has fired (the rule lights at 30, and 25 to under 30 holds the cells open, per the existing `openWhen`).

```json
// mosaic.factors[volume].causes
{ "label": "Obesity", "grade": "E",
  "cards": ["hypertension/06-physiology/07-autonomic-and-airflow", "hypertension/06-physiology/01-pressure-natriuresis"],
  "recordedBy": ["obesity"] }

// mosaic.factors[neural].causes
{ "label": "Obesity", "grade": "E",
  "cards": ["hypertension/06-physiology/07-autonomic-and-airflow"],
  "recordedBy": ["obesity"] }

// mosaic.factors[chemical].causes
{ "label": "Obesity", "grade": "E",
  "cards": ["hypertension/06-physiology/04-raas-and-hormones", "hypertension/06-physiology/07-autonomic-and-airflow"],
  "recordedBy": ["obesity"] }
```
The engine folds one label across factors into a single cause marked `by` all three (`pullMosaic` in `core/decision.ts`), which is the reading the owner wants: one fact in the patient, three forces moved.

Card lines, `evidence/hypertension/06-physiology/07-autonomic-and-airflow.md`, section 5:

> **Reversibility, which is what makes it a cause and not a correlate.** In 20 obese normotensive subjects, a 16-week hypocaloric diet with normal sodium content (completed by 10) lowered muscle sympathetic nerve activity from 50.0 plus or minus 5.1 to 32.9 plus or minus 4.6 bursts per 100 beats (P less than 0.01) and plasma norepinephrine from 356.2 to 258.4 pg/mL (P less than 0.05), improved baroreflex control of nerve traffic by 124.5 plus or minus 22 percent (P less than 0.001) and raised glucose uptake 60.8 percent; the 10 who did not restrict intake were unchanged [V] (Grassi G et al., Circulation 1998;97:2037-2042. PMID 9610534).
>
> **Salt sensitivity that weight loss removes.** Sixty obese and 18 non-obese adolescents, two weeks of over 250 mmol sodium a day then two weeks of under 30: mean arterial pressure fell 12 plus or minus 1 mm Hg in the obese group against +1 plus or minus 2 in the non-obese (P less than 0.001). After a 20-week weight-loss programme the 36 who lost more than 1 kg were no longer salt sensitive (-1 plus or minus 1 mm Hg) while the 15 who did not remained so (-11 plus or minus 3) [V] (Rocchini AP et al., N Engl J Med 1989;321:580-585. PMID 2668763). The predictors of sensitivity were fasting insulin, aldosterone on low salt, norepinephrine on high salt and percentage body fat, which is the three mechanisms of obesity hypertension named by one experiment.

Card lines, `evidence/hypertension/06-physiology/04-raas-and-hormones.md`, section 5 (where the obesity paradox already sits):

> **The system comes down with the weight.** In menopausal women, a 13-week 600 kcal deficit producing 5 percent weight loss lowered angiotensinogen 27 percent, renin 43 percent, aldosterone 31 percent and ACE activity 12 percent, with adipose angiotensinogen expression down 20 percent and ambulatory systolic pressure 7 mm Hg lower; the plasma angiotensinogen fall correlated with the waist fall (r = 0.74, P less than 0.001) [V] (Engeli S et al., Hypertension 2005;45:356-362. PMID 15630041). Earlier, 12 weeks of dieting in 25 obese patients lowered renin activity and aldosterone irrespective of sodium intake, the pressure fall tracking weight loss (r = 0.56) [V] (Tuck ML et al., N Engl J Med 1981;304:930-933. PMID 7010165). Adipocyte-conditioned medium raising aldosterone secretion in adrenocortical cells is the in vitro mechanism beneath this (PMID 14614137) and is not what the cause rests on.

**CONFIDENCE.** High for all three. Each has a human before-and-after with a concurrent untreated or unchanged comparison.

---

### 7. Figure 26.8, arrow by arrow

Braunwald 12e Figure 26.8 (chapter 26, print 477) draws seven inputs into raised sympathetic activity and four outputs from it. Where the engine differs, it differs on purpose.

**Inputs.**

1. **Obesity (insulin resistance, leptin) to SNS.** Declared by ruling 6: Obesity joins Neural's causes, grade E, on weight loss halving nerve traffic and restoring baroreflex gain. The leptin pathway behind it is carded and rodent.
2. **Baroreflex dysfunction to SNS.** Already in the engine as the Neural cause "Baroreflex failure" (grade C) and the `crisis.neuro` cell, and the engine is right not to generalise it: sympathetic baroreflex control is reset to the prevailing pressure and not weakened in essential hypertension (PMID 9449393, PMID 14610101, both carded), so the figure's arrow holds for obesity (PMID 7721398, carded) and for true baroreflex failure, and not for primary hypertension at large. No change.
3. **Psychological stress to SNS.** Already in the engine as the Neural cause "Psychosocial stress" (C) and the `sdh.neuro` cell with its five named drivers. Ruling 2 adds what the figure does not show, that the stress arrow reaches the kidney directly (PMID 6836285). No new cause.
4. **Chemoreflex activation, hypoxia in sleep apnea, to SNS.** Already declared: sleep apnea is a Neural cause (E), the `osa` overlay, and the `resistant.neuro` cell, with the mechanism carded in detail (PMID 7560081 and four others). No change.
5. **Systemic inflammation to SNS.** Not supportable as a coupling or as a cause, and this is the one place the engine should visibly decline the textbook. What human microneurography exists is small and indirect: cyclooxygenase inhibition did not change cardiac or sympathetic baroreflex sensitivity in 7 lean and 6 obese adults despite lowering interleukin-6 (Al-Khateeb MA et al., Clin Auton Res 2017;27:17-23. PMID 27838779. PMC5292066); in rheumatoid arthritis the exaggerated sympathetic response was to exercise and metaboreflex activation rather than at rest, in 33 post-menopausal women (Peçanha T et al., J Physiol 2021;599:927-941. PMID 33180998); and in acute coronary syndrome nerve traffic and inflammatory markers both fell over six months with no correlation between them in 34 patients (Moreira HT et al., Clin Sci 2017;131:883-895. PMID 28289073). Abstracts read. The immune material stays a paragraph in `06-physiology/01` as the earlier report proposed, and inflammation is not a ninth factor.
6. **RAAS activation to SNS.** Declared only for aldosteronism, conditional and contested (ruling 1), and declined for angiotensin II in primary hypertension on three human studies including a randomised crossover. In renovascular disease and in renal failure the link is real and reaches Neural by the kidney's own route, `caliber` to `neural`, whose reason ruling 5 corrects.
7. **(Figure's own caption, SNS to salt sensitivity by reduced WNK4.)** Not adopted. The engine's nephron card holds the replicating direction, norepinephrine activating the cotransporter through beta-1 receptors and oxidative stress-response kinase 1 (PMID 24799612, abstract read), against the figure's beta-2 and WNK4 account (PMID 21499270, abstract read, two published corrections). The coupling of ruling 2 rests on human sodium handling, not on either rodent model.

**Outputs.**

8. **Salt sensitivity and sodium retention.** Declared by ruling 2 as `neural` to `volume`, conditional, grade P, on human lower body negative pressure, mental stress and denervation data.
9. **Vasoconstriction.** Already declared as `neural` to `caliber`, obligate, grade P; ruling 3 adds the phentolamine evidence that the raised alpha tone is drive and not receptor sensitivity.
10. **Endothelial dysfunction.** Declared by ruling 3 as `neural` to `reactivity`, conditional, grade P, on sympathetic stimulation halving flow-mediated dilation with the effect abolished by alpha blockade. The engine keeps its position that the endothelium is a cause where a named agent injures it and a consequence in primary hypertension, which is better than the figure's unlabelled arrow.
11. **Vascular smooth muscle proliferation.** Already in the engine as Caliber's cause "Small-artery remodeling" (P), supported by the enhanced high-dose vascular reactivity to both norepinephrine and angiotensin II that Egan read as structural (PMID 3040806). No new entry; no coupling, because the engine would be drawing Neural to Caliber twice.

**Net difference from the textbook.** The engine draws nine of the figure's eleven arrows, declines inflammation for want of human evidence, and splits the RAAS arrow into an aldosterone arrow it draws under protest and an angiotensin arrow it refuses with three human studies behind the refusal. It also draws two arrows the figure does not: stiffness and pressure as a loop (ruling 4), and a stenosed renal artery turning the state volume dependent (ruling 5).

---

### What remains the owner's

Nothing in this seat's brief is a tie, so nothing here is escalated. Two items carried over from the earlier report are decided above (animal evidence under ruling 2, obesity under Chemical under ruling 6) and one is explicitly not this seat's: isolated systolic hypertension before 60 has no cell, and naming one is a matter for the matrix, not for the mosaic. The night-threshold divergence (earlier report row 13) belongs to the diagnosis seat and the standing newest-guidance ruling already settles it at 110 over 65.

# Plate catalogue: the owner's 246 teaching plates (17 Dec 2026)

The owner supplied a document of 246 page crops from Braunwald's Heart Disease, 12th edition (133 figures, 113 tables and boxes, 20 chapters). It is an index of what he regards as canonical, and it is kept here as an index only: number, short title, printed page, and the pocket each chapter serves. No crop is in this repository, and none goes into the engine, a slide or a recording built here. The document says of itself that each image is a page crop and not a redraw, and that the publisher's permissions policy is to be checked before any publication or CME use; this project's rule is the same one from the other side, redraw from the primary source and caption "Adapted from". Six chapters serve pockets that do not exist yet, and the index is where each of those pockets starts.

## Chapter 26, plate by plate

| Plate | Short title | What became of it |
|---|---|---|
| Figure 26.2 | Natural history of over a million people demonstrates that CV risk | Redraw from the primary meta-analysis once carded. Ledger Q24. |
| Table 26.1 | Guidelines Comparison | Not adopted: it compares the 2017 and 2018 guidelines. The engine carries 2025 and 2024 with their divergences. |
| Table 26.2 | Drug Combinations in Hypertension | Redraw from primary sources. Ledger Q24. |
| Figure 26.5 | Summary of clinical trials with blood pressure | Build spec in ledger Q20. |
| Figure 26.7 | Factors involved in the renin- angiotensin- aldosterone system | Build spec in ledger Q19. |
| Figure 26.9 | Overview of how the immune system modulates blood pressure levels through changes in the | Not drawn: the mechanisms seat found no human evidence for a coupling. Stays a card paragraph. |
| Table 26.3 | Genetic Causes of Hypertension | Absorbed: family history input, hyperkalemic acidosis rule, monogenic causes. Its 21-hydroxylase entry is not adopted. |
| Table 26.4 | Key Steps for Proper Blood Pressure Measurement | Already carded in 01-measurement and read by the technique input. |
| Table 26.5 | Drug- Induced Hypertension | Absorbed: the substances control by mechanism. |
| Figure 26.10 | Trends in end-stage kidney disease development around the world | Not adopted: epidemiology of kidney failure, outside the map. |
| Figure 26.11 | The "heat map" staging system for chronic kidney disease developed by the International Guideline | Redraw from KDIGO with its own credit; the engine already holds eGFR and UACR. Ledger Q24. |
| Table 26.6 | Best Proven Nonpharmacologic Interventions for Prevention and Treatment of Hypertension | Build spec in ledger Q21. |
| Figure 26.12 | Meta- analysis of clinical trials demonstrating 5- year risk of heart failure and other | The meta-analysis is carded; wiring heart failure prevention by class is ledger Q14. |
| Figure 26.13 | Summary of three randomized trials of renal denervation demonstrating the differences from placebo in | The three trials and the pooled estimate are carded; a redraw is ledger Q24. |

Figure 26.8, which the owner sent separately, is what the mosaic draws: nine of its eleven arrows on human evidence, two refused.

## All plates by chapter


### Chapter 48. Approach to the Patient with Heart Failure (8 plates; pocket: heart failure)

- Figure 48.2, p. 934: Changes in left ventricular
- Table 48.1, p. 935: American College of Cardiology/American Heart
- Table 48.2, p. 935: Using the Medical History to Assess the Heart
- Figure 48.3, p. 936: Flow chart for the evaluation of
- Table 48.3, p. 936: Physical Findings of Heart Failure
- Table 48.4, p. 937: Sensitivity and Speciﬁcity of History and Physical Exam Components for the Diagnosis of Elevated
- Table 48.5, p. 939: Biomarkers Used in Assessing Patients with Heart
- Figure 48.5, p. 941: Indications for the use of biomarkers in heart failure

### Chapter 49. Diagnosis and Management of Acute Heart Failure (17 plates; pocket: cardiorenal (live) and heart failure)

- Table 49.1, p. 948: Demographics and Comorbidities of Patients Hospitalized with Acute Heart Failure from Selected Studies
- Figure 49.3, p. 949: Schematic of the pathophysiology of acute heart failure
- Figure 49.4, p. 950: Incidence of elevated
- Figure 49.5, p. 951: Schematic of changes in renal function within different clinical context in acute heart fail
- Figure 49.6, p. 952: Algorithm for initial stabilization and management of patients with acute heart failure
- Figure 49.7, p. 952: Systematic approach to classiﬁcation of patients with acute heart failure
- Table 49.2, p. 953: Common Presenting Symptoms and Signs of
- Table 49.3, p. 954: Selected Risk Prediction Models in Acute Heart Failure
- Figure 49.8, p. 955: Algorithm for management of patients admitted with acute heart failure
- Figure 49.9, p. 957: Various clinical trajectories of patients with acute heart failure during inpatient management
- Table 49.4, p. 958: Considerations Prior to Discharge after Acute
- Figure 49.10, p. 959: Effects of IV vasodilators on in-hospital mortality of patients with various levels of systolic
- Table 49.5, p. 960: Outcomes in Acute Heart Failure Patients from Selected Trials and Registries
- Table 49.6, p. 961: Therapeutic Approaches for Volume Management in Acute Heart Failure
- Table 49.7, p. 962: Intravenous Vasoactive Agents for the Treatment of Acute Heart Failure
- Table 49.8, p. 966: Selected Clinical Trials for Acute Heart Failure
- Figure 49.11, p. 971: Overview of study population and primary results from TRUE-HF

### Chapter 50. Management of Heart Failure with Reduced Ejection Fraction (19 plates; pocket: heart failure)

- Table 50.1, p. 976: Risk Factors for Cardiac Failure
- Table 50.2, p. 977: Etiology of Chronic Heart Failure
- Table 50.3, p. 977: Prognostic Variable in Heart Failure Patients
- Figure 50.3, p. 979: Stages in the development of heart failure and recommended therapy by stage
- Table 50.4, p. 980: Diagnostic Criteria for Heart Failure in Population-Based Studies
- Table 50.5, p. 981: Factors That May Precipitate Acute
- Figure 50.5, p. 982: Potential beneﬁcial effects of diuretics on myocardial function
- Table 50.6, p. 983: Diuretics for Treating Fluid Retention in Chronic Heart Failure
- Figure 50.8, p. 986: Selected physiologic mechanisms associated with cardiovascular and renal protection with sodium- glucose trans…
- Figure 50.9, p. 987: Pharmacokinetic and pharmacodynamic properties of loop diuretics
- Figure 50.10, p. 990: Treatment algorithm Stage C and D heart failure with a reduced ejection fraction
- Figure 50.11, p. 991: Meta- analysis of angiotensin- converting enzyme inhibitors
- Table 50.7, p. 991: Drugs for the Prevention and Treatment for
- Table 50.8, p. 992: Mortality Rates in Placebo- Controlled Trials Conducted in Patients with Chronic Heart Failure
- Figure 50.16, p. 997: Kaplan-Meier Analysis of SGLT2 inhibitors in HFrEF patients
- Figure 50.17, p. 999: Pathophysiology of central sleep apnea and Cheyne- Stokes respiration in heart failure
- Figure 50.18, p. 1004: Integrated disease management program in heart failure
- Table 50.9, p. 1004: Key Messages for Managing Patients with
- Figure 50.19, p. 1005: Components of palliative care for end- stage heart failure

### Chapter 51. Heart Failure with Preserved and Mildly Reduced Ejection Fraction (12 plates; pocket: heart failure)

- Table 51.1, p. 1008: Risk Factors for Heart Failure
- Table 51.2, p. 1011: Noncardiac Etiologies That Can Mimic the HFpEF
- Figure 51.3, p. 1012: HFpEF scores
- Figure 51.4, p. 1013: A, Hypertrophy subtypes
- Table 51.3, p. 1017: Cardiopulmonary Exercise Testing in HFpEF and
- Figure 51.7, p. 1018: Etiologic and pathophysiologic model of HFpEF
- Figure 51.9, p. 1021: Proposed molecular mechanisms underlying HFpEF
- Table 51.4, p. 1022: Classiﬁcation Schemes for HFpEF
- Table 51.5, p. 1022: Differential Diagnosis of HFpEF
- Table 51.6, p. 1023: Clues to Atypical Causes of HFpEF
- Table 51.7, p. 1025: Comparison of HFpEF Trials
- Figure 51.10, p. 1026: Phase III randomized controlled trials in HFpEF and HFmrEF

### Chapter 58. Devices for Monitoring and Managing Heart Failure (4 plates; pocket: heart failure)

- Table 58.1, p. 1108: Pivotal Trials for Cardiac Resynchronization Therapy
- Table 58.2, p. 1112: Pivotal Trials for ICDs for Primary Prevention of SCD
- Figure 58.4, p. 1113: Kaplan-Meier estimates of survival in patients randomized to an ICD compared to conventional medical
- Table 58.3, p. 1115: Pivotal Trials of New Therapeutic Devices for Heart Failure

### Chapter 35. Approach to the Patient with Chest Pain (7 plates; pocket: chest pain and coronary disease)

- Table 35.1, p. 600: Common Causes of Acute Chest Pain
- Table 35.2, p. 602: Value of Elements of the Chest Pain History for
- Table 35.3, p. 602: Value of Electrocardiogram Findings for the
- Table 35.4, p. 605: Thrombolysis in Myocardial Infarction Risk
- Table 35.5, p. 605: The HEART Score
- Figure 35.2, p. 606: Algorithm for the evaluation and management of patients suspected of having ACS
- Table 35.6, p. 606: Indications and Contraindications for Exercise

### Chapter 38. STEMI: Management (35 plates; pocket: coronary disease and shock)

- Figure 38.1, p. 663: Early mortality rates have declined in major randomized trials of STEMI patients from 1986
- Table 38.1, p. 663: Criteria for a System of Care for ST- Elevation
- Table 38.2, p. 663: Interventions to Improve Door- to- Device Times
- Figure 38.2, p. 664: System goals and initial reperfusion treatment of patients with STEMI
- Figure 38.3, p. 665: The STREAM
- Table 38.3, p. 665: Contraindications to and Cautions in the Use of
- Figure 38.4, p. 667: Importance of time to reperfusion in patients undergoing ﬁbrinolysis
- Figure 38.5, p. 667: The reduction in mortality as a beneﬁt of reperfusion therapy is
- Figure 38.6, p. 669: Multiple mechanisms involved in the pathogenesis of no- reﬂow that might be targeted by
- Table 38.4, p. 670: Comparison of Approved Fibrinolytic Agents
- Figure 38.7, p. 671: Estimation of risk for intracranial hemorrhage
- Figure 38.9, p. 673: Comparison of radial versus femoral access for PCI in STEMI in
- Table 38.5, p. 674: Indications for Coronary Angiography in Patients
- Figure 38.12, p. 676: Meta-analysis of 33,958 patients from 16 randomized trials of bivalirudin versus heparin during PCI
- Figure 38.13, p. 677: Comparison of enoxaparin with unfractionated heparin
- Figure 38.16, p. 681: Meta- analysis of the effects of intravenous and then oral beta
- Table 38.6, p. 681: Recommendations for Beta- Blocker Therapy for ST- Elevation Myocardial Infarction
- Figure 38.17, p. 682: Effect of ACE inhibitors on mortality after MI
- Figure 38.18, p. 682: Effects of ACE inhibitors on mortality after MI, results from short
- Figure 38.19, p. 683: Mineralocorticoid receptor antagonism
- Table 38.7, p. 685: Indications for Hemodynamic Monitoring in
- Table 38.8, p. 685: Hemodynamic Classiﬁcation of Patients with
- Table 38.9, p. 686: Hemodynamic Patterns for Common Clinical Conditions
- Table 38.10, p. 688: Inotropic and Vasopressor Agents
- Table 38.10, p. 689: Inotropic and Vasopressor Agents
- Figure 38.22, p. 692: Schematic representation of examples of major categories of nonsurgical mechanical circulatory support
- Figure 38.25, p. 695: Randomized comparison of immediate multivessel versus culprit vessel- only PCI in patients with cardiogenic
- Figure 38.26, p. 696: Right ventricular
- Table 38.11, p. 697: Characteristics of Ventricular Septal Rupture, Rupture of the Ventricular Free Wall, and Papillary Muscle
- Figure 38.29, p. 698: Schematic of a percutaneous, transcatheter closure of an ischemic
- Figure 38.31, p. 699: Surgical management of mitral regurgitation
- Table 38.12, p. 700: Cardiac Arrhythmias and Management During Acute Myocardial Infarction
- Table 38.13, p. 702: Atrioventricular Conduction Disturbances in Acute Myocardial Infarction
- Figure 38.33, p. 708: A, DINAMIT trial and algorithm for placement of an implantable
- Figure 38.34, p. 709: Comparison of wearable cardioverter- deﬁbrillator versus guidelines- directed medical

### Chapter 39. NSTE-ACS: Non-ST Elevation Acute Coronary Syndromes (14 plates; pocket: coronary disease)

- Table 39.1, p. 716: Main Characteristics of Plaque Rupture and
- Figure 39.4, p. 717: Multimarker approach for risk stratiﬁcation in ACSs
- Table 39.2, p. 719: Reasons for the Elevation of Cardiac Troponin
- Table 39.3, p. 720: Summary of hsTn Rapid Rule- Out and Rule- In Accelerated Diagnostic Panels
- Table 39.4, p. 721: Appropriateness of Coronary Computed
- Figure 39.6, p. 722: A, TIMI risk score for NSTE- ACS
- Figure 39.7, p. 723: Antithrombotic treatments in non to ST- segment elevation acute coronary syndrome patients
- Table 39.5, p. 723: Pharmacologic Anti- Ischemic Therapies in Non to ST Elevation Acute Coronary Syndromes
- Table 39.6, p. 724: Antithrombotic Therapy in Patients on Chronic
- Figure 39.8, p. 725: Comparison of newer ADP inhibitors with clopidogrel
- Figure 39.10, p. 730: Selection of non to ST- segment elevation acute coronary syndrome treatment strategy and timing according to
- Figure 39.9, p. 730: A, Algorithm for antithrombotic therapy in non to ST- segment elevation acute coronary syndrome patients without…
- Figure 39.11, p. 732: PCSK9 inhibitors in patients with recent MI
- Table 39.7, p. 735: Key Unanswered Questions in Non to ST Elevation

### Chapter 40. Stable Ischemic Heart Disease (18 plates; pocket: coronary disease)

- Figure 40.1, p. 740: Pathophysiology of ischemic heart disease
- Figure 40.4, p. 744: Relative and absolute risk reductions of lipid lowering agents stratiﬁed by genetic risk scores
- Table 40.1, p. 745: Pretest Likelihood of Coronary Artery Disease in Symptomatic Patients According to Age, Sex, and
- Table 40.2, p. 746: Selected Sensitivities and Speciﬁcities of
- Table 40.3, p. 746: Risk Stratiﬁcation Based on Noninvasive Testing
- Figure 40.6, p. 750: The TIMI Risk Score for Secondary Prevention
- Figure 40.9, p. 756: Meta-analysis of the results for the endpoint of all-cause death from randomized trials of
- Figure 40.10, p. 757: Effects of beta blockade on an ischemic heart
- Table 40.4, p. 757: Effects of Antianginal Agents on Indices of Myocardial Oxygen Supply and Demand
- Table 40.5, p. 757: Physiologic Actions of Beta- Adrenergic Receptors
- Table 40.6, p. 758: Pharmacokinetics and Pharmacology of Some Beta Adrenoceptor to Blocking Agents
- Table 40.7, p. 760: Candidates for Use of Beta- Blocking Agents for
- Table 40.8, p. 761: Pharmacokinetics of Some Calcium Antagonists Used for Angina Pectoris
- Table 40.9, p. 762: Recommended Dosing Regimens for Long- Term
- Table 40.10, p. 763: Recommended Use of Beta- Blocking Agents
- Figure 40.14, p. 773: The Surgical Treatment for Ischemic Heart Failure
- Table 40.11, p. 773: Markers of Viable Myocardium
- Table 40.12, p. 779: Techniques for Functional Assessment of

### Chapter 61. Approach to the Patient with Cardiac Arrhythmias (9 plates; pocket: arrhythmia)

- Figure 61.3, p. 1148: 12-Lead electrocardiogram from a patient with Brugada syndrome with V ′ and V ′
- Figure 61.5, p. 1150: Stepwise approach to diagnosis of the type of tachycardia based on a 12-lead electrocardiogram
- Table 61.1, p. 1151: Electrocardiographic Distinctions for Diagnosis of
- Figure 61.7, p. 1152: Differential diagnosis of types
- Figure 61.8, p. 1152: Intracardiac signals and ladder diagrams
- Figure 61.11, p. 1154: Electrocardiographic events and artifacts
- Figure 61.12, p. 1154: Long- term electrocardiographic recording in a patient with palpitations
- Figure 61.13, p. 1155: Continuous electrocardiographic recording from a patient- activated event monitor during an episode of
- Figure 61.18, p. 1159: Surface ECG and intracardiac recordings in a patient with prior myocardial infarction and syncope

### Chapter 65. Supraventricular Tachycardias (16 plates; pocket: arrhythmia)

- Figure 65.1, p. 1246: A, Continuous 12-lead ECG with frequent atrial ectopics
- Figure 65.3, p. 1249: A, This rhythm strip resembles atrial ﬂutter with continuous P wave undulation
- Figure 65.4, p. 1249: Continuous 12- lead ECG indicating short bursts of atrial tachycardia from the region of
- Figure 65.5, p. 1250: A, A 12- lead ECG of an incessant tachycardia originating in the right atrial
- Figure 65.6, p. 1250: A, Continuous ECG at a sweep speed of 25 mm/sec
- Table 65.1, p. 1254: Classiﬁcation of Supraventricular Tachycardias
- Figure 65.13, p. : Variants of atrial ﬂutter
- Figure 65.18, p. 1258: A, Initial ECG demonstrates characteristic appearance of a regular tachycardia, which is relatively narrow
- Figure 65.20, p. 1259: A, Sinus rhythm ECG demonstrating a right bundle branch block pattern with right axis
- Figure 65.24, p. 1262: Holter monitor trace of a long R-P tachycardia with inverted P waves in Ch1
- Figure 65.25, p. 1263: ECGs recorded in a 12- yr- old boy with incessant tachycardia refractory to medical
- Figure 65.26, p. 1264: Patient with Ebstein anomaly and three accessory pathways around the tricuspid annulus
- Figure 65.27, p. 1265: A, Sinus rhythm ECG showing a short PR interval and delta wave classic for
- Figure 65.29, p. 1266: Continuous 12- lead ECG during atrial programmed stimulation at electrophysiology
- Figure 65.33, p. 1269: Recordings made during electrophysiology study and ablation procedure for patient with
- Table 65.2, p. 1270: Regular Wide- Complex Tachycardia

### Chapter 66. Atrial Fibrillation: Clinical Features, Mechanisms, and Management (7 plates; pocket: arrhythmia)

- Figure 66.1, p. 1273: Comparison between the f waves of AF
- Figure 66.2, p. 1273: An example of AF with prominent f waves in V 1 that mimic atrial
- Figure 66.3, p. 1273: A 12- lead electrocardiogram of AF in which f waves are not discernible
- Figure 66.5, p. 1274: A 12- lead electrocardiogram of AF and a regular junctional rhythm at a rate
- Figure 66.6, p. 1275: The annual risk of stroke
- Figure 66.7, p. 1277: WATCHMAN device positioned in the left atrial appendage
- Figure 66.8, p. 1278: Steps involved in deploying the LARIAT catheter for occlusion of the left atrial appendage

### Chapter 67. Ventricular Arrhythmias (8 plates; pocket: arrhythmia)

- Figure 67.4, p. 1291: Polymorphic ventricular tachycardias
- Table 67.1, p. 1293: Etiologic Considerations
- Figure 67.8, p. 1295: Flow diagram for distinguishing VT from SVT with aberrancy
- Figure 67.12, p. 1298: Management of the patient with a wide QRS tachycardia
- Figure 67.13, p. 1299: ICD treatment of ventricular tachycardias
- Table 67.2, p. 1300: Clinical Trials on Treatment to Reduce Ventricular Tachycardia Recurrences in Patients with ICDs
- Figure 67.15, p. 1302: Arrhythmogenic RV cardiomyopathy
- Figure 67.18, p. 1307: A, Type 1 ECG pattern of Brugada syndrome with J- point elevation greater than

### Chapter 68. Bradyarrhythmias and Atrioventricular Block (3 plates; pocket: arrhythmia)

- Figure 68.2, p. 1313: Continuous recording from an implanted loop recorder in a patient with syncope
- Figure 68.7, p. 1315: A, Ladder diagram of typical 4
- Figure 68.11, p. 1318: Electrocardiogram showing high- grade heart block

### Chapter 70. Cardiac Arrest and Sudden Cardiac Death (13 plates; pocket: cardiac arrest)

- Table 70.1, p. 1350: Pathophysiologic Epidemiology and Utility for Indicators of Risk for Sudden Cardiac Arrest
- Figure 70.3, p. 1352: Stratiﬁcation of risk as a continuum across the population as
- Figure 70.4, p. 1353: Age- and sex- speciﬁc risks for SCD
- Table 70.2, p. 1354: Genetic Contributors to Risk for Sudden Cardiac
- Figure 70.5, p. 1355: Coronary atherosclerosis cascade and genetic imprints on the progression to SCD
- Figure 70.6, p. 1355: Risk for sudden death by decile of a multivariate risk score derived in the
- Table 70.3, p. : Causes of and Contributing Factors in Sudden Cardiac Death
- Figure 70.7, p. 1359: Pathophysiology of ventricular tachyarrhythmias in coronary heart disease
- Figure 70.9, p. 1362: Electrocardiographic and clinical ﬁndings in a 37-year-old man with Brugada syndrome
- Table 70.4, p. 1371: Tachyarrhythmic and Nontachyarrhythmic Cardiac
- Table 70.5, p. 1377: Selected Indications for Implantable Cardioverter-Deﬁbrillators in Genetic Disorders Associated with Risk for…
- Figure 70.14, p. 1378: Prevention of cardiac arrest is an important element of addressing the public health burden
- Figure 70.16, p. 1382: A, Relative and absolute beneﬁts of ICDs in three ICD trials

### Chapter 71. Hypotension and Syncope (8 plates; pocket: syncope)

- Table 71.1, p. 1388: Causes of Real or Apparent Transient Loss of
- Table 71.2, p. 1388: Causes of Syncope
- Table 71.3, p. 1389: Causes of Orthostatic Hypotension
- Table 71.4, p. 1391: Differentiation of Syncope Caused by Neurally Mediated Hypotension, Arrhythmias, Seizures, and Psychogenic
- Table 71.5, p. 1393: Indications for and Diagnostic Findings of Electrophysiologic Testing in Evaluation of Patients with Syncope
- Figure 71.1, p. 1395: Diagnostic approach to the evaluation of patients with syncope
- Table 71.6, p. 1395: Clinical Variables for Identiﬁcation of High- Risk
- Table 71.7, p. 1396: Treatment of Neurally Mediated and Reﬂex- Mediated Syncope

### Chapter 26. Systemic Hypertension: Mechanisms, Diagnosis, and Treatment (14 plates; pocket: hypertension (live))

- Figure 26.2, p. 472: Natural history of over a million people demonstrates that CV risk
- Table 26.1, p. 472: Guidelines Comparison
- Table 26.2, p. 473: Drug Combinations in Hypertension
- Figure 26.5, p. 474: Summary of clinical trials with blood pressure
- Figure 26.7, p. 476: Factors involved in the renin- angiotensin- aldosterone system
- Figure 26.9, p. 479: Overview of how the immune system modulates blood pressure levels through changes in the
- Table 26.3, p. 479: Genetic Causes of Hypertension
- Table 26.4, p. 481: Key Steps for Proper Blood Pressure Measurement
- Table 26.5, p. 484: Drug- Induced Hypertension
- Figure 26.10, p. 488: Trends in end-stage kidney disease development around the world
- Figure 26.11, p. 489: The "heat map" staging system for chronic kidney disease developed by the International Guideline
- Table 26.6, p. 491: Best Proven Nonpharmacologic Interventions for Prevention and Treatment of Hypertension
- Figure 26.12, p. 495: Meta- analysis of clinical trials demonstrating 5- year risk of heart failure and other
- Figure 26.13, p. 496: Summary of three randomized trials of renal denervation demonstrating the differences from placebo in

### Chapter 101. Interface Between Renal Disease and Cardiovascular Illness (15 plates; pocket: cardiorenal (live))

- Figure 101.2, p. 1875: APOL1 killing mechanisms applied to trypanosomes and normal human kidney cells by intracellular, membrane-
- Figure 101.3, p. 1876: Relative risks of heart and kidney outcomes in cohorts where eGFR and ACR where
- Figure 101.4, p. 1877: Cumulative incidence of all- cause mortality
- Figure 101.7, p. 1879: Algorithm for management of patients receiving iodinated contrast media
- Figure 101.8, p. 1879: Stages of acute kidney injury according to the KDIGO
- Table 101.1, p. 1880: Acute and Chronic Treatments for Coronary Artery Disease in Patients with Chronic Kidney Disease
- Table 101.2, p. 1882: beta - Adrenergic Receptor Blockers in Patients with Chronic Kidney Disease *
- Table 101.3, p. 1883: Lipid- Lowering Therapy for Primary and Secondary Prevention in Patients with Chronic Kidney Disease
- Table 101.4, p. 1884: Intravenous Glycoprotein IIb/IIIa Inhibitors for Unstable Angina/NSTEMI, STEMI, PCI
- Table 101.5, p. 1885: Antithrombotic Agents for Acute Coronary Syndromes and Other Thrombotic Indications in Patients with Chronic
- Figure 101.12, p. 1887: Pathophysiology of heart failure
- Figure 101.13, p. 1888: Pathophysiology of type 1 cardiorenal syndrome or worsening renal function after hospitalization for acutely
- Table 101.6, p. 1889: Selected Therapies for Heart Failure in Patients with Chronic Kidney Disease
- Table 101.7, p. 1890: Selected Anti- Arrhythmics in Patients with Chronic Kidney Disease
- Figure 101.14, p. 1891: Pharmacotherapy for

### Chapter 27. Lipoprotein Disorders and Cardiovascular Disease (9 plates; pocket: cardiometabolic)

- Table 27.1, p. 503: Plasma Lipoprotein Composition and Apolipoproteins
- Table 27.2, p. 503: Apolipoproteins
- Table 27.3, p. 504: Lipoprotein Processing Enzymes, Receptors, Modulating Proteins
- Figure 27.3, p. 507: Schematic diagram of the lipid transport system
- Figure 27.4, p. 508: Diagram of a hepatocyte express
- Table 27.4, p. 509: Genetic Lipoprotein Disorders
- Table 27.5, p. 511: Primary Causes of Hypertriglyceridemia
- Table 27.6, p. 514: Secondary Causes of Dyslipoproteinemias
- Table 27.7, p. 515: A Current Lipid- Lowering Medications

### Chapter 31. Diabetes and the Cardiovascular System (10 plates; pocket: cardiometabolic)

- Table 31.1, p. : American Diabetes Association Diagnostic Criteria
- Table 31.2, p. 559: Examples of Mechanisms Implicated in Diabetic
- Figure 31.6, p. 560: Hazard ratios
- Table 31.3, p. 562: Characteristics of Glucose- Lowering Medications for Type 2 Diabetes Mellitus
- Table 31.3, p. 563: Characteristics of Glucose- Lowering Medications for Type 2 Diabetes Mellitus, cont’d
- Table 31.4, p. 564: Summary of Completed Cardiovascular Outcomes Trials of Medications for Type 2 Diabetes
- Figure 31.7, p. 565: Summary results of the comparative incident rates
- Figure 31.9, p. 570: Meta- analysis of SGLT2 inhibitor cardiovascular
- Figure 31.12, p. 576: Meta- analysis of SGLT2 inhibitor cardiovascular
- Figure 31.13, p. 576: Effect of antidiabetic drugs on heart failure

---

# Each etiology across the map (17 Dec 2026)

Owner ruling: an etiology sits in as many cells as its physiology reaches. The mechanisms seat sourced each recordable etiology on human evidence and ruled how the map shows a reach without overstating it. Its report follows whole.

## Mechanisms seat: footprints of the recordable etiologies

Seat: mechanisms and hemodynamics, 17 Dec 2026. Owner ruling applied: an etiology sits in as many cells as its physiology reaches, each place with its mechanism stated and its card beside it, and biological reasoning is canonical. Nothing here goes back to the owner: no question below is a tie.

Read first: `/home/claude/ramani/CLAUDE.md`, `pockets/hypertension/pocket.json` (30 cells, overlays, 134 rules, mosaic factors, causes and couplings), `core/profile.ts`, `core/decision.ts`, `core/schema.ts`, and the cards under `evidence/hypertension/`. The repository was not edited. Two simulations were run on a scratch copy at `/tmp/ramani-sim` (`tests/zz-footprint-sim.test.ts`, `tests/zz-reach-sim.test.ts`); their results are in section 0.

Sources: every abstract and citation detail below was read through PubMed, and each DOI is given. "Abstract" means the PubMed abstract was opened in this sitting; "full text" means the PubMed Central article was opened; "carded" means the base already holds the paper and the card was read, not the paper. Two papers are named and not used because PubMed holds no abstract for them: Tarazi 1973 (PMID 4584836, DOI 10.1056/NEJM197312202892502) and Koomans 1982 (PMID 7040224, DOI 10.1161/01.hyp.4.2.190). PubMed Central returned no text for McMahon 2013 and Gaddam 2008, so both stay at abstract level.

Vocabulary used throughout. Filed: the cell the matrix puts an etiology in. Reach: a cell its physiology gets to beyond that. Tier: obligate (true of essentially every patient with the etiology) or conditional (true of a subset, a phase or a pattern), the same two words the mosaic couplings use. Grade: E, P or C as everywhere in the pocket.

---

### 0. How the map shows a footprint

#### 0.1 A footprint lights only on a recorded fact

An indication to look is not evidence of the disease, so a footprint never rests on `suspectedBy`. What the engine can record today:

| Etiology | Recorded by | Standing |
|---|---|---|
| Primary aldosteronism | `pa.screen` (suppressed renin with aldosterone 10 or more) | Recordable |
| Sleep apnea | `osa`, a toggle labelled "confirmed or suspected" | **Not recordable as written.** One position holds a result and an indication. Split in place (BUILD 2) before any footprint is wired |
| Chronic kidney disease | `ckd` (eGFR below 60) | Recordable |
| Obesity | `obesity` (BMI 30 or more) | Recordable |
| Hypercortisolism | `drug.glucocorticoid` only | Prescribed steroid is recordable. Endogenous excess is suspected only (`cortisol.screen`, `adrenal.mass`): no footprint until a result input exists |
| PPGL | nothing | Suspected only (`pheo.screen`, `adrenal.mass`, `fh.ppgl`): no footprint |
| Renovascular disease | nothing | Suspected only (`exam.bruit`, `ras.creatinine.rise`, `secondary.aldosteronism`): no footprint |
| Thyroid | `thyroid.hyper`, `thyroid.hypo` (overt, by test) | Recordable |
| Coarctation | `exam.arm.leg` | A bedside sign, marked suspected, already in three cells. The repaired patient has no input (section 9) |
| Diabetes | `diabetes` | Recordable |

#### 0.2 RULING: a footprint is a lent share, never an authored shift

**Do not build a footprint as a `shift` on the recording rule.** I tried it on the scratch copy with small deltas (1.0 for an obligate link, 0.5 for a conditional one, 0.1 for diabetes) and every reached cell read **Leading**:

| Patient | Reached cell, footprint as a shift | Filed cell |
|---|---|---|
| Aldosteronism, 152 over 94, age 50 | `sdh.volume` Leading (raw 4.15) | `sdh.endocrine` Leading (6.15) |
| CKD, eGFR 45, 152 over 94 | `sdh.neuro` Leading (3.50) on a delta of 0.35 | `sdh.renal` Leading (5.15) |
| Diabetes, 150 over 92 | `sdh.volume` Leading (3.25) on a delta of 0.1 | `sdh.metabolic` Leading (4.15) |

The reason is in `computeProfile`: the first clue a cell receives also admits the row's lane weight of 3, so a cell goes from held open at 0.6 to above 3 on any clue at all, and the Leading floor is 0.6 of the strongest cell. Under that arithmetic a recorded aldosteronism would light three more cells at full strength, which is the overstatement this ruling was asked to prevent. The engine already does this today for one etiology: `ckd` shifts `sdh.volume` by 1.5 and `ckd.volume` adds 1, so in a patient with an eGFR of 45 and 152 over 94 the volume cell (5.65) outranks the renal cell the kidney is filed in (5.15).

**RULING.** On the map a footprint is what a coupling is on the mosaic: a share lent by the cell the etiology is filed in, at an ordinal tier, one hop, never summed.

- The reached cell is lent `REACH_SCALE[tier]` of the raw weight of the strongest cell the etiology is filed in (a cell carried off its row counts): **obligate 0.4, conditional 0.2**. These are a drawing convention chosen against the engine's own floors, and no number is printed from them: 0.4 sits between the Supported floor (0.25) and the Leading floor (0.6), and 0.2 sits under the Supported floor.
- **Relative strength.** The filed cell leads. An obligate reach reads **Supported at most**. A conditional reach reads **Weak**. A footprint cell can never read Leading on the etiology alone, and can never outweigh the cell the etiology is filed in.
- The cell takes the larger of its own weight and the lent one, never the sum: three recorded etiologies reaching one cell are not three times the evidence. If its own evidence is larger, the cell keeps its own step and still names the etiology.
- A clue never lowers a cell. A reached cell that would have been held open is lit and named at no less than its open weight.
- A footprint cell is lit only in a row the patient is in and is **never carried off its row**. The carry is for an entity; a reach is a mechanism of one.
- One hop: the loan is read off the filed cell's own weight, never off a lent one.

Verified on the scratch copy with that arithmetic:

| Patient | Result |
|---|---|
| Aldosteronism, combined, age 50 | `sdh.endocrine` Leading 6.15; `sdh.volume` Supported 2.46, via aldosteronism; `sdh.vascular` Leading on its own evidence (the pattern rule), named via aldosteronism |
| Aldosteronism, ISH, age 45 | `sdh.endocrine` Leading, off its row, 3.00; `ish.volume` Supported 1.20; `ish.vascular` Weak 0.60 |
| Aldosteronism, resistant | `resistant.endocrine` Leading 6.65; `sdh.volume` Supported 2.66; `resistant.vascular` Weak 1.33; `resistant.volume` Leading on its own rule |
| CKD, combined | `sdh.renal` Leading 5.15; `sdh.volume` Supported 2.06; `sdh.neuro` Weak 1.03 |
| Obesity, combined | `sdh.metabolic` Leading 5.15; `sdh.volume` Supported 2.06; `sdh.neuro` Weak 1.03 |
| Sleep apnea, combined, age 50 and 66 | `sdh.neuro` Weak 0.50 at 50; held open, unlit, at 66 |
| Diabetes, combined | `sdh.volume` Weak 0.83 |
| Aldosteronism with CKD and obesity | `sdh.volume` Supported 2.46, once, via all three |

#### 0.3 RULING: a footprint cell is marked as reached through the etiology

Yes, always, and differently from a cell the etiology is filed in.

- On the cell: the cause chip reads "via Primary aldosteronism" where a filed culprit reads "Primary aldosteronism".
- On the slide: "Reached through" in the place of "In this patient", followed by the mechanism sentence and the grade, so a C link is seen to be contested.
- An unrecordable etiology (endogenous cortisol excess, PPGL, renovascular disease) gets no reach entry at all. Its reach is carded and waits in the ledger for a result input. A footprint for an entity nobody has recorded would be an inference resting on an indication.

#### 0.4 RULING: the mosaic agrees by test, and no new coupling is declared

- A lent share is not the patient's own, so it stays out of a factor's disc. `mosaicActivity` reads a cell's own weight. Otherwise the aldosteronism patient's Volume disc overtakes the ring Chemical lends it, the ring disappears, and the assertion in `tests/hypertension.test.ts` (around line 815) that the ring stands clear fails. The loan is said once on each surface: as a lent step on the map, as a ring or a named cause on the mosaic.
- Agreement is a gate: for every reach, the mosaic holds either a coupling live for that etiology from a factor that owns a filed cell to a factor that owns the reached cell, or the etiology named, with the same recording rule, among the causes of a factor that owns the reached cell.
- No coupling is added. The schema allows one coupling per pair of factors, and the pair Chemical to Vascular caliber is taken by the hypothyroid and catecholamine coupling. Widening its `through` to `sdh.endocrine` would lend caliber a share for an estrogen and a steroid, and neither cortisol nor hypothyroidism has an overlay of its own to gate on (the thyroid overlay is raised by either thyroid state). So those reaches agree by a named cause, and the reason is stated here.
- A reach is refused where the cell would move a factor the evidence says the etiology does not move. Two refusals below rest on this: cortisol into a metabolic cell would move Neural, and sleep apnea into `idh.neuro` would move Cardiac output.

#### 0.5 Engine build for 0.2 to 0.4 (must land before any reach entry)

1. `core/schema.ts`, cell `causes` object: add
   `reach: z.object({ from: z.array(z.string()).min(1), tier: z.enum(["obligate","conditional"]), grade: Grade, because: z.string().min(10) }).optional()`.
   Load checks: a cause with `reach` has `recordedBy` and no `suspectedBy`; every `from` id is a cell other than this one; the cell is not an emergency (an emergency is defined by what it has injured).
2. `core/profile.ts`: `REACH_SCALE = { obligate: 0.4, conditional: 0.2 }`. After the cells are computed and before the cap of seven, for each cell in a row the patient is in, and each of its causes with `reach` whose `recordedBy` rule fired and whose overlay is not ruled out: `lent = max(own raw of reach.from) * REACH_SCALE[tier]`; `raw = max(raw, lent)`; clear `open`; record `reached: [{ by, tier, grade }]` and `ownRaw`. A reached cell is excluded from `carried`.
3. `core/decision.ts`: `mosaicActivity` sums own weight (`ownRaw / total`), and `cellCauses` returns `here: "reached"` for a recorded cause with `reach`.
4. `ui/App.tsx`: chip "via {label}"; slide "Reached through", the `because`, the grade.
5. Gates, every pocket: (a) with only one etiology recorded, no cell it reaches reads Leading unless a rule that is not that etiology's lit it, and none outweighs the filed cell; (b) the mosaic agreement of 0.4; (c) a reach on a cause with no `recordedBy` fails the load; (d) the surface gate's overlap sweep at the state with the most chips in one cell (aldosteronism with CKD and obesity, `sdh.volume`).

---

### 1. Primary aldosteronism

Filed in `sdh.endocrine` and `resistant.endocrine`. Recorded by `pa.screen`. All three cells the owner named were tested: two stand, the third stands as contested.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.volume`, `ish.volume`, `resistant.volume` | Aldosterone holds sodium at the collecting duct, so the patient is sodium-loaded in the extracellular space even after escape returns plasma volume toward normal | Wenting 1982, PMID 6754151, DOI 10.3109/10641968209061637: 10 adenoma patients followed weekly for 6 weeks after spironolactone was stopped; at 2 weeks mean pressure up 20%, output up 22%, blood volume up 11%, sodium space up 29%; sodium space stayed expanded in all. Abstract. Choudhary 2021, PMID 32463949, DOI 10.1111/joim.13115: impedance cardiography, 130 per group; extracellular water about 4% higher than in essential hypertension or controls. Abstract. Taurio 2023, PMID 36708156, DOI 10.1080/08037051.2023.2170869: 28 patients against 510; 6.0% excess extracellular water. Abstract. Williams 2018, PMID 29655877, DOI 10.1016/S2213-8587(18)30071-8 (carded): resistant hypertension, haemodynamic substudy n 226; spironolactone lowered thoracic fluid index by about 6.8% (4.0 to 8.8). Full text. Not a cohort of proven aldosteronism | E | Recorded by `pa.screen`; withdrawn when a renin rules it out. The resistant cell only in the resistant row | Existing: Chemical to Volume, obligate, `ifOverlay` pa |
| `sdh.vascular` | In the established state the pressure is carried by raised resistance: the volume-loaded high-flow phase gives way to a high-resistance one, and the resistance arteries are remodeled and more fibrotic than in essential hypertension at the same pressure | Wenting 1982 (above): from week 2 to 6, five patients aged 50 to 60 returned output and blood volume to baseline with resistance 36% above control, and five aged 33 to 49 held the pressure by output; surgery lowered resistance in the first group. Choudhary 2021: resistance raised to the same degree as in essential hypertension. Rizzoni 2006, PMID 16608890, DOI 10.1210/jc.2006-0101: gluteal resistance arteries, 13 against 7 pressure-matched essential and 10 controls; media to lumen ratio raised, total collagen 8.17% against 6.84% (P below 0.05). Abstract. Rizzoni 1996, PMID 8901824, DOI 10.1161/01.hyp.28.5.785: 13 patients, marked rise in media to lumen ratio. Abstract | E | Recorded by `pa.screen`. Conditional: half of one series of ten, the older half. No age gate is built from ten patients | None to add. Add aldosteronism to the causes of Vascular caliber. Wenting is also the human evidence for the existing Volume to caliber coupling and for keeping it C: the authors read the rise in resistance as not a direct consequence of flow |
| `ish.vascular`, `resistant.vascular` | The aorta is stiffer than in essential hypertension in case-control series and less stiff after adrenalectomy, but how much of that is the pressure it is measured under is not settled | For: Ambrosino 2016, PMID 26826789, DOI 10.1016/j.ijcard.2016.01.200: 12 case-control studies; aortic pulse wave velocity 1.39 m/s higher than in essential hypertension (0.90 to 1.87; 272 cases, 240 controls). Abstract. Rosa 2012, PMID 22881232, DOI 10.33549/physiolres.932344: 49 against 49 matched for pressure; central and peripheral velocity both higher. Abstract. Strauch 2008, PMID 18654122, DOI 10.1038/ajh.2008.243: 15 after adrenalectomy, 9.5 to 7.6 m/s (P = 0.001). Abstract. Against: the same Strauch series, 14 on spironolactone, no significant fall in pressure and none in velocity. Choudhary 2021: velocity in aldosteronism equal to never-medicated essential hypertension at the same pressure. Liao 2016, PMID 26883298, DOI 10.1038/srep20862: 102 adenoma patients; the fall in velocity tracked the fall in diastolic pressure. Abstract. Chen 2024, PMID 38088428, DOI 10.1097/HJH.0000000000003631: after matching on pressure, surgery beat an MRA (change of minus 53 against minus 10 cm/s, P = 0.028), with the change in diastolic pressure still an independent correlate. Abstract | C | Recorded by `pa.screen`, and only in the systolic row or the resistant row | None to add. The load-dependent part is already the Caliber to Elasticity coupling. Add aldosteronism to the causes of Elasticity at grade C |

One qualification belongs in the reason for the volume cells: Bravo 1983 (PMID 6340491, DOI 10.1016/0002-9343(83)91022-7; 80 patients; abstract) reported hypovolemia and a hyperkinetic circulation as frequent. The load is extracellular sodium, not plasma volume, which is what Wenting's persistent sodium space with a normalized blood volume shows.

Refused:
- **`resistant.neuro` on aldosteronism alone.** Apnea improving on spironolactone is one open-label series of 12 (carded), and it is a reason to ask about sleep, not a recorded apnea.
- **Any renal cell.** Aldosterone excess hyperfilters, and treatment unmasks a lower eGFR (carded, PMID 29987110). That is the kidney as damage, and the eGFR in an untreated patient flatters it.
- **Any metabolic cell.** The meta-analysis gives diabetes an odds ratio of 1.33 and metabolic syndrome 1.53 (carded): an association and not a pressure mechanism.
- **The heart.** It is damage and not a cell, and recording aldosteronism records nothing about the heart. The engine asks for the echocardiogram (BUILD 1e).

### 2. Obstructive sleep apnea

Filed in `resistant.neuro`. The footprint waits on the input split of BUILD 2.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.neuro` | Daytime sympathetic traffic is raised and falls on CPAP, and the hypertension that travels with apnea is the combined kind | Haas 2005, PMID 15699282, DOI 10.1161/01.CIR.0000154540.62381.CF: Sleep Heart Health Study, cross-sectional, 6120 (2477 aged 40 to 59); under 60, systolic and diastolic hypertension (140 and 90 or more) odds ratio 2.38 (1.30 to 4.38) at an index of 15 to 29.9 and 2.24 (1.10 to 4.54) at 30 or more; no association at 60 or over. Abstract. Narkiewicz 1999, PMID 10587337, DOI 10.1161/01.cir.100.23.2332: 11 treated and 9 untreated; nerve traffic fell at 6 months and 1 year of CPAP (P = 0.02 each), unchanged untreated. Abstract. Somers 1995 and Peppard 2000, carded | E | Confirmed apnea, age under 60, 140 over 90 or more: the cohort's own three numbers. Conditional | Existing: apnea is a cause under Neural |
| `idh.vascular` | Early in the disease the diastolic pressure rises first, which is a resistance signature | Sharabi 2003, PMID 12620704, DOI 10.1016/s0895-7061(02)03250-8: case-control, 121 newly diagnosed young adults against 229 screened negative; diastolic 4 mm Hg higher with no rise in systolic. Abstract. Baguet 2005, PMID 15716692, DOI 10.1097/01.hjh.0000160207.58781.4e: 59 newly diagnosed patients not known to be hypertensive; diastolic and combined hypertension the prominent types; respiratory disturbance index 50.9 in isolated diastolic hypertension against 36.0 in normotensives (P = 0.02). Abstract | P | Confirmed apnea, in the diastolic row. Conditional: cross-sectional, and the cell is already lit by its pattern rule | Existing: Neural to Caliber, obligate, through `resistant.neuro` |

Refused:
- **Every isolated systolic cell.** Haas found no association between sleep-disordered breathing and isolated systolic hypertension in either age group. This is the clearest refusal in the file.
- **`sdh.endocrine` and `resistant.endocrine`.** Apnea is a COR 1 indication to screen, and an indication lights nothing. Two randomized trials of CPAP in resistant hypertension did not show aldosterone falling by intention to treat: Lloberes 2014 (PMID 24879492, DOI 10.1097/HJH.0000000000000238; 102 randomized; plasma aldosterone 25 to 22.7 ng/dL, P 0.182, in true resistance) and de Souza 2017 (PMID 28129246, DOI 10.1097/HJH.0000000000001254; 117 randomized; minus 2.5 micrograms per 24 hours, minus 5.3 to 0.3, P = 0.07). Abstracts.
- **Any volume cell.** The carded evidence runs from fluid to the airway (leg fluid displaced overnight against apnea severity, and apnea improving on spironolactone), not from apnea to a volume state.
- **`idh.neuro`.** That cell belongs to Cardiac output on the mosaic, and nothing read here shows a high output in apnea.

### 3. Chronic kidney disease

Filed in the renal cell of every row. Recorded by `ckd`.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.volume`, `ish.volume`, `resistant.volume` | Fewer nephrons excrete a sodium load only at a higher pressure, so the pressure is salt-sensitive and extracellular volume follows intake | McMahon 2013, PMID 24204003, DOI 10.1681/ASN.2013030285: double-blind randomized crossover, 20 adults with hypertensive stage 3 to 4 CKD; low against high sodium lowered ambulatory pressure by 10 over 4 mm Hg (5 to 15 over 1 to 6) and lowered extracellular fluid volume. Abstract. CLICK and KDIGO, carded | E | Recorded by `ckd`. Obligate | Existing: CKD is a cause under Volume, and the renal cells belong to Volume |
| `sdh.neuro` | A diseased kidney raises central sympathetic outflow through its afferent nerves, out of proportion to volume and from the early stages | Klein 2003, PMID 14638922, DOI 10.1097/01.asn.0000098687.01005.a5: 57 patients, creatinine clearance 10 to 114; nerve traffic 31 against 18 bursts per minute in matched controls (P below 0.01) at the same extracellular volume; unchanged in 7 kidney donors after nephrectomy. Abstract. Grassi 2011, PMID 21300663, DOI 10.1161/HYPERTENSIONAHA.110.164780: 42 with a mean eGFR of 40.7 against 31 controls; 60.0 against 45.7 bursts per 100 beats (P below 0.001); r minus 0.59 with eGFR. Abstract. Converse 1992, carded | E | Recorded by `ckd`. Conditional: the activation is measured, its share of the pressure is not | Existing: CKD is a cause under Neural, and Caliber to Neural runs through `sdh.renal` |
| `resistant.vascular` | A lower eGFR goes with a stiffer aorta independently of pressure, age and glucose | Townsend 2010, PMID 20019670, DOI 10.1038/ajh.2009.240 (carded): 2,564 in CRIC, cross-sectional. Abstract | P | Recorded by `ckd`, in the resistant row. Conditional. In the systolic row the same reach is the filed cell `ish.renal` | Existing: CKD is a cause under Elasticity. Its cards should name `06-vessels-and-stiffness`, where CRIC now sits |

Not examined, so neither ruled in nor refused: `sdh.vascular` through an endothelial mechanism. No search was made in this sitting, and the absence of a card is not a finding.

Refused: the endocrine cells. Secondary hyperparathyroidism and renin in CKD are not carded, and a reach needs a card.

Change to an existing weight, ruled: the two volume shifts in `ckd` and the whole of `ckd.volume` are retired in favour of the reach. `ckd.volume` repeats the reason of `ckd` in one sentence, and together they put the volume cell above the cell the kidney is filed in. `dialysis` keeps its volume shifts: on dialysis volume is the pressure, and DRIP is a trial of exactly that.

### 4. Obesity

Filed in the metabolic cell of the combined, diastolic and resistant rows. Recorded by `obesity`.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.volume` | Obesity expands blood volume and output and makes the pressure salt-sensitive, and weight loss removes the salt sensitivity | Rocchini 1989, PMID 2668763 (carded): 60 obese adolescents, mean pressure fell 12 mm Hg on low salt against a rise of 1 in 18 lean; gone in the 36 who lost weight. Messerli 1983, PMID 6340494, DOI 10.1016/0002-9343(83)91071-9: 28 obese matched for mean pressure with 28 lean; higher output, stroke volume, plasma and total blood volume, lower total peripheral resistance. Abstract | E | Recorded by `obesity`. Obligate | Existing: obesity is a cause under Volume, and the metabolic cells belong to Volume |
| `resistant.volume` | The same sodium retention, in a patient already on three drugs | Same sources; no study of obese resistant patients was read | P | Recorded by `obesity`, in the resistant row. Conditional | Same |
| `sdh.neuro` | Sympathetic traffic is more than doubled with normal plasma norepinephrine, and it falls with weight loss | Grassi 1995, PMID 7721398, DOI 10.1161/01.hyp.25.4.560, and Grassi 1998, PMID 9610534 (both carded) | E | Recorded by `obesity`. Conditional | Existing: obesity is a cause under Neural, and the metabolic cells belong to Neural |

Refused:
- **`sdh.vascular` and `idh.vascular`.** Messerli measured a lower total peripheral resistance in the obese at the same mean pressure. Obesity argues against a resistance cell and the engine should not light one for it.
- **`idh.volume`.** No source read reports the pressure pattern, so the cell stays held open as it is for everyone.
- **The endocrine cells and `resistant.neuro`.** A modestly raised aldosterone is not endocrine hypertension, and apnea is a separate fact that has its own input.

### 5. Hypercortisolism

Filed in `sdh.endocrine` and `resistant.endocrine`. Only a prescribed glucocorticoid is recordable (`drug.glucocorticoid`), so only that lights a footprint.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.vascular` | A glucocorticoid raises pressure by raising the response of resistance vessels to norepinephrine and angiotensin II, with no rise in output, weight or sympathetic activity | Pirpiris 1992, PMID 1592452, DOI 10.1161/01.hyp.19.6.567: 12 normal men, 7 days; dexamethasone 3 mg raised mean pressure from 82 to 91 mm Hg with output unchanged (5.1 to 5.2 L/min) and no weight gain, and raised cold pressor responsiveness and the forearm response to intra-arterial norepinephrine and angiotensin II; fludrocortisone raised the same pressure with output up from 5.0 to 6.0 L/min and weight up. Abstract, truncated by PubMed at 250 words. Whitworth 1995, PMID 7473517 (review, no DOI in PubMed): no rise in sympathetic activity on norepinephrine spillover. Abstract | E | Recorded by `drug.glucocorticoid`. Conditional: experimental doses in healthy men | None to add: no overlay to gate a coupling on. Add glucocorticoid excess to the causes of Reactivity |

Refused:
- **Any volume cell.** The engine already declines to call cortisol a volume state and this confirms it. Cortisol does expand plasma and extracellular volume and exchangeable sodium, but the pressure rise is modulated by sodium and not dependent on it, and synthetic steroids raise pressure with no rise in plasma volume and no sodium retention (Whitworth 1992, PMID 1321309, review; Whitworth 1995). The Volume cause on the mosaic stays C.
- **Any metabolic cell.** Insulin resistance on a steroid is real, but the metabolic cells belong to Neural and Volume on the mosaic, and the human studies found no sympathetic rise. Lighting one would make the mosaic say what the evidence denies.
- **Any neurogenic cell**, for the same reason.

Ledger: endogenous cortisol excess reaches the same vascular cell on the same evidence, and waits on a result input (a post-dexamethasone cortisol above 1.8 micrograms per dL is already the carded definition).

### 6. Pheochromocytoma or paraganglioma

Filed in `sdh.endocrine`, `resistant.endocrine` and `crisis.endocrine`. **Nothing is built**: the engine holds no result for it.

Ruled in principle, for the ledger: `sdh.vascular`, grade P. Alpha-mediated constriction of resistance vessels is the reason no beta blocker goes first; the one human structural study found resistance-artery change in 11 patients no greater than in essential hypertension (Rizzoni 1996, above). The existing Chemical to Caliber coupling carries the crisis cell only.

Refused:
- **Any volume cell, in either direction.** Blood, red cell and plasma volume in untreated men did not differ from controls, and phenoxybenzamine raised total blood volume by 9.4% and plasma volume by 14.5% (Stenström 1985, PMID 4083080, DOI 10.1111/j.0954-6820.1985.tb08862.x; 15 patients, 17 controls; abstract). Not volume-loaded, and not reliably volume-contracted either.
- **Any stiffness cell.** Pulse wave velocity was 7.2 against 5.8 m/s and fell from 7.0 to 6.0 after tumor removal in 27, but the 45 comparators were healthy controls (Petrák 2010, PMID 20186147, DOI 10.1038/hr.2010.12; full text). Nothing separates this from the stiffness of any raised pressure.
- **Any metabolic cell.** Fasting glucose was 6.0 before and 4.7 mmol/L after surgery in the same series: a glycemic effect of catecholamines and not a pressure mechanism. It is a clue worth an alert once a result input exists.

### 7. Renovascular disease

Filed in `sdh.renal`, `resistant.renal` and `crisis.volume`. **Nothing is built**: no imaging result is recordable.

Ruled in principle, for the ledger:
- `sdh.neuro`, grade E: norepinephrine spillover doubled and nerve traffic up 60% in 65 patients (Johansson 1999, PMID 10330385, carded). Already drawn on the mosaic as Caliber to Neural through `sdh.renal`.
- `sdh.vascular`, grade P: resistance arteries showed growth and a marked rise in media to lumen ratio in 17 patients (Rizzoni 1996). Atherosclerotic stenosis is already a cause under Vascular caliber.
- A volume cell only with both kidneys or the only kidney behind a stenosis: 11 patients with recurrent pulmonary edema, 7 bilateral and 2 solitary, virtually abolished by revascularization, and in 55 consecutive azotemic patients edema in 13 (23%), predicted by bilateral disease (Pickering 1988, PMID 2900930, DOI 10.1016/s0140-6736(88)92668-2; abstract). The map already holds this as a cause in `crisis.volume` and the mosaic as Caliber to Volume. No chronic volume cell is lit, because laterality has no input.

Refused: the endocrine cells (the raised aldosterone is the kidney's signal, drawn as Caliber to Chemical) and the systolic cells (atherosclerosis travelling with a stiff aorta is company, not reach).

### 8. Thyroid

Hyperthyroidism is filed in `ish.endocrine`, hypothyroidism in `idh.endocrine`, both in `resistant.endocrine`.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.endocrine` (a filing, not a reach) | Overt hypothyroidism raises both pressures in a hypertensive, and thyroxine brings both down | Dernellis 2002, PMID 11923811, DOI 10.1067/mhj.2002.120766: 30 untreated hypertensive hypothyroid patients; thyroxine alone normalized pressure in 15 (118 over 83) and left 15 at 151 over 105. Abstract. Streeten 1988, PMID 3338842, carded | E | Recorded by `thyroid.hypo`. An ordinary shift and an ordinary cause: today a hypothyroid patient at 150 over 100 has the diastolic cell carried off its row while the combined endocrine class cell cannot name hypothyroidism | Existing: hypothyroidism is a cause under Chemical |
| `sdh.vascular` | Hypothyroidism raises systemic vascular resistance | Mechanism secondary-sourced in the thyroid card; the pressure effect is Streeten and Dernellis | P | Recorded by `thyroid.hypo`. Conditional | Existing coupling covers the diastolic cell only. Add hypothyroidism to the causes of Vascular caliber |

Refused:
- **A stiffness cell for hypothyroidism.** Obuobie 2002 (PMID 12364455, DOI 10.1210/jc.2002-020493; 12 patients) measured augmentation index, which this base's own stiffness card says is not a measure of stiffness, and in Dernellis the echo stiffness index tracked the systolic change (r 0.65), so it reads as load.
- **Any reach for hyperthyroidism.** Resistance is low, so `sdh.vascular` is refused. `idh.neuro` is refused because the `hyperkinetic` rule already excludes overt hyperthyroidism on purpose: it is the mimic of that cell and not a member of it. It keeps its filed cell and its place under Cardiac output.

### 9. Coarctation

**Confirmed** in `sdh.vascular`, `ish.vascular` and `resistant.vascular`, on the cards the causes seat wrote: combined before repair (149 over 89 in 172 adults), systolic after it (no diastolic hypertension on ambulatory monitoring), a stiffer aorta in repaired normotensive adults (6.8 against 5.4 m/s). The mosaic agrees: Vascular caliber and Elasticity both name it.

One correction. `exam.arm.leg` is the only way in, and the cause note says the gradient may be gone after repair. So the repaired patient with systolic hypertension, the one the systolic cell describes, cannot be recorded: a cell reachable only by the patient it does not describe. Add an option to the existing `arm_leg` choice, "repaired coarctation, no gradient", and a rule on it that raises the overlay and the two systolic cells. That converts a control in place and adds no row.

Mechanism lines worth a card and no cell: the baroreflex is reset upward with less than half the normal slope in 6 hypertensive children after repair (Beekman 1983, PMID 6858899, DOI 10.1016/0002-9149(83)90080-2; abstract), and renin, aldosterone and catecholamine responses to standing and exercise did not differ between hypertensive and normotensive children after repair (Simsolo 1988, PMID 3287872, DOI 10.1016/0002-8703(88)90020-8; abstract).

Refused: a neurogenic cell (the reset baroreflex is how the systolic pattern is held, not a second location), an endocrine cell (Simsolo), and `crisis.vascular` (dissection is an injury of the aortopathy and never a cause inside a crisis cell).

### 10. Diabetes

Filed in `ish.metabolic`, and at lower weight in `sdh.metabolic` and `resistant.metabolic`. Recorded by `diabetes`.

| Reached cell | Mechanism | Evidence | Grade | Condition | Mosaic |
|---|---|---|---|---|---|
| `sdh.volume` | Diabetes retains sodium: exchangeable sodium is raised while circulating volume is normal or low, and the hypertension is often salt-sensitive | Tuck 1990, PMID 2309737, DOI 10.1016/0002-9343(90)90144-3: metabolic balance at 20 and 250 mEq sodium, 19 with type 2 diabetes and 7 controls; 8 of 12 hypertensive diabetics salt-sensitive, no normotensive diabetic or control; more sodium retained on the high intake. Abstract. Weidmann 1985, PMID 3908320, DOI 10.1161/01.hyp.7.6_pt_2.ii33: review; exchangeable sodium up 10% on average. Abstract | P | Recorded by `diabetes`. Conditional: one experiment of 19 and a review | Add diabetes to the causes of Volume. `sdh.metabolic` already belongs to Volume |
| `ish.neuro` (a culprit, no weight) | Diabetic autonomic neuropathy is a cause of the supine and nocturnal hypertension that comes with orthostatic hypotension | Costa 2016, PMID 27624333, DOI 10.1007/s10286-016-0381-7: 200 hypertensive type 2 diabetics aged 65 to 75; orthostatic hypotension in 9.3% of dippers, 30% of non-dippers and 79.4% of reverse dippers. Abstract. Supine pressure itself was not measured | P | Only with supine hypertension and neurogenic orthostatic hypotension on record, which already lights the cell. Diabetes names a culprit in it and lends it nothing | Existing: autonomic failure with supine hypertension is a cause under Neural |

Refused:
- **Any renal cell on diabetes alone.** The kidney is reached through an eGFR, and albuminuria is damage.
- **`sdh.vascular`.** Pressor responses to infused angiotensin II and norepinephrine were exaggerated in Tuck and in Weidmann's review, but a response to an infusion is not a resting resistance, and one experiment of 19 does not carry a cell.
- **`ish.vascular`.** Its stiffness already has a cell of its own.

---

## BUILD

Order: cards first (a reach cites a card), then the engine change of 0.5, then the entries. Until 0.5 lands, the only entries that may go in are 1e, 2a, 8a and the mosaic causes: none of them is a reach. `tests/hypertension.test.ts` pins the cause list of `resistant.vascular` at line 1582 and must move with BUILD 1c and 3c.

Each reach below is a cause entry on the reached cell. `from` names the cells the etiology is filed in. No `shift` is added for any reach.

### 1. Primary aldosteronism

**1a. `sdh.volume`, `ish.volume`, `resistant.volume`.** These three are single-entity cells, and the schema asks for at least two causes, so each gets its archetype first.

```json
{"id":"salt","label":"High sodium intake with salt sensitivity","suspectedBy":["sodium.high","lowrenin.volume","salt.aging"],"cards":["hypertension/06-physiology/01-pressure-natriuresis"]}
```
(`resistant.volume`: `{"id":"sodium","label":"Sodium retention on three drugs","suspectedBy":["resistant.sodium","sodium.high"],"cards":["hypertension/03-drugs-resistant/2015-PATHWAY-2","hypertension/03-drugs-resistant/2018-PATHWAY-2-mechanisms"]}`)

Then, in all three:
```json
{"id":"pa","label":"Primary aldosteronism","overlay":"pa","recordedBy":["pa.screen"],"src":"V",
 "reach":{"from":["sdh.endocrine","resistant.endocrine"],"tier":"obligate","grade":"E",
  "because":"Aldosterone holds sodium at the collecting duct. Six weeks after spironolactone was stopped in ten adenoma patients the sodium space was still expanded in every one, and extracellular water runs a few percent above essential hypertension. The load is extracellular sodium and not plasma volume, which escape returns toward normal."},
 "cards":["hypertension/04-primary-aldosteronism/physiology","hypertension/03-drugs-resistant/2018-PATHWAY-2-mechanisms"]}
```

**1b. `sdh.vascular`**, appended to its causes:
```json
{"id":"pa","label":"Primary aldosteronism","overlay":"pa","recordedBy":["pa.screen"],"src":"V",
 "reach":{"from":["sdh.endocrine","resistant.endocrine"],"tier":"conditional","grade":"E",
  "because":"Established aldosteronism is carried by resistance as often as by flow: in ten adenoma patients the older five held the pressure with output back at baseline and resistance up by a third, and resistance arteries are remodeled and more fibrotic than in essential hypertension at the same pressure."},
 "cards":["hypertension/04-primary-aldosteronism/physiology"]}
```

**1c. `ish.vascular` and `resistant.vascular`**, appended:
```json
{"id":"pa","label":"Primary aldosteronism","overlay":"pa","recordedBy":["pa.screen"],"src":"V",
 "reach":{"from":["sdh.endocrine","resistant.endocrine"],"tier":"conditional","grade":"C",
  "because":"Aortic pulse wave velocity is higher than in essential hypertension across twelve case-control studies and falls after adrenalectomy. It is taught as contested because the fall tracks the fall in pressure, and in the largest haemodynamic comparison the velocity matched untreated essential hypertension at the same pressure."},
 "cards":["hypertension/04-primary-aldosteronism/physiology","hypertension/06-physiology/06-vessels-and-stiffness"]}
```

**1d. Mosaic causes.**
- `caliber.causes`: `{"label":"Primary aldosteronism","grade":"E","src":"V","overlay":"pa","recordedBy":["pa.screen"],"cards":["hypertension/04-primary-aldosteronism/physiology"]}`
- `elasticity.causes`: the same entry with `"grade":"C"`.

**1e. The heart is asked for, not assumed** (lands today):
```json
{"id":"pa.heart.ask","about":["pa"],
 "when":{"all":[{"f":"renin","eq":"suppressed"},{"f":"aldo","eq":"10 or more"},{"f":"lvh","eq":"not imaged"}]},
 "shift":[],
 "alert":"Image the heart. Against essential hypertension matched for pressure, aldosteronism carried hypertrophy at an odds ratio of 2.29 and atrial fibrillation at 3.52 across 31 studies, so the echocardiogram is part of this work-up and no damage is recorded until it is read.",
 "grade":"E","station":6,
 "because":"Aldosterone damages the heart beyond what the pressure explains, and recording the hormone records nothing about the ventricle. An unimaged heart is not a normal one, so the engine asks and moves no bed.",
 "cards":["hypertension/04-primary-aldosteronism/2018-MONTICONE-META","hypertension/09-end-organ-damage/2018-aldosterone-GLS"]}
```
Both figures are in the Monticone card as written (LVH 2.29, 1.65 to 3.17; AF 3.52, 2.06 to 5.99).

**1f. Card.** `evidence/hypertension/04-primary-aldosteronism/physiology.md`, new section 6, "Where the physiology reaches on the map":

> - **Sodium space.** Ten patients with an aldosterone-producing adenoma, studied weekly for six weeks after spironolactone was stopped: arterial pressure 129/91 on treatment, 177/114 at six weeks, 136/94 two months after surgery. At week 2 mean pressure was up 20 plus or minus 3 percent, cardiac output 22 plus or minus 5, stroke volume 30 plus or minus 6, blood volume 11 plus or minus 2 and sodium space 29 plus or minus 4 percent. From week 2 to 6 five patients aged 33 to 49 held the pressure by output (34 plus or minus 7 percent above baseline at week 6), and five aged 50 to 60 returned output, stroke volume and blood volume to baseline with total peripheral resistance 36 plus or minus 13 percent above control. Sodium space stayed expanded in both groups, and surgery lowered output in the first group and resistance in the second [V, abstract; Wenting GJ et al., Clin Exp Hypertens A 1982;4:1727-1748. PMID 6754151. DOI 10.3109/10641968209061637]. Ten patients, so the age split describes a series and is no threshold. The authors read the rise in resistance as not a direct consequence of the rise in flow.
> - **Against essential hypertension.** Whole-body impedance cardiography and radial pulse wave analysis, 130 per group (medicated aldosteronism, medicated and never-medicated essential hypertension, normotensive controls): extracellular water about 4 percent higher in aldosteronism than in every other group (P below 0.05), cardiac output about 8 percent higher than in medicated essential hypertension (P = 0.012), systemic vascular resistance and augmentation index raised alike in aldosteronism and both essential groups, and pulse wave velocity higher in aldosteronism and never-medicated essential hypertension than in medicated essential hypertension and controls [V, abstract; Choudhary MK et al., J Intern Med 2021;289:29-41. PMID 32463949. DOI 10.1111/joim.13115]. In 28 patients against 510 normotensive and never-treated subjects, extracellular water was 6.0 percent in excess (P = .003) [V, abstract; Taurio J et al., Blood Press 2023;32:2170869. PMID 36708156. DOI 10.1080/08037051.2023.2170869].
> - **Plasma volume is not the load.** In 80 patients, 70 with an adenoma, refractory hypertension, a hyperkinetic circulation and hypovolemia were frequent [V, abstract; Bravo EL et al., Am J Med 1983;74:641-651. PMID 6340491. DOI 10.1016/0002-9343(83)91022-7]. Read with Wenting: the sodium space stays expanded while blood volume can return to normal.
> - **Resistance arteries.** Gluteal subcutaneous arteries on a myograph, 13 with aldosteronism, 7 with essential hypertension at similar clinic pressure, 10 normotensive: media to lumen ratio raised in both hypertensive groups; total collagen 8.17 plus or minus 1.38 percent against 6.84 plus or minus 1.15 and type III collagen 6.06 plus or minus 0.74 against 5.25 plus or minus 0.80 percent, aldosteronism against essential (P below 0.05), with controls at 3.23 and 1.60 percent [V, abstract; Rizzoni D et al., J Clin Endocrinol Metab 2006;91:2638-2642. PMID 16608890. DOI 10.1210/jc.2006-0101]. An earlier series of 70 (11 pheochromocytoma, 13 aldosteronism, 17 renovascular, 16 essential, 13 normotensive) found a marked rise in media to lumen ratio in aldosteronism and renovascular hypertension, vascular growth in the renovascular group (remodeling index 70 percent, growth index 53 percent), and change in pheochromocytoma similar to essential hypertension [V, abstract; Rizzoni D et al., Hypertension 1996;28:785-790. PMID 8901824. DOI 10.1161/01.hyp.28.5.785].
> - **The aorta, contested.** Twelve case-control studies, 445 cases and 472 controls: aortic pulse wave velocity 1.39 m/s higher than in essential hypertension (95 percent CI 0.90 to 1.87; 272 cases, 240 controls), carotid intima-media thickness 0.12 mm higher (0.09 to 0.16), augmentation index no different [V, abstract; Ambrosino P et al., Int J Cardiol 2016;208:46-55. PMID 26826789. DOI 10.1016/j.ijcard.2016.01.200]. After adrenalectomy in 15, office pressure fell from 167/96 to 136/80 and velocity from 9.5 plus or minus 2.7 to 7.6 plus or minus 2 m/s (P = 0.001); in 14 on spironolactone neither pressure (165/91 to 151/88) nor velocity (9.3 to 8.8 m/s) changed significantly [V, abstract; Strauch B et al., Am J Hypertens 2008;21:1086-1092. PMID 18654122. DOI 10.1038/ajh.2008.243]. In 102 adenoma patients the fall in velocity at six months was associated with the fall in diastolic pressure and with baseline velocity [V, abstract; Liao CW et al., Sci Rep 2016;6:20862. PMID 26883298. DOI 10.1038/srep20862]. After propensity matching on age, sex and pressure, 149 treated by adrenalectomy against 54 on an MRA: change in velocity minus 53 plus or minus 113 against minus 10 plus or minus 140 cm/s (P = 0.028), with the change in diastolic pressure an independent correlate [V, abstract; Chen UL et al., J Hypertens 2024;42:538-545. PMID 38088428. DOI 10.1097/HJH.0000000000003631]. Taken with Choudhary, the stiffness is real and its independence from the pressure it is measured under is not shown. Grade C.
> - **Salt.** Forty-one patients on a stable regimen including an MRA, twelve weeks of salt restriction, uncontrolled: intake 9.1 to 5.2 g a day, pressure 130/84 to 121/81 mm Hg, weight down 1.4 kg [V, abstract; Schneider H et al., J Intern Med 2023;294:47-57. PMID 36945842. DOI 10.1111/joim.13618]. No control arm.
> Read by the panel's mechanisms seat, 17 Dec 2026.

And one line in `evidence/hypertension/03-drugs-resistant/2018-PATHWAY-2-mechanisms.md`, which records the full text as unopened: "Full text opened 17 Dec 2026 (PMC5966620): haemodynamic substudy n 226; spironolactone lowered thoracic fluid index by about 6.8 percent (95 percent CI 4.0 to 8.8), a change of minus 1.0 per kilohm per m2 (minus 1.3 to minus 0.6; p below 0.0001); doxazosin raised it by 0.57 against placebo (0.26 to 0.89; p = 0.00035). A correction to the article is published (Lancet Diabetes Endocrinol 2018;6(8):e16), and it was not read."

### 2. Obstructive sleep apnea

**2a. Split the input in place** (lands today; no new row). Finding `osa` becomes a choice: `"not assessed"`, `"suspected"`, `"confirmed on a sleep study"`.
- `osa`: `"when":{"f":"osa","eq":"confirmed on a sleep study"}`, shifts unchanged.
- `complaint.snoring`: `"when":{"f":"osa","in":["suspected","confirmed on a sleep study"]}`.
- New `osa.suspected`: `"when":{"f":"osa","eq":"suspected"}`, `"shift":[]`, `"about":["osa"]`, grade E, alert "Suspected apnea is a reason for a sleep study and for an aldosterone and renin, and nothing on the map moves until the study is read.", cards as `osa`.
- `resistant.neuro` cause `osa` and the Neural mosaic cause: `"recordedBy":["osa"],"suspectedBy":["osa.suspected"]`. The viscosity cause keeps `"suspectedBy":["osa"]`.
- The Sleep apnea topic and any preset set `osa` to the confirmed option; the schema refuses a stale value at load.

**2b. The recording rule for the combined reach**, carrying the cohort's own numbers:
```json
{"id":"osa.under60","about":["osa"],
 "when":{"all":[{"f":"osa","eq":"confirmed on a sleep study"},{"f":"age","op":"<","v":60},{"f":"sbp","op":">=","v":140},{"f":"dbp","op":">=","v":90}]},
 "shift":[],"cutoffs":"V","grade":"E","station":6,
 "alert":"Under 60, an apnea-hypopnea index of 15 or more went with over twice the odds of a combined pressure of 140 over 90 or more. At 60 and over it did not, and isolated systolic hypertension showed no association at any age.",
 "because":"The three numbers are the Sleep Heart Health Study's own: the association was found under 60, for systolic and diastolic hypertension defined at 140 and 90, and nowhere else, so the reach is held to that patient.",
 "cards":["hypertension/05-secondary-other/topic-obstructive-sleep-apnea"]}
```

**2c. `sdh.neuro`**, appended to its causes:
```json
{"id":"osa","label":"Obstructive sleep apnea","overlay":"osa","recordedBy":["osa.under60"],"src":"V",
 "reach":{"from":["resistant.neuro"],"tier":"conditional","grade":"E",
  "because":"Daytime sympathetic traffic is raised in apnea and falls over months of CPAP, and under 60 the hypertension that travels with apnea is the combined kind. CPAP moves the pressure by a few mm Hg, so the cell is lent a little and no more."},
 "cards":["hypertension/05-secondary-other/topic-obstructive-sleep-apnea","hypertension/06-physiology/07-autonomic-and-airflow"]}
```

**2d. `idh.vascular`** (single entity today):
```json
[{"id":"resistance","label":"Raised resistance with a compliant aorta","suspectedBy":["resistance.idh"],"cards":["hypertension/07-matrix-audit/cell-audit"]},
 {"id":"osa","label":"Obstructive sleep apnea","overlay":"osa","recordedBy":["osa"],"src":"V",
  "reach":{"from":["resistant.neuro"],"tier":"conditional","grade":"P",
   "because":"In newly diagnosed apnea the diastolic pressure is the first to rise, which is what sympathetic constriction of resistance vessels produces. Both series are cross-sectional."},
  "cards":["hypertension/05-secondary-other/topic-obstructive-sleep-apnea"]}]
```

**2e. Card.** `evidence/hypertension/05-secondary-other/topic-obstructive-sleep-apnea.md`, new section "Which pressure pattern":

> - Sleep Heart Health Study, cross-sectional, 6120 participants, 2477 aged 40 to 59: with adjustment, isolated systolic hypertension (140 or more and below 90) was not associated with sleep-disordered breathing in either age group; under 60 the odds of systolic and diastolic hypertension (140 and 90 or more) were 2.38 (95 percent CI 1.30 to 4.38) at an apnea-hypopnea index of 15 to 29.9 and 2.24 (1.10 to 4.54) at 30 or more; at 60 and over no adjusted association was found [V, abstract; Haas DC et al., Circulation 2005;111:614-621. PMID 15699282. DOI 10.1161/01.CIR.0000154540.62381.CF].
> - Diastolic first: 121 young adults newly diagnosed at a periodic examination against 229 screened negative had a diastolic pressure 4 mm Hg higher with no rise in systolic and a body mass index 3 kg/m2 higher [V, abstract; Sharabi Y et al., Am J Hypertens 2003;16:236-239. PMID 12620704. DOI 10.1016/s0895-7061(02)03250-8]. In 59 newly diagnosed patients not known to be hypertensive (age 48 plus or minus 12), 42 percent were hypertensive in the clinic, 58 percent by day and 76 percent by night on ambulatory monitoring; diastolic and combined hypertension were the prominent types, and the respiratory disturbance index was 50.9 plus or minus 26.5 per hour in isolated diastolic hypertension against 36.0 plus or minus 12.3 in normotensives (P = 0.02) [V, abstract; Baguet JP et al., J Hypertens 2005;23:521-527. PMID 15716692. DOI 10.1097/01.hjh.0000160207.58781.4e].
> - CPAP and nerve traffic: 11 normotensive patients treated and 9 untreated, followed for a year; traffic fell at 6 months and at 1 year on CPAP (P = 0.02 for both) and did not change untreated, with pressure and heart rate unchanged in both [V, abstract; Narkiewicz K et al., Circulation 1999;100:2332-2335. PMID 10587337. DOI 10.1161/01.cir.100.23.2332].
> - CPAP and aldosterone, two randomized trials in resistant hypertension: 102 randomized, 78 completed; in true resistant hypertension plasma aldosterone 25 plus or minus 8.7 against 22.7 plus or minus 9 ng/dL (P below 0.182), and a significant fall only in white-coat resistance (26.1 to 18.9 ng/dL) [V, abstract; Lloberes P et al., J Hypertens 2014;32:1650-1657. PMID 24879492. DOI 10.1097/HJH.0000000000000238]; 117 randomized, 24-hour urinary aldosterone minus 2.5 micrograms (95 percent CI minus 5.3 to 0.3; P = 0.07) by intention to treat and minus 3.3 (minus 6.1 to minus 0.4; P = 0.027) per protocol in 45 with optimal adherence [V, abstract; de Souza F et al., J Hypertens 2017;35:837-844. PMID 28129246. DOI 10.1097/HJH.0000000000001254]. Apnea is an indication to screen for aldosteronism and is not evidence of it.
> Read by the panel's mechanisms seat, 17 Dec 2026.

### 3. Chronic kidney disease

**3a. Retire the shifts the reach replaces.** In `ckd`, remove `{"node":"sdh.volume","delta":1.5}` and `{"node":"ish.volume","delta":1.5}`. Delete the rule `ckd.volume` (referenced nowhere but its own declaration). Run `tests/hypertension.test.ts`: the assertions near lines 596, 775 and 1035 read these cells and should hold with the cells lit as reached; where one asks for a rank, the rank is now below the renal cell by ruling.

**3b. `sdh.volume`, `ish.volume`, `resistant.volume`**, appended after BUILD 1a:
```json
{"id":"ckd","label":"Chronic kidney disease","overlay":"ckd","recordedBy":["ckd"],"src":"V",
 "reach":{"from":["sdh.renal","ish.renal","idh.renal","resistant.renal"],"tier":"obligate","grade":"E",
  "because":"Fewer nephrons excrete a sodium load only at a higher pressure. In a randomized crossover in stage 3 to 4 disease, salt restriction lowered ambulatory pressure and extracellular volume together, and a thiazide-like diuretic still lowers pressure in stage 4."},
 "cards":["hypertension/05-secondary-other/topic-renal-parenchymal-disease","hypertension/03-drugs-resistant/2021-CLICK","hypertension/06-physiology/01-pressure-natriuresis"]}
```

**3c. `sdh.neuro`** and **`resistant.vascular`**, appended:
```json
{"id":"ckd","label":"Chronic kidney disease","overlay":"ckd","recordedBy":["ckd"],"src":"V",
 "reach":{"from":["sdh.renal","resistant.renal"],"tier":"conditional","grade":"E",
  "because":"Nerve traffic is raised in kidney disease at the same extracellular volume, rises as the eGFR falls, and is unchanged by losing a healthy kidney, so it is the diseased kidney and not the nephron count that drives it. Its share of the pressure has not been measured."},
 "cards":["hypertension/05-secondary-other/topic-renal-parenchymal-disease","hypertension/06-physiology/07-autonomic-and-airflow"]}
```
```json
{"id":"ckd","label":"Chronic kidney disease","overlay":"ckd","recordedBy":["ckd"],"src":"V",
 "reach":{"from":["resistant.renal"],"tier":"conditional","grade":"P",
  "because":"A lower eGFR went with a stiffer aorta independently of pressure, age and glucose in a cross-sectional cohort of 2,564. The direction is not shown."},
 "cards":["hypertension/06-physiology/06-vessels-and-stiffness"]}
```

**3d. Mosaic.** `elasticity.causes`, the CKD entry: add `"hypertension/06-physiology/06-vessels-and-stiffness"` to its cards.

**3e. Card.** `evidence/hypertension/05-secondary-other/topic-renal-parenchymal-disease.md`, new section "Mechanisms beyond the renal cell":

> - Salt: double-blind placebo-controlled randomized crossover, 20 adults with hypertensive stage 3 to 4 CKD, low against high sodium intake: ambulatory pressure lower by 10/4 mm Hg (95 percent CI 5 to 15 over 1 to 6), with significant falls in extracellular fluid volume, albuminuria and proteinuria [V, abstract; McMahon EJ et al., J Am Soc Nephrol 2013;24:2096-2103. PMID 24204003. DOI 10.1681/ASN.2013030285].
> - Nerve traffic: 57 patients with renal disease, creatinine clearance 10 to 114 mL/min per 1.73 m2, antihypertensives stopped and diuretics allowed: mean pressure 115 plus or minus 12 against 88 plus or minus 11 mm Hg and traffic 31 plus or minus 15 against 18 plus or minus 10 bursts per minute in matched controls (P below 0.01), extracellular volume no different; in 7 patients traffic fell from 34 plus or minus 18 to 19 plus or minus 18 after diuretics were stopped; in 7 kidney donors creatinine clearance fell 25 percent and traffic was identical before and after [V, abstract; Klein IH et al., J Am Soc Nephrol 2003;14:3239-3244. PMID 14638922. DOI 10.1097/01.asn.0000098687.01005.a5]. In 42 hypertensive patients with a mean eGFR of 40.7 against 31 with preserved function, traffic was 60.0 plus or minus 2.1 against 45.7 plus or minus 2.0 bursts per 100 heartbeats (P below 0.001), rising across quartiles of eGFR (41.0, 51.9, 59.8, 61.9) and correlating inversely with eGFR (r minus 0.59, P below 0.0001) [V, abstract; Grassi G et al., Hypertension 2011;57:846-851. PMID 21300663. DOI 10.1161/HYPERTENSIONAHA.110.164780].
> Read by the panel's mechanisms seat, 17 Dec 2026.

### 4. Obesity

**4a. `sdh.volume`** (obligate, E), **`resistant.volume`** (conditional, P), appended:
```json
{"id":"obesity","label":"Obesity","recordedBy":["obesity"],"src":"V",
 "reach":{"from":["sdh.metabolic","idh.metabolic","resistant.metabolic"],"tier":"obligate","grade":"E",
  "because":"Obesity expands blood volume and output and makes the pressure salt-sensitive, and weight loss removed the salt sensitivity in the adolescents who lost weight. Resistance is lower than in a lean patient at the same pressure, so this is a volume state and not a resistance one."},
 "cards":["hypertension/06-physiology/07-autonomic-and-airflow","hypertension/06-physiology/01-pressure-natriuresis"]}
```
For `resistant.volume` the same entry with `"tier":"conditional","grade":"P"` and the reason ending "No study of obese resistant patients was read, so in this row it is an inference."

**4b. `sdh.neuro`**, appended:
```json
{"id":"obesity","label":"Obesity","recordedBy":["obesity"],"src":"V",
 "reach":{"from":["sdh.metabolic","idh.metabolic","resistant.metabolic"],"tier":"conditional","grade":"E",
  "because":"Muscle sympathetic nerve traffic is more than doubled in obesity with normal plasma norepinephrine, and a hypocaloric diet lowers it."},
 "cards":["hypertension/06-physiology/07-autonomic-and-airflow"]}
```

**4c. Card.** `evidence/hypertension/06-physiology/07-autonomic-and-airflow.md`, section 5, after the paragraph on salt sensitivity:

> **Flow, not resistance.** Twenty-eight obese patients, half normotensive and half with established hypertension, matched for mean arterial pressure with 28 lean subjects: the obese had higher cardiac output and stroke volume (P below 0.001), central blood volume (P below 0.02) and plasma and total blood volume (P below 0.01), and lower total peripheral resistance (P below 0.001); lean hypertensives had normal output with raised total peripheral and renal vascular resistance and a contracted intravascular volume [V, abstract; Messerli FH et al., Am J Med 1983;74:808-812. PMID 6340494. DOI 10.1016/0002-9343(83)91071-9]. This is why obesity reaches the volume and neurogenic cells on the map and is refused the resistance cell.

### 5. Hypercortisolism

**5a. `sdh.vascular`**, appended:
```json
{"id":"steroid","label":"Glucocorticoid, prescribed","recordedBy":["drug.glucocorticoid"],"src":"V",
 "reach":{"from":["sdh.endocrine","resistant.endocrine"],"tier":"conditional","grade":"E",
  "because":"A pure glucocorticoid raised mean pressure in healthy men with no rise in output or weight, by raising the response of resistance vessels to norepinephrine and angiotensin II. That is reactivity and not volume, which is why an MRA does not prevent it."},
 "cards":["hypertension/05-secondary-other/topic-hypercortisolism"]}
```

**5b. Mosaic.** `reactivity.causes`: `{"label":"Glucocorticoid excess, endogenous or prescribed","grade":"E","src":"V","recordedBy":["drug.glucocorticoid"],"suspectedBy":["cortisol.screen","adrenal.mass"],"cards":["hypertension/05-secondary-other/topic-hypercortisolism"]}`. The Volume entry for glucocorticoids stays at C.

**5c. Card.** `evidence/hypertension/05-secondary-other/topic-hypercortisolism.md`, section 2, replacing the two [S] mechanism lines' standing as the only source:

> - Human experiment: 12 normal men, 7 days of fludrocortisone 0.3 mg (n 6) or dexamethasone 3 mg (n 6). Dexamethasone raised mean arterial pressure from 82 plus or minus 3 to 91 plus or minus 3 mm Hg (P below 0.001) with cardiac output 5.1 to 5.2 L/min and no weight gain, and raised cold pressor responsiveness (8.6 to 17.1 R units, P below 0.05) and the forearm vascular response to intra-arterial norepinephrine and angiotensin II (both P below 0.01). Fludrocortisone raised mean pressure from 82 to 91 with weight 69.3 to 71.1 kg, output 5.0 to 6.0 L/min and total peripheral resistance 22.0 to 20.1 mm Hg/L per minute [V, abstract, truncated by PubMed at 250 words; Pirpiris M et al., Hypertension 1992;19:567-574. PMID 1592452. DOI 10.1161/01.hyp.19.6.567].
> - Reviews by the same group, not primary: cortisol 200 mg a day raises cardiac output, plasma and extracellular volume and exchangeable sodium, yet the pressure rise is modulated by and not dependent on sodium, the rise in output is not essential to it, and norepinephrine spillover and reflex studies show no rise in sympathetic activity [S, abstract; Whitworth JA et al., J Hum Hypertens 1995;9:395-399. PMID 7473517]; synthetic steroids raise pressure with no increase in plasma volume and no urinary sodium retention [S, abstract; Whitworth JA et al., Kidney Int Suppl 1992;37:S34-37. PMID 1321309]. So cortisol is a reactivity state on the map, and its volume entry on the mosaic stays contested.
> Read by the panel's mechanisms seat, 17 Dec 2026.

### 6 and 7. PPGL and renovascular disease: cards and ledger only

No cell entry and no mosaic entry. Card lines:

`evidence/hypertension/05-secondary-other/topic-pheochromocytoma-paraganglioma.md`, new section "Hemodynamics":
> - Volume: total blood, red cell and plasma volume in 15 patients before and during phenoxybenzamine, 17 healthy men as controls: untreated male patients did not differ from controls; phenoxybenzamine (145.6 plus or minus 45.2 mg a day for 14.3 plus or minus 5.7 days) raised total blood volume 9.4 percent and plasma volume 14.5 percent [V, abstract; Stenström G, Kutti J, Acta Med Scand 1985;218:381-387. PMID 4083080. DOI 10.1111/j.0954-6820.1985.tb08862.x]. Profound hypovolemia is the exception.
> - Stiffness: 45 patients against 45 healthy controls, pulse wave velocity 7.2 plus or minus 1.4 against 5.8 plus or minus 0.5 m/s (P below 0.001), still different after adjustment for pressure; in 27 restudied a year after tumor removal, 7.0 plus or minus 1.2 to 6.0 plus or minus 1.1 m/s (P below 0.001); fasting glucose 6.0 plus or minus 1.7 before and 4.7 plus or minus 0.6 mmol/L after [V, full text; Petrák O et al., Hypertens Res 2010;33:454-459. PMID 20186147. DOI 10.1038/hr.2010.12]. The comparison is with healthy people and not with essential hypertension, so it carries no stiffness cell.
> - Resistance arteries: structural change in 11 patients similar to essential hypertension [V, abstract; PMID 8901824].

`evidence/hypertension/05-secondary-other/topic-atherosclerotic-renal-artery-stenosis.md`, one line:
> - Flash pulmonary edema: 11 patients with atheromatous renovascular hypertension and repeated pulmonary edema, 7 with bilateral stenosis, 2 with stenosis to a solitary kidney and 2 unilateral; revascularization (angioplasty in 8, surgery in 3) virtually eliminated it. In a second series of 55 consecutive azotemic patients it occurred in 13 (23 percent), predicted by coronary disease and by bilateral stenosis and not by pressure or renal function [V, abstract; Pickering TG et al., Lancet 1988;2:551-552. PMID 2900930. DOI 10.1016/s0140-6736(88)92668-2].

Ledger rows: "PPGL footprint: `sdh.vascular`, P; waits on a metanephrine result input." "Renovascular footprint: `sdh.neuro`, E, and `sdh.vascular`, P; waits on an imaging result input; a chronic volume cell also needs laterality." "Endogenous cortisol footprint: `sdh.vascular`, E; waits on a dexamethasone test result input."

### 8. Thyroid

**8a. The filing** (lands today). In `thyroid.hypo` add `{"node":"sdh.endocrine","delta":2}`. In `sdh.endocrine` causes add `{"id":"hypothyroid","label":"Hypothyroidism","recordedBy":["thyroid.hypo"],"src":"V","cards":["hypertension/05-secondary-other/topic-thyroid-parathyroid"]}`. Effect, checked on the scratch copy: at 150 over 100 with overt hypothyroidism the combined endocrine cell leads in its own row and the diastolic cell is no longer carried off its row.

**8b. `sdh.vascular`**, appended:
```json
{"id":"hypothyroid","label":"Hypothyroidism","recordedBy":["thyroid.hypo"],"src":"S",
 "reach":{"from":["sdh.endocrine","idh.endocrine"],"tier":"conditional","grade":"P",
  "because":"Hypothyroidism raises systemic vascular resistance, and thyroxine alone normalized the pressure in half of thirty untreated hypertensive hypothyroid patients. The resistance itself is secondary-sourced in this base."},
 "cards":["hypertension/05-secondary-other/topic-thyroid-parathyroid"]}
```

**8c. Mosaic.** `caliber.causes`: `{"label":"Hypothyroidism","grade":"P","recordedBy":["thyroid.hypo"],"cards":["hypertension/05-secondary-other/topic-thyroid-parathyroid"]}`.

**8d. Card.** `evidence/hypertension/05-secondary-other/topic-thyroid-parathyroid.md`, section 2:
> - Thirty patients never treated for hypertension or hypothyroidism: on levothyroxine 15 normalized (118/83 plus or minus 8/3 mm Hg) and 15 changed little (151/105 plus or minus 9/9), the second group normalizing on felodipine. An echo-derived aortic stiffness index was higher in the group that stayed hypertensive before and after treatment (24.0 plus or minus 4.1 against 13.7 plus or minus 3.2, and 22.3 plus or minus 4.2 against 11.1 plus or minus 2.9), and the percent change in systolic pressure correlated with the percent change in the index (r 0.65, P below .001) [V, abstract; Dernellis J, Panaretou M, Am Heart J 2002;143:718-724. PMID 11923811. DOI 10.1067/mhj.2002.120766]. An index computed from pressure and diameter moves with the pressure, so this does not show a stiff aorta as a mechanism.
> - Twelve untreated hypothyroid patients against 12 matched controls with similar brachial and aortic pressures: augmentation index 32.0 plus or minus 3.4 against 17.0 plus or minus 2.4 percent (P below 0.0005), reversed after six months of thyroxine [V, abstract; Obuobie K et al., J Clin Endocrinol Metab 2002;87:4662-4666. PMID 12364455. DOI 10.1210/jc.2002-020493]. Augmentation index is not a measure of stiffness (see 06-vessels-and-stiffness).

### 9. Coarctation

No change to the three cells. Debt with a build spec, for the diagnosis seat, which holds the input count: `arm_leg` gains the option `"repaired coarctation, no gradient"`; a rule `coarctation.repaired` on it shifts the overlay by 3, `ish.vascular` by 1.5 and `resistant.vascular` by 1, each with `"cause":"coarctation"`, and the two systolic cause entries take it as `recordedBy`. Card line for `topic-coarctation.md`, section 1:
> - After repair: in 6 children with arm systolic hypertension (143.8 plus or minus 2.9 mm Hg) against 7 controls, the baroreflex curve was reset about a higher mean pressure (108.8 plus or minus 6.6 against 90.3 plus or minus 8.6 mm Hg), with a lower slope (7.9 plus or minus 3.7 against 17.4 plus or minus 3.6 ms/mm Hg) and a smaller R-R range [V, abstract; Beekman RH et al., Am J Cardiol 1983;52:112-117. PMID 6858899. DOI 10.1016/0002-9149(83)90080-2]. Renin, aldosterone, epinephrine and norepinephrine responses to standing and exercise were comparable in 24 normal children, 16 normotensive and 8 hypertensive after repair, and 7 with essential hypertension [V, abstract; Simsolo R et al., Am Heart J 1988;115:1268-1273. PMID 3287872. DOI 10.1016/0002-8703(88)90020-8]. The persistent hypertension is the wall and the reflex, not renin.

### 10. Diabetes

**10a. `sdh.volume`**, appended:
```json
{"id":"diabetes","label":"Diabetes","recordedBy":["diabetes"],"src":"V",
 "reach":{"from":["sdh.metabolic","ish.metabolic","resistant.metabolic"],"tier":"conditional","grade":"P",
  "because":"Diabetes retains sodium: eight of twelve hypertensive patients with type 2 diabetes were salt-sensitive in a balance study and retained more sodium on a high intake. Exchangeable sodium is raised while circulating volume is normal or low, so this is a sodium state more than a volume one."},
 "cards":["hypertension/07-matrix-audit/cell-audit"]}
```

**10b. `ish.neuro`** (single entity today) and the rule that marks the culprit:
```json
[{"id":"primary","label":"Primary autonomic failure","suspectedBy":["supine.oh"],"cards":["hypertension/07-matrix-audit/cell-audit"]},
 {"id":"diabetic","label":"Diabetic autonomic neuropathy","suspectedBy":["supine.oh.diabetes"],"src":"V","cards":["hypertension/07-matrix-audit/cell-audit"]}]
```
```json
{"id":"supine.oh.diabetes",
 "when":{"all":[{"f":"supine_oh","is":true},{"f":"diabetes","is":true}]},
 "shift":[],"grade":"P","station":5,
 "alert":"Diabetes with supine hypertension and orthostatic hypotension: think of diabetic autonomic neuropathy before a primary autonomic failure. Among 200 older hypertensive type 2 diabetics, orthostatic hypotension was found in 79.4 percent of reverse dippers against 9.3 percent of dippers.",
 "because":"The cohort tied orthostatic hypotension to a reversed night pattern in diabetes and did not measure supine pressure, so naming the neuropathy here is an inference and lends the cell nothing.",
 "cards":["hypertension/07-matrix-audit/cell-audit"]}
```
This entry has no `reach`: the cell is lit by its own finding and diabetes only names a culprit in it.

**10c. Mosaic.** `volume.causes`: `{"label":"Diabetes","grade":"P","src":"V","recordedBy":["diabetes"],"cards":["hypertension/07-matrix-audit/cell-audit"]}`.

**10d. Card.** `evidence/hypertension/07-matrix-audit/cell-audit.md`, under the entry for Diabetes-related stiffness (line 134), a paragraph "Beyond stiffness":
> - Sodium: 19 patients with non-insulin-dependent diabetes (7 normotensive, 12 hypertensive) and 7 controls under metabolic balance, 6 days at 20 mEq and 6 days at 250 mEq sodium: 8 of 12 hypertensive diabetics were salt-sensitive on integrated 24-hour pressure and no normotensive diabetic or control was; diabetics retained more sodium on the high intake and had larger pressor responses to infused angiotensin II on both diets [V, abstract; Tuck M et al., Am J Med 1990;88:210-216. PMID 2309737. DOI 10.1016/0002-9343(90)90144-3]. A review of the same field puts exchangeable sodium 10 percent above normal on average in metabolically stable nonazotemic diabetes, with circulatory volume normal or low and systolic pressure tending to follow exchangeable sodium (r 0.47) [S, abstract; Weidmann P et al., Hypertension 1985;7(6 Pt 2):II33-42. PMID 3908320. DOI 10.1161/01.hyp.7.6_pt_2.ii33].
> - Autonomic neuropathy: 200 hypertensive type 2 diabetic outpatients aged 65 to 75 after a 2-week washout, 86 dippers, 80 non-dippers and 34 reverse dippers: orthostatic hypotension in 9.3, 30 and 79.4 percent [V, abstract; Costa A et al., Clin Auton Res 2016;26:433-439. PMID 27624333. DOI 10.1007/s10286-016-0381-7]. Supine pressure was not measured.

---

### What this leaves

- **Debts, each written as one.** Result inputs for a dexamethasone test, a metanephrine and renal artery imaging, without which three etiologies have no footprint. An input for a repaired coarctation. A search for a resistance mechanism in CKD, which was not made.
- **Read at abstract level only**, so tagged V at that level and no higher: every new source above except Petrák 2010 and Williams 2018. Pirpiris 1992 is a truncated abstract and its last sentences were not seen.
- **Not for the owner.** The one place the owner's own example was not taken at face value is stiffness in aldosteronism: it is built, as he named it, and graded C because the human series disagree about whether the aorta is stiffer than the pressure explains.

---

# Cardiorenal: chapters 101 and 49 (17 Dec 2026)

The renal and cardiorenal seat read the 32 plates against the cardiorenal pocket, ruled from evidence, and ruled on ledger rows P8, P9 and P22. Its report follows whole.

## Renal and cardiorenal seat: Braunwald 12e chapters 101 and 49, harvest and rulings

Panel seat: renal and cardiorenal. Date: 17 Dec 2026. For the fellows lecture of 12 May 2027. The repository was read and not changed. No plate was copied into it; the 32 crops sit in `/home/claude/braunwald/figs/media`, mapped by document order to `catalogue.json` (indices 8 to 24 and 212 to 226).

Every ruling below is decided. Three residual notes for the owner are at the end, each with the default already applied.

### How things were read

- The plates are caption-anchored page crops. Seven of the 32 show the caption and a sliver of the drawing and nothing more: Figures 101.3, 101.8, 101.12, 101.14 (caption only), 101.13 (lower third), 49.3 (left half) and 49.10 (lower panels). The crop filed as Figure 101.7 holds that figure's caption and the top two rows of the Figure 101.8 table. So nothing in this file is read off a drawing, and where a plate could not be seen that is said.
- The engine was run, not only read: `computeProfile` on the cardiorenal pocket from a probe outside the repository (`/home/claude/braunwald/scripts/probe`). Findings from it are marked "engine run".
- "Abstract" means the PubMed abstract and no more. "Full text" means the text was opened in PubMed Central. "S" means a secondary source, named. Bibliographic data and abstracts are from PubMed (National Library of Medicine); every article carries its DOI as a link.
- Existing cards are named by path under `/home/claude/ramani/evidence/cardiorenal/`.

### Sources opened for these rulings

| Tag | Source | PMID, DOI | Design, n | Level read |
|---|---|---|---|---|
| AHMAD18 | Ahmad 2018, Circulation 137:2016 | 29352071, [10.1161/CIRCULATIONAHA.117.030112](https://doi.org/10.1161/CIRCULATIONAHA.117.030112) | Biomarker analysis inside the ROSE-AHF trial, 283 | Abstract. Full text is in PMC6066176, not opened. A correction exists (PMID 29915102), not reviewed |
| METRA12 | Metra 2012, Circ Heart Fail 5:54 | 22167320, [10.1161/CIRCHEARTFAILURE.111.963413](https://doi.org/10.1161/CIRCHEARTFAILURE.111.963413) | Single-centre cohort, daily creatinine, 599 | Abstract |
| BRISCO16 | Brisco 2016, J Card Fail 22:753 | 27374839, [10.1016/j.cardfail.2016.06.423](https://doi.org/10.1016/j.cardfail.2016.06.423) | Post hoc analysis of the DOSE trial, 301 | Abstract |
| DAMMAN15 | Damman and Testani 2015, Eur Heart J 36:1437 (source of Figure 49.5) | 25838436, [10.1093/eurheartj/ehv010](https://doi.org/10.1093/eurheartj/ehv010) | Review | Abstract |
| KDIGO-AKI | Kellum and Lameire 2013, Crit Care 17:204, the KDIGO 2012 guideline summarised by its chairs | 23394211, [10.1186/cc11454](https://doi.org/10.1186/cc11454) | Guideline summary | Full text, PMC4057151: the definition and Table 1 |
| DAMMAN09 | Damman 2009, J Am Coll Cardiol 53:582 | 19215832, [10.1016/j.jacc.2008.08.080](https://doi.org/10.1016/j.jacc.2008.08.080) | Right heart catheterization cohort, 2557 | Abstract |
| DAMMAN07 | Damman 2007, Eur J Heart Fail 9:872 | 17586090, [10.1016/j.ejheart.2007.05.010](https://doi.org/10.1016/j.ejheart.2007.05.010) | Measured GFR and renal blood flow, 51 | Abstract |
| NOHRIA08 | Nohria 2008, J Am Coll Cardiol 51:1268 | 18371557, [10.1016/j.jacc.2007.08.072](https://doi.org/10.1016/j.jacc.2007.08.072) | ESCAPE database; catheter arm 194 | Abstract |
| ESCAPE05 | Binanay 2005, JAMA 294:1625 | 16204662, [10.1001/jama.294.13.1625](https://doi.org/10.1001/jama.294.13.1625) | Randomized trial, 433 | Abstract |
| NIJST17 | Nijst 2017, JACC Heart Fail 5:672 | 28711449, [10.1016/j.jchf.2017.05.006](https://doi.org/10.1016/j.jchf.2017.05.006) | Human volume-expansion experiment, 50 heart failure and 6 healthy | Abstract |
| MULLENS08 | Mullens 2008, J Card Fail 14:508 | 18672199, [10.1016/j.cardfail.2008.02.010](https://doi.org/10.1016/j.cardfail.2008.02.010) | Prospective series, 9 | Abstract |
| BRADLEY47 | Bradley and Bradley 1947, J Clin Invest 26:1010 | 16695476, [10.1172/JCI101867](https://doi.org/10.1172/JCI101867) | Human experiment | Not read: PubMed holds no abstract. Full text is in PMC439406. A lead, not a source |
| FIRTH88 | Firth 1988, Lancet 1:1033 | 2896877, [10.1016/s0140-6736(88)91851-x](https://doi.org/10.1016/s0140-6736(88)91851-x) | Experimental | Abstract, which does not name the preparation |
| FERGUSON90 | Ferguson 1990, J Am Coll Cardiol 16:1125 | 2229759, [10.1016/0735-1097(90)90544-y](https://doi.org/10.1016/0735-1097(90)90544-y) | Microneurography with invasive hemodynamics, 29 heart failure and 10 normal | Abstract |
| BENEDICT94 | Benedict 1994, J Am Coll Cardiol 23:1410 | 7909822, [10.1016/0735-1097(94)90385-9](https://doi.org/10.1016/0735-1097(94)90385-9) | SOLVD registry substudy, 859 | Abstract |
| FRANCIS90 | Francis 1990, Circulation 82:1724 | 2146040, [10.1161/01.cir.82.5.1724](https://doi.org/10.1161/01.cir.82.5.1724) | SOLVD substudy, 56 controls, 151 and 81 patients | Abstract |
| BAYLISS87 | Bayliss 1987, Br Heart J 57:17 | 3541995, [10.1136/hrt.57.1.17](https://doi.org/10.1136/hrt.57.1.17) | Before and after diuretics, 12 | Abstract |
| HENSEN91 | Hensen 1991, Am J Nephrol 11:441 | 1840232, [10.1159/000168356](https://doi.org/10.1159/000168356) | Sodium balance study, 6 | Abstract |
| MOTWANI92 | Motwani 1992, Circulation 86:439 | 1638713, [10.1161/01.cir.86.2.439](https://doi.org/10.1161/01.cir.86.2.439) | Randomized double-blind crossover, 10 | Abstract |
| ATHENA | Butler 2017, JAMA Cardiol 2:950 | 28700781, [10.1001/jamacardio.2017.2198](https://doi.org/10.1001/jamacardio.2017.2198) | Randomized trial, 360 | Abstract |
| RONCO08 | Ronco 2008, J Am Coll Cardiol 52:1527 | 19007588, [10.1016/j.jacc.2008.07.051](https://doi.org/10.1016/j.jacc.2008.07.051) | Classification paper | Abstract |
| AHA19 | Rangaswami 2019, Circulation 139:e840, AHA scientific statement | 30852913, [10.1161/CIR.0000000000000664](https://doi.org/10.1161/CIR.0000000000000664) | Scientific statement | Abstract, which holds no number |
| HFA19 | Mullens 2019, Eur J Heart Fail 21:137, HFA position on diuretics | 30600580, [10.1002/ejhf.1369](https://doi.org/10.1002/ejhf.1369) | Position statement | Abstract. Its thresholds reached only through S: Bilgeri 2024, J Clin Med 13:311, [10.3390/jcm13020311](https://doi.org/10.3390/jcm13020311), PMC10816514 |
| HFA20 | Mullens 2020, Eur J Heart Fail 22:584, HFA position on kidney function | 31908120, [10.1002/ejhf.1697](https://doi.org/10.1002/ejhf.1697) | Position statement | Abstract, which holds no number |
| MENON00 | Menon 2000, Am J Med 108:374 | 10759093, [10.1016/s0002-9343(00)00310-7](https://doi.org/10.1016/s0002-9343(00)00310-7) | SHOCK registry, 49, 943 and 76 | Abstract |
| OPTIME | Cuffe 2002, JAMA 287:1541 | 11911756, [10.1001/jama.287.12.1541](https://doi.org/10.1001/jama.287.12.1541) | Randomized trial, 951 | Abstract |
| ALARM | Mebazaa 2011, Intensive Care Med 37:290 (the data behind Figure 49.10) | 21086112, [10.1007/s00134-010-2073-4](https://doi.org/10.1007/s00134-010-2073-4) | Registry, propensity matched, 1007 pairs | Abstract |
| GALACTIC | Kozhuharov 2019, JAMA 322:2292 | 31846016, [10.1001/jama.2019.18598](https://doi.org/10.1001/jama.2019.18598) | Randomized trial, 788 | Abstract |
| ELISABETH | Freund 2020, JAMA 324:1948 | 33201202, [10.1001/jama.2020.19378](https://doi.org/10.1001/jama.2020.19378) | Stepped-wedge cluster trial, 503 | Abstract |
| ENACT | Dauw 2024, Circ Heart Fail 17:e011105 | 38179728, [10.1161/CIRCHEARTFAILURE.123.011105](https://doi.org/10.1161/CIRCHEARTFAILURE.123.011105) | Two-phase, not randomized, 401 | Abstract |
| EMPULSE | Voors 2022, Nat Med 28:568 | 35228754, [10.1038/s41591-021-01659-1](https://doi.org/10.1038/s41591-021-01659-1) | Randomized trial, 530 | Abstract |
| DICTATE | Cox 2024, J Am Coll Cardiol 83:1295 | 38569758, [10.1016/j.jacc.2024.02.009](https://doi.org/10.1016/j.jacc.2024.02.009) | Randomized open-label trial, 240 | Abstract |
| ADAMSON22 | Adamson 2022, Circulation 146:438 | 35442064, [10.1161/CIRCULATIONAHA.121.058910](https://doi.org/10.1161/CIRCULATIONAHA.121.058910) | Post hoc analysis of DAPA-HF | Abstract |
| EMPAKIDNEY | EMPA-KIDNEY 2023, N Engl J Med 388:117 | 36331190, [10.1056/NEJMoa2204233](https://doi.org/10.1056/NEJMoa2204233) | Randomized trial, 6609 | Abstract |
| BELDHUIS17 | Beldhuis 2017, Circ Heart Fail 10:e003588 | 28209765, [10.1161/CIRCHEARTFAILURE.116.003588](https://doi.org/10.1161/CIRCHEARTFAILURE.116.003588) | Meta-analysis, 8 trials, 28,961 | Abstract |
| KDIGO24 | KDIGO 2024 CKD guideline, Kidney Int 105(4S):S117 | 38490803, [10.1016/j.kint.2023.10.018](https://doi.org/10.1016/j.kint.2023.10.018) | Guideline | S: the official KDIGO summary of recommendations and practice points (kdigo.org PDF), read through an extraction tool. PubMed holds no abstract |
| CKDPC10 | CKD Prognosis Consortium 2010, Lancet 375:2073 (the paper Figure 101.3 cites) | 20483451, [10.1016/S0140-6736(10)60674-5](https://doi.org/10.1016/S0140-6736(10)60674-5) | Meta-analysis of general population cohorts | Abstract |
| CKDPC23 | CKD Prognosis Consortium 2023, JAMA 330:1266 | 37787795, [10.1001/jama.2023.17002](https://doi.org/10.1001/jama.2023.17002) | Individual-participant meta-analysis, 27,503,140 | Abstract. A correction dated 2026 exists (PMID 42646846), not reviewed |
| LEVEY11 | Levey 2011, Kidney Int 80:17 | 21150873, [10.1038/ki.2010.483](https://doi.org/10.1038/ki.2010.483) | KDIGO conference report, 45 cohorts, 1,555,332 | Abstract |
| JAMES11 | James 2011, Circulation 123:409 (source of Figure 101.4) | 21242477, [10.1161/CIRCULATIONAHA.110.970160](https://doi.org/10.1161/CIRCULATIONAHA.110.970160) | Retrospective cohort, 14,782 | Abstract |
| PRESERVE | Weisbord 2018, N Engl J Med 378:603 | 29130810, [10.1056/NEJMoa1710933](https://doi.org/10.1056/NEJMoa1710933) | Two-by-two factorial trial, 4993 analysed | Abstract |
| AMACING | Nijssen 2017, Lancet 389:1312 | 28233565, [10.1016/S0140-6736(17)30057-0](https://doi.org/10.1016/S0140-6736(17)30057-0) | Non-inferiority trial, 660 | Abstract |
| ACRNKF20 | Davenport 2020, Radiology 294:660 | 31961246, [10.1148/radiol.2019192094](https://doi.org/10.1148/radiol.2019192094) | Consensus statement | Abstract |
| ADHERE05 | Fonarow 2005, JAMA 293:572 | 15687312, [10.1001/jama.293.5.572](https://doi.org/10.1001/jama.293.5.572) | Registry, 33,046 derivation and 32,229 validation | Abstract |
| EVEREST | Konstam 2007, JAMA 297:1319 | 17384437, [10.1001/jama.297.12.1319](https://doi.org/10.1001/jama.297.12.1319) | Randomized trial, 4133 | Abstract |
| Plate sources, abstracts only | McCullough 2016 (Figure 101.7), 27659469, [10.1016/j.jacc.2016.05.099](https://doi.org/10.1016/j.jacc.2016.05.099); House 2019 (Figures 101.12, 101.14), 31053387, [10.1016/j.kint.2019.02.022](https://doi.org/10.1016/j.kint.2019.02.022); Herzog 2011 (Figure 101.13), 21750584, [10.1038/ki.2011.223](https://doi.org/10.1038/ki.2011.223); Butler 2015 (Figure 49.9), 26235192, [10.1002/ejhf.333](https://doi.org/10.1002/ejhf.333) | | Reviews and conference reports | Abstracts, none of which holds a number |
| Not read | 2022 AHA/ACC/HFSA guideline, 35363499, [10.1161/CIR.0000000000001063](https://doi.org/10.1161/CIR.0000000000001063) (abstract holds no recommendation); 2023 ESC focused update, 37622666, [10.1093/eurheartj/ehad195](https://doi.org/10.1093/eurheartj/ehad195) (no abstract); 2022 SCAI update, 35115207 (no abstract); HFA position on shock, 32469155, [10.1002/ejhf.1922](https://doi.org/10.1002/ejhf.1922) (abstract holds no number) | | | Anything this file says about them is marked U |

---

## PART 1. Harvest: 32 plates

"Has it" is judged against `pockets/cardiorenal/pocket.json` as it stands. Rank is teaching value for the 12 May lecture within its chapter, 1 highest; a plate with no absorption carries "none".

### Chapter 49, Diagnosis and Management of Acute Heart Failure (17)

| Plate | What it teaches | Pocket has it | Smallest absorption | Rank |
|---|---|---|---|---|
| Figure 49.5, renal function by clinical context (from Damman and Testani 2015) | The same fall in kidney function is true worsening when the patient is deteriorating and a false alarm when the patient is improving: pseudo-WRF and pseudo-AKI | Yes in substance: `dr-tub`, `r-hemoconcentration`, `pl-hemo`, `ch-creatinine`. It rests on one post hoc card | Three cohorts carded beside Testani 2010, an alert on `r-congested-rising`, one pearl, and the plate as a redraw row. Ruling 1 | 1 |
| Figure 49.8, management by congestion and perfusion (2016 ESC) | Wet or dry, warm or cold, with a systolic of 90 dividing the wet and cold patient | Yes: rows, `r-cold`, `r-shock`, Nohria card. The plate's vasodilator and inotrope boxes are not in the pocket | Nothing added to the map. The plate is why P9 matters: the pocket names shock without the systolic branch the plate draws. Ruling P9. Vasodilator boxes superseded, ruling 9 | 2 |
| Table 49.6, volume management | Loop dosing by severity, add-on thiazide, acetazolamide, ultrafiltration, dopamine | Mostly, and newer: DOSE, ADVOR, CLOROTIC, CARRESS-HF, ROSE-AHF, PUSH-AHF are carded | None from the plate. Four of its lines are superseded by cards already in the base. ENACT-HF is one card to add. Ruling 8 | 3 |
| Table 49.2, symptoms and signs | Signs sorted into volume overload and hypoperfusion; narrow and low proportional pulse pressure listed under hypoperfusion | Partly: JVP, edema, ascites, peripheries, proportional pulse pressure. Not: mental state, urine output | One input, urine output. Ruling 2 | 4 |
| Table 49.8, selected trials | VMAC, OPTIME-CHF, ESCAPE, VERITAS | No: `03-low-output-inotropes/` is an empty folder and ESCAPE is named as uncarded in the index | Two cards, OPTIME-CHF and ESCAPE, each already owed. Ruling 7 | 5 |
| Table 49.3, risk models | Urea nitrogen, creatinine and systolic pressure recur in every model | No BUN input and no risk model, by design | One pearl from ADHERE, no input. Ruling 10 | 6 |
| Figure 49.9, inpatient trajectories | Uncomplicated course, worsening, improvement then worsening, refractory | Rows are states of one admission; the run has no trajectory stop | None in the engine. A run stop could name the three paths over the map; no card needed, since the source is a review with no number | 7 |
| Figure 49.3, pathophysiology (left half visible) | Substrate, triggers, amplifying mechanisms (myocardial, renal), congestion feeding back | Yes: mosaic and overlays | None | none |
| Figure 49.6, initial stabilization (2016 ESC) | Shock and respiratory failure first, then the CHAMP causes | Shock is the pocket's first can't-miss item | None. Not this pocket's job; the acronym has moved on (U, verify) | none |
| Figure 49.7, classification | Substrate, time course, severity, triggers | Triggers: intake is `ov-nonadherence` | None | none |
| Figure 49.10, vasodilators by systolic pressure (lower panels visible) | In a matched registry, vasodilator plus diuretic went with lower in-hospital mortality at a low systolic | No | None. Observational, and two randomized trials since found no benefit. Ruling 9 | none |
| Table 49.7, vasoactive agents | Doses of vasodilators and inotropes | No drug doses in the pocket, by design | None. One dose on it is wrong by a factor of ten (see flags) | none |
| Table 49.4, discharge criteria (HFSA 2010) | Volume near optimal, oral regimen, follow-up in 7 to 10 days | Superseded in the pocket by STRONG-HF, `pl-window`, `ch-discharge` | None | none |
| Table 49.1, registry demographics | CKD in 8 to 30 percent of registry patients | No prevalence table in this pocket (ledger P26) | Not from the plate. If the pocket gets a prevalence table it is built from each registry's own report | none |
| Table 49.5, outcomes | In-hospital and post-discharge mortality by trial and registry | No | None. Not for this pocket | none |
| Figure 49.4, troponin in RELAX-AHF | Troponin is above the 99th percentile in most acute heart failure | No | None. Not for this pocket | none |
| Figure 49.11, TRUE-HF and RELAX-AHF-2 | Two large neutral vasodilator trials | No | None. Not for this pocket | none |

### Chapter 101, Interface Between Renal Disease and Cardiovascular Illness (15)

| Plate | What it teaches | Pocket has it | Smallest absorption | Rank |
|---|---|---|---|---|
| Figure 101.8, KDIGO stages of acute kidney injury (table seen in the 101.7 crop, first two rows) | Stage by creatinine multiple or a rise of 0.3 mg/dL, and by urine output | Partly: every creatinine rule sits at 0.3 mg/dL, sourced to the venous congestion paper and not to KDIGO. No ratio, no window, no urine output | One card, already owed by the kidney index; one clause in two `because` lines; no staging rule. Ruling 1 and ruling 2 | 1 |
| Figure 101.13, type 1 cardiorenal syndrome (lower third visible) | Precipitants (nonadherence, sodium, ischemia, AF, sleep apnea), added insults (NSAID, thiazolidinedione), natriuretic peptide resistance, inflammation, injury biomarkers | Partly: intake overlay, NSAID input. No classification anywhere in the pocket | One history node and one card for the classification. Ruling 3. Its biomarker list is qualified by AHMAD18, ruling 1 | 2 |
| Table 101.6, heart failure therapy in CKD | Inotropes, vasodilators, sacubitril and valsartan, dapagliflozin, digoxin, potassium binders with renal dosing | No SGLT2 inhibitor anywhere; index names EMPULSE as uncarded | Two pearls, one practice change, four cards; no input. Ruling 6 | 3 |
| Figure 101.7, contrast algorithm (caption only) and Figure 101.4, outcomes after angiography | Contrast injury is graded and tracks death, heart failure admission and dialysis | Partly: `r-contrast`, graded C on an intravenous CT cohort | Four lines in the existing nephrotoxin card, one pearl, one rule on existing inputs. Ruling 5 | 4 |
| Figure 101.3, eGFR and albuminuria risk grid (caption only) | Risk rises with lower eGFR and higher albuminuria, independently | eGFR yes (`ov-ckd`, CHARM). Albuminuria no | No input. Two lines in the CHARM card; the heat map is already a redraw row from chapter 26. Ruling 4 | 5 |
| Figure 101.12, heart failure in CKD (caption only) | Pressure overload, volume overload and cardiomyopathy as the routes from CKD to heart failure | No, and correctly: this is type 4, kidney to heart, and the pocket's map is heart to kidney | None in this pocket. Belongs to the hypertension pocket's renal cells. Named in ruling 3 | 6 |
| Figure 101.14, HFrEF drugs across CKD stages (caption only) | Which drug class at which CKD stage | No | None from the plate, which predates the SGLT2 evidence. Ruling 6 | none |
| Table 101.7, antiarrhythmics | Dofetilide and sotalol by creatinine clearance | No | Not for this pocket | none |
| Table 101.1, coronary drugs | Antiplatelet dosing in CKD | No | Not for this pocket | none |
| Table 101.2, beta blockers | Dialysability by agent | No | Not for this pocket | none |
| Table 101.3, lipid lowering | Statin dosing in CKD | No | Not for this pocket | none |
| Table 101.4, glycoprotein IIb/IIIa inhibitors | Dose by creatinine clearance | No | Not for this pocket | none |
| Table 101.5, antithrombotics | Heparins, fondaparinux, bivalirudin, dabigatran by clearance | No | Not for this pocket | none |
| Figure 101.2, APOL1 | How risk variants injure the tubular cell | No | Not for this pocket. A cause note for the hypertension pocket's renal cells if that seat wants it | none |

---

## PART 2. Rulings

### Ruling 1. A creatinine rise during decongestion is read with the congestion, and it is not tubular injury (Figures 49.5, 101.8, 101.13)

RULING | The pocket's central lesson stands and is under-sourced: it rests on one post hoc analysis. Three later studies ask the same question three different ways and agree, so they are carded and the congested half of the lesson gets an alert. KDIGO's definition is carded as a definition. No KDIGO staging rule is built, because the pocket holds no baseline creatinine, no time window and no urine output, and a stage needs a ratio.

EVIDENCE |
- AHMAD18 (abstract): 283 patients given a median of 560 mg of intravenous furosemide equivalents over 72 hours. Worsening renal function, defined there as a fall of 20 percent or more in cystatin C eGFR, occurred in 21.2 percent and went with no rise in NGAL (P = 0.21), NAG (P = 0.46) or KIM-1 (P = 0.22). Rising injury markers went with better survival, adjusted hazard ratio 0.80 per 10 percentile increase, 95 percent CI 0.69 to 0.91.
- METRA12 (abstract): 599 consecutive admissions with daily creatinine. Worsening renal function without congestion at discharge had the outcome of patients with neither. Risk rose with persistent congestion alone and with both; the abstract gives a mortality hazard ratio of 5.35 (3.0 to 9.55) univariable and 2.44 (1.24 to 4.18) multivariable, and its sentence does not make plain which of the two groups the figures belong to. That is settled in the full text before any slide quotes them.
- BRISCO16 (abstract): in 301 DOSE patients a rising creatinine went with lower risk, hazard ratio 0.81 per 0.3 mg/dL (0.67 to 0.98); worsening renal function was neutral, 1.17 (0.77 to 1.78); an improving creatinine carried the risk, 2.52 (1.57 to 4.03).
- KDIGO-AKI (full text): acute kidney injury is any of a rise of 0.3 mg/dL or more within 48 hours, a rise to 1.5 times baseline within 7 days, or urine below 0.5 mL/kg/h for 6 hours. Stage 1 is 1.5 to 1.9 times baseline or the 0.3 rise, or that urine output for 6 to 12 hours; stage 2 is 2.0 to 2.9 times, or 12 hours or more; stage 3 is 3.0 times, a creatinine of 4.0 mg/dL or more, or renal replacement, or below 0.3 mL/kg/h for 24 hours or anuria for 12.
- Already carded: `02-physiology-electrolytes/2010-hemoconcentration-decongestion.md`, `2009-venous-congestion-WRF.md`.

BUILD |
- Cards, one per study as the base's brief requires: `02-physiology-electrolytes/2018-WRF-tubular-injury-ROSE-AHF.md`, `2012-WRF-and-congestion-Metra.md`, `2016-creatinine-change-DOSE.md`; and `04-kidney-modifiers/topic-KDIGO-AKI-definition.md`, which that folder's index already lists as owed. Figures as above and no others. The hemoconcentration card gains the line "Adapted from Damman and Testani, Eur Heart J 2015;36:1437, as reproduced in Braunwald 12e, Figure 49.5; the triangle is not drawn until the three cohorts are carded."
- `r-congested-rising`: no change to the condition. Add `alert`: "Creatinine up by 0.3 or more with congestion still on examination. In 599 admissions it was this pair, and not the creatinine alone, that carried the excess mortality. The creatinine by itself is not the reason to stop." Grade stays E. `priority` 5. Cards gain the Metra card. The figure is not quoted until the attribution above is settled.
- `r-congested-rising` and `r-dry-rising` `because`: add one clause, "0.3 mg/dL is also the KDIGO stage 1 rise when it happens within 48 hours, and this pocket holds no window, no ratio and no urine output, so it names no stage."
- `r-hemoconcentration` `because` and the `dr-tub` teach: add "and in 283 patients diuresed hard, the same fall in filtration went with no rise in any tubular injury marker."
- New pearl `pl-not-injury`, grade E, src V, links `dr-tub`, `r-hemoconcentration`, `r-congested-rising`: "A creatinine rise of 0.3 meets the acute kidney injury definition by number. In 283 patients on a median of 560 mg of loop diuretic, worsening renal function went with no rise in NGAL, NAG or KIM-1."
- Ledger row, plate to draw: the Figure 49.5 triangle in RAMANI's own design, raised from `dr-tub`, two axes (kidney marker, clinical course), four regions revealed one per click, no number on it.

CONFIDENCE | High for the direction, three designs agreeing with the card already in the base. Medium for any single figure until full text: all three are abstracts, two are post hoc, none shows that acting on the reading changes an outcome, which the alert's wording respects.

### Ruling 2. One input, urine output; mental state stays out (Table 49.2, Figure 101.8)

RULING | IN, one row. The pocket's can't-miss detector reads two of the four hypoperfusion signs its own card lists and says so in two alerts; KDIGO's third limb is also urine output. One input serves two carded definitions. Mental state is OUT: it serves one definition and stays named in the alert as the sign the pocket cannot see. The HFA response check (urine output over the first 6 hours) is a different number answering a different question and does not share the control.

EVIDENCE | CardShock inclusion: oliguria is one of four alternative hypoperfusion signs, with no figure given in the card (`03-perfusion-and-shock/2015-CardShock.md`, V, PMC4931696). KDIGO-AKI (full text): below 0.5 mL/kg/h for 6 hours. The SCAI stage C table gives below 30 mL/h (S, an adapted table in Cardiol Ther 2022;11:369, [10.1007/s40119-022-00274-6](https://doi.org/10.1007/s40119-022-00274-6)); it is not used for the option's wording. HFA19 (S): urine output of 100 to 150 mL/h over the first 6 hours as the response target.

BUILD |
- Finding `urine_output`, group Exam, kind choice, initial "not measured", options "not measured", "0.5 mL/kg/h or more", "below 0.5 mL/kg/h for 6 hours". merge max. The threshold is KDIGO's, tagged V.
- `r-shock` condition: the `any` gains `{f: urine_output, eq: "below 0.5 mL/kg/h for 6 hours"}`. `because` and alert: replace "cannot see the vasopressor, the urine output" with "cannot see the vasopressor or the mental state". Note in `because` that CardShock's own card gives oliguria no figure and the option uses KDIGO's.
- `r-hypotension`: its `not any` gains the same leaf; alert reads "look for the mental state, which this pocket cannot see".
- `r-hypoperfusion-signs`: unchanged condition; `because` names oliguria as the third sign now on the panel.
- `cm-shock` cue: "Systolic below 90 with a cold periphery, oliguria or a lactate above 2."
- Test Me: "not measured" is never the right first step unless a rule asks for it (as `r-congestion-unassessed` does for the neck).

CONFIDENCE | High that the definition has four signs and the pocket reads two. Medium on pairing CardShock's unnumbered oliguria with KDIGO's 0.5; the alternative is an option worded "oliguria" with no figure, which records less.

### Ruling 3. The five types are carded as history, and the map says which two it draws (Figures 101.12, 101.13)

RULING | The run's first stop already tells the room that the five types do not decide anything at the bedside. The pocket then carries no card for the thing it has just named. Card it, give it one history node, and state once that this map is heart to kidney (types 1 and 2), that type 4 enters only as the CKD overlay, and that types 3 and 5 are outside it.

EVIDENCE | RONCO08 (abstract): five subtypes by direction and tempo; type 1 acute heart to kidney, type 2 chronic heart to kidney, type 3 acute kidney to heart, type 4 chronic kidney to heart, type 5 a systemic condition injuring both. AHA19 (abstract): defines the syndrome as dysfunction of one organ inducing dysfunction of the other across hemodynamic, neurohormonal and inflammatory interfaces; the abstract holds no number, so no number is carded from it.

BUILD |
- Card `00-guidelines/2019-AHA-cardiorenal-statement.md` (the folder exists and is empty), holding the classification with RONCO08 as its origin, both read at abstract level and said so. One line: "Adapted from Braunwald 12e Figures 101.12 and 101.13; neither drawing was visible in full and nothing is taken from them."
- `history` node `h-2008-types`, date 2008-11, kind idea, label "Five types named", detail "A classification by direction and tempo: acute or chronic, heart first or kidney first, or a systemic illness injuring both.", oddity "It tells you which organ went first and nothing about which mechanism is limiting the kidney today.", src V on the classification, cards the new card.
- `ov-ckd` teach: add "This is the one place type 4, kidney to heart, enters this map."
- Pocket `disclaimer` or the `frame` section intent: one sentence, "The map draws heart to kidney; a kidney that failed first, and sepsis, are not positions on it."
- Not built: the plate's thiazolidinedione as an added insult. No card in the base, no input needs it, and the 2022 guideline text was not opened (U).

CONFIDENCE | High. The only risk is over-teaching a classification the lecture argues past, which is why it is one node and not a row.

### Ruling 4. eGFR and albuminuria: no albuminuria input here (Figure 101.3)

RULING | No input. Albuminuria changes no decision this pocket teaches, and the hypertension pocket already rules it damage. The CKD overlay keeps its trial-population card and gains the general-population anchor. The heat map is drawn once, for both pockets, from the 2023 analysis and KDIGO 2024, under the chapter 26 ledger row that already asks for it.

EVIDENCE | CKDPC10 (abstract): against an eGFR of 95, all-cause mortality hazard ratios of 1.18 (1.05 to 1.32) at 60, 1.57 (1.39 to 1.78) at 45 and 3.14 (2.39 to 4.13) at 15; albuminuria added risk log-linearly with no threshold and multiplied with eGFR, no interaction; 105,872 participants with ACR. CKDPC23 (abstract): 27,503,140 people in 114 cohorts; lower eGFR and higher albuminuria each went with higher risk of ten outcomes, heart failure and acute kidney injury among them. Existing card: `04-kidney-modifiers/2006-baseline-renal-function-CHARM.md`.

BUILD | Two lines in the CHARM card under a heading "The same gradient outside a trial", with the figures above. `ov-ckd` teach unchanged. No rule. The redraw is not duplicated: it is the "KDIGO heat map" already listed for chapter 26 in ledger row Q24.

CONFIDENCE | High.

### Ruling 5. Contrast: say the route, card the prophylaxis trials, and fire below an eGFR of 30 (Figures 101.7, 101.4)

RULING | The pocket's contrast evidence is intravenous contrast for CT in an emergency department. A cardiology fellow's exposure is arterial, at catheterization, and the plate's whole subject is that. The weight stays small and contested. What changes is what the engine says: the route its number belongs to, that the classic prophylaxis did nothing, and that hydration is itself a cost in a congested patient.

EVIDENCE |
- Carded: Hinson 2017, odds ratio 1.00 across 17,934 emergency visits, intravenous (`04-kidney-modifiers/topic-nephrotoxins.md`).
- JAMES11 (abstract): 14,782 adults after coronary angiography; adjusted hazard ratio for death 2.00 (1.69 to 2.36) after stage 1 and 3.72 (2.92 to 4.76) after stage 2 or 3; for end-stage renal disease 4.15 (2.32 to 7.42) and 11.74 (6.38 to 21.59). Association.
- PRESERVE (abstract): 4993 high-risk patients having angiography; primary endpoint 4.4 against 4.7 percent for bicarbonate against saline, odds ratio 0.93 (0.72 to 1.22), and 4.6 against 4.5 percent for acetylcysteine against placebo, 1.02 (0.78 to 1.33).
- AMACING (abstract): eGFR 30 to 59, elective contrast; contrast nephropathy 2.6 percent with no prophylaxis against 2.7 with saline; 5.5 percent of the hydrated had a complication of the hydration; patients below 30 were excluded.
- ACRNKF20 (abstract): for intravenous contrast, saline prophylaxis is indicated with acute kidney injury or an eGFR below 30 off dialysis, and may be considered at 30 to 44.

BUILD |
- `topic-nephrotoxins.md`: a section "After the catheterization laboratory" with the four sources above, and one sentence that Hinson is intravenous and says nothing about an arterial load.
- `r-contrast` `because`: begin "Intravenous contrast for CT carried..." (it already says intravenous) and end "after coronary angiography a creatinine rise tracked later death and dialysis in 14,782 adults, which is an association in sicker patients and not a measure of what the contrast did."
- New rule `r-contrast-low-egfr`: when `{all: [{f: recent_contrast, is: true}, {f: egfr, op: "<", v: 30}]}`, no shift, grade P, cutoffs V, station 3, priority 6. Because: "Below an eGFR of 30 is the group the hydration trial excluded and the group the radiology and nephrology consensus still gives saline, so the evidence that prophylaxis can be dropped does not reach this patient." Alert: "Contrast at an eGFR below 30. The trial that found saline unnecessary excluded this patient and the consensus still gives it, and in a congested patient saline is a cost: weigh it, do not default to it."
- New pearl `pl-contrast-prophylaxis`, grade E, src V, links `cr-intr`, `r-contrast`: "Bicarbonate and acetylcysteine did nothing in 4993 patients. At an eGFR of 30 to 59, no prophylaxis matched saline, 2.6 against 2.7 percent, and 5.5 percent of the hydrated had a complication of the hydration."
- No route input. One toggle stays one toggle; the label becomes "Iodinated contrast within 72 hours".

CONFIDENCE | High on the prophylaxis trials. Medium on the rule: it joins a consensus about intravenous contrast to a trial's exclusion, which is why it is P.

### Ruling 6. Heart failure therapy in CKD: the plate's SGLT2 line is superseded; three creatinine movements are not injury (Table 101.6, Figure 101.14)

RULING | The table starts dapagliflozin above an eGFR of 30 and stops there. The newest guidance that addresses it starts from 20 and continues below. The table has no mineralocorticoid antagonist, no empagliflozin and nothing on the initiation dip. For this pocket the gain is not a drug list. It is the lesson the map already teaches, extended: hemoconcentration, the RAS blocker in HFrEF and the SGLT2 inhibitor each move the creatinine without marking harm, and the RAS blocker in HFpEF does not share that reading.

EVIDENCE |
- KDIGO24 (S, official summary): SGLT2 inhibitor recommended in CKD with heart failure whatever the albuminuria, and with an ACR of 200 mg/g or more, from an eGFR of 20 (1A); reasonable to continue below 20 until not tolerated or kidney replacement begins; the reversible fall in eGFR on starting is generally not a reason to stop; RAS blocker continued unless creatinine rises more than 30 percent within 4 weeks.
- ADAMSON22 (abstract): eGFR change to day 14 of minus 4.2 on dapagliflozin against minus 1.1 on placebo; a fall of more than 10 percent in 38.2 against 21.0 percent; that fall went with a hazard ratio of 0.73 (0.59 to 0.91) for the primary outcome on dapagliflozin and 1.45 (1.19 to 1.78) on placebo. DAPA-HF enrolled at 30 or above.
- EMPULSE (abstract): 530 patients started in hospital at a median of 3 days; win ratio 1.36 (1.09 to 1.68). DICTATE (abstract): 240 started within 24 hours; diuretic efficiency odds ratio 0.65 (0.41 to 1.02), P = 0.06; loop dose 560 against 800 mg. EMPAKIDNEY (abstract): enrolled from an eGFR of 20; hazard ratio 0.72 (0.64 to 0.82).
- BELDHUIS17 (abstract): 8 trials, 28,961 patients. In HFrEF, worsening renal function on a RAS inhibitor carried a mortality relative risk of 1.19 (1.08 to 1.31) against 1.48 (1.35 to 1.62) on placebo. In HFpEF the reverse: 1.78 (1.43 to 2.21) on drug, 1.25 (0.88 to 1.77) on placebo.

BUILD |
- Cards: `00-guidelines/2024-KDIGO-CKD.md` (tagged S until the guideline's own pages are opened; the extraction garbled its inequality signs), `01-decongestion-trials/2022-EMPULSE.md` (named as owed in that index) with DICTATE-AHF as a second section, `02-physiology-electrolytes/2022-SGLT2-initiation-dip-DAPA-HF.md`, `02-physiology-electrolytes/2017-RAS-inhibitor-WRF-meta-analysis.md`.
- `changes` entry `ch-sglt2-egfr`, date 2024-04, grade E: was "An SGLT2 inhibitor was started above an eGFR of 30 and stopped when the eGFR dipped." now "Started from an eGFR of 20, continued below it, and the first fall in eGFR is expected and is not a reason to stop." Links `dr-nh`, `r-uptitrate`.
- Pearl `pl-dip`, grade E, src V, links `dr-tub`, `dr-nh`: "Starting dapagliflozin dropped the eGFR by 4.2 against 1.1 in two weeks, and the patients who dipped more than 10 percent did better, not worse."
- Pearl `pl-ras-wrf`, grade E, src V, links `dr-nh`, `r-uptitrate`: "A creatinine that rises on a RAS blocker carried less risk than the same rise on placebo in HFrEF, 1.19 against 1.48. In HFpEF it carried more, 1.78 against 1.25. The ejection fraction decides how to read it."
- No input for an SGLT2 inhibitor or a RAS blocker start. Nothing on the panel can reach either, and a pearl is where a lesson with no rule lives.
- `r-uptitrate` is not touched: it cites STRONG-HF and keeps STRONG-HF's holds.

CONFIDENCE | High on the direction of each. The KDIGO lines are S and must be opened before a slide. BELDHUIS17 is published-data meta-analysis, and "induced by placebo" is its own phrase for a rise in the placebo arm.

### Ruling 7. The empty inotrope folder gets its two cards (Table 49.8, Table 101.6)

RULING | `lo-nh`, Catecholamine-dependent circulation, is sourced to a dopamine trial and nothing else, and `03-low-output-inotropes/` is empty. OPTIME-CHF is the evidence that an inotrope given without a low-output indication costs pressure and rhythm and buys nothing. ESCAPE is the evidence that a catheter added to careful examination did not change outcome, and it is the parent of two cards the pocket already leans on.

EVIDENCE | OPTIME (abstract): 951 patients not needing inotropic support; days in hospital 6 against 7, P = 0.71; sustained hypotension 10.7 against 3.2 percent; new atrial arrhythmia 4.6 against 1.5 percent; in-hospital mortality 3.8 against 2.3 percent, P = 0.19. ESCAPE05 (abstract): 433 patients, mean ejection fraction 19 percent; days alive out of hospital 133 against 135, hazard ratio 1.00 (0.82 to 1.21); in-hospital adverse events 21.9 against 11.5 percent; catheter targets a wedge of 15 and a right atrial pressure of 8. ALARM (abstract): catecholamine use went with a 1.5-fold in-hospital mortality for dopamine or dobutamine in matched pairs, observational.

BUILD | Cards `03-low-output-inotropes/2002-OPTIME-CHF.md` and `01-decongestion-trials/2005-ESCAPE.md`. `lo-nh` cards gain OPTIME-CHF; its teach gains "and 48 hours of milrinone in 951 patients who did not need an inotrope raised sustained hypotension from 3.2 to 10.7 percent and changed nothing else." New pearl `pl-inotrope`, grade E, src V, links `lo-nh`. The ESCAPE card records that its right atrial target was 8, the same figure `r-cvp-high` takes from the venous congestion paper, as a second independent source for that number being a target and not a cut-off.

CONFIDENCE | High.

### Ruling 8. Diuretic strategy: the plate is behind the base (Table 49.6)

RULING | Nothing is absorbed from the table. It lists dopamine for renal vasodilation, ultrafiltration beside loop diuretics, and combination as "may be better" than a high loop dose; the base's cards answer each. Two things are owed that the plate lacks. ENACT-HF is carded as the second study of treating the urine. And the 160 mg in `r-resistant` (ledger P12) has no source here or in any card: no document read for this file defines resistance by a daily dose.

EVIDENCE | ENACT (abstract): 401 patients, two-phase and not randomized; natriuresis on day 1 of 282 against 174 mmol; length of stay 5.8 against 7.0 days. HFA19 (S): spot urine sodium of 50 to 70 mmol/L or more at 2 hours and urine output of 100 to 150 mL/h over 6 hours as the response targets, doubling the dose to a daily ceiling of 400 to 600 mg when they are missed. ATHENA (abstract): spironolactone 100 mg for 96 hours changed neither natriuretic peptide, urine output nor weight in 360 patients, against the table's line that it is the best add-on. Carded: ROSE-AHF, CARRESS-HF, ADVOR, CLOROTIC, DOSE, PUSH-AHF.

BUILD | Card `01-decongestion-trials/2024-ENACT-HF.md`; `r-low-urine-na` cards gain it, and its `because` says the second study was not randomized. `r-resistant` cutoffs: retag from V to U today. That strips the rule in Present mode and leaves the resistant row unlit in the lecture, so the debt is to open HFA19 in full before May and write the condition on what it actually defines: urine sodium below threshold after a dose that has been doubled. A dose in mg per day is not that. Card `02-physiology-electrolytes/2017-ATHENA-HF.md` is shared with ruling P22.

CONFIDENCE | High that the plate adds nothing. High that 160 is uncarded. The rewording of `r-resistant` waits on a full-text read and is not attempted here.

### Ruling 9. Vasodilators by systolic pressure are recorded as superseded and kept out (Figures 49.8, 49.10, 49.11)

RULING | Not for this pocket. Recorded so nobody rebuilds it from the plate: the mortality signal in Figure 49.10 is a propensity-matched registry, and a randomized strategy trial and a cluster trial since found nothing.

EVIDENCE | ALARM (abstract): in-hospital mortality 7.8 against 11.0 percent in 1007 matched pairs; the plate's four strata sum to 2014. GALACTIC (abstract): 788 patients with a systolic of 100 or more; death or readmission at 180 days 30.6 against 27.8 percent, adjusted hazard ratio 1.07 (0.83 to 1.39); hypotension 8 against 2 percent. ELISABETH (abstract): 503 patients aged 75 or more; days alive out of hospital 19 in both arms.

BUILD | None. If a vasodilator stop is ever wanted, it is built from GALACTIC.

CONFIDENCE | High. GALACTIC excluded a systolic below 100, the one stratum where the registry's signal was strongest, so the trial does not test that stratum; it does not support it either.

### Ruling 10. One pearl from the risk models (Table 49.3)

RULING | No BUN input and no model. One pearl, because it opens the lecture's argument in one line: at the door, the kidney and the pressure are the prognosis.

EVIDENCE | ADHERE05 (abstract): of 39 variables the best single predictor of in-hospital death was a urea nitrogen of 43 mg/dL or more, then a systolic below 115, then a creatinine of 2.75 mg/dL or more; mortality across the tree ran from 2.1 to 21.9 percent.

BUILD | Card `04-kidney-modifiers/2005-ADHERE-risk-tree.md`. Pearl `pl-door`, grade E, src V, links `ov-ckd`: "Of 39 admission variables in 33,046 hospitalizations, the three that split in-hospital mortality from 2.1 to 21.9 percent were urea nitrogen, systolic pressure and creatinine."

CONFIDENCE | High.

---

## PART 3. The pocket's known faults

### P8. Which numbers start not measured, and what a rule reads when they are

RULING | Thirteen of the pocket's fourteen numbers start not measured. Eight must, because a default is read as a result today. Five should by the same mechanism, so the next rule cannot read their default. One keeps a value. A rule reads nothing from a number nobody measured, in either direction, and where the missing number is the lesson the engine asks for it.

Must (engine run, and the rule that reads the default):

| Input | Default | What reads it as a result today |
|---|---|---|
| `urine_na` | 60 | `r-low-urine-na` fires at rest and lights six cells, `cr-tub`, `rs-tub` and `dr-tub` at the leading step; the mosaic shows tubular 0.61 and neurohormonal 0.39 in an untouched patient |
| `weight_delta` | 0 | `r-intake` reads "no weight lost" |
| `cvp` | 6 | Renal perfusion pressure prints 77 mmHg; four rules read "below 8" as a measured venous pressure |
| `creat_delta` | 0 | `r-uptitrate` reads "no worsening renal function" |
| `potassium` | 4.0 | `r-uptitrate` reads STRONG-HF's potassium indicator as met |
| `egfr` | 75 | `r-uptitrate` reads STRONG-HF's eGFR indicator as met |
| `sbp`, `dbp` | 110, 70 | `r-uptitrate` reads the systolic indicator as met; `r-hypoperfusion-signs` says "the systolic still 90 or more" of a pressure nobody took; pulse pressure, its proportion and the mean print at rest |

Should: `chloride`, `bicarb`, `sodium`, `lactate`, `urine_osm`. No rule reads their normal side today, so no rule changes.

Keeps a value: `loop_dose` alone (a drug list is recorded whole, the project's own rule).

EVIDENCE | Engine run at defaults: one rule fired, `r-low-urine-na`, with the cells and mosaic shares above and four readouts printed. With a dry examination recorded and a creatinine rise of 0.5, `dr-tub`, Hemoconcentration, led with no hematocrit on record, and `cr-tub`, Loop ceiling not reached in the congested row, stayed lit at the leading step beside a neck and legs recorded as clear; both come from the default urine sodium. `core/profile.ts` `evaluate` already returns false for a number that is missing, with the comment that missing numbers never fire a rule, and `deriveValues` already yields nothing when an argument is missing, so the core is most of the way there: what is missing is a schema that lets a number have no initial value, a control that can show it, and a leaf that can ask whether it was recorded. The thresholds themselves are unchanged and are all carded: PUSH-AHF 70, venous congestion 8, STRONG-HF's 30, 5.0 and 95, CardShock's 90.

BUILD |
- Schema: a number finding may omit `initial`, meaning not measured. The `floor` sentinel stays for sliders whose minimum is the sentinel; `weight_delta` and `creat_delta` run through zero and cannot use it, which is why the state has to be real and not a slider position. `readouts` drops its special case for a slider at zero.
- New condition leaf `{f, recorded: true | false}`, valid for any finding. Without it a `not` cannot tell an unrecorded number from a false one.
- What each rule reads:
  - `r-low-urine-na`, `r-resistant`, `r-intake`, `r-cvp-high`, `r-overdiuresed`, `r-ckd`, `r-hyperkalemia`, `r-hypokalemia`, `r-low-pp` and every creatinine rule: silent, with no edit, because the leaf is false.
  - `r-dry-rising`, `r-contraction-alkalosis`, `r-congestion-unassessed`, `r-uptitrate`: `{f: cvp, op: "<", v: 8}` becomes `{not: {f: cvp, op: ">=", v: 8}}`. An unmeasured venous pressure neither supports nor blocks; a measured 8 or more still overrules a clear neck. This does not breach the rule that a finding is read in the positive: each of these still rests on a neck and legs that were examined, and the venous pressure is only what can overrule them.
  - `r-uptitrate`: no edit. With creatinine, potassium, eGFR or systolic unrecorded it cannot fire, which is correct: the trial's holds were checked on measured values.
  - `r-hypoperfusion-signs`: `{f: sbp, op: ">=", v: 90}` becomes `{not: {f: sbp, op: "<", v: 90}}`, and the alert reads "with no systolic below 90 on record" so it is true of an unrecorded pressure and tells the reader to take one.
- Three ask rules, each grade P, no shift, on the model of `r-congestion-unassessed`:
  - `r-urine-na-ask`: when `{all: [{any: [{f: jvp, eq: "elevated"}, {f: edema, eq: "present"}]}, {f: loop_dose, op: ">", v: 0}, {f: urine_na, recorded: false}]}`. Alert: "Congested on a loop diuretic with no spot urine sodium. It is the one reading that says within hours whether this dose is working; PUSH-AHF escalated below 70 mmol/L." Cards PUSH-AHF, ENACT-HF. Station 5, priority 6.
  - `r-labs-ask`: when the same congestion and dose with `{any: [{f: creat_delta, recorded: false}, {f: potassium, recorded: false}]}`. Alert: "On a loop diuretic with no creatinine or potassium recorded today. Every reading on this map starts from them." Station 7, priority 6. It quotes no guideline class: the daily-laboratory recommendation was not opened for this file (U), and an alert may quote no figure that is not in a card.
  - `r-uptitrate-ask`: when `{all: [{f: jvp, eq: "not elevated"}, {f: edema, eq: "absent"}, {not: {f: cvp, op: ">=", v: 8}}, {any: [{f: creat_delta, recorded: false}, {f: potassium, recorded: false}, {f: egfr, recorded: false}, {f: sbp, recorded: false}]}]}`. Alert: "Decongested on examination. STRONG-HF held up-titration on an eGFR below 30, a potassium above 5.0 or a systolic below 95, and one of those has not been recorded." Cards the two STRONG-HF cards. Station 6.
- The blood pressure couple applies once both members are recorded, and one gesture records the pair.
- Tests: every preset, topic and run stop is re-laid over the new defaults; `tests/pockets.test.ts` gains the sweep that no rule fires and nothing prints in the untouched patient of any pocket.

CONFIDENCE | High on the eight and on what each rule reads; it follows from the cards and from the project's own rule that a sign nobody looked for is not absent. The pressure pair is the one place a builder may object, since a couple with an unrecorded member is new to the engine. The ruling stands because three outputs read the default pressure as a measurement, and one of them is in the can't-miss band.

### P9. What may give the low-output forward cell weight

RULING | Three things, and they are one fault. (1) A cell is lit only in a row the patient is in: all four rows are gated, as all five of the hypertension pocket's are. (2) The words "cardiogenic shock" are given by `r-shock` alone, the rule whose condition is the definition, and shown in the band and the can't-miss list. The cell at Hypoperfused by Forward flow is named for the mechanism and takes weight from a recorded hypoperfusion sign together with a recorded forward-flow sign. (3) A raised lactate alone activates the row and names no column.

EVIDENCE |
- Engine run: a cold periphery with a lactate of 2.6 at 170 over 100 leads with `lo-fwd`, named Cardiogenic shock, at the strongest step, while the alert beside it says the definition is not met; `lo-nh`, Catecholamine-dependent circulation, is second with no catecholamine on record; `cr-fwd`, Congested with a low index, and `rs-fwd` light with no congestion and no resistance recorded. A cold periphery alone does the same. The score is a sum of row, column and node shifts, so a row shift from `r-cold` and a column shift from the same rule land on the one cell where they cross.
- The definition has two halves: a systolic below 90 for 30 minutes after fluid, or a vasopressor, and one of four hypoperfusion signs (`03-perfusion-and-shock/2015-CardShock.md`, V).
- Hypoperfusion at a held pressure is real, lethal and separately named: MENON00 (abstract), 49 patients with hypoperfusion and a systolic above 90 off vasopressors had an in-hospital mortality of 43 percent, against 66 percent in 943 with hypotension and 26 percent in 76 with hypotension and no hypoperfusion. All were infarcts. The staging card already says hypoperfusion separates stage C from B.
- A lactate of 2 or more was present in 43 percent of warm admissions and its card ties it to organ injury markers and mortality, not to a measured output (`2018-lactate-in-AHF.md`, V).
- A proportional pulse pressure below 25 percent with a reduced ejection fraction is the pocket's one carded forward-flow sign, 91 and 83 percent for an index under 2.2 (`1989-proportional-pulse-pressure.md`, V).

BUILD |
- `map.rows`: `gated: true` on `congested-rising`, `resistant` and `dry-rising`, as on `low-output`. A column shift then lights its column only in rows a rule has opened, so a cold periphery no longer lights Congested with a low index in a patient nobody found congested.
- `lo-fwd`: name "Forward failure", kind primary, note "Shock is named in the band, by its definition". `causes`: "Cardiogenic shock, definition met" with `recordedBy: ["r-shock"]`; "Hypoperfusion at a held pressure" with `recordedBy: ["r-hypoperfusion-signs"]`; "Low output read from a narrow pulse" with `suspectedBy: ["r-low-pp"]`. Teach: "Hypoperfusion with the forward side as the mechanism. Whether it is shock is a definition with two halves, and the band above the map says which half is on record." Cards gain a new `03-perfusion-and-shock/2000-nonhypotensive-shock-SHOCK-registry.md`.
- `r-shock`: keeps its node shift on `lo-fwd` and its row shift. It is the only rule that puts "cardiogenic shock" on the stage, through `cm-shock` and the band.
- `r-hypoperfusion-signs`: gains `shift: [{row: "low-output", delta: 0.6}, {node: "lo-fwd", delta: 0.6}]`. Its `because` gains the SHOCK registry line. It stays out of `r-shock`'s mortality figure.
- `r-cold`: keeps the row shift; the column shift on `forward` falls from 0.8 to 0.4. A cool periphery says hypoperfused. It is weaker evidence of which column.
- `r-hypoperfusion` (lactate alone): row shift only; the `{col: "forward", delta: 0.5}` goes. With no column clue the map names the row and says no cell has a clue, which the engine already knows how to say, and the alert carries the reading.
- `lo-back`, Cold and wet: `impossibleWhen` `{all: [{f: jvp, eq: "not elevated"}, {f: edema, eq: "absent"}, {not: {f: cvp, op: ">=", v: 8}}]}`. A recorded dry examination withdraws it, by name, in `ruledOut`.
- `lo-nh`: stays secondary, so it needs a clue; no rule gives it one from a catecholamine today, and with the rows gated and P8 built the neurohormonal column no longer reaches it from a default urine sodium. It is then a cell nothing can light, and it is declared `vacant` with that reason until the pocket has a vasoactive input. That input is not proposed here.
- Gate: `tests/pockets.test.ts` holds that no cell is lit in a row no rule has opened, and that the label Cardiogenic shock appears on a surface only when `r-shock` has fired.

CONFIDENCE | High on gating and on who may say shock: both follow from the pocket's own cards. Medium on the three deltas, which are authoring weights. The SHOCK registry is an infarct population, so its 43 percent is quoted as that and not as the congested patient's risk.

### P22. Couplings between the mosaic's factors: what human evidence carries

RULING | Three couplings are declared, all conditional, none obligate, all graded P. The test's standing reason that the two a cardiologist expects have no card is retired: they have human sources, and a search is what found them. One expected arrow is not a coupling at all, and one is declined.

| Coupling | Tier, grade | Through | Human evidence | What it does not show |
|---|---|---|---|---|
| Arterial inflow to Neurohormonal drive | Conditional, P | `lo-fwd`, `cr-fwd` for the sympathetic arm; `dr-fwd` for the renin arm | FERGUSON90: muscle sympathetic nerve activity 54.7 against 16.7 bursts/min, correlating with stroke volume index at r = minus 0.85 and stroke work index at minus 0.86, and not with mean arterial pressure or ejection fraction. BENEDICT94: in 859 patients ejection fraction against norepinephrine rho minus 0.18 and against renin activity minus 0.24, holding after adjustment. FRANCIS90 and BAYLISS87: renin activity was normal in ventricular dysfunction off diuretics and rose once diuretics were given (12 patients before and after) | The registry correlations are weak. The renin arm follows the diuretic more than the output, which is why it runs through the over-diuresed cell |
| Neurohormonal drive to Tubular handling | Conditional, P | `cr-nh`, `dr-nh` | HENSEN91: in 6 sodium-retaining patients, spironolactone 200 mg twice daily reversed a positive sodium balance while renin and norepinephrine rose. MOTWANI92: in 10 patients, randomized double-blind crossover, 1 mg of captopril augmented furosemide natriuresis and 25 mg did not | ATHENA: 100 mg of spironolactone for 96 hours changed nothing in 360 patients. The coupling is a mechanism shown in sixteen people, not a treatment effect, and the reason has to say so |
| Venous outflow to Tubular handling | Conditional, P | `cr-back`, `rs-back`, `rs-intr` | NIJST17: 1 litre of volume expansion raised the renal venous impedance index from 0.4 to 0.7 in heart failure and not in 6 healthy subjects, before filling pressures rose; the index tracked diuretic response, R squared 0.35, independent of baseline renal function; a loop diuretic reversed it | One centre, 50 patients, Doppler index and not a pressure |

Not a coupling: venous congestion lowering GFR. It is the Venous outflow factor's own claim on the hub, already drawn, grade E. Its human evidence is wider than the one card behind it and is added there: DAMMAN09, 2557 catheterized patients, venous pressure against eGFR r = minus 0.147 and minus 0.108 after adjustment, mortality hazard ratio 1.03 per mmHg (1.01 to 1.05); NOHRIA08, right atrial pressure the only hemodynamic correlate of baseline creatinine in ESCAPE's catheter arm, weakly, r = 0.165, and nothing hemodynamic predicted worsening renal function; MULLENS08, 9 patients, intra-abdominal pressure 13 to 7 mmHg and creatinine 3.4 to 2.4 mg/dL within 12 hours of mechanical fluid removal with no hemodynamic change.

Declined: Venous outflow to Neurohormonal drive. FERGUSON90 also found nerve activity tracking pulmonary artery pressures, r = 0.82, in the same patients whose stroke volume it tracked; the two cannot be separated in 29 people.

Not usable as a line: FIRTH88, raised renal venous pressure causing sodium retention directly. Its abstract does not name the preparation, and by the standing rule a coupling never rests on animal work, so it goes in the card as mechanism until the paper is read. BRADLEY47, abdominal compression in man, is the human experiment that would carry it and has not been read.

One correction comes with this. DAMMAN07 measured GFR and renal blood flow by clearance in 51 patients: renal blood flow was the main determinant of GFR, r = 0.664, and right atrial pressure an independent second, r = minus 0.367, mattering most where flow was low. So the pocket's line that forward flow is "invoked far more often than the data support" holds for worsening renal function in decompensated heart failure, where MULLENS09 and NOHRIA08 found no output signal, and does not hold as a statement about what sets GFR.

BUILD |
- `mosaic.couplings`, three entries as tabled, each with `tier: "conditional"`, `grade: "P"`, `through`, a one-sentence reason and its cards. Reasons: (a) "Sympathetic outflow rose as stroke volume fell in 29 patients with direct nerve recordings, and renin rose with the diuretic and not with the ventricle, so a low output lends the sympathetic arm and an over-diuresed patient lends the renin arm." (b) "Blocking aldosterone reversed sodium retention in six patients and a trace of ACE inhibition augmented loop natriuresis in ten, while 100 mg of spironolactone for 96 hours changed nothing in 360, so this is how the kidney holds sodium and not a promise that a drug will release it." (c) "A litre of volume blunted renal venous flow before filling pressures moved, and the blunting tracked a poorer diuretic response."
- Cards: `02-physiology-electrolytes/1990-sympathetic-activity-and-stroke-volume.md` (with BENEDICT94, FRANCIS90, BAYLISS87 as sections), `1991-aldosterone-and-sodium-retention.md` (with MOTWANI92), `2017-ATHENA-HF.md`, `2017-renal-venous-flow-volume-expansion.md`. `2009-venous-congestion-WRF.md` gains a section "The same axis in three other cohorts" with DAMMAN09, NOHRIA08, MULLENS08 and DAMMAN07, and FIRTH88 as mechanism.
- `mf-back` cards gain nothing new by path, since the additions sit inside its existing card. `mf-forward` note becomes: "Renal blood flow is the main determinant of GFR; what the data do not support is blaming it for a creatinine that rises in a congested patient."
- `pl-cvp`: add the limit, "in decompensated heart failure; across 51 patients with measured flow, renal blood flow still set most of the GFR."
- `tests/pockets.test.ts`: the reason held for cardiorenal's absence of couplings is replaced by the three, each with the patient in whom it is the visible one. With P8 and P9 built those are: Cold and underperfused (forward disc, neurohormonal ring); Congested on arrival with no urine sodium measured (venous disc, tubular ring); the decongested patient `r-uptitrate` lights (neurohormonal disc, tubular ring).
- The chloride to renin relation stays in the rules and out of the ring, as already ruled.

CONFIDENCE | Medium for each coupling: human, small, mostly cross-sectional or mechanistic, all read at abstract level, which is what P and conditional say. High that none is obligate and that none may be graded E.

---

## Plates that are wrong or superseded

Wrong on the page:

1. Figure 101.8, the KDIGO table: the stage 1 rise is printed as 26.5 mmol/L. KDIGO's figure is 26.5 micromol/L (KDIGO-AKI, full text). A thousandfold unit error.
2. Table 101.6: nitroprusside is given in mg/kg/min. Table 49.7 of the same book gives it in micrograms/kg/min. One of the two is wrong and it is not Table 49.7.
3. Table 49.7: levosimendan infusion printed as 0.5 to 2.0 micrograms/kg/min. Its trials infused 0.1 to 0.2, and 0.1 to 0.4 in one (S: trial summary table, Eur Heart J Suppl 2018;20(Suppl I):I2, [10.1093/eurheartj/suy039](https://doi.org/10.1093/eurheartj/suy039)). A tenfold error on a pressure-lowering inotrope. Verify against the label before anyone corrects a slide from this note.
4. Table 49.6: acetazolamide entered as 0.5 under a column headed in mg; ADVOR gave 500 mg (carded). Its indication is printed as alkalosis; ADVOR tested it for decongestion.
5. Figure 101.3: the title names heart and kidney outcomes including acute kidney injury and end-stage disease, and the paper cited reports all-cause and cardiovascular mortality in general population cohorts only (CKDPC10 abstract). The kidney outcomes come from the consortium's other analyses, summarised in LEVEY11.
6. Figure 101.4: the caption's three procedure counts sum to 14,836 and the paper's abstract gives 14,782; the plate stratifies by percent creatinine change where the abstract reports network stages. Take no number from it.
7. Table 49.5: the RELAX-AHF-2 report is cited under "Teerlink MM"; the book's own Figure 49.11 cites the same pages under Metra.

Superseded:

8. Table 101.6, dapagliflozin from an eGFR above 30: KDIGO 2024 starts from 20 and continues below (S). The table has no mineralocorticoid antagonist, no empagliflozin, no finerenone, and nothing on the initiation dip.
9. Figure 101.14 and Figure 101.12 (2019 conference): predate EMPULSE, EMPA-KIDNEY and KDIGO 2024. Neither drawing was visible.
10. Figure 101.7 (2016 review): predates PRESERVE (2018), AMACING (2017) and the 2020 radiology and nephrology consensus. The drawing was not visible, so which of its boxes fall is not itemised.
11. Figure 101.13: its list of injury biomarkers for type 1 is qualified by AHMAD18, where the creatinine fell without them.
12. Table 49.6: dopamine for renal vasodilation (ROSE-AHF, carded); ultrafiltration beside loop diuretics for severe overload (CARRESS-HF, carded); spironolactone as best add-on (ATHENA); no response check by urine sodium (PUSH-AHF carded, ENACT).
13. Figure 49.10: a matched registry, against GALACTIC and ELISABETH.
14. Figures 49.6 and 49.8: the 2016 ESC algorithms. The 2021 ESC guideline replaced both; that guideline was not opened for this file, so what replaced them is U here.
15. Table 49.4: HFSA 2010, with an ACE inhibitor and a beta blocker as the drug target and follow-up at 7 to 10 days, against STRONG-HF (carded).
16. Table 101.6 and Table 49.7 list nesiritide as a therapy with no result beside it; ROSE-AHF is carded.

---

## For the owner: three notes, defaults already applied

1. The blood pressure starts not measured (P8). Applied. The alternative is to keep 110 over 70 as the pocket's stated starting patient and accept that `r-uptitrate` and one can't-miss alert read it as a measurement.
2. The forward cell of the Hypoperfused row is renamed Forward failure and shock moves to the band (P9). Applied, on the same reasoning as the hypertension crisis row: the emergency sets the pace from above the map and the cell names the mechanism. The cell name is the owner's to word.
3. The pocket's map is declared heart to kidney, types 1 and 2 (ruling 3). Applied as one sentence. If the owner wants type 4 on the map and not only as an overlay, that is a new row and a different pocket conversation.

Debts this file creates, each a full-text read before May: METRA12 (which group the hazard ratio belongs to), HFA19 (the thresholds and the definition of resistance, for `r-resistant`), KDIGO24 (the recommendation pages), the 2022 AHA/ACC/HFSA and 2021 ESC guidelines (daily laboratory monitoring, the shock criteria, the replacement of Figures 49.6 and 49.8), BRADLEY47 and FIRTH88 (the venous pressure and sodium line), and the levosimendan label.

---

# Seven figures: decisions and data (17 Dec 2026)

The owner asked for the redraws. The evidence seat assembled each figure's content from primary sources and current guidelines, and the decisions on what is drawn from that data come first.

## Seven figures: what is built, from what, and what waits (orchestrator, 17 Dec 2026)

Read with `/home/claude/braunwald/out/figure-data.md`, the evidence seat's data. That file is the only source of numbers. Nothing is read off a textbook plate, no plate image enters the repository, and no number is filled from memory.

Attribution, as CLAUDE.md now holds it: mainstream physiology drawn fresh needs no credit to a book; a drawing that follows a guideline's table or a paper's figure says "Adapted from" with the full citation; every number cites its primary source.

### Decisions, figure by figure

1. **RAAS cascade. BUILD.** Nodes, edges and drug sites as the data file lists them. Classical arm first, then the counter-regulatory arm, then drug sites, one arm per click. The counter-regulatory arm is drawn as mechanism and the key says its evidence is in mice (Mas) and in vitro (ACE2 kinetics), and that it has no approved drug. Left out because they are [U]: the bradykinin edge E16 and the reason for the ARNI and ARB pairing. No number on the drawing except, optionally, none. No book credit; each edge keeps its source in the figure's card list. Raised from the Chemical factor on the mosaic.

2. **Achieved systolic and number of drugs. BUILD, as within-trial pairs, not a scatter of fourteen trials.** Only three trials have both coordinates for both arms: SPRINT (134.6 on 1.8, 121.5 on 2.8) and ACCORD BP (133.5 on 2.1, 119.3 on 3.4), both [V, PMC full text], and AASK (141 on 2.39, 128 on 3.04, counted as drug classes), [S] until its Table 2 is opened. Each trial is one line joining its two arms, which is a randomized comparison inside one trial and a stronger statement than a cross-trial scatter. The axis says how each trial counted (drugs at visit exit, drug classes). One caption line: ALLHAT, all arms combined, mean 2.0 drugs at 5 years with 63 percent on two or more. The other ten trials are not drawn; the ledger names the full texts that would place them. AASK is S, so it reaches Present mode marked as such in its source line.

3. **Nonpharmacologic interventions. BUILD.** The eight rows the owner's plate had, from the 2025 AHA/ACC Table 12 as the data file gives it (weight loss, DASH, sodium, potassium, alcohol, aerobic, dynamic resistance, isometric resistance), dose and the two systolic ranges, one row per click. Caption: "Adapted from 2025 AHA/ACC guideline, Table 12" with the citation, and the guideline's own caution that the ranges do not rank the interventions. Two footnotes from the data file: the potassium divergence (the table gives a fall without hypertension, Aburto 2013 found none) and the potassium ceiling. The salt substitute and meditation rows are carded and not drawn. Raised from station 6 (Treat).

4. **Usual pressure and vascular mortality. BUILD the doubling ladder only.** What the abstract states and nothing else: ages 40 to 69, from 115 over 75, each 20 mm Hg of usual systolic pressure (about 10 diastolic) goes with a twofold difference in death from ischaemic heart disease and other vascular causes and more than twofold for stroke, so 115, 135, 155, 175 read one, two, four and eight times for ischaemic heart disease. Text lines on the figure: usual pressure and not one office reading; about half as steep at 80 to 89, with larger absolute differences; observational, an association across people. No decade lines, no absolute rates: those are [U] until the Lancet full text is opened, and the ledger says so. New card `02-targets-outcomes/2002-PSC.md`.

5. **Two-drug combinations. BUILD.** The grid as the data file gives it. The two RAS-blocker pairs (with a dihydropyridine CCB, with a thiazide-type diuretic) share the preferred tier, because both newest guidelines put them there; ACCOMPLISH is shown as the one outcome trial between them with its comparator named (hydrochlorothiazide). The divergence is recorded in the pocket's divergences. The CCB with thiazide cell carries no trial. The Wald line is the caption. New cards as the data file names them (ASCOT-BPLA; an ALTITUDE line). Raised from station 6.

6. **KDIGO heat map. BUILD, once, for both pockets.** Axes and the 18 cells as the data file gives them, KDIGO's own boundary wording (A2 30 to 300, A3 above 300), the divergence with the 2026 CKM guideline's footnote recorded. The yellow and orange split is [S] and says so. The risk colours are this figure's own scale and must not reuse an axis hue of the state space in a way that reads as an axis (tests/legibility.test.ts holds that a hue never stands for two sets of forces): use a neutral-to-warning ramp from the tokens file and say in the key that it is risk of progression. One line under it: on the map a reduced eGFR is the kidney as a cause and albuminuria is damage, so the two axes are not the same kind of thing. Caption "Adapted from KDIGO" with the citation. Raised from the kidney bed in hypertension and from the CKD overlay in cardiorenal.

7. **Renal denervation, sham-controlled trials. BUILD.** One row per trial with its difference and interval as the data file gives them, each row labelled with its endpoint (24-hour or daytime), its background (off or on drugs) and its time point. The SPYRAL ON MED pilot is not a row. Netrod is not a row ([U]). The pooled estimate is drawn apart from the rows, labelled as ten trials and 2478 patients, with the estimate without the two heterogeneous trials beside it. A line: no trial has cardiovascular outcomes; COR 2b. New cards REQUIRE and Iberis-HTN; the pooled row promoted from S to V in `renal-denervation.md` and everywhere it is quoted. Raised from the fourth-drug or device step of the resistant row.

### What waits, as ledger rows

- Figure 2, the other ten trials: full texts of HOT, ACCOMPLISH, ALLHAT, INVEST, IDNT, RENAAL, VA NEPHRON-D, ABCD, MDRD; AASK Table 2 by eye.
- Figure 4, decade lines and absolute rates: the Lancet full text of the Prospective Studies Collaboration.
- Figure 6: the KDIGO 2024 figure, to confirm the grid and settle yellow against orange.
- Figure 7: the Netrod full text in PubMed Central.
- The Figure 49.5 triangle (cardiorenal), already a ledger row from the cardiorenal seat.

## Figure data for seven RAMANI teaching figures (evidence seat, 17 Dec 2026)

Purpose: content and numbers for seven figures to be drawn fresh in RAMANI's own design. Nothing here was read off a textbook plate. Every number names its source, the level read, and the card that holds it or the card line it still needs.

Tags: [V] verified against the primary source at the level stated. [S] secondary source, or a primary source read only through a summary. [U] not verified; the entry says what would settle it. [U] never reaches Present mode.

Level read, as used below:
- "abstract" = PubMed abstract (retrieved from PubMed on 17 Dec 2026).
- "PMC full text" = full text in PubMed Central.
- "guideline PDF" = the owner's own PDF of the guideline, text extracted and read locally (2025 AHA/ACC Circulation e114 to e218; 2024 ESC advance article; 2026 AHA/ACC/ADA/ASN CKM guideline).
- "card" = an existing RAMANI evidence card, path given from `evidence/hypertension/`.
- "page summary" = one publisher page read through an automated summary, not by eye. Treated as [S] until someone opens the table.

Access note: the publisher pages of NEJM, Lancet and JAMA were not opened (one JAMA page was read through a page summary before web fetching was stopped; one fetch to the ALLHAT page was not completed). Where a number lives only in a full text behind those pages, it is marked "not reported in the abstract" with the place that would settle it. No number was filled from memory.

---

### Figure 1. The renin-angiotensin-aldosterone cascade, its counter-regulatory arm, and drug sites

What it teaches: one substrate, two enzyme arms and four receptors, so that each drug class is read as the step it blocks and the feedback it releases.

No numbers are needed on the drawing. Two numbers are available as optional annotations and are tagged in the edge list.

#### Nodes

| id | Node | Kind | Site or note |
|---|---|---|---|
| N1 | Angiotensinogen | substrate | Liver (also adipose; see card 06-physiology/04-raas-and-hormones.md line 64) |
| N2 | Prorenin | proenzyme | Juxtaglomerular cells; circulates |
| N3 | Renin | enzyme | Juxtaglomerular cells |
| N4 | (Pro)renin receptor | receptor | Mesangium, subendothelium of coronary and renal arteries |
| N5 | Angiotensin I (1-10) | peptide | Inactive decapeptide |
| N6 | ACE | enzyme | Lung and vascular endothelium, tissue |
| N7 | Angiotensin II (1-8) | peptide | Effector of the classical arm |
| N8 | AT1 receptor | receptor | Vessel, kidney, adrenal, brain, heart |
| N9 | AT2 receptor | receptor | Low in adult tissue, up-regulated in disease |
| N10 | Aldosterone | hormone | Adrenal zona glomerulosa, made by aldosterone synthase (CYP11B2) |
| N11 | Mineralocorticoid receptor | receptor | Distal nephron principal cell; also heart, vessel |
| N12 | ACE2 | enzyme | Endothelium of coronary and intrarenal vessels, renal tubular epithelium |
| N13 | Angiotensin 1-9 | peptide | Counter-regulatory arm |
| N14 | Angiotensin 1-7 | peptide | Counter-regulatory arm |
| N15 | Mas receptor | receptor | Counter-regulatory arm |
| N16 | Neprilysin | enzyme | Degrades natriuretic peptides; also acts on angiotensin peptides |
| N17 | Natriuretic peptides (ANP, BNP) | hormone | Side panel for the ARNI arm only |
| N18 | Bradykinin | peptide | Side note on the ACE node only |

#### Edges

| id | From, to | Label | Source | Level and tag | Card |
|---|---|---|---|---|---|
| E1 | N1 to N5 | Cleaved by renin (N3); the rate-limiting step | te Riet L et al., Circ Res 2015;116:960-975, PMID 25767283, DOI 10.1161/CIRCRESAHA.116.303587 | review, [V as a review claim] per card | 06-physiology/04-raas-and-hormones.md section 1 |
| E2 | N2 to N3 | Prorenin is the inactive precursor of renin | te Riet 2015 (as E1) | [S], standard physiology; not a card line | new card line needed: 06-physiology/04-raas-and-hormones.md section 1, "prorenin is the precursor; receptor-bound prorenin and renin, Nguyen 2002" |
| E3 | N2 and N3 to N4 | Binding of renin to the receptor raises the catalytic efficiency of angiotensinogen conversion fourfold and starts ERK1/2 signalling independent of angiotensin II; binding is specific for renin and prorenin | Nguyen G et al., J Clin Invest 2002;109:1417-1427, PMID 12045255, DOI 10.1172/JCI14276, PMC150992 | abstract, [V] (cell expression system) | same new card line as E2 |
| E4 | N5 to N7 | Converted by ACE (N6) | te Riet 2015 | [V as a review claim] per card | 06-physiology/04-raas-and-hormones.md section 1 |
| E5 | N7 to N8 | Vasoconstriction; proximal and distal sodium retention; aldosterone release; sympathetic facilitation; thirst and vasopressin; growth and fibrosis | Card text; receptor pharmacology in de Gasparo M et al., Pharmacol Rev 2000;52:415-472, PMID 10977869 (AT1 mediates most known actions of angiotensin II); signalling in Forrester SJ et al., Physiol Rev 2018;98:1627-1738, PMID 29873596, DOI 10.1152/physrev.00038.2017 | abstracts, [V] for "AT1 mediates most actions"; the six-item effect list is [S] in the card | 06-physiology/04-raas-and-hormones.md section 1 and Figure spec line 139 |
| E6 | N7 to N9 | Opposes AT1-driven growth; signals through phosphatases, nitric oxide and cGMP; contributes to pressure and renal regulation | de Gasparo 2000, PMID 10977869 | abstract, [V] | new card line needed: 06-physiology/04-raas-and-hormones.md section 1, "AT2 receptor, de Gasparo 2000" |
| E7 | N8 to N10 | Angiotensin II through AT1 on zona glomerulosa cells (with potassium, and ACTH acutely) raises aldosterone; the shared signal is depolarization and calcium entry driving aldosterone synthase | Card | Angiotensin II as the stimulus is tagged [phys] in the card, so [S] here; the depolarization and calcium step is [V] per card, PMIDs 21311022, 23913001, 25907736, 29403011 | 04-primary-aldosteronism/physiology.md lines 11 to 14 |
| E8 | N10 to N11 | Sodium retention through ENaC, potassium and hydrogen ion loss, fibrosis | Funder JW et al., Science 1988;242:583-585, PMID 2845584 (receptor selectivity); PATHWAY-2 mechanisms, PMID 29655877 | [V] per card | 06-physiology/04-raas-and-hormones.md section 3; 03-drugs-resistant/2018-PATHWAY-2-mechanisms.md |
| E9 | N5 to N13 | ACE2 removes one residue from angiotensin I | Donoghue M et al., Circ Res 2000;87:E1-E9, PMID 10969042, DOI 10.1161/01.res.87.5.e1 | [V] per card | 06-physiology/04-raas-and-hormones.md section 1 |
| E10 | N7 to N14 | ACE2 removes one residue from angiotensin II; this is the preferred reaction. Optional annotation: catalytic efficiency 400-fold higher with angiotensin II than with angiotensin I | Vickers C et al., J Biol Chem 2002;277:14838-14843, PMID 11815627, DOI 10.1074/jbc.M200581200 | abstract, [V] (purified enzyme, in vitro) | new card line needed: 06-physiology/04-raas-and-hormones.md section 1, after the sentence "cite it elsewhere": "Vickers 2002, ACE2 400-fold more efficient on Ang II than Ang I". This closes the card's own open citation |
| E11 | N13 to N14 | Converted by ACE (and neprilysin acts on angiotensin I to give 1-7 directly) | Santos RAS et al., Physiol Rev 2018;98:505-553, PMID 29351514, DOI 10.1152/physrev.00023.2016, PMC7203574 | abstract supports "ACE2 and other enzymes form Ang 1-7 from Ang I or Ang II"; the named enzymes on this edge are [S], full text not opened | new card line needed, same section |
| E12 | N14 to N15 | Vasodilation; opposes the classical arm | Santos RAS et al., Proc Natl Acad Sci U S A 2003;100:8258-8263, PMID 12829792, DOI 10.1073/pnas.1432869100 | [V, mouse] per card | 06-physiology/04-raas-and-hormones.md section 1 |
| E13 | N13 to N9 | Angiotensin 1-9 is placed in the non-canonical axis with the AT2 receptor | Paz Ocaranza M et al., Nat Rev Cardiol 2020;17:116-129, PMID 31427727, DOI 10.1038/s41569-019-0244-8, PMC7097090 | abstract lists the axis members, [V] for membership; the specific ligand-receptor pairing is [S], full text not opened | new card line needed, same section |
| E14 | N8 to N3 (feedback) | Angiotensin II suppresses renin release, so blocking the arm raises renin | Card drug table | [S] per card | 06-physiology/04-raas-and-hormones.md lines 84 to 95 |
| E15 | inputs to N3 | Renal perfusion pressure, macula densa sodium chloride delivery, beta-1 stimulation | Card | [S] per card | 06-physiology/04-raas-and-hormones.md section 2 |
| E16 | N6 to N18 | ACE also breaks down bradykinin | not carded | [U] in this base: no card and no source opened. What settles it: any pharmacology review of ACE as kininase II, carded | new card line needed: 03-drugs-resistant/drug-classes.md ACE inhibitor section |
| E17 | N16 to N17 | Neprilysin degrades natriuretic peptides | Card | [S] per card | 06-physiology/04-raas-and-hormones.md section 5 |

#### Drug sites

| id | Class | Acts on | What the drawing should say | Source | Tag and card |
|---|---|---|---|---|---|
| D1 | Direct renin inhibitor (aliskiren) | N3, edge E1 | Plasma renin activity falls while renin concentration rises: name the assay | Card table; efficacy in Gradman AH et al., Circulation 2005;111:1012-1018, PMID 15723979, DOI 10.1161/01.CIR.0000156466.02908.ED | [S] for the assay line (card line 88); [V abstract] for efficacy. 06-physiology/04-raas-and-hormones.md; 03-drugs-resistant/drug-classes.md section 13 |
| D2 | ACE inhibitor | N6, edge E4 (and E16) | Does not inhibit ACE2 | Donoghue 2000, PMID 10969042; Tipnis SR et al., J Biol Chem 2000;275:33238-33243, PMID 10924499, DOI 10.1074/jbc.M002615200 (not inhibited by captopril, lisinopril or enalaprilat) | [V] card for Donoghue; [V abstract] for Tipnis |
| D3 | ARB | N8 | Blocks AT1; angiotensin II rises and still reaches AT2 | Card drug table; de Gasparo 2000 | [S] |
| D4 | ARNI, neprilysin arm (sacubitril) | N16, edge E17 | Raises natriuretic peptides; paired with an ARB, never an ACE inhibitor | Ruilope LM et al., Lancet 2010;375:1255-1266, PMID 20236700, DOI 10.1016/S0140-6736(09)61966-8; McMurray JJV et al., N Engl J Med 2014;371:993-1004, PMID 25176015, DOI 10.1056/NEJMoa1409077; 2024 ESC notes it was first developed for hypertension | [V abstract] that LCZ696 lowered pressure beyond valsartan; the reason for the ARB pairing (angioedema with combined ACE and neprilysin inhibition) is [U] here, no source opened. New card line needed: 03-drugs-resistant/drug-classes.md, an ARNI entry |
| D5 | MRA (spironolactone, eplerenone, finerenone) | N11, edge E8 | Aldosterone itself rises | PATHWAY-2, Lancet 2015;386:2059-2068, PMID 26414968 | [V] card 03-drugs-resistant/2015-PATHWAY-2.md; 06-physiology/04-raas-and-hormones.md |
| D6 | Aldosterone synthase inhibitor (baxdrostat, lorundrostat) | synthesis of N10, edge E7 | Aldosterone falls, unlike an MRA; selectivity over cortisol synthesis is the design problem (93 percent sequence similarity) | Freeman MW et al., N Engl J Med 2023;388:395-405, PMID 36342143, DOI 10.1056/NEJMoa2213169 | [V] card 03-drugs-resistant/2023-BrigHTN.md; 06-physiology/04-raas-and-hormones.md section 3 |
| D7 (optional) | Beta blocker | input to N3 (E15) | Lowers renin release | Card | [S] 06-physiology/04-raas-and-hormones.md section 2 |

Builder notes: the card's own figure spec (06-physiology/04-raas-and-hormones.md lines 137 to 142) already lays this out and agrees with the list above. Evidence for Mas is in mice and for ACE2 kinetics in vitro; draw the counter-regulatory arm as mechanism and say so in the key. The counter-regulatory arm has no approved drug.

---

### Figure 2. Trials by achieved systolic pressure and average number of antihypertensive drugs

What it teaches: reaching a lower systolic pressure takes more drugs, and most trial patients needed two or more.

Rule applied: "not reported" means the place read does not give a mean number of drugs. Where only the abstract was read, the entry says so, because the full text may hold it. Nothing is estimated.

| Trial, arm | Achieved SBP (mm Hg) | Mean number of drugs | Source | Where | Level, tag | Card |
|---|---|---|---|---|---|---|
| SPRINT, intensive | 121.5 over 3.26 y (121.4 at 1 y) | 2.8 | SPRINT Research Group, N Engl J Med 2015;373:2103-2116, PMID 26551272, DOI 10.1056/NEJMoa1511939, PMC4689591 | Results, blood pressure paragraph; Figure 2 legend defines the count as drugs at exit of each visit | PMC full text, [V] | 02-targets-outcomes/2015-SPRINT.md line 41 |
| SPRINT, standard | 134.6 over 3.26 y (136.2 at 1 y) | 1.8 | same | same | PMC full text, [V] | same |
| ACCORD BP, intensive | 119.3 after year 1 | 3.4 (95% CI 3.4 to 3.5) | ACCORD Study Group, N Engl J Med 2010;362:1575-1585, PMID 20228401, DOI 10.1056/NEJMoa1001286, PMC4123215 | Results, blood pressure paragraph | PMC full text, [V] | 02-targets-outcomes/2010-ACCORD-BP.md lines 34 to 35 |
| ACCORD BP, standard | 133.5 after year 1 | 2.1 | same | same | PMC full text, [V] | same |
| ALLHAT, all three arms combined | not reported by arm in the abstract; the abstract gives differences only (amlodipine 0.8 and lisinopril 2 mm Hg above chlorthalidone at 5 y) | 2.0 (SD 1.0) at 5 y, all arms combined; 63% on 2 or more | Outcome paper: JAMA 2002;288:2981-2997, PMID 12479763, DOI 10.1001/jama.288.23.2981. Drug count: Cushman WC et al., J Clin Hypertens 2002;4:393-404, PMID 12461301, DOI 10.1111/j.1524-6175.2002.02045.x | Abstracts | abstract, [V] for the drug count and the differences; arm-level 5-year SBP is [U]: settled by the blood pressure table of the JAMA paper | 02-targets-outcomes/2002-ALLHAT.md line 25. New card line needed: same file, "mean 2.0 (SD 1.0) drugs at 5 y, 63% on 2 or more, PMID 12461301" |
| ACCOMPLISH, benazepril plus amlodipine | 131.6 | not reported in the abstract (every patient took two by design; add-on use is in the full text) | Jamerson K et al., N Engl J Med 2008;359:2417-2428, PMID 19052124, DOI 10.1056/NEJMoa0806182 | Abstract, Results | abstract, [V] for SBP; drug count [U], settled by the Results text on add-on agents | 02-targets-outcomes/2008-ACCOMPLISH.md line 22 |
| ACCOMPLISH, benazepril plus HCTZ | 132.5 | not reported in the abstract | same | same | same | same |
| HOT, three diastolic target groups | not reported in the abstract (abstract gives diastolic falls of 20.3, 22.3, 24.3 mm Hg) | not reported in the abstract | Hansson L et al., Lancet 1998;351:1755-1762, PMID 9635947, DOI 10.1016/S0140-6736(98)04311-6 | Abstract | abstract; achieved SBP and drug use [U], settled by the achieved-pressure table and the step-therapy paragraph of the Lancet paper | 02-targets-outcomes/1998-HOT.md line 24 |
| INVEST, verapamil strategy | not reported in the abstract (abstract gives percent at goal: 65.0% systolic) | not reported as a mean. At 24 months 81.5% took verapamil SR, 62.9% trandolapril, 43.7% HCTZ | Pepine CJ et al., JAMA 2003;290:2805-2816, PMID 14657064, DOI 10.1001/jama.290.21.2805 | Abstract, Results | abstract, [V] for the percentages; achieved SBP and any mean count [U], settled by the full text. Do not sum the percentages into a mean: they omit non-study drugs | not carded. New card needed: 02-targets-outcomes/2003-INVEST.md |
| INVEST, atenolol strategy | not reported in the abstract (64.0% at systolic goal) | not reported as a mean. 77.5% atenolol, 60.3% HCTZ, 52.4% trandolapril | same | same | same | same |
| IDNT, three arms | not reported in the abstract | not reported in the abstract | Lewis EJ et al., N Engl J Med 2001;345:851-860, PMID 11565517, DOI 10.1056/NEJMoa011303 | Abstract | abstract; both [U], settled by the Results paragraph on blood pressure and non-study drugs | not carded. New card needed: 02-targets-outcomes/2001-IDNT.md |
| RENAAL, two arms | not reported in the abstract | not reported in the abstract | Brenner BM et al., N Engl J Med 2001;345:861-869, PMID 11565518, DOI 10.1056/NEJMoa011161 | Abstract | abstract; both [U], settled by the full text | not carded. New card needed: 02-targets-outcomes/2001-RENAAL.md |
| VA NEPHRON-D, two arms | not reported in the abstract | not reported in the abstract | Fried LF et al., N Engl J Med 2013;369:1892-1903, PMID 24206457, DOI 10.1056/NEJMoa1303154 | Abstract | abstract; both [U], settled by the full text | cited in DECK-CORRECTIONS.md line 39, no card. New card needed: 02-targets-outcomes/2013-VA-NEPHRON-D.md |
| ABCD hypertensive cohort, intensive | 132 (132/78) | not reported in the abstract | Estacio RO et al., Diabetes Care 2000;23 Suppl 2:B54-B64, PMID 10860192 (no DOI in PubMed). Companion: N Engl J Med 1998;338:645-652, PMID 9486993, DOI 10.1056/NEJM199803053381003 | Abstract, Results | abstract, [V] for pressure; drug count [U] | not carded. New card needed: 02-targets-outcomes/1998-ABCD.md |
| ABCD hypertensive cohort, moderate | 138 (138/86) | not reported in the abstract | same | same | same | same |
| ABCD normotensive cohort, intensive vs moderate (if wanted) | 128 (128/75) vs 137 (137/81) | not reported in the abstract | Schrier RW et al., Kidney Int 2002;61:1086-1097, PMID 11849464, DOI 10.1046/j.1523-1755.2002.00213.x | Abstract | abstract, [V] for pressure | same new card |
| UKPDS 38, tight | 144 (144/82) | mean not reported; 29% needed 3 or more drugs at 9 years | UKPDS Group, BMJ 1998;317:703-713, PMID 9732337, PMC28659 | per card | [V] per card | 02-targets-outcomes/1998-UKPDS-38.md lines 23 to 24 |
| UKPDS 38, less tight | 154 (154/87) | not reported | same | same | [V] per card | same |
| MDRD, low goal | SBP not reported; the trial reported mean arterial pressure: 93.0 (SD 7.3) during follow-up | not reported in the abstract | Outcome: Klahr S et al., N Engl J Med 1994;330:877-884, PMID 8114857, DOI 10.1056/NEJM199403313301301. Pressure: Lazarus JM et al., Hypertension 1997;29:641-650, PMID 9040451, DOI 10.1161/01.hyp.29.2.641 | Abstract of Lazarus 1997 | abstract, [V] for MAP. Any systolic value for MDRD is a conversion and must not be plotted as measured; drug count [U], settled by the Lazarus full text | not carded. New card needed: 02-targets-outcomes/1994-MDRD.md |
| MDRD, usual goal | MAP 97.7 (SD 7.7) | not reported in the abstract | same | same | same | same |
| AASK, lower goal | 128 (128/78, SD 12/8) | 3.04, reported as drug classes | Wright JT Jr et al., JAMA 2002;288:2421-2431, PMID 12435255, DOI 10.1001/jama.288.19.2421 | Pressure: abstract. Drug classes: Table 2, row "Total No. of drug classes, mean" | Pressure: abstract, [V]. Drug classes: page summary of the publisher's full text, [S] until Table 2 is opened by eye | not carded. New card needed: 02-targets-outcomes/2002-AASK.md |
| AASK, usual goal | 141 (141/85, SD 12/7) | 2.39, reported as drug classes | same | same | same | same |

State of the figure: only SPRINT, ACCORD BP and AASK have both coordinates for each arm; ALLHAT has a drug count pooled across arms and no arm-level systolic in what was read; UKPDS has systolic and a proportion, not a mean. Ten of the fourteen trials cannot be placed on a two-axis plot from what this pass could open. The widely reproduced version of this figure descends from a consensus report (Bakris GL et al., Am J Kidney Dis 2000;36:646-661, PMID 10977801, DOI 10.1053/ajkd.2000.16225), whose abstract states only that more than 65% of people with diabetes and hypertension need two or more drugs to reach 130/80. Its per-trial drug counts are a secondary compilation and were not used.

Two cautions for the builder. A "number of drugs" is counted differently across trials (drugs at visit exit in SPRINT, drug classes in AASK, study drugs only in several others), so the axis needs that said. MDRD and AASK targeted mean arterial pressure and HOT and ABCD targeted diastolic pressure; a systolic axis is a re-reading of those trials.

---

### Figure 3. Nonpharmacologic interventions: dose and systolic effect with and without hypertension

What it teaches: each lifestyle intervention has a dose and an expected systolic fall, larger in hypertension, and the largest ones are comparable to one drug.

Guideline table: the 2025 AHA/ACC guideline has one. Table 12, "Lifestyle and Stress Reduction Interventions to Lower Blood Pressure", Circulation 2025;152:e142 (PMID 40811497, DOI 10.1161/CIR.0000000000001356), modified from the 2017 table (Whelton PK et al., Hypertension 2018;71:1269-1324, PMID 29133354). Read from the owner's guideline PDF, [V e142 Table 12]. It is newer than the 2017 table and addresses the question, so it governs. The engine's card holds only the potassium row and a mention of handgrip: new card lines needed in 00-guidelines/2025-AHA-ACC.md section 7, one per row below.

Guideline's own caution, to be printed with the figure: inclusion criteria and comparators differ between interventions, so the ranges do not rank them against each other.

| Intervention | Dose or goal (Table 12) | SBP change with hypertension (mm Hg) | SBP change without hypertension (mm Hg) | Guideline references for the row | Primary meta-analysis behind it, with its own numbers | Level, tag |
|---|---|---|---|---|---|---|
| Weight loss | Sustained loss of 5% or more of body weight, or BMI down by 3 kg/m2 or more; about 1 mm Hg per kg lost | -6 to -8 | -3 to -5 | Neter 2003; Yang 2023; Fu 2020; 2013 AHA/ACC/TOS obesity guideline | Neter JE et al., Hypertension 2003;42:878-884, PMID 12975389, DOI 10.1161/01.HYP.0000094221.86888.AE: 25 RCTs, 4874 participants; net loss 5.1 kg gave SBP -4.44 (95% CI -5.93 to -2.95) and DBP -3.57; per kg, SBP -1.05 (-1.43 to -0.66). Also Yang S et al., J Clin Hypertens 2023;25:404-415, PMID 37141231 (abstract not read) | Table [V guideline PDF]; Neter [V abstract] |
| DASH eating pattern | Diet rich in fruit, vegetables, whole grains and low-fat dairy, with less saturated and total fat | -5 to -8 | -3 to -7 | Filippou 2020; Fu 2020; Schwingshackl 2019; Gay 2016; 2013 lifestyle guideline | Filippou CD et al., Adv Nutr 2020;11:1150-1160, PMID 32330233, DOI 10.1093/advances/nmaa041: 30 RCTs, 5545 participants; SBP -3.2 (-4.2 to -2.3), DBP -2.5 (-3.5 to -1.5); hypertension status did not modify the effect. Fu J et al., J Am Heart Assoc 2020;9:e016804, PMID 32975166, DOI 10.1161/JAHA.120.016804 (network meta-analysis, 120 articles, 14 923 participants): DASH against usual care, SBP 6.97 lower (95% credible interval 4.50 to 9.47). Trials: Appel LJ et al., N Engl J Med 1997;336:1117-1124, PMID 9099655; Sacks FM et al., N Engl J Med 2001;344:3-10, PMID 11136953 | Table [V guideline PDF]; Filippou and Fu [V abstract]. Note: Filippou's pooled estimate sits below the table's range |
| Sodium reduction | Below 2300 mg/d as the optimal goal, aiming for an ideal below 1500 mg/d | -6 to -8 | -1 to -4 | Aburto 2013; Filippini 2021; Graudal 2020; Lai 2022; 2013 lifestyle guideline; Filippini 2022 | Aburto NJ et al., BMJ 2013;346:f1326, PMID 23558163, DOI 10.1136/bmj.f1326: adults, SBP -3.39 (2.46 to 4.31), DBP -1.54 (0.98 to 2.11). Filippini T et al., Circulation 2021;143:1542-1567, PMID 33586450, DOI 10.1161/CIRCULATIONAHA.120.050371: 85 trials, an approximately linear dose-response over 0.4 to 7.6 g/d with no flattening at either end, steeper in hypertension | Table [V guideline PDF]; both [V abstract]. DASH-Sodium is already cited at 07-matrix-audit/cell-audit.md line 144 |
| Salt substitute (table row; not in the brief's list) | Replace sodium chloride with a substitute of 25 to 30% potassium chloride | -5 to -7 | -5 | Greenwood 2024; Neal 2021 (SSaSS); Aliasgharzadeh 2022; Tsai 2022 | Neal B et al., N Engl J Med 2021;385:1067-1077, PMID 34459569 (abstract not read in this pass) | Table [V guideline PDF]; no primary number given here |
| Potassium | 3500 to 5000 mg/d, ideally from diet, or a moderate supplement below 80 mmol | -6 | -3 to -6 | Aburto 2013; Filippini 2020; Filippini 2017 | Aburto NJ et al., BMJ 2013;346:f1378, PMID 23558164, DOI 10.1136/bmj.f1378: 22 RCTs, 1606 participants; SBP -3.49 (1.82 to 5.15), DBP -1.96; the effect was seen in hypertension and not in those without it; SBP -7.16 (1.91 to 12.41) at an intake of 90 to 120 mmol/d. Filippini T et al., Int J Cardiol 2017;230:127-135, PMID 28024910, DOI 10.1016/j.ijcard.2016.12.048: in hypertension SBP -4.48 (3.07 to 5.90), DBP -2.96. Filippini T et al., J Am Heart Assoc 2020;9:e015719, PMID 32500831, DOI 10.1161/JAHA.119.015719: U-shaped relation, the fall weakening above a 30 mmol/d difference and pressure rising above about 80 mmol/d | Table [V guideline PDF, already in card line 86]; all three [V abstract] |
| Alcohol moderation | Abstinence as the optimal goal; in drinkers, cut intake by more than half to at most 2 drinks/d in men or 1 in women | -4 to -6 | -3 | Roerecke 2017 | Roerecke M et al., Lancet Public Health 2017;2:e108-e120, PMID 29253389, DOI 10.1016/S2468-2667(17)30003-8: 36 trials, 2865 participants; no significant fall at 2 or fewer drinks/d at baseline; at 6 or more drinks/d with about a 50% cut, SBP -5.50 (-6.70 to -4.30), DBP -3.97 (-4.70 to -3.25) | Table [V guideline PDF]; Roerecke [V abstract] |
| Aerobic exercise | 90 to 150 min/wk at 65 to 75% of heart rate reserve | -4 to -8 | -2 to -7 | Fu 2020; Cornelissen 2013; Edwards 2023; 2013 lifestyle guideline; Rijal 2024 | Cornelissen VA, Smart NA, J Am Heart Assoc 2013;2:e004473, PMID 23525435, DOI 10.1161/JAHA.112.004473 (93 trials, 5223 participants): endurance SBP -3.5 (-4.6 to -2.3) overall; -8.3 (-10.7 to -6.0) in hypertension, -2.1 (-3.3 to -0.83) in prehypertension, -0.75 (-2.2 to 0.69) with normal pressure. Edwards JJ et al., Br J Sports Med 2023;57:1317-1326, PMID 37491419, DOI 10.1136/bjsports-2022-106503 (270 trials, 15 827 participants): -4.49/-2.53 | Table [V guideline PDF]; both [V abstract] |
| Dynamic resistance | 90 to 150 min/wk at 50 to 80% of 1-repetition maximum; 6 exercises, 3 sets each, 10 repetitions per set | -2 to -7 | -2 to -5 | Cornelissen 2013; Edwards 2023; Henkin 2023; MacDonald 2016 | MacDonald HV et al., J Am Heart Assoc 2016;5:e003231, PMID 27680663, DOI 10.1161/JAHA.116.003231 (64 studies, 2344 participants): SBP -3.0, DBP -2.1 overall; about 6/5 in hypertension, 3/3 in prehypertension, 0/1 with normal pressure. Cornelissen 2013: SBP -1.8 (-3.7 to -0.011). Edwards 2023: -4.55/-3.04 | Table [V guideline PDF]; all [V abstract] |
| Isometric resistance | Handgrip 4 x 2 min with 1 min rest, at 30 to 40% of maximum voluntary contraction, 3 sessions/wk | -5 to -10 | -4 to -6 | Fu 2020; Carlson 2014; Cornelissen 2013; Edwards 2023; Edwards 2022; Hansford | Carlson DJ et al., Mayo Clin Proc 2014;89:327-334, PMID 24582191, DOI 10.1016/j.mayocp.2013.10.030 (9 trials, 223 participants): SBP -6.77 (-7.93 to -5.62), DBP -3.96. Cornelissen 2013 (5 groups): -10.9 (-14.5 to -7.4). Edwards 2023: -8.24/-4.00, ranked first for SBP (SUCRA 98.3%) | Table [V guideline PDF]; all [V abstract]. Small trials: say so on the figure |
| Transcendental meditation, slow breathing (table rows; not in the brief's list) | 2 x 20 min/d; device-guided breathing below 10 breaths/min for 15 min/d | -5 to -7; -5 | -5; -5 | Fu 2020; Ooi 2017 | Fu 2020 as above | Table [V guideline PDF]. COR 2b for both, card line 89 |

Three things the figure should carry. The table's ranges are the guideline's approximations and are wider than several of the pooled estimates behind them. Potassium "without hypertension" is given as -3 to -6 in the table, while Aburto 2013 found no effect in people without hypertension: a divergence between the table and one of its own references, worth a footnote. The potassium dose has a ceiling: Filippini 2020 found pressure rising at supplements above about 80 mmol/d, which is the reason for the table's "below 80 mmol".

---

### Figure 4. Usual blood pressure and vascular mortality by decade of age (Prospective Studies Collaboration)

What it teaches: vascular mortality rises log-linearly with usual pressure from at least 115 over 75, with no threshold, at every age.

Source: Lewington S, Clarke R, Qizilbash N, Peto R, Collins R; Prospective Studies Collaboration. Lancet 2002;360:1903-1913. PMID 12493255. DOI 10.1016/S0140-6736(02)11911-8. Correction: Lancet 2003;361:1060. Level read: abstract only. Not carded: new card needed, 02-targets-outcomes/2002-PSC.md.

Claims and numbers exactly as the abstract gives them, all [V abstract]:

| Item | Value |
|---|---|
| Design | Meta-analysis of individual participant data, 61 prospective observational studies |
| Participants | One million adults with no vascular disease recorded at baseline |
| Follow-up | 12.7 million person-years |
| Deaths at ages 40 to 89 | About 56 000 vascular (12 000 stroke, 34 000 ischaemic heart disease, 10 000 other vascular) and 66 000 other |
| Exposure | "Usual" pressure: corrected for regression dilution, related to mortality in each decade of age at death |
| Lower limit of the relation | The proportional difference in risk per given absolute difference in usual pressure is about the same down to at least 115 systolic and 75 diastolic, below which there is little evidence |
| Ages 40 to 69, per 20 mm Hg usual systolic (or about 10 mm Hg usual diastolic) | More than a twofold difference in stroke death rate; twofold differences in death rates from ischaemic heart disease and from other vascular causes |
| Ages 80 to 89 against 40 to 49 | Proportional differences about half as extreme; annual absolute differences in risk greater in old age |
| Sex and stroke type | Age-specific associations similar in men and women, and for cerebral haemorrhage and cerebral ischaemia |
| Which index | For prediction from a single measurement, the mean of systolic and diastolic is slightly more informative than either alone; pulse pressure much less |
| Conclusion | No evidence of a threshold down to at least 115/75 |

Wording points for the builder, each a place the common slide goes wrong:
1. The paper says "vascular mortality", by cause. "Cardiovascular mortality doubles" is a fair shorthand only for ischaemic heart disease and other vascular death; for stroke the abstract says more than twofold.
2. The doubling statement is made for ages 40 to 69. At 80 to 89 the relative slope is about half as steep, so one doubling line across all decades misstates the paper.
3. The 20 over 10 increment is of usual pressure, not of a single office reading.
4. It is observational: an association across people, not the effect of lowering pressure in one of them. The engine's rule "an association is not an order" applies.

Not available at the level read, all [U]: the age-specific hazard ratios per 20 mm Hg lower usual systolic for each decade and each cause (the numbers needed to draw five sloped lines to scale), and the absolute death rates on the vertical axis. What settles it: the paper's figures of stroke and ischaemic heart disease mortality by decade and their floating absolute risks, opened in the Lancet full text. Until then the figure can be drawn only as a schematic of the stated claims (parallel log-linear lines by decade, steeper relative slope at younger age, higher absolute level at older age), and should say it is a schematic.

---

### Figure 5. Two-drug combinations: preferred, acceptable, avoided

What it teaches: combine across mechanisms, never within the renin-angiotensin system, and know which preferences rest on an outcome trial and which on pressure alone.

Newest guidance that addresses it: 2025 AHA/ACC (Section 5.2.4, e149 to e153, guideline PDF) and 2024 ESC (Section 8.3 and Recommendation Table 16, advance article pages 49 to 51; McEvoy JW et al., Eur Heart J 2024;45(38):3912-4018, PMID 39210715, DOI 10.1093/eurheartj/ehae178, guideline PDF). The engine's ESC card says its recommendation tables did not come through automated extraction; Recommendation Table 16 was read here from the owner's PDF, so the Class and Level labels below can replace the card's [S] tags. Card paths: 00-guidelines/2025-AHA-ACC.md section 8; 00-guidelines/2024-ESC.md lines 45 to 46; 00-guidelines/2023-ESH.md line 55.

#### What each guideline says

| Statement | 2025 AHA/ACC | 2024 ESC | Tag |
|---|---|---|---|
| Start with two drugs | Stage 2: two first-line agents of different classes, ideally one pill, COR 1, LOE B-R. Stage 1: a single agent is reasonable, COR 2a, LOE C-EO | Combination for most with confirmed hypertension (140/90 or higher), Class I, Level B; single pill, Class I, Level B. Exceptions: age 85 or older, symptomatic orthostatic hypotension, moderate to severe frailty, elevated pressure with an indication | [V e149] and [V guideline PDF, Rec Table 16] |
| Preferred pair | Supportive text: available trial evidence supports a RAS blocker with either a thiazide-type diuretic or a dihydropyridine CCB as initial therapy; few trials compare combinations head to head | A RAS blocker (ACE inhibitor or ARB) with a dihydropyridine CCB or a diuretic | [V e152] and [V guideline PDF] |
| Three drugs | Preferred triple is ACE inhibitor or ARB, CCB and thiazide-like diuretic (Figure 8) | RAS blocker, dihydropyridine CCB and thiazide or thiazide-like diuretic, Class I, Level B | [V e178] and [V guideline PDF] |
| Two RAS blockers | ACE inhibitor, ARB and/or renin inhibitor together: COR 3 Harm, LOE A | ACE inhibitor with ARB: Class III, Level A | [V e149] and [V guideline PDF] |
| Same class or same system | Avoid two drugs of one class, or two that act on the same control system | not stated as a recommendation | [V e153] |
| Stated exceptions | Thiazide-type with potassium-sparing diuretic; thiazide-type with loop diuretic; dihydropyridine with nondihydropyridine CCB in selected patients | not stated | [V e153] |
| Beta blocker with nondihydropyridine CCB | Avoid routine use: bradycardia and heart block (Table 13 comment) | Should not be combined | [V e150 Table 13] and [V guideline PDF, Section 9] |
| Beta blocker in a pair | Reserved for compelling indications | Combine with any other major class when there is a compelling indication (angina, post-infarction, HFrEF, rate control), Class I, Level A | [V e149] and [V guideline PDF] |

#### The grid, as plain data

| Pair | Standing | Trial or analysis behind it | Numbers | Level, tag | Card |
|---|---|---|---|---|---|
| ACE inhibitor or ARB + dihydropyridine CCB | Preferred (both guidelines) | ACCOMPLISH: Jamerson K et al., N Engl J Med 2008;359:2417-2428, PMID 19052124, DOI 10.1056/NEJMoa0806182 | 11 506 patients; primary outcome 9.6% vs 11.8%, HR 0.80 (0.72 to 0.90) for benazepril plus amlodipine against benazepril plus HCTZ; pressures 131.6/73.3 vs 132.5/74.4 | abstract, [V] | 02-targets-outcomes/2008-ACCOMPLISH.md |
| ACE inhibitor or ARB + thiazide or thiazide-like diuretic | Preferred (both guidelines) | Guideline text; class rationale that the pair offsets potassium effects | none | [V e149 synopsis] | 00-guidelines/2025-AHA-ACC.md section 8 |
| Dihydropyridine CCB + thiazide-type diuretic | Acceptable: two first-line classes of different mechanism; no head-to-head outcome trial in this base | none carded | none | [U]: no card and no trial opened. What settles it: a carded outcome trial of this pair | new card line needed if the cell is to carry a trial |
| Beta blocker + another major class | Acceptable with a compelling indication | Guideline text | none | [V guideline PDF, ESC Rec Table 16] | 00-guidelines/2024-ESC.md line 45 |
| Beta blocker + thiazide | Acceptable with a compelling indication; the older default, displaced | ASCOT-BPLA: Dahlof B et al., Lancet 2005;366:895-906, PMID 16154016, DOI 10.1016/S0140-6736(05)67185-1 | 19 257 patients; amlodipine adding perindopril against atenolol adding bendroflumethiazide: primary endpoint HR 0.90 (0.79 to 1.02), stroke 0.77 (0.66 to 0.89), all-cause death 0.89 (0.81 to 0.99), new diabetes 0.70 (0.63 to 0.78) | abstract, [V] | not carded. New card needed: 02-targets-outcomes/2005-ASCOT-BPLA.md |
| Thiazide-type + potassium-sparing diuretic; thiazide-type + loop | Acceptable: named exceptions to the same-class rule | Guideline text | none | [V e153] | 03-drugs-resistant/diuretics-in-depth.md |
| ACE inhibitor + ARB | Avoided: COR 3 Harm, LOE A; Class III, Level A | ONTARGET: N Engl J Med 2008;358:1547-1559, PMID 18378520, DOI 10.1056/NEJMoa0801317. VA NEPHRON-D: N Engl J Med 2013;369:1892-1903, PMID 24206457, DOI 10.1056/NEJMoa1303154 | ONTARGET: no benefit (RR 0.99), renal dysfunction 13.5% vs 10.2%, pressure 2.4/1.4 lower. VA NEPHRON-D: 1448 patients, stopped early; primary HR 0.88 (0.70 to 1.12); hyperkalemia 6.3 vs 2.6 and acute kidney injury 12.2 vs 6.7 events per 100 person-years | ONTARGET [V] per card; VA NEPHRON-D [V abstract] | 02-targets-outcomes/2008-ONTARGET.md; DECK-CORRECTIONS.md line 39 |
| ACE inhibitor or ARB + direct renin inhibitor | Avoided: COR 3 Harm, LOE A | ALTITUDE: Parving HH et al., N Engl J Med 2012;367:2204-2213, PMID 23121378, DOI 10.1056/NEJMoa1208799 | 8561 patients, stopped early; primary HR 1.08 (0.98 to 1.20); potassium 6 mmol/L or higher 11.2% vs 7.2%; hypotension 12.1% vs 8.3% | abstract, [V] | not carded: 03-drugs-resistant/drug-classes.md line 69 tags ONTARGET and ALTITUDE "not opened". New card line needed there |
| Beta blocker + nondihydropyridine CCB | Avoided: bradycardia and heart block | Guideline text | none | [V e150 Table 13; V ESC Section 9] | 00-guidelines/2024-ESC.md line 45 |
| Two drugs of one class | Avoided | Guideline text | none | [V e153] | none |

Why two drugs at all, as an optional caption line: in 42 factorial trials (10 968 participants), adding a drug of another class gave about five times the extra systolic fall of doubling the first drug's dose (ratio 0.22, 95% CI 0.19 to 0.25) (Wald DS et al., Am J Med 2009;122:290-300, PMID 19272490, DOI 10.1016/j.amjmed.2008.09.038; [V abstract]; cited by the 2025 guideline as its reference 2 for this section).

Divergence to record, not to resolve silently: neither newest guideline ranks ACE inhibitor plus CCB above ACE inhibitor plus thiazide. The 2025 text does not cite ACCOMPLISH in this section and the 2024 ESC text does not cite it at all; both name the two pairs as equally preferred. A figure that draws CCB as "preferred" and thiazide as merely "acceptable" follows ACCOMPLISH and not the guidelines. Under the owner's rule that the newest guidance addressing the question wins, the two pairs share one tier and ACCOMPLISH is shown as the one outcome trial between them, with its comparator (hydrochlorothiazide, not chlorthalidone) named. ESH 2023 agrees with the shared tier (card 00-guidelines/2023-ESH.md line 55).

---

### Figure 6. The KDIGO CKD heat map: GFR and albuminuria categories and the risk colour of each cell

What it teaches: prognosis in CKD is read from two axes at once, and albuminuria moves a patient across risk bands at any GFR.

Which edition: the grid and its thresholds are those of KDIGO 2012. The KDIGO 2024 CKD guideline (Kidney Int 2024;105(4S):S117-S314, PMID 38490803, DOI 10.1016/j.kint.2023.10.018) has no abstract in PubMed and its text was not opened, so "unchanged in 2024" is [S]: it rests on the engine's card (00-guidelines/KDIGO-2021-BP-CKD.md line 80, itself [S]) and on the 2026 AHA/ACC/ADA/ASN guideline, which reproduces the KDIGO heat map as its Figure 2 and uses the same categories (owner's PDF; Ndumele CE et al., J Am Coll Cardiol 2026;87(22S), DOI 10.1016/j.jacc.2026.03.056). What settles it: Figure 1 or 2 of the KDIGO 2024 PDF.

#### Axes

| GFR category | eGFR (mL/min/1.73 m2) | Descriptor (KDIGO 2012) |
|---|---|---|
| G1 | 90 or higher | Normal or high |
| G2 | 60 to 89 | Mildly decreased |
| G3a | 45 to 59 | Mildly to moderately decreased |
| G3b | 30 to 44 | Moderately to severely decreased |
| G4 | 15 to 29 | Severely decreased |
| G5 | below 15 | Kidney failure |

| Albuminuria category | Urine ACR (mg/g) | Descriptor |
|---|---|---|
| A1 | below 30 | Normal to mildly increased |
| A2 | 30 to 300 | Moderately increased |
| A3 | above 300 | Severely increased |

Thresholds: [V, PMC full text] from Chen TK, Knicely DH, Grams ME, JAMA 2019;322:1294-1304, PMID 31573641, DOI 10.1001/jama.2019.14745, PMC7015670, which states the six GFR categories and three ACR categories and attributes the figure to KDIGO 2012. The descriptors are [S] (standard KDIGO wording, not in the text read). In SI units the ACR boundaries are 3 and 30 mg/mmol [S].

#### The 18 cells

| | A1 | A2 | A3 |
|---|---|---|---|
| G1 | green | yellow | orange |
| G2 | green | yellow | orange |
| G3a | yellow | orange | red |
| G3b | orange | red | red |
| G4 | red | red | red |
| G5 | red | red | red |

Colour key, [V, PMC full text, Chen 2019 figure legend]: green, low risk (no CKD if there is no other marker of kidney disease); yellow, moderately increased risk; orange, high risk; red, very high risk. The risk is of CKD progression among other outcomes.

Cell assignment, level and tag: the split between the non-red and red cells is [V, guideline PDF]: the 2026 AHA/ACC/ADA/ASN guideline's footnote names moderate to high risk as G1 to G2 with A2 to A3, G3a with A1 to A2 and G3b with A1, and very high risk as G3a with A3, G3b with A2 to A3 and G4 to G5. That matches the grid above cell for cell. Which of the non-red cells is yellow and which is orange is [S]: it is the standard KDIGO 2012 assignment and no text opened in this pass states it cell by cell. What settles it: the KDIGO figure itself.

One boundary to rule on before drawing: KDIGO writes A2 as 30 to 300 and A3 as above 300 mg/g; the 2026 AHA/ACC/ADA/ASN footnote writes A2 as 30 to below 300 and A3 as 300 or higher. A value of exactly 300 falls in different cells. KDIGO owns the classification, so the grid uses KDIGO's wording and the divergence is recorded here.

Card: new card needed, 00-guidelines/KDIGO-2024-CKD.md (or a section in KDIGO-2021-BP-CKD.md under its existing "CKD criteria" heading), holding the two axis tables, the 18 cells and the tags above. Engine note: this figure is a prognosis grid. Under the engine's rule a reduced eGFR is the kidney as a cause and albuminuria is damage, so the two axes of this figure are not the same kind of thing on the map.

---

### Figure 7. Renal denervation, sham-controlled trials: between-group difference in ambulatory systolic pressure

What it teaches: against sham, second-generation renal denervation lowers ambulatory systolic pressure by a few mm Hg, about one drug's worth, and the on-drug trials are the least consistent.

All differences are denervation minus sham, in mm Hg; negative favours denervation.

| Trial | Device | Background | n (RDN/sham) | Ambulatory endpoint | Time point | Difference (interval) | Primary met | Source | Level, tag | Card |
|---|---|---|---|---|---|---|---|---|---|---|
| SPYRAL HTN-OFF MED Pivotal | RF, multi-electrode | Off drugs | 331 (166/165) | 24-h SBP | 3 months | -3.9 (Bayesian 95% credible interval -6.2 to -1.6) | Yes | Bohm M et al., Lancet 2020;395:1444-1451, PMID 32234534, DOI 10.1016/S0140-6736(20)30554-7 | abstract, [V] | 03-drugs-resistant/2020-SPYRAL-HTN-OFF-MED-Pivotal.md |
| SPYRAL HTN-ON MED, full trial | RF, multi-electrode | On 1 to 3 drugs | 337 (206/131) | 24-h SBP | 6 months | -1.9 (95% CI -4.4 to 0.5), P=0.12 | No | Kandzari DE et al., J Am Coll Cardiol 2023;82:1809-1823, PMID 37914510, DOI 10.1016/j.jacc.2023.08.045 | abstract, [V] | 03-drugs-resistant/2023-SPYRAL-HTN-ON-MED.md |
| SPYRAL HTN-ON MED, pilot (subset of the full trial; do not plot as a separate trial) | RF | On 1 to 3 drugs | 80 (38/42) | 24-h SBP | 6 months | -7.4 (-12.5 to -2.3) | n/a | Kandzari DE et al., Lancet 2018;391:2346-2355, PMID 29803589, DOI 10.1016/S0140-6736(18)30951-6 | abstract, [V] | same |
| RADIANCE-HTN SOLO | Ultrasound | Off drugs | 146 (74/72) | Daytime ambulatory SBP | 2 months | -6.3 (95% CI -9.4 to -3.1) | Yes | Azizi M et al., Lancet 2018;391:2335-2345, PMID 29803590, DOI 10.1016/S0140-6736(18)31082-1 | abstract, [V] | 03-drugs-resistant/2018-RADIANCE-HTN-SOLO.md |
| RADIANCE-HTN TRIO | Ultrasound | Resistant, on a triple single pill | 136 (69/67) | Daytime ambulatory SBP | 2 months | median difference -4.5 (95% CI -8.5 to -0.3) | Yes | Azizi M et al., Lancet 2021;397:2476-2486, PMID 34010611, DOI 10.1016/S0140-6736(21)00788-1 | abstract, [V] | 03-drugs-resistant/2021-RADIANCE-HTN-TRIO.md |
| RADIANCE II | Ultrasound | Off drugs | 224 (150/74) | Daytime ambulatory SBP | 2 months | -6.3 (95% CI -9.3 to -3.2) | Yes | Azizi M et al., JAMA 2023;329:651-661, PMID 36853250, DOI 10.1001/jama.2023.0713, PMC9975904 | abstract, [V] | 03-drugs-resistant/2023-RADIANCE-II.md |
| TARGET BP I | Alcohol | On 2 to 5 drugs | 301 (148/153) | 24-h SBP | 3 months | -3.2 (95% CI -6.3 to 0.0), P=0.0487 | Yes, marginal | Kandzari DE et al., Circulation 2024;149:1875-1884, PMID 38587557, DOI 10.1161/CIRCULATIONAHA.124.069291 | abstract, [V] | 03-drugs-resistant/2024-TARGET-BP-I.md |
| SYMPLICITY HTN-3 (first generation) | RF, single electrode | Severe resistant | 535 (364/171) | 24-h SBP (secondary; primary was office) | 6 months | -1.96 (95% CI -4.97 to 1.06) | No | Bhatt DL et al., N Engl J Med 2014, PMID 24678939 | [V] per card | 03-drugs-resistant/renal-denervation.md section 2 |
| REQUIRE | Ultrasound | Resistant, on drugs (Japan, South Korea) | 143 (72/71) | 24-h SBP | 3 months | -0.1 (95% CI -5.5 to 5.3), P=0.971 | No | Kario K et al., Hypertens Res 2022;45:221-231, PMID 34654905, DOI 10.1038/s41440-021-00754-7, PMC8766280 | abstract, [V] | not carded. New card needed: 03-drugs-resistant/2022-REQUIRE.md |
| Iberis-HTN | RF, multi-electrode | On standardized triple therapy (China) | 217 (107/110) | 24-h SBP | 6 months | -9.4 (95% CI -12.8 to -5.9) | Yes | Jiang X et al., Circulation 2024;150:1588-1598, PMID 39229700, DOI 10.1161/CIRCULATIONAHA.124.069215, PMC11548818 | abstract, [V] | not carded. New card needed: 03-drugs-resistant/2024-Iberis-HTN.md |
| Netrod RDN | RF, six-electrode | China | 205 (139/66) per the meta-analysis table | 24-h SBP | 6 months | not available: PubMed holds no abstract | n/a | Li Y et al., Eur Heart J 2024;45:4761-4764, PMID 39431289, DOI 10.1093/eurheartj/ehae703, PMC11578641 | [U]: settled by opening the PMC full text | not carded |

#### The pooled estimate, checked

The engine's card (03-drugs-resistant/renal-denervation.md section 4, last table row) holds "-4.4 (95% CI -6.1 to -2.7)" for 24-h systolic pressure across ten sham-controlled trials, tagged [S] with the original not opened, and notes that an audit corrected the sign of the interval.

Checked against the original: Vukadinovic D, Lauder L, Kandzari DE, et al. Circulation 2024;150:1599-1611. PMID 39355923. DOI 10.1161/CIRCULATIONAHA.124.069709. PMC11560572 (abstract and PMC full text read).

| Item | Value | Tag |
|---|---|---|
| Trials and patients | Ten trials graded high quality, 2478 patients, on or off drugs | [V] |
| 24-h SBP, RDN minus sham | -4.4 (95% CI -6.1 to -2.7); the journal abstract prints it as a reduction of 4.4 (2.7 to 6.1) | [V] |
| 24-h DBP | -2.6 (-3.6 to -1.5) | [V] |
| Office SBP | -6.6 (-9.7 to -3.6) | [V] |
| Daytime SBP | -5.2 (-7.6 to -2.8) | [V, PMC full text] |
| Heterogeneity, 24-h SBP | I2 68%; sources named as Iberis-HTN and Netrod RDN | [V, PMC full text] |
| 24-h SBP without those two | -3.3 (-4.3 to -2.2), I2 5% | [V, PMC full text] |
| On-drug versus off-drug trials | No difference (P for interaction 0.62 for 24-h SBP) | [V] |
| By modality, ambulatory SBP | RF -5.2; ultrasound -4.8; alcohol -2.4; P for interaction 0.18 | [V, PMC full text] |

Verdict on the card: the sign and the interval are correct as the card now holds them. A negative point estimate with a negative interval, -6.1 to -2.7, is what the paper reports, and it is consistent with the individual trials above, whose estimates run from -0.1 to -9.4. The tag can be promoted from [S] to [V] with PMID 39355923: new card line needed in 03-drugs-resistant/renal-denervation.md section 4, replacing the secondary attribution, and adding the estimate without the two Chinese trials, -3.3 (-4.3 to -2.2), since that is the figure closest to the six trials the card lists. The same check should be repeated wherever the card's row is quoted (03-drugs-resistant/resistant-htn-algorithm.md), under the rule that a number corrected in a card is corrected everywhere.

Cautions for the builder:
1. The endpoints differ. RADIANCE trials report daytime ambulatory systolic pressure and the others 24-hour; TRIO reports a median difference; SPYRAL OFF MED reports a Bayesian credible interval. A single forest axis needs each row labelled, or two panels.
2. SPYRAL ON MED's pilot is inside the full trial. Plot one of them.
3. The trials in the pooled estimate are not the six in the card's table: the ten include first-generation and Chinese trials. Do not draw the pooled diamond under six rows as if it summarised them.
4. No trial has cardiovascular outcomes; the 2025 guideline gives COR 2b, LOE B-R (card 00-guidelines/2025-AHA-ACC.md section 10).

---

### Sources opened in this pass

PubMed abstracts (retrieved from PubMed, DOIs as given beside each entry above): 14657064, 11565517, 11565518, 24206457, 9486993, 10860192, 11849464, 8114857, 12435255, 12493255, 23121378, 10977801, 12461301, 9040451, 7574193, 12479763, 9635947, 19052124, 12975389, 32330233, 32975166, 23558163, 33586450, 23558164, 32500831, 29253389, 23525435, 37491419, 27680663, 24582191, 19272490, 28024910, 39355923, 38490803 (no abstract), 10924499, 11815627, 12045255, 29351514, 29873596, 31427727, 10977869, 20236700, 15723979, 25176015, 16154016, 34654905, 39229700, 39431289 (no abstract).

PubMed Central full text: PMC4689591 (SPRINT), PMC4123215 (ACCORD BP), PMC28659 (UKPDS 38), PMC11560572 (renal denervation meta-analysis), PMC7015670 (CKD review holding the KDIGO 2012 categories and colour key).

Owner's guideline PDFs, read locally: 2025 AHA/ACC (Table 12 at e142; Section 5.2.4 at e149 to e153; Table 13 at e150 to e152), 2024 ESC (Section 8.3 and Recommendation Table 16), 2026 AHA/ACC/ADA/ASN CKM guideline (Figure 2 legend and the risk-category footnote).

Publisher page, through a page summary only: JAMA 2002;288:2421 (AASK Table 2).

Not opened, and what each would settle: NEJM full texts of IDNT, RENAAL, VA NEPHRON-D, ACCOMPLISH, MDRD and ABCD and the Lancet full text of HOT (achieved systolic pressure and drug counts for Figure 2); JAMA full texts of ALLHAT and INVEST (arm-level systolic pressure; any mean drug count); the Lancet full text of the Prospective Studies Collaboration (age-specific hazard ratios and absolute rates for Figure 4); the KDIGO 2024 PDF (confirmation that the grid is unchanged, and the yellow and orange cells); the Netrod full text in PMC.

---

# Terminology: the map's names against the field's (17 Dec 2026)

Owner: align the profiles with the Braunwald, WHO and ACC/AHA classifications. The seat checked all 75 names in the two pockets. Its report follows whole.

## TERMINOLOGY seat: aligning RAMANI's map names with Braunwald, WHO and ACC/AHA

Owner question (17 Dec 2026): align the profiles with the Braunwald, WHO and ACC/AHA classifications, so the
terminology on the map is the terminology a fellow already knows.

Read-only review. Nothing under `/home/claude/ramani` was changed.

### What the sources actually classify, and what they do not

This has to be said before any table, because three of the four sources do not classify what the map classifies.

- **2025 AHA/ACC** classifies **blood pressure level** and **lists identifiable causes**. Its framework is normal
  below 120 systolic and below 80 diastolic, elevated 120 to 129 systolic with diastolic below 80, stage 1
  hypertension 130 to 139 systolic or 80 to 89 diastolic, stage 2 at or above 140 systolic or at or above 90
  diastolic (Top Ten Messages, item 4, p e115). Its cause taxonomy is Table 10, "Causes of Secondary Hypertension
  With Indications for Additional Testing and Diagnostic Screening Tests" (pp e133 to e135), split into common and
  uncommon. It classifies no pattern and no mechanism.
- **2024 ESC** also classifies level, and replaces the old grade scheme with three categories: non-elevated BP,
  elevated BP and hypertension, recommended in place of optimal, normal, high-normal and grades 1 to 3 (Table 4,
  Revised recommendations, item 6). Section 6, "Definition and classification of elevated blood pressure and
  hypertension", defines non-elevated BP as a systolic below 120 with a diastolic below 70, and says in its own
  text that it avoids the words normal, optimal and normotension because these are treatment categories and not
  prognostic ones. It is the **only** source that classifies the map's **pattern axis**, in section
  9.4, "Isolated systolic and diastolic hypertension" (pp 62 to 63), with 9.4.1 defining isolated systolic
  hypertension, 9.4.4 defining isolated diastolic hypertension, and section 9.1.1 and 9.4.3 naming the combined
  pattern "systolic and diastolic hypertension" and "combined systolic-diastolic hypertension".
- **Braunwald 12e ch 26** (Bakris and Sorrentino) organizes **mechanisms**, not phenotypes: PATHOPHYSIOLOGY runs
  Pressure Natriuresis and Salt Sensitivity (p 473), Renin-Angiotensin-Aldosterone System (p 474), Sympathetic
  Nervous System (p 476), Natriuretic Peptides (p 477), Endothelium (p 477), Arterial Stiffness in Hypertension
  (p 478), then Obesity under predisposition (p 478). Its cause taxonomy is DIAGNOSTIC APPROACH FOR SECONDARY
  HYPERTENSION (p 484), split into Endocrine Causes, Nonendocrine Causes and Nonlifestyle, Nonendocrine Causes.
  That mechanism list is the closest thing in the literature to the map's **column axis**, and it is a list of
  sections in a chapter, not a classification.
- **WHO has no phenotype taxonomy at all.** The 2021 WHO guideline for the pharmacological treatment of
  hypertension in adults states in its executive summary that it is focused on routine primary care and does not
  address the treatment of hypertensive emergencies or urgencies, secondary forms of hypertension, or resistant
  hypertension (Al-Makki et al., Hypertension 2022;79:293, PMID 34775787, PMC8654104, open access). It carries no
  BP category table; its only thresholds are a treatment threshold of 140 over 90 and targets. The **older
  WHO/ISH classification** (1999 WHO-ISH Guidelines, J Hypertens 1999;17:151, PMID 10067786) is a level
  classification: optimal, normal, high-normal, grade 1 (mild), grade 2 (moderate), grade 3 (severe), plus
  isolated systolic hypertension as a category at or above 140 systolic with diastolic below 90, each of grade 1
  and ISH carrying a borderline subgroup. It names no column, no combined category and no diastolic-only
  category. So in both WHO documents the answer for almost every name below is the same, and that is the finding:
  **WHO does not name it.**

Consequence for the whole review: the row axis has standard names, from ESC 2024 only, for three of its five rows.
The column axis has standard names for the **mechanisms and causes inside** the columns, from Braunwald's section
headings and the AHA/ACC cause table, and no standard name for the columns themselves. The 30 intersections have
no names anywhere, by construction, and the 30-cell matrix is the owner's teaching framework and not a guideline
classification.

Counts across the whole review: **75 names** (hypertension 5 rows, 6 columns, 30 cells = 41; cardiorenal 4 rows, 6
columns, 24 cells = 34, two of them vacant and unnamed). **KEEP 27, RENAME 11, OURS 35**, with 2 vacant cells
carrying no name to rule on.

By part: hypertension 41 names, KEEP 15, RENAME 3, OURS 23. Cardiorenal 34 names, KEEP 12, RENAME 8, OURS 12, with
2 vacant. The brief's figure of 51 is the hypertension map in full plus the cardiorenal rows and columns, which
comes to KEEP 20, RENAME 6, OURS 25; the 24 cardiorenal cells make up the other 24.

---

## Part 1. Hypertension

Page numbers are the print pages of the sources. "Not named" means the source has no name for that thing, which for
WHO is almost always the answer and is itself the ruling.

### 1a. The five rows

| Where | Our name now | Braunwald 12e ch 26 | 2025 AHA/ACC | 2024 ESC | WHO | VERDICT | Name to use | AKA to carry | Reason |
|---|---|---|---|---|---|---|---|---|---|
| row `ish` | Isolated systolic | names it a syndrome and ties it to arterial stiffness, p 478 | Not a category; used only in cited trial titles | "Isolated systolic hypertension", s 9.4.1, p 62, systolic at or above 140 with diastolic below 90 | 1999 WHO-ISH: "Isolated systolic hypertension", at or above 140 over below 90, with a borderline subgroup. 2021: not addressed | KEEP | Isolated systolic | none | The label is the standard term with the word hypertension carried by the map's own title; adding it to three row headers is redundant text, which the design rules forbid. The full term and the ESC definition go in the row's teach. |
| row `sdh` | Systolic and diastolic | Not a category | Not a category | "Systolic and diastolic hypertension", s 9.1.1, p 58, and "combined systolic-diastolic hypertension", s 9.4.3, p 63 | Not named | KEEP | Systolic and diastolic | none | Our label is ESC 2024's own phrase, word for word. |
| row `idh` | Isolated diastolic | "especially isolated diastolic" of hypothyroid hypertension, p 487 | Not a category | "Isolated diastolic hypertension", s 9.4.4, p 63, systolic below 140 with diastolic at or above 90; ESC calls it a "phenotype" | Not named | KEEP | Isolated diastolic | none | Same as `ish`: the standard term truncated by the map's own title, with the definition owed to the teach. |
| row `resistant` | Resistant | "Resistant hypertension", p 494, goal below 140 over 90 on three drugs one of which is a diuretic | "Resistant hypertension", s 5.6, p e175, BP above goal on 3 drugs of complementary mechanism including a diuretic at maximally tolerated doses, or at goal on 4 or more | Resistant hypertension, s 7.5, p 37, "Resistant hypertension: definition and diagnosis", with "pseudo-resistant" for the uncontrolled-but-not-resistant patient | 1999: not a category, only "hypertension resistant to drug treatment" as an indication for ambulatory monitoring. 2021: explicitly not addressed | KEEP | Resistant | none | All three current sources use the term; the definitions differ in goal and drug count, which is a divergence for the teach and not a naming question. |
| row `crisis` | Crisis | Chapter heading "HYPERTENSIVE URGENCY AND EMERGENCY", p 497; emergency is elevated BP with signs of acute ongoing target-organ damage and no specific BP level | s 6.2 "Hypertensive Emergencies and Severe Hypertension", pp e179 to e180: emergency is above 180 over 120 with acute target organ damage, and **"hypertensive urgency" is retired and replaced by "severe hypertension"** (Table 1, New terminology, p e116) | s 10.1, "hypertensive emergency" at or above 180 over 110 with symptoms; "hypertension urgency" retained for severe pressure without acute organ damage | Not addressed | **OURS, escalate** | Crisis, unchanged pending the owner's ruling | none | See escalation 1. Our row opens on pressure alone, so it holds both of the 2025 guideline's states; renaming it "Hypertensive emergency" would assert organ damage the row does not require. |

### 1b. The six columns

No source names a mechanism column. What each column has is a standard name for the mechanism or the cause class
**inside** it, which is what the column's teach should use.

| Where | Our name now | Braunwald 12e ch 26 | 2025 AHA/ACC | 2024 ESC | WHO | VERDICT | Name to use | AKA | Reason |
|---|---|---|---|---|---|---|---|---|---|
| col `volume` | Volume | "Pressure Natriuresis and Salt Sensitivity", p 473; Obesity-related hypertension, p 478, named and attributed chiefly to impaired pressure natriuresis | Not named as a mechanism; sodium appears only as a lifestyle target | Not named | Not named | OURS | Volume | none | The engine's own axis name. The standard mechanism names inside it are **impaired pressure natriuresis** and **salt sensitivity** (Braunwald p 473), and those are the words the teach uses. |
| col `neuro` | Neurogenic | "Sympathetic Nervous System", p 476 | Not named | "neurogenic" used as an aetiology, s 9.4.4, p 63 | Not named | KEEP | Neurogenic | none | "Neurogenic" is the field's adjective for pressure of neural origin and ESC 2024 uses it that way; Braunwald's section name, sympathetic nervous system, goes in the teach. |
| col `vascular` | Vascular | "Arterial Stiffness in Hypertension", p 478; "Endothelium", p 477 | Not named | "arterial stiffness", s 9.4.2 and 9.4.3, pp 62 to 63 | Not named | OURS | Vascular | none | The column holds large-artery stiffness, small-artery resistance and a fixed obstruction, which no single standard term covers. Standard names inside: **arterial stiffness**, **increased systemic vascular resistance**, **coarctation of the aorta**. |
| col `endocrine` | Endocrine | Section heading "Endocrine Causes", p 484 | s 3.2.3 "Secondary Forms of Hypertension"; Table 10 groups the endocrine entities | Secondary hypertension causes listed, not grouped by organ system | Not named | KEEP | Endocrine | none | Braunwald's own section heading. |
| col `renal` | Renal | "Renovascular Hypertension", p 488; "Intrinsic Kidney Disease", p 488 | Table 10: "CKD" among common causes and "Renovascular hypertension" among common causes | Renal causes listed under secondary hypertension | Not named | KEEP | Renal | none | Both sources name the two culprits in renal terms. The teach uses **chronic kidney disease** and **renovascular hypertension**, which are the guideline's words. |
| col `metabolic` | Metabolic | "Obesity", p 478; "Obesity-related hypertension", p 478; "metabolic syndrome" with obesity, p 480 | s 5.3.2 "Obesity and Metabolic Syndrome", p e159 | "obesity or other metabolic derangements", s 9.4.4, p 63 | Not named | OURS | Metabolic | none | The column is the engine's. The standard names inside are **obesity-related hypertension** (Braunwald p 478) and **metabolic syndrome** (2025 AHA/ACC s 5.3.2). |

### 1c. The 30 cells

Every one of these is an intersection of a pattern row with a mechanism column, and **no source names an
intersection**. So the default verdict is OURS, and a KEEP means our name happens to be an entity name the
field already owns, and a RENAME means our name is a near miss or collides with a term that means something
else. Only the non-WHO columns are filled below; WHO names none of the 30, which follows from part 1's finding
and is not repeated 30 times.

| Where | Our name now | Braunwald 12e ch 26 | 2025 AHA/ACC | 2024 ESC | VERDICT | Name to use | AKA to carry | Reason |
|---|---|---|---|---|---|---|---|---|
| `ish.volume` | Salt-sensitive ISH of aging | Salt sensitivity, p 473 | Not named | Not named | OURS | Salt-sensitive ISH of aging | The Salty Senior (unchanged) | Engine's name for the intersection. Standard mechanism inside: **salt sensitivity** and **impaired pressure natriuresis**. |
| `ish.neuro` | Supine hypertension | Not named | "supine hypertension" used in the renal denervation patient-selection table, p e178 | Section heading 9.5, "Orthostatic hypotension with supine hypertension", p 63 | KEEP | Supine hypertension | The Supine Surge (unchanged) | Our name is ESC 2024's own section heading, and it is the one cell in the row that names a recognized entity rather than an intersection. |
| `ish.vascular` | Stiff-aorta ISH | "Arterial Stiffness in Hypertension", p 478; arteriosclerosis of the aortic media | Not named | "arterial stiffness" in ISH, s 9.4.2 and 9.4.3 | OURS | Stiff-aorta ISH | The Stiff Pipe (unchanged) | Engine's name. Standard mechanism inside: **arterial stiffness**. |
| `ish.endocrine` | Hyperthyroid high-output ISH | "Thyroid Dysfunction", p 487: hyperthyroidism gives wide pulse pressures and high pulse rates | Table 10 "Hyperthyroidism", p e134 | Not named | OURS | Hyperthyroid high-output ISH | The Overclocked Heart (unchanged) | Engine's name. Standard entity inside: **hyperthyroidism** (2025 AHA/ACC Table 10), whose hemodynamics Braunwald p 487 describes in our cell's own terms. |
| `ish.renal` | CKD-related ISH | "Intrinsic Kidney Disease", p 488 | Table 10 "CKD", prevalence 14 percent | Not named | OURS | CKD-related ISH | The Filtered Failure (unchanged) | Engine's name. Standard entity inside: **chronic kidney disease**. See the abbreviation ruling for CKD. |
| `ish.metabolic` | Diabetes-related stiffness | Diabetes among predisposing factors | Table 10 lists diabetes as an indication for CKD testing; s 5.3.3 diabetes | Not named | OURS | Diabetes-related stiffness | The Sweet Stiffness (unchanged) | Engine's name for a mechanism-teaching cell its own teach grades C. |
| `sdh.volume` | Salt-sensitive hypertension | "Salt Sensitivity", p 473, used of hypertension throughout | Not named | Not named | KEEP | Salt-sensitive hypertension | The Salt Responder (unchanged) | The compound is standard usage in the mechanism literature and is Braunwald's own subject. |
| `sdh.neuro` | Sympathetic drivers | "Sympathetic Nervous System", p 476; "Drug-Induced Hypertension", Table 26.5, p 484, with a group "activating the sympathetic nervous system" | Table 10 "Drug or alcohol induced", prevalence 2 to 20 percent | Not named | OURS | Sympathetic drivers | none, and none is owed: the cell is not renamed | Engine's name. Standard names inside: **drug or alcohol induced hypertension** (2025 Table 10) and **sympathetic nervous system overactivity** (Braunwald p 476). |
| `sdh.vascular` | High-resistance hypertension | Not named; the chapter treats resistance under mechanisms | Not named | Not named | OURS | High-resistance hypertension | The Tight Arterioles (unchanged) | Engine's name. Standard mechanism inside: **increased systemic vascular resistance**. |
| `sdh.endocrine` | Endocrine hypertension | "Endocrine Causes", p 484; most common secondary cause is primary hyperaldosteronism, 20 to 25 percent of secondary cases | Table 10 "Primary aldosteronism", 5 to 25 percent; s 3.2.3.1 | Primary aldosteronism named a major cause in young adults, s 9.1.2 | KEEP | Endocrine hypertension | The Conn Artist (unchanged) | Standard usage, and Braunwald's own section name for the class. One naming correction belongs in the teach: the guideline that addresses it most recently writes **primary aldosteronism**, not "primary hyperaldosteronism", which is Braunwald's spelling. |
| `sdh.renal` | Renal hypertension | "Renovascular Hypertension", p 488; "Intrinsic Kidney Disease", p 488; "Fibromuscular dysplasia", p 488 | Table 10 "CKD" and "Renovascular hypertension"; Table 10 prints "fibromuscular hyperplasia", which is a slip for dysplasia and is corrected elsewhere in the same document | Not named | OURS | Renal hypertension | The Stenotic System (see escalation 4) | The cell is a class of two culprits with two standard names, **chronic kidney disease** and **renovascular hypertension**, and no source names the class. Narrowing to either name would lose the other. |
| `sdh.metabolic` | Metabolic syndrome hypertension | "metabolic syndrome", p 480; "Obesity-related hypertension", p 478 | s 5.3.2 "Obesity and Metabolic Syndrome" | "metabolic derangements", s 9.4.4 | OURS | Metabolic syndrome hypertension | The Insulin Resistant (unchanged) | Engine's compound. Standard names inside: **metabolic syndrome** and **obesity-related hypertension**. |
| `idh.volume` | Salt-sensitive young adult | Not named | Not named | Not named | OURS | Salt-sensitive young adult | none | Engine's name, and its own teach already says there is no recognized volume-driven IDH entity. The honest reading: no source names it because no source holds it. |
| `idh.neuro` | Hyperkinetic young hypertension | "hyperkinetic" does not appear in the chapter | Not named | Young adults covered in s 9.1 without a hemodynamic name | OURS | Hyperkinetic young hypertension | The Racing Engine (unchanged) | "Hyperkinetic" survives from the older circulation literature and is in none of the three sources. Kept because it is the term the AB/CD-era teaching uses, and flagged in the teach as not a current guideline term. |
| `idh.vascular` | Resistance-artery IDH | Not named | Not named | s 9.4.4 describes the IDH phenotype and names no mechanism | OURS | Resistance-artery IDH | none | Engine's name. Standard mechanism inside: **increased systemic vascular resistance** with a compliant aorta. |
| `idh.endocrine` | Hypothyroid diastolic hypertension | p 487: the hypertension of hypothyroidism is described as predominantly diastolic and usually under 99 mm Hg | Table 10 "Hypothyroidism", below 1 percent | Not named | KEEP | Hypothyroid diastolic hypertension | The Sluggish Thyroid (unchanged) | Our name is the standard entity, **hypothyroidism**, plus the pattern Braunwald attaches to it in its own sentence. |
| `idh.renal` | Early CKD IDH | Not named | Not named | Not named | OURS | Early CKD IDH | The Silent Nephron (unchanged) | Engine's name for a grade C cell. Standard entity inside: **chronic kidney disease**. |
| `idh.metabolic` | Obesity-related IDH | "Obesity-related hypertension", p 478 | s 5.3.2 | s 9.4.4: the IDH phenotype is commoner in younger adults with obesity or other metabolic derangements | KEEP | Obesity-related IDH | The Young Metabolic (unchanged) | The stem is Braunwald's own term, and ESC 2024 makes the same association that the cell draws. |
| `resistant.volume` | True volume-resistant hypertension | p 494: resistant hypertension, with volume overload from poor kidney function and non-adherence to a low-sodium diet among its common causes | s 5.6 resistant hypertension, p e175; Table 10 | "true resistant hypertension" is the term for resistance confirmed after excluding pseudo-resistance | **RENAME** | Volume-driven resistant hypertension | The Sodium Trap stays; "True volume-resistant hypertension" also goes into the teach as the name it had | Collision, not a near miss. **"True resistant hypertension" is a standard term and means something else**: resistance confirmed once white-coat effect and non-adherence are excluded (ESC 2024; Braunwald p 494 on pseudoresistance). A fellow reading "true volume-resistant" reads the standard word in a sense the engine does not mean. |
| `resistant.neuro` | OSA and sympathetic drive | OSA expanded on first use, p 484; sleep-disordered breathing and hyperaldosteronism account for about 20 percent of resistant hypertension, p 485 | Table 10 "OSA", 25 to 50 percent, with OSA expanded in the abbreviation list (p e121) and in the table footnote | OSAS used with expansion | **RENAME** | Obstructive sleep apnea and sympathetic drive | The Overdriven (unchanged) | Words only. Every source expands the abbreviation at first use, and this is the only place in the two pockets where an unexpanded abbreviation stands as a whole cell name. |
| `resistant.vascular` | Stiffness-dominant resistant ISH | Arterial stiffness, p 478 | Not named | Arterial stiffness in ISH, s 9.4.2 | OURS, with a correction | Stiffness-dominant resistant hypertension | The Calcified Pipe stays; "Stiffness-dominant resistant ISH" goes into the teach | The verdict is OURS, because no source names this intersection and no standard term is being adopted. The edit is a correction inside our own name: the cell sits in the Resistant row, not the Isolated systolic row, so carrying "ISH" tells a fellow the patient is in a row they are not in. Dropping the three letters changes no meaning. See escalation 4 if the owner meant the pattern as well as the row. |
| `resistant.endocrine` | Hidden endocrine cause | "Endocrine Causes", p 484 | Table 10, and s 3.2.3.1 COR 1: screen every resistant patient for primary aldosteronism regardless of hypokalemia | Secondary causes in resistant hypertension | OURS | Hidden endocrine cause | The Hidden Hormone (unchanged) | Engine's name for a class cell. Standard entities inside: **primary aldosteronism**, **Cushing syndrome**, **pheochromocytoma/paraganglioma**, **hypothyroidism**, **hyperthyroidism**, **mineralocorticoid excess syndromes other than primary aldosteronism**, all as 2025 AHA/ACC Table 10 writes them. |
| `resistant.renal` | Renal resistant hypertension | "Intrinsic Kidney Disease", p 488; "Renovascular Hypertension", p 488 | Table 10 "CKD" and "Renovascular hypertension" | Not named | OURS | Renal resistant hypertension | The Failing Filter (unchanged) | Engine's name, already settled by the identifiable-causes seat's ruling 2 (17 Dec 2026), which retitled this cell. Not reopened. |
| `resistant.metabolic` | Obesity-related resistance | "Obesity-related hypertension", p 478; obesity raises the incidence of resistant hypertension, p 494 | s 5.3.2; obesity a common risk factor for resistant hypertension, p e175 | Not named | KEEP | Obesity-related resistance | The Metabolic Lock (unchanged) | The stem is Braunwald's own term and both current guidelines name obesity as a driver of resistance. |
| `crisis.volume` | Flash pulmonary edema | recurrent flash pulmonary edema named as an indication for revascularization, p 489 | Table 10, under Renovascular hypertension: "flash pulmonary edema (atherosclerotic)"; s 6.2 names "acute HF/pulmonary edema" as target organ damage | Acute heart failure among acute manifestations, s 10.1 | KEEP | Flash pulmonary edema | none | Our name is the guideline's own phrase. One note for the teach: the 2025 guideline treats pulmonary edema as the injured organ, and the engine files it as a cell, which is the standing tension the therapeutics seat's ruling 1 addresses, not a naming problem. |
| `crisis.neuro` | Autonomic crisis | Withdrawal of a central agent managed by the missed dose, p 497 | Table 10 "clonidine withdrawal" under drug or alcohol induced | Not named | OURS | Autonomic crisis | The Broken Brake (unchanged) | Engine's name. Standard entities inside: **autonomic dysreflexia**, **baroreflex failure** and **rebound hypertension after withdrawal of a central alpha-2 agonist**, each of which the teach should use by name. |
| `crisis.vascular` | Acute aortic syndrome | Aortic dissection gets the fastest response, p 497 | s 6.2: aortic dissection named as the least common emergency presentation; Table 27 | "acute onset of aortic dissection", s 10.1 | KEEP | Acute aortic syndrome | none | The term is the 2022 ACC/AHA aortic guideline's own, already cited in the cell's teach, and it is wider than dissection on purpose. |
| `crisis.endocrine` | Catecholamine crisis | p 497 groups the emergency under catecholamine excess states and names pheochromocytoma, monoamine oxidase inhibitor crisis and cocaine intoxication together as examples | Table 10 "Pheochromocytoma/paraganglioma", below 0.6 percent; Table 26 phentolamine for emergencies "induced by catecholamine excess" | "sudden severe hypertension due to phaeochromocytoma", s 10.1 | **RENAME** | Pheochromocytoma/paraganglioma crisis | The Catecholamine Crisis (unchanged, and it is also the retired name, so his word is kept in the slot without displacing a nickname) | Words only, and it closes a real hazard. Braunwald's "catecholamine excess states" expressly includes MAOI crisis and cocaine, which this engine files in the cell **beside** this one. A fellow who reads "Catecholamine crisis" puts cocaine here. The entity this cell actually holds has one standard name, the one the 2025 guideline prints. |
| `crisis.renal` | Renal hypertensive crisis | "'malignant hypertension' is a term that should be eliminated", p 498 | The term malignant hypertension is absent from the whole document | s 10.1 defines malignant hypertension as extreme pressure elevation with acute microvascular damage, its hallmark small-artery fibrinoid necrosis in kidney, retina and brain | OURS | Renal hypertensive crisis | The Scleroderma Storm (unchanged) | Already settled by the therapeutics and crisis seat's ruling 6 (17 Dec 2026): the cell is a class, the title stays, and malignant hypertension stays as a cause inside it. **Divergence recorded**: Braunwald 12e would retire the term and ESC 2024 defines and keeps it; the newest guidance that addresses the term is ESC 2024, so the term stays, and the 2025 AHA/ACC silence neither keeps nor retires it. Not reopened. |
| `crisis.metabolic` | Toxic and drug-interaction crisis | Drug-Induced Hypertension, Table 26.5, p 484, four mechanism groups | Table 10 "Drug or alcohol induced"; Table 26 agent rows by driver | Recreational drugs named in young adults, s 9.1.2 | OURS | Toxic and drug-interaction crisis | none | Engine's name. Standard name inside: **drug or alcohol induced hypertension** (2025 Table 10), with Braunwald's four mechanism groups behind the substances control. |

---

## Part 2. Cardiorenal

Sources for this pocket, and what each one is good for:

- **Braunwald 12e chapters 101 and 49**: the chapter text is **not in this repository**. Only the harvest index is
  (`docs/BRAUNWALD-HARVEST.md`), which holds chapter 26 and chapter 88 reports and no chapter 101 or 49 content.
  Two existing cards cite chapter 101 figures (101.12, 101.13 for the cardiorenal syndrome types; Table 101.6 for
  the SGLT2 inhibitor floor) and both say the drawings were not visible in full. **So every cell below carries
  "ch 101/49 text not read" rather than a claim about what those chapters call it.** That is a reading limit, not a
  finding about the literature, and it is the one gap in this review.
- **2022 AHA/ACC/HFSA heart failure guideline** (Heidenreich et al., Circulation 2022;145:e895, PMID 35363499): the
  US guideline in force, read at abstract and keyword level here. Its keyword list carries cardiogenic shock,
  congestive heart failure, acute decompensated heart failure and the three EF categories; it names no congestion,
  perfusion or cardiorenal phenotype at that level.
- **2026 Second Universal Definition of Heart Failure** (AHA/ACC/ESC/WHF, J Am Coll Cardiol 2026;88:1797, PMID
  42370864): the newest document, and it addresses the **EF and stage taxonomy** only, moving away from rigid EF
  cutoffs to reduced, preserved and improved, plus a universal classification of HF causes. It names nothing on the
  congestion or perfusion axis, so it does not bear on any name below. It does bear on one finding; see escalation 6.
- **KDIGO 2024 CKD guideline** (Kidney Int 2024;105(4S):S117, PMID 38490803), carded here at S from the official
  summary, and the KDIGO AKI definition, already carded in `04-kidney-modifiers/topic-KDIGO-AKI-definition`.
  KDIGO names **chronic kidney disease**, **acute kidney injury** and the albuminuria and GFR categories. It names
  no mechanism of diuretic resistance and no congestion phenotype.
- **Cardiorenal syndrome types**: Ronco et al., J Am Coll Cardiol 2008;52:1527, PMID 19007588, and the AHA
  scientific statement, Rangaswami et al., Circulation 2019;139:e840, PMID 30852913, both already carded in
  `00-guidelines/2019-AHA-cardiorenal-statement.md`. Five types by direction and tempo; **the classification says
  which organ went first and names no mechanism**, which is the question this map asks. That card already says so.
- Two Heart Failure Association position statements supply most of the standard vocabulary this pocket needs and
  are **not yet carded**: Mullens et al., Eur J Heart Fail 2019;21:137, PMID 30600580, which names **congestion**,
  **euvolaemia**, **diuretic response**, **diuretic resistance** and **electrolyte disturbances** in its abstract;
  and Mullens et al., Eur J Heart Fail 2020;22:584, PMID 31908120, whose abstract states that an increase in serum
  creatinine is **also termed worsening renal function**, and whose keywords carry **tubular function**,
  **diuretic efficiency** and **acute kidney injury**. Both read at abstract level, which is this base's standard
  for a term.

### 2a. The four rows

| Where | Our name now | Braunwald ch 101/49 | KDIGO | 2022 AHA/ACC/HFSA | Cardiorenal syndrome types | VERDICT | Name to use | AKA to carry | Reason |
|---|---|---|---|---|---|---|---|---|---|
| row `congested-rising` | Congested, creatinine rising | text not read | "acute kidney injury" for a creatinine rise meeting its criteria | congestive and acute decompensated heart failure named; no phenotype | Type 1, acute heart to kidney, by direction and tempo | **RENAME** | Congested, worsening renal function | none, and none is owed | Words only. **"Worsening renal function" is the standard term for exactly this observation**: HFA 2020, abstract, "An increase in serum creatinine, also termed worsening renal function". Our phrase says the same thing in words a fellow has to translate. |
| row `resistant` | Congested, not responding | text not read | not named | not named | not named | **RENAME** | Congested, diuretic resistance | none | Words only. **Diuretic resistance** is the standard term, in the HFA 2019 abstract alongside worsening renal function and electrolyte disturbances, and it is what all six cells in the row are mechanisms of. |
| row `dry-rising` | Decongested, creatinine rising | text not read | AKI criteria as above | decongestion in the acute HF text | not named | **RENAME** | Decongested, worsening renal function | none | Same ground as the first row, and the pair has to be named the same way or the contrast between them stops reading. |
| row `low-output` | Hypoperfused | text not read | not named | cardiogenic shock a keyword | not named | KEEP | Hypoperfused | none | "Hypoperfusion" is the standard word and is Nohria's own, already carded here (J Am Coll Cardiol 2003;41:1797): profile C is congestion with hypoperfusion. |

### 2b. The six columns

As in hypertension, no source names a column. The standard names are for what sits inside.

| Where | Our name now | Standard names for what is inside, with the source | VERDICT | Name to use | AKA | Reason |
|---|---|---|---|---|---|---|
| col `back` | Back pressure | **Venous congestion** and **elevated central venous pressure** (HFA 2020; the engine's own Mullens 2009 card); **congestive nephropathy** as the named entity (Husain-Syed et al., ESC Heart Fail 2021;8:183, PMID 33258308) | OURS | Back pressure | none | The engine's axis word, and the right one for a column that has to contrast with forward flow. The entity names go in the teach. |
| col `forward` | Forward flow | **Low cardiac output** and **hypoperfusion**; **cardiogenic shock** where the definition is met (CardShock, already carded) | OURS | Forward flow | none | Engine's axis word. |
| col `tubular` | Tubular | **Tubular function**, a keyword of HFA 2020 | KEEP | Tubular | none | The standard adjective, used by the position statement that governs this pocket's vocabulary. |
| col `electrolyte` | Electrolyte | **Electrolyte disturbances**, HFA 2019 abstract | KEEP | Electrolyte | none | Standard. |
| col `neurohormonal` | Neurohormonal | **Neurohormonal** interfaces, AHA cardiorenal statement 2019 abstract; HFA 2020 writes "neurohumoral blockers" | KEEP | Neurohormonal | none | Standard, and the one spelling note worth making in the teach: neurohormonal and neurohumoral are used interchangeably, the AHA statement uses the first. |
| col `intrinsic` | Intrinsic | **Intrinsic Kidney Disease**, a Braunwald 12e chapter 26 section heading, p 488; **chronic kidney disease** and **acute kidney injury** as the entities (KDIGO) | KEEP | Intrinsic | none | Braunwald's own word for the kidney as its own disease, which is what the column means. |

### 2c. The 24 cells

Two are vacant and carry no name (`dr-back`, `lo-tub`); `lo-nh` carries a vacancy label rather than an entity name.
The rest are intersections, so OURS is again the default and a KEEP or RENAME is the exception.

| Where | Our name now | Standard term, with source | VERDICT | Name to use | AKA to carry | Reason |
|---|---|---|---|---|---|---|
| `cr-back` | Venous congestion nephropathy | **Congestive nephropathy**, proposed as a named entity with diagnostic criteria, Husain-Syed et al., ESC Heart Fail 2021;8:183, PMID 33258308, and used as such since (World J Crit Care Med 2023;12:53, PMID 37034023) | **RENAME** | Congestive nephropathy | CVP is the lever (unchanged); "Venous congestion nephropathy" goes into the teach as the name it had | A near miss by one word. The entity has a name in the literature and ours is a paraphrase of it. The definition matches our cell exactly: kidney dysfunction from declining renal venous outflow and rising renal interstitial pressure. |
| `cr-fwd` | Congested with a low index | Not named; **low cardiac index** is standard | OURS | Congested with a low index | none | Engine's name for the overlap of two true things. |
| `cr-tub` | Loop ceiling not reached | Not named as an entity; **ceiling dose** and **threshold** are standard loop diuretic pharmacology (HFA 2019) | OURS | Loop ceiling not reached | none | Engine's name. The standard words inside, **threshold** and **ceiling dose**, are already in the teach. |
| `cr-lyte` | Hypochloremic alkalosis | **Hypochloraemic metabolic alkalosis** is the full standard form; HFA 2019 names electrolyte disturbances and the engine's Hanberg 2016 card names hypochloremia | **RENAME** | Hypochloremic metabolic alkalosis | Check the chloride (unchanged) | One word, and it is the word that says which acid-base disturbance is meant. US spelling kept, as elsewhere in the engine. |
| `cr-nh` | Avid sodium retention | **Renal sodium avidity**, the title term of Mullens and Tang, Eur Heart J 2021;42:4478, PMID 34529790, "Renal sodium avidity, the prevailing renal target in heart failure" | **RENAME** | Renal sodium avidity | none, and none is owed; "Avid sodium retention" goes into the teach | A near miss. The field has settled on the noun form and a fellow meets it in that form. Same meaning, same mechanism. |
| `cr-intr` | Nephrotoxin on top | Not named as an entity; **nephrotoxic exposure** and **acute kidney injury** (KDIGO) are the standard words | OURS | Nephrotoxin on top | none | Engine's name. |
| `rs-back` | Gut wall edema | **Intestinal or bowel wall oedema** and **impaired oral diuretic absorption**, HFA 2019 territory | KEEP | Gut wall edema | Oral absorption fails (unchanged) | Plain anatomical description that matches the standard phrase; no term is displaced. |
| `rs-fwd` | Delivery-limited tubule | Not named; **reduced diuretic delivery to the tubule** is the standard description | OURS | Delivery-limited tubule | none | Engine's name. |
| `rs-tub` | Distal nephron remodeling | **Distal nephron remodelling** and **the braking phenomenon**, both standard and both in HFA 2019 territory; **sequential nephron blockade** is the matched therapy | KEEP | Distal nephron remodeling | The braking phenomenon (unchanged, and it is the standard nickname, which is exactly what the AKA slot is for) | Our name is the standard mechanism name; the AKA already carries the standard alias. This is the cell the rest of the map should be modelled on. |
| `rs-lyte` | Chloride-depleted resistance | Not named; **hypochloraemia** is the standard finding | OURS | Chloride-depleted resistance | none | Engine's name. |
| `rs-nh` | Vasopressin-driven water retention | **Arginine vasopressin** and **hyponatraemia** are the standard terms | KEEP | Vasopressin-driven water retention | none | Names the standard mediator and the standard consequence; nothing is displaced. |
| `rs-intr` | Raised intra-abdominal pressure | **Intra-abdominal hypertension** is the formal term and it carries a threshold, sustained intra-abdominal pressure above 12 mmHg, from the abdominal compartment syndrome consensus | KEEP | Raised intra-abdominal pressure | Mechanical and reversible (unchanged) | **Deliberate KEEP.** The formal term would narrow the cell to a threshold the pocket cannot check, and the engine's own Mullens 2008 card measures a pressure rather than classifying one. The teach says the formal name and its threshold once; the cell name stays descriptive. |
| `dr-back` | (vacant, no name) | n/a | n/a | n/a | n/a | Vacant on purpose; nothing to rule on. |
| `dr-fwd` | Over-diuresed into low preload | **Intravascular volume depletion** and **hypovolaemia** are standard; HFA 2020 separates true from apparent worsening renal function | OURS | Over-diuresed into low preload | none | Engine's name. The teach already does the standard work: calling it hypovolemia needs evidence of hypovolemia. |
| `dr-tub` | Hemoconcentration, prognosis preserved | **Haemoconcentration** is standard and is the engine's carded term | **RENAME** | Hemoconcentration | Keep going, watch daily (unchanged); the dropped clause goes nowhere, because it is a claim and not a name | Not a terminology fix but a naming fix the writing rules already require. "Prognosis preserved" states an outcome in the cell's **name**, from a post hoc association with a hazard ratio of 0.31, and CLAUDE.md's own rule is that an association is not an order and "cut" belongs to a randomized comparison. The name should carry the finding; the teach carries what it does and does not show, and it already does. |
| `dr-lyte` | Contraction alkalosis | **Contraction alkalosis** is in wide use; the physiologically precise term is **chloride-depletion metabolic alkalosis** | KEEP | Contraction alkalosis | none | KEEP, because it is the term a fellow arrives with, with a divergence recorded in the teach: the mechanism is chloride depletion rather than volume contraction, which is also what the cell's own teach says the fix is. |
| `dr-nh` | Post-decongestion RAAS activation | **Neurohormonal activation** is standard; **RAAS** is expanded on first use everywhere | OURS | Post-decongestion RAAS activation | none | Engine's name. RAAS is the one abbreviation in the two pockets that every source uses without controversy; see the abbreviation ruling. |
| `dr-intr` | Unmasked intrinsic disease | **Chronic kidney disease** (KDIGO); cardiorenal syndrome **type 4** is the chronic kidney-to-heart direction | OURS | Unmasked intrinsic disease | none | Engine's name. Standard entity inside: chronic kidney disease. |
| `lo-back` | Cold and wet | **Profile C**, congestion with hypoperfusion, written **wet and cold** by Nohria et al., J Am Coll Cardiol 2003;41:1797, PMID 12767667, already carded here | **RENAME** | Wet and cold | Profile C (new, the slot is empty) | Word order only, and it is the order the field uses and the order the engine's own card prints. The profile letter belongs in the AKA, because that is the form a fellow meets on a ward round. |
| `lo-fwd` | Forward failure | **Low cardiac output state**; **cardiogenic shock** where the definition is met (CardShock, carded) | OURS | Forward failure | Shock is named in the band, by its definition (unchanged) | Engine's name. "Forward failure" is classic and no current source defines it, and the cell is deliberately not called shock, because the band above the map decides that. |
| `lo-tub` | (vacant, no name) | n/a | n/a | n/a | n/a | Vacant on purpose; nothing to rule on. |
| `lo-lyte` | Lactate and acidosis | **Hyperlactataemia** and **lactic acidosis** are the standard terms; the engine's 2018 lactate card holds the finding | OURS | Lactate and acidosis | none | Engine's name, and it names the two things the cell reads rather than asserting the syndrome. |
| `lo-nh` | Vacant: no vasoactive input | n/a, the cell is a declared vacancy | KEEP | Vacant: no vasoactive input | Not renal dose dopamine (unchanged) | A vacancy label, not an entity name. The nickname in the slot is the misconception the vacancy exists to kill, which is the right use of the slot. |
| `lo-intr` | Ischemic tubular injury | **Acute tubular necrosis (ATN)** is the term in clinical use; **acute tubular injury** is the preferred pathology term; **acute kidney injury** is KDIGO's framework name and names no histological subtype | KEEP | Ischemic tubular injury | Acute tubular necrosis (ATN) (new, the slot is empty) | **Deliberate KEEP.** Renaming to "acute tubular necrosis" would assert necrosis that the engine's own ROSE-AHF card contradicts, since the same fall in filtration came with no rise in any tubular injury marker. Renaming to "acute tubular injury" alone drops the ischemic mechanism, which is the cell's whole teaching point. The AKA carries the word a fellow arrives with, which is what the AKA toggle is for. |

---

## Part 3. BUILD

Exact edits. A builder applies these without re-deciding anything. Nothing here touches a cell the owner has to
rule on; those are in part 4.

### 3a. Hypertension, cell renames

```
resistant.volume:   name "True volume-resistant hypertension" -> "Volume-driven resistant hypertension",
                    note "The Sodium Trap" -> "The Sodium Trap" (unchanged)
resistant.neuro:    name "OSA and sympathetic drive" -> "Obstructive sleep apnea and sympathetic drive",
                    note "The Overdriven" -> "The Overdriven" (unchanged)
resistant.vascular: name "Stiffness-dominant resistant ISH" -> "Stiffness-dominant resistant hypertension",
                    note "The Calcified Pipe" -> "The Calcified Pipe" (unchanged)
crisis.endocrine:   name "Catecholamine crisis" -> "Pheochromocytoma/paraganglioma crisis",
                    note "The Catecholamine Crisis" -> "The Catecholamine Crisis" (unchanged)
```

Teach additions that carry a retired name, so no word of the owner's is lost without a home:

```
resistant.volume:   teach, append: "Named here for the mechanism, volume. It was called true volume-resistant
                    hypertension, and the word true is given back to its standard meaning: resistance confirmed
                    once white-coat effect and non-adherence are excluded."
resistant.vascular: teach, append: "This cell sits in the resistant row, not the isolated systolic row."
crisis.endocrine:   teach, append: "Catecholamine excess is wider than this cell: it takes in a monoamine oxidase
                    inhibitor crisis and cocaine intoxication, which sit in the cell beside this one."
```

### 3b. Cardiorenal, row renames

```
row congested-rising: label "Congested, creatinine rising"   -> "Congested, worsening renal function"
row resistant:        label "Congested, not responding"      -> "Congested, diuretic resistance"
row dry-rising:       label "Decongested, creatinine rising" -> "Decongested, worsening renal function"
row low-output:       label "Hypoperfused" (unchanged)
```

### 3c. Cardiorenal, cell renames

```
cr-back:  name "Venous congestion nephropathy" -> "Congestive nephropathy",
          note "CVP is the lever" -> "CVP is the lever" (unchanged)
cr-lyte:  name "Hypochloremic alkalosis" -> "Hypochloremic metabolic alkalosis",
          note "Check the chloride" -> "Check the chloride" (unchanged)
cr-nh:    name "Avid sodium retention" -> "Renal sodium avidity",
          note "" -> "" (unchanged, nothing is owed)
dr-tub:   name "Hemoconcentration, prognosis preserved" -> "Hemoconcentration",
          note "Keep going, watch daily" -> "Keep going, watch daily" (unchanged)
lo-back:  name "Cold and wet" -> "Wet and cold",
          note "" -> "Profile C"
lo-intr:  name "Ischemic tubular injury" (unchanged),
          note "" -> "Acute tubular necrosis (ATN)"
```

Teach additions:

```
cr-back:  teach, append: "The entity has a name: congestive nephropathy, proposed with diagnostic criteria in
          2021. It was called venous congestion nephropathy here."
cr-nh:    teach, append: "The field's term is renal sodium avidity; this is what avid sodium retention was
          called here."
rs-intr:  teach, append: "The formal term is intra-abdominal hypertension, defined by a sustained pressure
          above 12 mmHg, which this pocket does not record. The name here stays descriptive for that reason."
dr-lyte:  teach, append: "Contraction alkalosis is the term in use; the mechanism is chloride depletion rather
          than volume contraction, which is why chloride and not more loop diuretic is the fix."
lo-back:  teach, append: "Profile C in the Nohria and Stevenson scheme."
```

### 3d. Row and column teach lines that carry the standard definition

These are the lines that make the KEEP verdicts honest: a truncated row label is only acceptable if the full
standard term is said once, where the room can hear it.

```
row ish:        teach, open with: "Isolated systolic hypertension: systolic 140 or above with a diastolic below
                90 (2024 ESC, section 9.4.1). The commonest pattern after 60, in more than 80 percent of
                untreated patients over 60."
row sdh:        teach, open with: "Systolic and diastolic hypertension, also written combined systolic-diastolic
                hypertension (2024 ESC, sections 9.1.1 and 9.4.3)."
row idh:        teach, open with: "Isolated diastolic hypertension: systolic below 140 with a diastolic of 90 or
                above (2024 ESC, section 9.4.4), a phenotype commoner in younger adults with obesity or other
                metabolic derangements."
row resistant:  teach, open with: "Resistant hypertension: pressure above goal on three drugs of complementary
                mechanism including a diuretic at maximally tolerated doses, or at goal on four or more (2025
                AHA/ACC, section 5.6). Braunwald 12e and 2024 ESC use a goal of 140 over 90; the divergence is in
                the goal, not in the name."
col volume:     teach, name the mechanisms: "impaired pressure natriuresis" and "salt sensitivity".
col vascular:   teach, name the mechanisms: "arterial stiffness", "increased systemic vascular resistance".
col metabolic:  teach, name the entities: "obesity-related hypertension", "metabolic syndrome".
col neuro:      teach, name the mechanism: "sympathetic nervous system overactivity".
```

### 3e. One naming correction inside an existing teach

```
sdh.endocrine:  teach, "Primary aldosteronism is the commonest" stands. Add: "The term is primary aldosteronism
                in the guidance that addresses it most recently (2025 AHA/ACC Table 10 and section 3.2.3.1);
                Braunwald 12e writes primary hyperaldosteronism, and the two name one entity."
sdh.renal:      teach, add: "Fibromuscular dysplasia. The 2025 AHA/ACC Table 10 prints fibromuscular hyperplasia
                in its renovascular row and dysplasia elsewhere; dysplasia is the term."
```

### 3f. Card lines that should record a term's source

New or amended card lines, each at the level actually read. Nothing below is attested.

1. **New card, `evidence/hypertension/00-guidelines/terminology-sources.md`** (or a section in the existing
   guideline-comparison card, which is the file that already holds this kind of comparison):
   - 2025 AHA/ACC Jones et al., Circulation 2025;152:e114, DOI 10.1161/CIR.0000000000001356. BP framework, Top Ten
     Messages item 4, p e115: normal below 120 systolic and below 80 diastolic; elevated 120 to 129 systolic with
     diastolic below 80; stage 1, 130 to 139 systolic or 80 to 89 diastolic; stage 2, 140 or above systolic or 90
     or above diastolic. [V, full text]
   - 2025 AHA/ACC Table 1, p e116, New terminology: **"hypertensive urgency" is replaced by "severe
     hypertension"**. Section 6.2, pp e179 to e180: a hypertensive emergency is BP above 180 and/or above 120 with evidence
     of acute target organ damage; severe hypertension without acute target organ damage, previously called
     hypertensive urgency, is not given parenteral therapy or aggressive short-term lowering. [V, full text]
   - 2025 AHA/ACC Table 10, pp e133 to e135, the cause names as printed: OSA, CKD, primary aldosteronism, drug or
     alcohol induced, renovascular hypertension; hypothyroidism, hyperthyroidism,
     pheochromocytoma/paraganglioma, aortic coarctation (undiagnosed or repaired), Cushing syndrome, primary
     hyperparathyroidism, congenital adrenal hyperplasia, mineralocorticoid excess syndromes other than primary
     aldosteronism, acromegaly. [V, full text]
   - 2024 ESC, Eur Heart J 2024, DOI 10.1093/eurheartj/ehae178. Section 6: three categories, non-elevated BP
     (systolic below 120 with diastolic below 70), elevated BP and hypertension, recommended in place of optimal,
     normal, high-normal and grades 1 to 3 (Table 4, item 6), with the words normal, optimal and normotension
     deliberately avoided. Section 9.4, pattern definitions as quoted in part 1a. Section 10.1, hypertensive
     emergency at or above 180 over 110 with symptoms, and malignant hypertension defined as extreme BP elevation
     with acute microangiopathy whose hallmark is small-artery fibrinoid necrosis in kidney, retina and brain.
     [V, full text extracted]
   - **Divergence**: the emergency threshold. 2025 AHA/ACC uses above 180 over 120, ESC 2024 uses 180 over 110.
     The newest guidance that addresses it is the 2025 AHA/ACC, which the engine already follows; ESC 2024 is
     recorded as the divergence.
   - Braunwald 12e ch 26, Bakris and Sorrentino. Mechanism section headings, pp 473 to 478. Secondary cause
     headings, pp 484 to 489. Resistant hypertension definition, p 494. Hypertensive urgency and emergency,
     p 497. Obesity-related hypertension, p 478. The chapter states that "malignant hypertension" is a term that
     should be eliminated, p 498. [V, chapter text]
   - WHO 2021, Al-Makki et al., Hypertension 2022;79:293, PMID 34775787, PMC8654104, DOI
     10.1161/HYPERTENSIONAHA.121.18192: the guideline is focused on routine primary care and does not address
     hypertensive emergencies or urgencies, secondary forms of hypertension, or resistant hypertension; a common
     definition of hypertension is an average systolic of 140 or above, diastolic of 90 or above, or
     self-reported use of antihypertensive medication. [V, open-access full text]
   - WHO/ISH 1999, J Hypertens 1999;17:151, PMID 10067786: optimal, normal, high-normal, grade 1 (mild) 140 to
     159 over 90 to 99 with a borderline subgroup 140 to 149 over 90 to 94, grade 2 (moderate) 160 to 179 over
     100 to 109, grade 3 (severe) 180 or above over 110 or above, and isolated systolic hypertension 140 or above
     over below 90 with a borderline subgroup 140 to 149. **[S]**, because the table was read through a
     secondary summary (a European Society of Hypertension newsletter) and not the guideline's own pages. No
     number from this row reaches a slide until the primary is opened.

2. **Amend `evidence/cardiorenal/00-guidelines/`, new card for the two HFA position statements**, which this
   pocket's vocabulary already rests on and which it does not yet card:
   - Mullens et al., Eur J Heart Fail 2019;21:137, PMID 30600580, DOI 10.1002/ejhf.1369. Terms, from the
     abstract: congestion, volume overload, euvolaemia, diuretic response, **diuretic resistance**, electrolyte
     disturbances, stepped pharmacologic diuretic strategy. [V, abstract]
   - Mullens et al., Eur J Heart Fail 2020;22:584, PMID 31908120, DOI 10.1002/ejhf.1697. From the abstract: "An
     increase in serum creatinine, also termed **worsening renal function**". Keywords add tubular function,
     diuretic efficiency and acute kidney injury. [V, abstract]
3. **Amend the congestive nephropathy term into the `cr-back` card line**: Husain-Syed et al., ESC Heart Fail
   2021;8:183, PMID 33258308, DOI 10.1002/ehf2.13118, open access: congestive nephropathy proposed as a named,
   potentially reversible subtype of renal dysfunction associated with declining renal venous outflow and
   progressively increasing renal interstitial pressure. [V, abstract]
4. **Amend the sodium avidity term into the `cr-nh` card line**: Mullens and Tang, Eur Heart J 2021;42:4478,
   PMID 34529790, DOI 10.1093/eurheartj/ehab650. Title term only; PubMed holds no abstract, so nothing but the
   term is taken. [S]
5. **Amend `evidence/cardiorenal/00-guidelines/2019-AHA-cardiorenal-statement.md`**, one line under "What the
   pocket takes from it": the 2026 Second Universal Definition of Heart Failure (J Am Coll Cardiol 2026;88:1797,
   PMID 42370864, DOI 10.1016/j.jacc.2026.05.036) is the newest heart failure terminology document and addresses
   the ejection fraction and stage taxonomy only, moving to reduced, preserved and improved ejection fraction and
   away from rigid cutoffs, with a universal classification of causes. It names nothing on the congestion or
   perfusion axis, so it does not change a name on this map. [V, abstract]

---

## Part 4. Escalations and the abbreviation ruling

### 4a. Escalations for the owner

Six. Each is a place where a standard term exists but taking it would change what a cell or a row covers, which
part 4 of this seat's brief forbids proposing.

**1. The Crisis row.** Two readings side by side:

- *As it stands*: the row opens on pressure above 180 or 120, whether or not acute organ injury is on record, and
  the band over the map carries the injury. Under that reading the row holds **both** of the 2025 guideline's
  states, and the only name that covers both is "Severe hypertension and hypertensive emergency", which is too
  long for a row header.
- *Renamed "Hypertensive emergency"*: the row would assert acute target organ damage. A patient at 190 over 125
  with nothing injured would be shown a row that says they have an emergency, which is the error the 2025
  guideline's retirement of "hypertensive urgency" was written to stop.

The seat's recommendation, if the owner wants one: keep "Crisis" as the row header, and put the two standard terms
in the row's teach and in the band, so the band reads "Hypertensive emergency" when an injury is recorded and
"Severe hypertension" when it is not. That gives a fellow both guideline words in the place where the distinction
is actually made, and costs no cell. But the row header is the owner's.

**2. `sdh.renal`, the name "Renal hypertension".** Two readings:

- *As a class*: the cell holds chronic kidney disease, renovascular disease and fibromuscular dysplasia, and
  "Renal hypertension" is a loose old umbrella that covers all three.
- *As a guideline name*: there is no guideline name for the class. The 2025 AHA/ACC lists **two separate common
  causes**, CKD and renovascular hypertension, and Braunwald gives them two separate sections. Naming the cell
  either one narrows it and loses the other, and the cell's own teach says parenchymal disease is the commoner.

Not proposed. The owner may prefer to split, to rename to "Kidney as a cause", or to leave it.

**3. `sdh.renal`'s nickname, "The Stenotic System".** The AKA says stenosis for a cell whose commoner culprit, by
its own teach, is parenchymal disease. The nickname is the owner's and the seat does not touch it; it is flagged
because a nickname shown behind a toggle is read as the cell's gist, and this one points at the less common half.

**4. `resistant.vascular`, dropping "ISH".** The rename in part 3a is words-only on the seat's reading: the cell is
in the Resistant row and the letters contradict that. But if the owner's intent was that the cell describes a
**resistant patient whose pattern is isolated systolic**, then dropping ISH loses that, and the right fix is
different: keep the letters and say in the teach which row the patient is in. One clause of the owner's intent
settles it.

**5. `dr-tub`, dropping "prognosis preserved".** Two readings:

- *A name*: the clause states a post hoc association (180-day mortality hazard ratio 0.31) as a property of the
  patient, in the cell's name, where the engine prints no figure and no caveat.
- *A teaching device*: the clause is the whole point of the cell, the thing a fellow has to be told loudly, and the
  teach beneath it already says it is an association from a post hoc analysis.

The seat proposed the rename because CLAUDE.md's own rule says "cut" belongs to a randomized comparison and an
association is not an order, and a name carries no caveat. The owner may rule that the name keeps its clause.

**6. Not a name, but found while checking.** The engine's ejection fraction finding records preserved and reduced.
The newest heart failure terminology document, the 2026 Second Universal Definition, moves to **reduced, preserved
and improved** ejection fraction and away from rigid cutoffs. "Improved" is a recordable state the pocket has no
option for, and a patient with an improved ejection fraction is a different patient from a preserved one. Whether
that earns a third option is a findings question and belongs to the diagnosis seat, not here; it is recorded so it
is not lost.

### 4b. The abbreviation ruling

| Abbrev | Does a source expand it on first use | Should the engine use it | Ruling |
|---|---|---|---|
| **ISH** | **No source uses it at all.** Braunwald ch 26, 2025 AHA/ACC and WHO never abbreviate isolated systolic hypertension. The only "ISH" in the 2024 ESC document is **International Society of Hypertension**, in its endorsement line | Not as a whole name, and not in a row it does not belong to | **Expand, or let the row carry it.** The collision is real: in the hypertension literature ISH is both isolated systolic hypertension and the International Society of Hypertension, and a fellow who meets both reads a map name wrongly once. Inside the Isolated systolic row the row header already says it, so the letters are redundant and may stay where they are on the owner's own clutter rule; **outside that row they are wrong**, which is the `resistant.vascular` edit in part 3a. On a slide and in Test me the full term is used. |
| **IDH** | **No source uses it at all**, in any of the four | Only inside the Isolated diastolic row, for the same reason | **Expand on a slide and in Test me.** Two of the three cells carrying it, `idh.vascular` and `idh.renal`, sit in the row that defines it, so the letters there are redundant rather than wrong. There is a second collision worth knowing: in oncology and neurology IDH is isocitrate dehydrogenase, and a cardiology fellow who has rotated through either meets that first. |
| **SDH** | Not used, by any source, for systolic and diastolic hypertension | **Never** | **Already correct, and keep it that way.** The engine does not use SDH anywhere, and must not: SDH is subdural hematoma to every clinician who has worked a night shift, and the row sits beside a crisis row with neurological alerts. The row label stays spelled out. |
| **CKD** | Yes. 2025 AHA/ACC expands it in the abbreviation list (p e121) and in every table footnote; Braunwald expands it on first use (p 488); KDIGO is built on it | Yes | **Use it.** It is expanded on first use in every source and a cardiologist owns it. Where it stands as a whole cell name (`ish.renal`, `idh.renal`) the teach expands it once, as the sources do. |
| **OSA** | Yes. 2025 AHA/ACC abbreviation list p e121 and Table 10 footnote; Braunwald p 484, "obstructive sleep apnea (OSA)"; ESC uses OSAS with expansion | Yes in running text, **no as a whole cell name** | **Expand in the name, use the abbreviation in the teach.** This is the `resistant.neuro` edit in part 3a and the only place in the two pockets where an unexpanded abbreviation is the entire name of a thing on the map. Note the spelling divergence: ESC 2024 writes OSAS, the obstructive sleep apnoea syndrome; the engine follows the US expansion, obstructive sleep apnea. |

Two more the engine uses that were not asked about, ruled the same way for consistency: **RAAS** is expanded on
first use in all three current sources and may be used; **AKI** is KDIGO's own term, expanded on first use, and may
be used, and it already appears only inside can't-miss text and never as a name. **FMD**, **TMA** and **HUS**
appear in teach text only; each is expanded at least once in its own cell's teach already, and the only one worth a
line is that **FMD must be fibromuscular dysplasia and not hyperplasia**, which is part 3e.

---

# The nicknames, reworked (17 Dec 2026)

Owner: rework all the nicknames, under his ruling that nothing inherited from him is canonical. A draft pending his line edit; nothing here is built.

## TEACHING VOICE seat: the nicknames, reworked

Owner instruction (17 Dec 2026): "I want the panel to rework all the nicknames." Owner ruling received during this
review: nothing inherited is canonical, so a nickname already in the pocket and a nickname written here stand or
fall on the same tests, and provenance is not an argument in either direction.

**This whole set is a draft pending the owner's line edit. Naming is his.** Read-only review: nothing under
`/home/claude/ramani` was changed.

Scope: the `note` field on every map cell in both pockets. 54 cells, 32 of which carry a `note` today
(hypertension 24, cardiorenal 8; the brief named 6 cardiorenal, and `lo-fwd` and `lo-nh` carry one too).

---

### The voice

Every handle names a mechanism, a lesion or an entity in the fewest concrete words that survive being said once
out loud, in the register of a bedside teacher talking to a colleague. Nothing in the set names a patient, jokes
at anyone's expense, or asserts a thing the cell's own evidence does not carry.

---

### The seven tests, as this seat states them

1. **It points at what the cell actually is.** Its commonest culprit, or its defining mechanism, read off that
   cell's own `teach` and `causes`. Never at a minority culprit, because a nickname is read as the gist and a
   fellow carries the gist, not the cell name.
2. **It collides with nothing.** Not with another nickname in either pocket, and not with a standard term that
   means something else. Two kinds of collision count: against the literature, and against the set itself, because
   the set is said out loud and two handles a room cannot tell apart are one handle.
3. **It is a handle, not a claim.** It asserts nothing the cell's evidence does not carry, and nothing that a
   grade or a caveat would be needed to qualify. If the reason has to say "three of the four causes", the handle
   has failed.
4. **It names the physiology, the lesion or the entity, and not the patient.** An adjective standing alone with no
   noun names the person it is applied to, which is how most of this defect arrived.
5. **It is sayable.** Short, concrete, and it lands the first time it is heard, with no screen in front of the
   listener.
6. **It carries no restricted abbreviation and no dash.** ISH, IDH, SDH and a bare OSA are out by the terminology
   seat's ruling 4b; no em dash and no en dash anywhere.
7. **Dignity.** Nothing that would embarrass the owner if a patient read it, and nothing that mocks.

On test 4, asked for plainly: the four the brief names do divide, and the line is whether the word names a person
or names a response. **The Salty Senior**, **The Insulin Resistant**, **The Young Metabolic** and **The
Overdriven** are each an adjective with the patient as its silent noun, and the first of them is the one that
would sting if the patient read it. **The Salt Responder** is not in that group: a responder is a response, which
is physiology, and it is the salt-sensitivity literature's own word. **The Sluggish Thyroid** and **The Failing
Filter** name an organ, not a person, and they stay.

---

### Ruling: one field, and it holds a name

**One field. It holds the cell's second name, and nothing else. The nicknames win; the cardiorenal cues leave the
field and are not replaced by a field of their own.**

Four reasons, in the order they bite.

1. **The slot is read as a name whatever is in it.** The map toggle says AKA and both slide surfaces print
   "AKA: ". Also-known-as takes a name. "AKA: CVP is the lever" is not merely ungrammatical, it teaches a fellow
   that the cell's other name is an instruction, and the next author writes another instruction.
2. **A second field would be a bed nobody can raise.** A cue field needs a place on the map, a Present-mode rule,
   a legibility measurement and a gate, and the content it would hold is already in the cell's `teach`. Five of
   the seven cardiorenal cues are a compression of a sentence of their own teach: `cr-lyte` ("Check the chloride")
   of "Chloride depletion is a treatable cause", `rs-back` ("Oral absorption fails") of "An oral loop diuretic has
   to be absorbed across a congested bowel wall", `rs-intr` ("Mechanical and reversible") of "It is mechanical, it
   is measurable", `lo-nh` ("Not renal dose dopamine") of "A catecholamine-dependent circulation is not what low
   dose dopamine produces", and `cr-back` ("CVP is the lever") of "it is the outflow end that has moved". A field
   whose whole content already sits one line below it is the dead code this project is written against.
3. **Two of the eight are worse than redundant, and both are findings.** `dr-tub` carries **"Keep going, watch
   daily"**, which is an order resting on a post hoc association. The engine's own ruling struck exactly that
   reading out of the rule, the cell, the spoken line and the card's pearl, and the teach now says the association
   "says nothing yet about the next diuretic dose: that turns on whether congestion remains". The note is the one
   copy nobody went back for, and it is the copy a teacher reads off the map. `lo-fwd` carries **"Shock is named
   in the band, by its definition"**, which is engine mechanics printed to the room in the slot reserved for the
   cell's name.
4. **A vacant cell carried one.** `lo-nh` is vacant and prints "AKA: Not renal dose dopamine". A vacancy has no
   gist, so it can have no second name, and nothing in the schema said so.

What follows for the build is in part 3c. The short form: the key is renamed from `note` to `aka`, because `note`
is the name of a container and a container gets filled with whatever fits, which is how the drift happened and why
it was invisible; the schema refuses an `aka` on a vacant cell; and a gate holds uniqueness across every pocket,
because test 2 is only a test if something measures it.

One consequence of the ruling that is a finding rather than a cost: **cardiorenal needs almost no nicknames, and
that is not a gap.** Hypertension's cell names are classifications, a pattern row crossed with a mechanism column
("CKD-related ISH", "Obesity-related IDH"), so the mechanism has to be said somewhere and the nickname is where.
Cardiorenal's cell names are already mechanisms ("Distal nephron remodeling", "Delivery-limited tubule", "Loop
ceiling not reached"), so the handle is the name. The cardiorenal author had no nickname to write and wrote a cue
instead. This seat therefore proposes an `aka` on a cardiorenal cell only where the field itself has a second name
for the thing, which is twice.

---

## Part 1. Hypertension

30 cells. **KEEP 13, REPLACE 11, NEW 4, none and none owed 2.** Cell names are given as they stand in the pocket
today; where the terminology seat has a rename pending, it is noted in the reason because it bears on the handle.

| cell id | cell name | commonest culprit or defining mechanism, from its own teach | nickname now | verdict | nickname to use | reason |
|---|---|---|---|---|---|---|
| `ish.volume` | Salt-sensitive ISH of aging | Impaired pressure natriuresis with salt sensitivity; commonest culprit high sodium intake in a salt-sensitive patient | The Salty Senior | **REPLACE** | **The Blunted Natriuresis** | Test 4 and test 7: an adjective with the patient as its silent noun, and the one handle in the set that would sting if the patient read it. The replacement names the defect itself, in Braunwald's own section vocabulary, and it is the mechanism the cell is built on rather than a description of who has it. |
| `ish.neuro` | Supine hypertension | Supine pressure of 140/90 or above in neurogenic orthostatic hypotension | The Supine Surge | **KEEP** | **The Supine Surge** | The best handle available for this cell: it names the posture and the pressure, which together are the whole definition, and nothing else in the set sounds like it. |
| `ish.vascular` | Stiff-aorta ISH | Stiffening of the aortic media, not atherosclerosis | The Stiff Pipe | **KEEP** | **The Stiff Pipe** | The aorta as a pipe is the image the mechanism actually has, and two words carry it. Survives being said once better than any longer phrasing considered. |
| `ish.endocrine` | Hyperthyroid high-output ISH | High output with low vascular resistance, not a stiff aorta | The Overclocked Heart | **KEEP** | **The Overclocked Heart** | It names the one thing the cell exists to contrast: the systolic is high because the heart is ejecting hard, not because the pipe is stiff. The metaphor needs no decoding for this audience. |
| `ish.renal` | CKD-related ISH | A falling eGFR goes with a stiffer aorta and with sodium retention, so the pressure is largely systolic | The Filtered Failure | **REPLACE** | **The Systolic Kidney** | Test 2, against the set: "The Filtered Failure" and `resistant.renal`'s "The Failing Filter" are the same two words reversed, in the same column, and a room cannot tell them apart when they are said. Test 4 as well, since the noun in it is failure. The replacement states the cell's own conclusion, that the kidney patient's pressure goes systolic. |
| `ish.metabolic` | Diabetes-related stiffness | Diabetes and insulin resistance stiffen arteries; the cell's own teach calls it a mechanism-teaching cell, grade C | The Sweet Stiffness | **REPLACE** | **The Diabetic Aorta** | Test 5 and the register: "sweet" for diabetes is the voice of a student mnemonic, and this register is a bedside teacher talking to a colleague. The replacement names the vessel and the condition and claims no mechanism beyond the cell's own. (If the owner's ear keeps it, this is the weakest of the eleven replacements and "The Sweet Stiffness" fails no test outright.) |
| `sdh.volume` | Salt-sensitive hypertension | Sodium reduction lowers the pressure; whether the defect is renal retention or vessel relaxation is contested | The Salt Responder | **KEEP** | **The Salt Responder** | A responder is a response and not a character, which is the line test 4 draws, and it is the salt-sensitivity literature's own word. It also says the one thing the cell can promise while its mechanism stays contested. |
| `sdh.neuro` | Sympathetic drivers | Sympathetic outflow from a driver you treat instead of the number | none | **none, and none is owed** | **none** | Test 1 refuses one. The causes run from acute pain and a missed dose to post-traumatic stress disorder, chronic job strain, sleep apnea, chronic kidney disease and obesity, and every two-word handle this seat tried pointed at a subset of them. The decision is to leave it empty and say why, not to coin one. |
| `sdh.vascular` | High-resistance hypertension | Raised small-artery resistance, distinct from large-artery stiffness | The Tight Arterioles | **KEEP** | **The Tight Arterioles** | It names the vessel, and naming the vessel is the entire teaching point, because the cell exists to be told apart from the stiff aorta two rows up. |
| `sdh.endocrine` | Endocrine hypertension | Hormone excess behind a combined pressure; primary aldosteronism commonest, and it is not the only one | The Conn Artist | **REPLACE** | **The Hormone Excess** | Test 1: the cell holds nine culprits and the nickname names one of them, which re-hoards for the handle the cell the owner's own ruling unhoarded. Test 2: Conn is an eponym the most recent guidance does not use, and the teach is being corrected to "primary aldosteronism" in the same pass. The replacement names the class, as `resistant.endocrine` already does, and it is the cell's own first sentence. (Second choice: "The Aldosterone Question".) |
| `sdh.renal` | Renal hypertension | The kidney as a cause of a combined pressure: parenchymal disease, which the teach calls the commoner, and renovascular disease | The Stenotic System | **REPLACE** | **The Guilty Kidney** | Test 1, the defect the owner has already ruled on: the handle points at the stenosis and the cell's own teach says the parenchyma is commoner. The replacement covers all three culprits and carries the deeper point of the whole column, that here the kidney is the cause and not the casualty, which is the distinction the damage rail exists to keep. |
| `sdh.metabolic` | Metabolic syndrome hypertension | Metabolic syndrome raising both pressures; weight loss is the add-on that works | The Insulin Resistant | **REPLACE** | **The Insulin-Resistant State** | Test 4: an adjective with no noun is the patient. One word repairs it, and the result is the standard phrase. |
| `idh.volume` | Salt-sensitive young adult | Physiological inference only; the teach says there is no recognized volume-driven IDH entity | none | **none, and none is owed** | **none** | Test 3 refuses one. A nickname is the handle a fellow carries out, and this cell exists to say there is nothing here to carry. Naming it would manufacture the entity the cell denies. |
| `idh.neuro` | Hyperkinetic young hypertension | Fast rate and high output in the young | The Racing Engine | **KEEP** | **The Racing Engine** | It names the circulation rather than the person, in two words a room keeps, and it is the handle that makes "hyperkinetic" mean something to a fellow who has never met the word. |
| `idh.vascular` | Resistance-artery IDH | High resistance with a compliant aorta, the usual hemodynamics of IDH in young adults | none | **NEW** | **The Compliant Aorta** | It earns a handle: the cell's point is why the systolic stayed down, and that is the aorta, which the cell name does not mention. Naming the normal half is the teaching. ("Compliant" also means adherent in clinical speech; the noun settles it in one word.) |
| `idh.endocrine` | Hypothyroid diastolic hypertension | Hypothyroidism raising vascular resistance and the diastolic | The Sluggish Thyroid | **KEEP** | **The Sluggish Thyroid** | It names the gland and its state, the gland is the cause, and the diastolic pattern follows from it without being said. Pairs across the map with `ish.endocrine` so the two thyroid cells read as one contrast. |
| `idh.renal` | Early CKD IDH | Diastolic hypertension in a young adult predicts later CKD; graded C, and it is the reason every young hypertensive is tested | The Silent Nephron | **KEEP** | **The Silent Nephron** | Silence is the cell's content: it asserts no magnitude and no certainty, only that if anything is there it will not announce itself, which is exactly why the urinalysis, the albumin-to-creatinine ratio and the eGFR are ordered. Names a structure, not a patient. |
| `idh.metabolic` | Obesity-related IDH | Obesity raising the diastolic in the young; the strongest cell in its row | The Young Metabolic | **REPLACE** | **The Weight-Driven Diastolic** | Test 4, and "metabolic" used as a noun for a person is the plainest instance of it in the set. The replacement names the mechanism and the pattern together, which is more than either the cell name or the old handle carried. |
| `resistant.volume` | True volume-resistant hypertension (rename pending to "Volume-driven resistant hypertension") | Sodium retention on three drugs, the commonest driver of resistance | The Sodium Trap | **KEEP** | **The Sodium Trap** | The best two words for sodium held against three drugs. "Trap" could in isolation be heard as a diagnostic pitfall, and the Volume column removes that reading before the sentence ends. |
| `resistant.neuro` | OSA and sympathetic drive (rename pending to "Obstructive sleep apnea and sympathetic drive") | Sleep apnea is the commonest companion; then a drug or alcohol; what is left is the overactivity denervation aims at | The Overdriven | **REPLACE** | **The Overdriven Nerve** | Test 4: the only entry in the set with no noun at all, so the patient supplies it. The word is right and was missing its subject; with the subject it covers apnea, stimulants, alcohol and overactivity without apnea alike, which is the whole class. |
| `resistant.vascular` | Stiffness-dominant resistant ISH (rename pending to "...resistant hypertension") | Arterial stiffness dominating resistance; no stiffness-specific therapy beats generic care | The Calcified Pipe | **REPLACE** | **The Unyielding Aorta** | Test 3: "calcified" asserts calcification, and the cell's four causes are aortic aging, coarctation, primary aldosteronism and chronic kidney disease, with no calcium claim in its teach or its cards. Test 2 as well, against "The Stiff Pipe" in the same column. The replacement says what the cell says, that the stiffness does not yield to the drugs being added. |
| `resistant.endocrine` | Hidden endocrine cause | Hormone excess behind resistance; one culprit found does not close the cell | The Hidden Hormone | **KEEP** | **The Hidden Hormone** | The model for what a class cell's handle should be: it names the class, not a member, and "hidden" carries the cell's own instruction to keep looking after the first result comes back. |
| `resistant.renal` | Renal resistant hypertension | Impaired sodium excretion drives most of it; renal artery disease sits in the same cell | The Failing Filter | **KEEP** | **The Failing Filter** | It names the organ and what has gone wrong with it in two words, and filtration failing is the mechanism the cell turns on. It survives now that its near-twin at `ish.renal` is replaced. |
| `resistant.metabolic` | Obesity-related resistance | Weight-directed therapy adds to drug therapy in obesity | The Metabolic Lock | **KEEP** | **The Metabolic Lock** | "Lock" says the thing the cell is for: the pressure is held up by the weight, so the lever is the weight and not a fifth drug. |
| `crisis.volume` | Flash pulmonary edema | Often fluid redistribution rather than retention; a vasodilator beat high-dose furosemide | none | **NEW** | **The Shifted Volume** | It earns a handle: the cell name is the presentation and the correction is the teaching, so the handle carries the correction. The lungs filled without the body gaining fluid, in three words, with no number in them. |
| `crisis.neuro` | Autonomic crisis | Pressure driven by autonomic outflow with the brake gone | The Broken Brake | **KEEP** | **The Broken Brake** | The cell's own teach says "with the brake gone", and the handle covers baroreflex failure and rebound after a central alpha-2 agonist equally, which few two-word handles over this cell do. |
| `crisis.vascular` | Acute aortic syndrome | A failing aortic wall; rate before pressure, to a systolic below 120 and a rate of 60 to 80 | none | **NEW** | **The Shearing Aorta** | It earns a handle: shear is why the beta-blocker goes first, it covers dissection, intramural hematoma and penetrating ulcer without narrowing to any one of them, and it is said in two words where the rule behind it takes a sentence. |
| `crisis.endocrine` | Catecholamine crisis (rename pending to "Pheochromocytoma/paraganglioma crisis") | Pheochromocytoma or paraganglioma; a sympathomimetic or an interaction has the cell beside this one | The Catecholamine Crisis | **REPLACE** | **The Catecholamine Tumor** | Test 2, and it is the live hazard: catecholamine excess in Braunwald expressly takes in a monoamine oxidase inhibitor crisis and cocaine, which this engine files next door, so keeping the old words in the AKA slot reinstates the exact collision the cell rename was made to remove. One noun fixes it, because cocaine is not a tumor, and the word the room arrives with is kept. |
| `crisis.renal` | Renal hypertensive crisis | The kidney in a crisis is a class; pressure does not separate malignant hypertension with thrombotic microangiopathy from complement-mediated HUS, and a third of biopsied cases have a glomerular disease behind them | The Scleroderma Storm | **REPLACE** | **The Second Diagnosis** | Test 1, the same defect as `sdh.renal`: scleroderma renal crisis is one of four culprits and is not the commonest. A lesion name was tried and refused under test 3, because fibrinoid necrosis and microangiopathy are true of three of the four and a handle that needs that caveat is not a handle. What is true of all four is that the pressure is never the whole answer and a second disease is sitting behind it. (Second choice: "The Fibrinoid Kidney".) |
| `crisis.metabolic` | Toxic and drug-interaction crisis | A substance or an interaction and not a tumour; benzodiazepine first for a stimulant | none | **NEW** | **The Exogenous Surge** | It earns a handle: the cell is defined against the one beside it, and "exogenous" is the word that does the defining, covering cocaine, amphetamines and a monoamine oxidase inhibitor with tyramine in one breath. |

---

## Part 2. Cardiorenal

24 cells, 8 carrying a `note` today. Under the field ruling: **KEEP 1, NEW 1, REMOVE 7 with nothing put back, and
none owed on the remaining 15.** The reason the count is this low is in the ruling above and is a finding, not an
omission: these cell names are already mechanisms, so the handle is the name, and an `aka` is proposed only where
the field itself has a second name for the thing.

| cell id | cell name | commonest culprit or defining mechanism, from its own teach | note now | verdict | note to use | reason |
|---|---|---|---|---|---|---|
| `cr-back` | Venous congestion nephropathy (rename pending to "Congestive nephropathy") | The kidney obstructed from behind, not starved from in front; the outflow end has moved | CVP is the lever | **REMOVE** | **none** | Not a name. It compresses the teach's own sentence and prints it where the cell's second name belongs, and once the rename lands the cell name is the field's own term, so there is no second name to carry. (Handles naming the outflow end were drafted and dropped: none said more than "Congestive nephropathy" plus the teach already says.) |
| `cr-fwd` | Congested with a low index | Congestion and a low cardiac index both true at once; venous pressure stratified risk at every level of index | none | **none owed** | **none** | Test 1 and test 2: the cell's content is the coexistence of two states that are each named elsewhere on this map, so a handle here would be a third name for things that already have two. |
| `cr-tub` | Loop ceiling not reached | A dose below the loop's threshold; an inadequate dose looks exactly like resistance | none | **none owed** | **none** | The name is already the mechanism. "The Underdosed Loop" was drafted and dropped because it says no more than the name does, and a slot filled with a restatement is the field's drift starting again. |
| `cr-lyte` | Hypochloremic alkalosis (rename pending to "Hypochloremic metabolic alkalosis") | Chloride depletion, treatable, and blamed on the kidney; renin tracked chloride and not sodium | Check the chloride | **REMOVE** | **none** | An instruction in the name slot, and a compression of the teach's first sentence. The pocket holds three chloride cells and the teach is where each says which chloride story it is telling. |
| `cr-nh` | Avid sodium retention (rename pending to "Renal sodium avidity") | A kidney reading low effective circulating volume holds sodium whatever the total load | none | **none owed** | **none** | Once the rename lands, the cell name is the field's own term and states the mechanism. A vivid synonym was drafted and dropped on the same ground as `cr-tub`. |
| `cr-intr` | Nephrotoxin on top | Contrast, an NSAID or a calcineurin inhibitor arriving mid-admission; the history is the test | none | **none owed** | **none** | The name is already the handle, in the plainest words the thing has. |
| `rs-back` | Gut wall edema | An oral loop diuretic has to cross a congested bowel wall, so the dose on the chart is not the dose in the plasma | Oral absorption fails | **REMOVE** | **none** | Not a name: it is the teach's conclusion in three words, and the conclusion belongs in the sentence that earns it. |
| `rs-fwd` | Delivery-limited tubule | Low flow lowers delivery of the diuretic to the thick ascending limb | none | **none owed** | **none** | The name is the mechanism. |
| `rs-tub` | Distal nephron remodeling | Chronic loop blockade hypertrophies the distal tubule, which reabsorbs what the loop lets through | The braking phenomenon | **KEEP** | **The Braking Phenomenon** | The one entry in this pocket that was already doing the job: it is the field's own second name for the thing the cell name describes, and it is the word a fellow has met before meeting the mechanism. Case fixed to the set's form; the words are untouched. |
| `rs-lyte` | Chloride-depleted resistance | Hypochloremia in 31.5 percent of an outpatient loop diuretic cohort, with a sevenfold odds of poor response | none | **none owed** | **none** | The name is the mechanism, and the chloride handle belongs to one cell at most. |
| `rs-nh` | Vasopressin-driven water retention | Sodium leaving while water is retained; urine osmolality separates it from sodium avidity | none | **none owed** | **none** | The name is the mechanism. |
| `rs-intr` | Raised intra-abdominal pressure | Tense ascites or gross bowel edema compressing the renal vein and the ureter; mechanical, measurable and missed | Mechanical and reversible | **REMOVE** | **none** | Not a name, and "reversible" is a claim the cell's teach does not make. The field's second name here, intra-abdominal hypertension, is refused under test 3: it carries a sustained pressure above 12 mmHg that this pocket cannot record, so putting it in the name slot asserts a diagnosis the engine cannot reach. |
| `dr-back` | (vacant) | Back pressure is no longer available once the patient is decongested | none | **none, and the schema should forbid one** | **none** | A vacancy has no gist, so it can have no second name. |
| `dr-fwd` | Over-diuresed into low preload | Calling it hypovolemia needs evidence of hypovolemia, not a number that moved | none | **none owed** | **none** | The name is the mechanism. |
| `dr-tub` | Hemoconcentration, prognosis preserved (rename pending to "Hemoconcentration") | Hemoconcentration went with worsening renal function and with a lower 180 day mortality in a post hoc analysis, and says nothing yet about the next dose | Keep going, watch daily | **REMOVE** | **none** | Test 3, and this is the one that matters most. It is an order resting on an association, the engine's own ruling struck that reading out of the rule, the cell, the spoken line and the card's pearl, and this note is the copy nobody went back for. It is also the copy a teacher reads off the map. Nothing replaces it: the corrected teach is the answer and it needs its own sentence. |
| `dr-lyte` | Contraction alkalosis | Chloride-poor alkalosis sustaining itself after the congestion has gone; the fix is chloride | none | **none owed** | **none** | The name is the field's term for the thing. |
| `dr-nh` | Post-decongestion RAAS activation | Expected rather than alarming, and the window in which guideline directed therapy is started | none | **none owed** | **none** | The name is the mechanism. |
| `dr-intr` | Unmasked intrinsic disease | Chronic kidney disease that was always there, visible once the hemodynamics are corrected | none | **none owed** | **none** | The name is the mechanism. |
| `lo-back` | Cold and wet (rename pending to "Wet and cold") | Congestion and hypoperfusion together, with decongestion and perfusion pulling opposite ways | none | **NEW** | **Profile C** | The field's own second name for exactly this quadrant, from the scheme this pocket already cards, and the one a fellow arrives already carrying. It names a position, claims nothing, and is the shortest entry in either set. |
| `lo-fwd` | Forward failure | Hypoperfusion with the forward side as the mechanism; whether it is shock is a definition with two halves | Shock is named in the band, by its definition | **REMOVE** | **none** | Engine mechanics in the name slot, printed to the room. The band says it on screen and the teach says it in words; the name slot is neither place. No second name is available, because a Nohria letter would assert a dryness this cell does not record. |
| `lo-tub` | (vacant) | At this perfusion pressure the tubule is not the lever | none | **none, and the schema should forbid one** | **none** | As `dr-back`. |
| `lo-lyte` | Lactate and acidosis | A change of direction in a patient alkalotic for days; usually perfusion and not the diuretic | none | **none owed** | **none** | The name is the finding. |
| `lo-nh` | Vacant: no vasoactive input | Vacant until the pocket has a vasoactive input | Not renal dose dopamine | **REMOVE** | **none** | A vacant cell printing "AKA: Not renal dose dopamine", which is a negation, not a name, on a cell that holds nothing. What the base knows about low dose dopamine is already in the vacancy's teach, at length and with its numbers. |
| `lo-intr` | Ischemic tubular injury | True acute tubular injury from sustained hypoperfusion, rarer than it is invoked | none | **none owed** | **none** | This seat differs from the terminology seat here and refuses "Acute tubular necrosis (ATN)". The cell exists to say the term is invoked more often than the thing occurs, and necrosis is the misnomer inside it; an AKA is read as this cell's own second name, so the slot would hand the room the word the cell is correcting, and the correction cannot be made in three words. The term belongs in the teach, where "rarer than it is invoked" can stand beside it, and the abbreviation belongs there too under ruling 4b's own pattern. |

---

## Part 3. BUILD

Exact edits. A builder applies these without re-deciding anything.

### 3a. Hypertension, note changes

```
ish.volume:         note "The Salty Senior"         -> "The Blunted Natriuresis"
ish.renal:          note "The Filtered Failure"     -> "The Systolic Kidney"
ish.metabolic:      note "The Sweet Stiffness"      -> "The Diabetic Aorta"
sdh.endocrine:      note "The Conn Artist"          -> "The Hormone Excess"
sdh.renal:          note "The Stenotic System"      -> "The Guilty Kidney"
sdh.metabolic:      note "The Insulin Resistant"    -> "The Insulin-Resistant State"
idh.vascular:       note (absent)                   -> "The Compliant Aorta"
idh.metabolic:      note "The Young Metabolic"      -> "The Weight-Driven Diastolic"
resistant.neuro:    note "The Overdriven"           -> "The Overdriven Nerve"
resistant.vascular: note "The Calcified Pipe"       -> "The Unyielding Aorta"
crisis.volume:      note (absent)                   -> "The Shifted Volume"
crisis.vascular:    note (absent)                   -> "The Shearing Aorta"
crisis.endocrine:   note "The Catecholamine Crisis"  -> "The Catecholamine Tumor"
crisis.renal:       note "The Scleroderma Storm"    -> "The Second Diagnosis"
crisis.metabolic:   note (absent)                   -> "The Exogenous Surge"
```

Unchanged, and unchanged on the merits rather than by default: `ish.neuro` "The Supine Surge", `ish.vascular` "The
Stiff Pipe", `ish.endocrine` "The Overclocked Heart", `sdh.volume` "The Salt Responder", `sdh.vascular` "The Tight
Arterioles", `idh.neuro` "The Racing Engine", `idh.endocrine` "The Sluggish Thyroid", `idh.renal` "The Silent
Nephron", `resistant.volume` "The Sodium Trap", `resistant.endocrine` "The Hidden Hormone", `resistant.renal` "The
Failing Filter", `resistant.metabolic` "The Metabolic Lock", `crisis.neuro` "The Broken Brake". Absent and staying
absent: `sdh.neuro`, `idh.volume`.

### 3b. Cardiorenal, note changes

```
rs-tub:   note "The braking phenomenon"                      -> "The Braking Phenomenon"
lo-back:  note (absent)                                      -> "Profile C"
cr-back:  note "CVP is the lever"                            -> (removed)
cr-lyte:  note "Check the chloride"                          -> (removed)
rs-back:  note "Oral absorption fails"                       -> (removed)
rs-intr:  note "Mechanical and reversible"                   -> (removed)
dr-tub:   note "Keep going, watch daily"                     -> (removed)
lo-fwd:   note "Shock is named in the band, by its definition" -> (removed)
lo-nh:    note "Not renal dose dopamine"                     -> (removed)
```

Nothing removed here needs a new home. Each removed cue either repeats its own cell's teach, states engine
mechanics, or contradicts a teach the engine has since corrected, and the two the owner may want preserved as
prose are already written: `dr-tub`'s teach carries the corrected reading of hemoconcentration, and `lo-nh`'s
carries the dopamine and milrinone numbers in full.

### 3c. Schema, gate and interface consequences of the field ruling

1. **Rename the key.** `Cell.note` becomes `Cell.aka` in `core/schema.ts`, in the 32 cells that carry one across
   the two pockets, and at its three reads in `ui/App.tsx` (the map span at 588, the raised slide at 1361, the
   detail at 1444). The CSS class may stay `cell-note`. The reason to spend this now: the schema uses the key
   `note` for four different things, on a cell, on a cause inside a cell, on a cause inside a mosaic factor and on
   a divergence, and only the first of them prints as AKA, so nothing about the cell field's name told the
   cardiorenal author what it was for. One commit, or the pockets end up holding both spellings.
2. **Refuse an `aka` on a vacant cell**, as a Zod refinement with the reason in the message. `lo-nh` is the
   instance, and `dr-back` and `lo-tub` are two more cells that could have acquired one with nothing to stop them.
3. **Hold uniqueness across every pocket**, in `tests/pockets.test.ts`, case-insensitively. Test 2 is only a test
   if something measures it, and the defect it would have caught is live today: "The Filtered Failure" and "The
   Failing Filter" sit in the same column of the same map. A gate that reads one pocket has the usual hole, so it
   reads the registry.
4. **One new break table row.** `core/breaks.ts` is the only file that decides this, `note` is in the gate's narrow
   set and its threshold is 11 characters, and `natriuresis` is the one word in the new set that reaches it and is
   not already in the table. Proposed, morpheme first: `natriuresis: "natri|uresis"`. Checked: `catecholamine` and
   `overclocked` are already there, and `diastolic`, `exogenous`, `phenomenon`, `overdriven`, `compliant`,
   `diagnosis`, `systolic` and `shearing` are all under the threshold. "Insulin-Resistant" and "Weight-Driven"
   break at their own hyphens, which the gate skips by design. The row is review-pending like every other.
5. **Run the widow rule on this field.** `noWidow` binds a trailing word of four characters or fewer, and the map
   span at 588 calls `withBreaks` without it while both slide prints call neither. "Profile C" and "The Stiff
   Pipe" both end in a word short enough to be stranded, and a slide is a slide under the owner's standing rule.
   One-line change at each of the three reads.
6. **Run `npm run verify` after the edits.** "The Insulin-Resistant State" and "The Weight-Driven Diastolic" are
   27 characters, three longer than anything this slot has carried, so containment and overlap in the cell box are
   a measurement and not an assumption.
7. **Present mode needs no change.** The field carries no source tag and no number, so nothing here is strippable
   and nothing here can go stale against a card.

---

## Part 4. For the owner to rule

1. **Whether cardiorenal should carry nicknames at all.** This seat's reading is that its cell names are already
   the handles and that two second names are all the field honestly has, which is why part 2 removes seven and
   adds one. If the owner wants a nickname on every cardiorenal cell the way hypertension has one, that is a
   different job and it starts with the cell names, not the notes.
2. **Whether to spend the key rename** in 3c item 1. It is cheap now and dearer with every pocket added, and
   declining it leaves the field named for a container.
3. **"The Diabetic Aorta" over "The Sweet Stiffness"** is a register call, not a failed test, and it is the one
   replacement in part 1 that this seat would hand back without argument.
4. **Not a naming question, noticed in passing**: `crisis.endocrine` and `resistant.renal` carry "tumour" and
   "Recognise" in their teach, against the engine's US spelling everywhere else, including "hypochloremic" and
   "edema" in the pocket next door.

---

# Braunwald chapters 49 and 101: every table crop read (18 Dec 2026)

The owner gave the figures and tables of these two chapters but not their prose. This seat read all 15 table crops by eye at magnification, to recover what it could without the text, and says plainly what the prose would still give.

## Braunwald 12e chapters 49 and 101: every table crop read by eye

Seat: tables reading seat, 18 Dec 2026. Repo read-only; nothing in `/home/claude/ramani` was changed.

What was read: all 15 table crops of the two chapters (ch49 Tables 49.1 to 49.8, ch101 Tables 101.1 to 101.7),
plus the KDIGO acute kidney injury staging table that sits inside the `ch101_F_101-7.jpg` crop and belongs to
Figure 101.8, plus the four figure crops the earlier seat recorded as unread or caption-only
(101.7 drawing, 101.12, 101.14) and the two algorithm figures 49.6 and 49.8. Each image was opened with the
Read tool at two to eight times magnification; nothing here is inferred from a caption, a file name or the
catalogue.

Standing constraints applied throughout:
- A number read off a textbook table is S at best. Braunwald 12e is a secondary source, so no table line
  in this file may be promoted to V, whatever its confidence.
- Both chapters predate the 2022 AHA/ACC/HFSA heart failure guideline, the 2021 ESC heart failure guideline
  and KDIGO 2024. Where the base already cards a primary source that answers the same question, the base wins
  and the table is recorded as superseded.
- No number from a plate goes into a rule. Where a table is the only source, it is carded with the book named
  and the card, not the plate, is what a rule may cite.
- Three tables are printed across a page break and the crop set holds only the first page: 49.8, 101.1 and
  101.5. Each is marked partial below. What is missing from them is not guessed at.

Two expectations in the commissioning note did not survive contact with the plates, and are corrected here:
Table 49.8 is not an inotrope and vasopressor table, it is "Selected Clinical Trials for Acute Heart Failure";
the inotropes and the vasopressors are both inside Table 49.7. And Table 49.2 is not a clinical profiles table,
it is a symptoms and signs table; the wet and dry, warm and cold profiles are Figures 49.7 and 49.8.

---

## Part 1: the tables, one section each

### Table 49.6, Therapeutic Approaches for Volume Management in Acute Heart Failure (p. 961)

Four columns: SEVERITY OF VOLUME OVERLOAD, DIURETIC, DOSE (MG), COMMENTS. Transcribed with the units as printed.

Moderate
- Furosemide: 20-40 mg or up to 2.5 times oral dose. Comment: intravenous administration preferable in symptomatic patients.
- Bumetanide: 0.5-1.0. Comment: titrate dose according to clinical response.
- Torsemide: 10-20. Comment: monitor Na+, K+, creatinine, BP.

Severe
- Furosemide: 40-160 or 2.5 times oral dose; 5-40 mg/hr infusion. Comment: intravenously.
- Bumetanide: 1-4 / 0.5-2 mg/hr infusion (max 2-4 mg/hr, limit 2-4 hr). Comment: bumetanide and torsemide have
  higher oral bioavailability than furosemide, but intravenous administration preferable in AHF.
- Torsemide: 20-100 / 5-20 mg/hr.
- Ultrafiltration: 200-500 mL/hr. Comment: adjust ultrafiltration rate to clinical response, monitor for
  hypotension; consider hematocrit sensor.

Refractory to loop diuretics
- Add HCTZ: 25-50 twice daily. Comment: combination with loop diuretic may be better than very high dose of
  loop diuretics alone.
- Metolazone: 2.5-10 once daily. Comment: metolazone more potent if creatinine clearance below 30 mL/min.
- Chlorothiazide: 250-500 mg IV; 500-1000 mg po.
- Spironolactone: 25-50 once daily. Comment: spironolactone best choice if patient not in renal failure and
  normal or low serum K+, although may not be very potent.

In case of alkalosis
- Acetazolamide: 0.5. Comment: intravenously.

Refractory to loop diuretic and thiazides
- Add dopamine (renal vasodilation), or dobutamine or milrinone (inotropic agent). No dose given.
- Ultrafiltration, or hemodialysis if co-existing renal failure. No dose given.

No footnote. The table ends at the rule.

Already held, from better sources, and the table adds nothing:
- The 2.5 times oral dose rule is `01-decongestion-trials/2011-DOSE.md`, which randomised it and found the
  symptom and creatinine endpoints both null. The table states the strategy and cannot say that.
- Thiazide added to a loop is `2023-CLOROTIC.md` (hydrochlorothiazide, 2.3 kg against 1.5 kg at 72 hours).
- Ultrafiltration beside loop diuretics in the severe patient is `2012-CARRESS-HF.md`.
- Dopamine for renal vasodilation is `2013-ROSE-AHF.md`, which is a negative trial. The table still offers it
  as a step, which is the single most out of date line on the plate.
- Spironolactone as the add-on is `2017-ATHENA-HF.md`, where 100 mg for 96 hours changed nothing in 360 patients.
- Acetazolamide is `2022-ADVOR.md`, which gave 500 mg IV once daily and tested it for decongestion in 519 patients.

What the table alone gives, and could be carded at S: the loop diuretic infusion rates (furosemide 5-40 mg/hr,
bumetanide 0.5-2 mg/hr with a stated ceiling of 2-4 mg/hr for 2-4 hours, torsemide 5-20 mg/hr), the metolazone
and chlorothiazide doses, and the ultrafiltration rate of 200-500 mL/hr. See Part 2. Nothing else on the plate
is both new and sound.

Wrong, internally inconsistent or superseded:
1. Acetazolamide is entered as 0.5 under a column headed DOSE (MG). Confirmed by eye at five times
   magnification: the cell reads "0.5", the header reads "DOSE (MG)", and there is no footnote changing the
   unit for that row. Half a milligram of acetazolamide is a thousandth of the ADVOR dose the base already
   cards. Either the number or the column heading is wrong; the row is unusable as printed.
2. The same row files acetazolamide under "In case of alkalosis". ADVOR tested it for decongestion, in a
   population selected on volume overload and natriuretic peptide and not on bicarbonate. The indication on
   the plate is narrower than the evidence the base holds.
3. Dopamine for renal vasodilation as a step in the refractory patient is contradicted by ROSE-AHF, carded.
4. Spironolactone described as the best choice among add-ons is contradicted by ATHENA-HF, carded.
5. The ultrafiltration line appears twice, once with a rate under Severe and once without under Refractory,
   and the CARRESS-HF result is on neither.
6. Nothing in the table checks the response. PUSH-AHF (carded) and ENACT-HF make a urine sodium or a urine
   output at a stated hour the step that decides whether the dose rises. The plate escalates on nothing but
   the word "refractory".

### Table 49.7, Intravenous Vasoactive Agents for the Treatment of Acute Heart Failure (p. 962)

Four columns: INTRAVENOUS MEDICATION, INITIAL DOSE, EFFECTIVE DOSE RANGE (asterisked), COMMENTS. Two section
rows, Vasodilators and Inotropes. The vasopressors sit under the Inotropes heading, with no heading of their own.

Vasodilators
- Nitroglycerin; glyceryl trinitrate. Initial 20 mcg/min. Range 40-400 mcg/min. Comment: hypotension, headache;
  tolerance with continuous use after 24 hr.
- Isosorbide dinitrate. Initial 1 mg/hr. Range 2-10 mg/hr. Comment: hypotension, headache; tolerance with
  continuous use within 24 hr.
- Nitroprusside. Initial 0.3 mcg/kg/min. Range 0.3-5 mcg/kg/min (usually below 4 mcg/kg/min). Comment: caution
  in patients with active myocardial ischemia; hypotension; cyanide side effects (nausea, dysphoria);
  thiocyanate toxicity; light sensitive.
- Nesiritide (dagger). Initial 2 mcg/kg bolus with 0.010-0.030 mcg/kg/min infusion (double dagger). Range
  0.010-0.030 mcg/kg/min. Comment: up-titration 1 mcg/kg bolus, then increase infusion rate by 0.005 mcg/kg/min
  no more frequently than every 3 hr, up to a maximum of 0.03 mcg/kg/min. Hypotension, headache (less than with
  organic nitrates).

Inotropes
- Dobutamine. Initial 1-2 mcg/kg/min. Range 2-20 mcg/kg/min. For inotropy and vasodilation; hypotension,
  tachycardia, arrhythmias; question mark against mortality.
- Dopamine. Initial 1-2 mcg/kg/min, range 2-4 mcg/kg/min, for inotropy and vasodilation; and a second unlabelled
  row, initial 4-5 mcg/kg/min, range 5-20 mcg/kg/min, for inotropy and vasoconstriction. Same adverse effects.
- Milrinone. Initial 25-75 mcg/kg bolus over 10-20 min (double dagger) followed by infusion. Range
  0.10-0.75 mcg/kg/min. Comment: for vasodilation and inotropy; hypotension, tachycardia, arrhythmias; renal
  excretion; question mark against mortality.
- Enoximone (dagger). Initial 0.25-0.75 mg/kg. Range 1.25-7.5 mcg/kg/min.
- Levosimendan (dagger). Initial 12-24 mcg/kg bolus over 10 min (asterisk) followed by infusion. Range
  0.5-2.0 mcg/kg/min. Comment: for vasodilation and inotropy; active metabolite present for approximately 84 hr;
  hypotension, tachycardia, arrhythmias; question mark against mortality.
- Epinephrine. No initial dose given. Range 0.05-0.5 mcg/kg/min. For vasoconstriction and inotropy;
  tachycardia, arrhythmias, end-organ hypoperfusion; question mark against mortality.
- Norepinephrine. No initial dose given. Range 0.2-1.0 mcg/kg/min. Same comment.

Footnotes, exactly as printed:
- (unmarked, attaching to the asterisked column head) Use higher dose range for chronic diuretic use, renal
  insufficiency, and severe volume overload. Diuretic naive patients should receive lower doses, initially.
- asterisk: in general, titration of medication is accomplished by doubling of dose with careful monitoring for
  adverse effects.
- dagger: not approved for use in all countries.
- double dagger: some clinicians do not administer a bolus dose, so as to decrease the risk of hypotension.
  Bolus not recommended in patients with hypotension.

Already held: nothing. The base has no vasoactive dosing card at all, and the cardiorenal pocket has no
vasoactive input, which is why the cell at Hypoperfused by Neurohormonal is declared vacant. OPTIME-CHF is
carded for what milrinone did in 951 patients, and it carries no dosing table of its own in that card.

What the table alone gives: the whole of it. This is the only intravenous vasoactive dosing source in reach,
and Part 2 cards the sound rows at S with the book named. Three rows are withheld there: levosimendan,
nesiritide and enoximone, for the reasons below.

Wrong, internally inconsistent or superseded:
1. Levosimendan, infusion 0.5-2.0 mcg/kg/min. Confirmed by eye. This is tenfold the range used in the drug's
   own trials and tenfold the range the earlier seat found in a trial summary table. On a drug whose adverse
   effect column names hypotension first, a tenfold error is the most dangerous number in either chapter.
   Do not card this row. The label remains a debt.
2. The two unlabelled footnote markers on the dose column conflict with the column head. The unmarked footnote
   about higher dose ranges for chronic diuretic use and renal insufficiency is written for a diuretic table,
   not for a vasodilator and inotrope table; it appears to have been carried over from Table 49.6.
3. Nesiritide carries a full dosing schedule and no result. ROSE-AHF is carded and ASCEND-HF appears two tables
   later in the same chapter with a null. Dosing without the outcome beside it is what the base's own rule
   against an association being an order is written against.
4. Dobutamine's initial dose here is 1-2 mcg/kg/min. Table 101.6 of the same book gives 5.0 mcg/kg/min as the
   initial rate and says that doses below 5.0 may produce hypotension. The book contradicts itself about the
   starting dose of the commonest inotrope in this syndrome. Neither row may be cited without the other.
5. Epinephrine and norepinephrine, which are vasopressors, sit under a heading that reads Inotropes. The
   comments column distinguishes them correctly ("for vasoconstriction and inotropy"), so the fault is the
   heading alone, but a table read from a slide will teach the heading.
6. "?mortality" is doing the work of a result in seven rows. It is not a finding and cannot be carded.

### Table 49.8, Selected Clinical Trials for Acute Heart Failure (p. 966) [PARTIAL]

Four columns: TRIAL, TREATMENT ARMS, POPULATION, RESULTS. The crop ends inside the table, after VERITAS, with
no footnote and no closing rule, so the plate continues on a page the crop set does not hold. Four trials are
legible:

- VMAC (2002), N = 489. Arms: nesiritide 0.01-0.03 mcg/kg/min with optional 2 mcg/kg bolus, from 24 hr up to
  7 days, versus placebo (only during first 3 hr) versus nitroglycerin (from 24 hr up to 7 days). Population:
  dyspnea at rest; two or more signs of HF within 72 hours; CXR with pulmonary edema. Results: change in PCWP
  at 3 h (primary) minus 5.8 mm Hg nesiritide, minus 3.8 mm Hg nitroglycerin, minus 2 mm Hg placebo, P < 0.001;
  at 24 h minus 8.2 mm Hg nesiritide, minus 6.3 mm Hg nitroglycerin, P < 0.04. Self-evaluation of dyspnea at
  3 h, Likert (primary): nesiritide versus placebo P = 0.03; nesiritide versus nitroglycerin P = 0.56; at 24 h
  nitroglycerin versus nesiritide P = 0.13. Self-evaluation of global clinical status at 3 hr: nesiritide versus
  placebo P = 0.07; nesiritide versus nitroglycerin P = 0.33; at 24 hr nitroglycerin versus nesiritide P = 0.08.
- OPTIME-HF (2002), N = 951. Arms: milrinone 0.5 mcg/kg/min, titratable to 0.75, versus placebo, for 48-72 hr.
  Population: presenting within 48 hr; known systolic HF; LVEF at or below 40 percent (printed "LEVF"). Results:
  days with CV hospitalization or dead in 60 days (primary) milrinone 12.3 versus placebo 12.5, P = 0.71.
  Failure of therapy due to adverse event within 48 hr: milrinone 20.6 percent versus placebo 9.2 percent,
  P < 0.001. Excess sustained hypotension P = 0.004, new atrial fibrillation or flutter P < 0.001, VT/VF P = 0.06.
- ESCAPE (2005), N = 433. Arms: pulmonary artery catheter guided therapy versus clinical assessment guided
  therapy. Population: LVEF at or below 30 percent; SBP at or below 125 mm Hg; at least one sign and one symptom
  of HF; 3 months of HF symptoms despite ACEi and diuretics. Results: days alive out of hospital during 6 months
  (primary) PAC 133 days versus CA 135, HR 1.00, 95 percent CI 0.82-1.21, P = 0.99. Greater number of adverse
  events in the PAC group.
- VERITAS (2007), N = 1435. Arms: tezosentan 5 mg/hr for 30 min then 1 mg/hr for 24-72 hr, versus placebo.
  Population: presenting within 24 hr; persistent dyspnea; respiratory rate at or above 24 bpm; at least two of
  elevated BNP or NT-proBNP, clinical pulmonary edema, CXR with congestion, LV systolic dysfunction. Results:
  change in dyspnea AUC at 24 hr (primary) VERITAS-1 tezosentan minus 562 versus placebo minus 550 mm times h,
  P = 0.80; VERITAS-2 tezosentan minus 367 versus placebo minus 342, P = 0.60. Death or worsening HF at 7 days,
  VERITAS-1 and 2 combined: tezosentan 26.3 percent versus placebo 26.4, P = 0.95.

Already held: OPTIME-CHF is carded at `03-low-output-inotropes/2002-OPTIME-CHF.md` from its PubMed record,
with the 10.7 against 3.2 percent sustained hypotension figure. ESCAPE is carded at
`01-decongestion-trials/2005-ESCAPE.md`. Neither needs the plate.

What the table alone gives: VMAC's PCWP changes and VERITAS's dyspnea AUCs are not in the base. Neither is
worth carding from a secondary source, because both trials have open PubMed abstracts and would be carded V.
What is worth recording is the use the chapter makes of them, which is the point below.

Wrong, internally inconsistent or superseded:
1. OPTIME-HF is N = 951 here and the OPTIME-CHF row of Table 49.3 gives a sample size of 949. ESCAPE is N = 433
   here and 423 in Table 49.3. Two numbers for each trial, four pages apart, in one chapter.
2. "LEVF" for LVEF in the OPTIME-HF population cell.
3. The four trials legible in the crop are all from 2002 to 2007. Every trial the base cards as changing
   decongestion practice, from DOSE 2011 onward, is either on the missing page or not in the table at all.
   Until that page is read, no claim can be made about what the table covers.

### Table 49.2, Common Presenting Symptoms and Signs of Decompensated Heart Failure (p. 953)

Two columns, SYMPTOMS and SIGNS, in three blocks.

Predominantly related to volume overload. Symptoms: dyspnea (exertional, paroxysmal nocturnal dyspnea,
orthopnea, or at rest), cough, wheezing; foot and leg discomfort; abdominal discomfort or bloating, early
satiety or anorexia. Signs: rales, pleural effusion; peripheral edema (legs, sacral); ascites or increased
abdominal girth, right upper quadrant pain or discomfort, hepatomegaly or splenomegaly, scleral icterus;
increased weight; elevated jugular venous pressure, abdominojugular reflux; increasing S3, accentuated P2.

Predominantly related to hypoperfusion. Symptoms: fatigue; altered mental status, daytime drowsiness,
confusion, or difficulty concentrating; dizziness, pre-syncope, or syncope. Signs: cool extremities; pallor,
dusky skin discoloration, hypotension; pulse pressure (narrow) and proportional pulse pressure (low);
pulsus alternans.

Other signs and symptoms of AHF. Symptoms: depression; sleep disturbances; palpitations. Signs: orthostatic
hypotension (hypovolemia); S4; systolic and diastolic cardiac murmurs.

Footnote: AHF, acute heart failure.

Already held: the hypoperfusion block is the pocket's own examination row and is better sourced.
`03-perfusion-and-shock/2015-CardShock.md` gives the four hypoperfusion signs as trial inclusion criteria,
`2003-Nohria-profiles.md` gives the profiles, and `02-physiology-electrolytes/1989-proportional-pulse-pressure.md`
gives the proportional pulse pressure threshold with its sensitivity and specificity. The plate names
proportional pulse pressure with no number, so it adds nothing the base does not already hold with one.

What the table alone gives: nothing carded. Its one teaching use is as a list, and a list of symptoms and signs
needs no secondary source. One item is worth the owner's attention and is not in the pocket:
abdominojugular reflux, which the plate names beside the jugular venous pressure and which the pocket's
examination control does not offer as a state. That is an input question, not a card, and it has to pass the
base's own test that an input earns a row only on evidence.

Wrong, internally inconsistent or superseded: nothing wrong. Two observations. Orthostatic hypotension is
filed under "other" and attributed to hypovolemia, which puts a hypoperfusion sign outside the hypoperfusion
block. And altered mental status appears as a symptom here while CardShock counts it as one of its four
hypoperfusion signs, which is the distinction the pocket already makes by naming it as the sign the engine
cannot see.

### Table 49.3, Selected Risk Prediction Models in Acute Heart Failure (p. 954)

Six columns: model, POPULATION, SAMPLE SIZE, ENDPOINTS, C-INDEX, KEY PREDICTORS. Arrows in the predictor
column are transcribed as up and down.

- ADHERE. US registry. 65275. In-hospital mortality. C-index n/a. Up BUN, up Cr, down SBP, up age.
- OPTIMIZE in hospital. US registry. 48612. In-hospital mortality. 0.75. Up age, up HR, down SBP, up Cr, down Na.
- OPTIMIZE post discharge. US registry. 4402. 60-90 day outcomes. 0.72. Up age, up Cr, reactive airway dz,
  liver dz, down SBP, down Na, depression.
- PROTECT. Global RCT. 2015. In-hospital outcomes. 0.67. Up BUN, up RR, down SBP, up HR, down albumin.
- EFFECT. Canadian population data. 4031. 30-day and 1-year mortality. 0.80. Up age, SBP, up RR, up BUN, down Na.
- OPTIME-CHF. Global RCT. 949. 60-day mortality. 0.77. Up age, up BUN, down Na, down Hb.
- ESCAPE. US RCT. 423. 6-month mortality. 0.76. Up BNP, up age, up BUN, Na, mechanical ventilation,
  up diuretic dose.

Footnote: BNP, brain natriuretic peptide; BUN, blood urea nitrogen; Cr, creatinine; Hb, hemoglobin; HR, heart
rate; RCT, randomized controlled trial; RR, respiratory rate; SBP, systolic blood pressure.

Already held: `04-kidney-modifiers/2005-ADHERE-risk-tree.md` cards the ADHERE tree itself, with urea nitrogen,
systolic pressure and creatinine splitting in-hospital mortality from 2.1 to 21.9 percent. That is the same
model, carded from its own report, and it carries the thing the table omits, which is the split.

What the table alone gives: the six c-indices other than ADHERE's. A c-index is a number about a model, not
about a patient, and the base builds no risk score, so there is no rule for them to serve. The one carding
case is a single line recording that every model in acute heart failure puts the two kidney variables, urea
nitrogen and creatinine, among a handful of predictors, and that none of the seven models reaches a c-index
of 0.81. See Part 2, where it is offered as one sentence in an existing card rather than a card of its own.

Wrong, internally inconsistent or superseded:
1. EFFECT's predictor list prints "SBP" with no direction arrow while every other model prints "down SBP".
   ESCAPE prints "Na" with no arrow while four other models print "down Na". A direction is the whole content
   of a predictor, so two of the seven rows are unreadable as printed.
2. ADHERE's sample size is 65275 here and 187,565 in both Table 49.1 and Table 49.5 of the same chapter.
   These are different ADHERE analyses, but the chapter never says so.
3. OPTIME-CHF 949 against Table 49.8's N = 951; ESCAPE 423 against Table 49.8's N = 433.
4. The c-index column has an "n/a" where ADHERE belongs, so the one model the base actually cards is the one
   model with no discrimination figure on the plate.

### Table 101.6, Selected Therapies for Heart Failure in Patients with Chronic Kidney Disease (p. 1889)

Four columns: MEDICATION, USE, CKD POPULATION, PHARMACOLOGY. Eleven rows.

- Dobutamine. Use: acutely decompensated heart failure with low cardiac output. Continuous infusion
  5.0-15 mcg/kg/min IV. Initial rate 5.0 mcg/kg/min IV titrate. 5-20 mcg/kg/min; no more than 40 mcg/kg/min.
  CKD: no specific dose adjustments for patients with CKD; recommend close monitoring for adverse effects
  including arrhythmias; doses below 5.0 mcg/kg/min may produce hypotension. Pharmacology: metabolism,
  methylation of the catechol and hepatic conjugation; may increase renal clearance of other drugs in low
  cardiac output states.
- Milrinone. Use: acutely decompensated heart failure with low cardiac output. Loading dose of 50 mcg/kg IV
  over 10 min, then start maintenance 0.375-0.75 mcg/kg/min. CKD: recommended infusion rates (mcg/kg/min) by
  CrCl in mL/min/1.73 m2: above 50, no change; 50, 0.43; 40, 0.38; 30, 0.33; 20, 0.28; 10, 0.23; 5, 0.2.
  Pharmacology: excreted unchanged in the urine.
- Nesiritide. Use: acutely decompensated heart failure with pulmonary congestion. 2 mcg/kg IV bolus over 1 min,
  then 0.01 mcg/kg/min IV infusion. If hypotension, discontinue until stabilized, then restart at 30 percent
  lower dose. CKD: no specific dose adjustments; recommend close monitoring for adverse effects including
  hypotension. Pharmacology: cleared by binding to cell surface clearance receptors with internalization and
  lysosomal proteolysis; proteolytic cleavage by endopeptidases such as neutral endopeptidase on the vascular
  luminal surface; and renal filtration.
- Nitroprusside. Use: acutely decompensated heart failure with vasoconstriction, 0.25-0.8 mg/kg/min IV. CKD:
  no specific dose adjustments; close monitoring for hypotension and thiocyanate accumulation. Pharmacology:
  intraerythrocytic reaction but hepatic and renal function impacts thiocyanate accumulation.
- Valsartan/Sacubitril. Use: chronic HF with reduced LVEF, sacubitril/valsartan 24/26, 49/51, 97/103 mg orally
  twice daily. CKD: no specific dose adjustments, monitor Cr, BUN, K+, greater preservation of renal function
  compared to enalapril over time in HF. Pharmacology: sacubitril converted to LBQ657 by esterases, urine
  52-68 percent, feces 37-48 percent; valsartan urine approximately 13 percent, feces 86 percent.
- Dapagliflozin. Use: chronic HF with LVEF at or below 40 percent with or without type 2 diabetes. CKD: start
  10 mg po qd with eGFR above 30 mL/min/1.73 m2 and continue to ESRD, no dose adjustments based on renal
  function. Pharmacology: glucuronidation in liver, 75 percent eliminated in urine, 21 percent in feces.
- Ivabradine. Use: chronic HF with LVEF below 35 percent and heart rate above 70, start 5 mg orally twice
  daily, may reduce to 2.5 mg or increase to 7.5 mg twice daily depending on heart rate and tolerability.
  CKD: no specific dose adjustments. Pharmacology: liver CYP450 CYP3A4; feces 96 percent, urine 4 percent.
- Hydralazine. Use: acute and chronic HF, intolerant to RAAS blockers, 25-50 mg by mouth t.i.d. or q.i.d.
  CKD: dose q8-16 hr with CrCl below 10 mL/min. Pharmacology: hepatic clearance, 25-40 percent removed with
  dialysis.
- Digoxin. Use: chronic systolic and diastolic heart failure, atrial fibrillation with rapid ventricular rate,
  0.25 mg by mouth qd. CKD: 0.125 mg po qd or q.o.d. Pharmacology: 50-70 percent excreted unchanged in the
  urine; half-life in anuric patients prolonged to 3.5-5 days; digoxin is not effectively removed from the
  body by dialysis.
- Patiromer. Use: reduction of potassium and control of hyperkalemia. CKD: 8.4 g po qd, advance up to 25.2 g
  po daily, in general take 3 hr away from other medications, can be used in HF, CKD, ESRD. Pharmacology:
  metabolism none; elimination fecal.
- Sodium zirconium cyclosilicate. Use: reduction of potassium and control of hyperkalemia. CKD: 5 or 10 g po qd,
  in general take 2 hr away from other medications, can be used in HF, CKD, ESRD. Pharmacology: metabolism none;
  elimination fecal.

Footnote: CKD, chronic kidney disease; CrCl, creatinine clearance; eGFR, estimated glomerular filtration rate;
ESRD, end-stage renal disease; HF, heart failure; IV, intravenous; LVEF, left ventricular ejection fraction;
RAAS, renin-angiotensin-aldosterone system.

Already held: the SGLT2 inhibitor position is held from a newer and better source. KDIGO 2024
(`00-guidelines/2024-KDIGO-CKD.md`, S) recommends an SGLT2 inhibitor in CKD with heart failure from an eGFR
of 20 and says it is reasonable to continue below 20, and `02-physiology-electrolytes/2022-SGLT2-initiation-dip-DAPA-HF.md`
holds the initiation dip. The base's potassium thresholds are held at
`02-physiology-electrolytes/topic-potassium-in-heart-failure.md`.

What the table alone gives: the milrinone infusion rate ladder by creatinine clearance, the two potassium
binder doses, and the digoxin and hydralazine adjustments. Those are carded at S in Part 2, with the
nitroprusside row excluded for the reason below.

Wrong, internally inconsistent or superseded:
1. Nitroprusside, 0.25-0.8 mg/kg/min IV. Confirmed by eye at seven times magnification: the cell reads
   "vasoconstriction 0.25-0.8 mg/kg/min IV". Table 49.7 of the same book gives 0.3-5 mcg/kg/min. A thousandfold
   error, on the drug in the chapter with the narrowest margin. Do not card this row.
2. The same row's indication reads "acutely decompensated heart failure with vasoconstriction", which is not an
   indication any guideline writes, and the drug's defining hazard in renal impairment, thiocyanate, appears in
   the pharmacology column while the CKD column says "no specific dose adjustments for patients with CKD".
   Those two statements are in the same row and they contradict each other.
3. Dobutamine gives three different ranges in one cell: a continuous infusion of 5.0-15, an initial rate of 5.0,
   and 5-20 with a ceiling of 40, all mcg/kg/min. The CKD column then adds that doses below 5.0 may produce
   hypotension. Table 49.7 gives an initial dose of 1-2 mcg/kg/min. Four statements, two tables, one drug.
4. Dapagliflozin from an eGFR above 30 is superseded by KDIGO 2024, which starts at 20. Carded, S.
5. The table holds no mineralocorticoid receptor antagonist, no empagliflozin, no finerenone, no loop diuretic
   and no beta blocker, in a table titled "Selected Therapies for Heart Failure in Patients with Chronic Kidney
   Disease". Two of the four pillars of HFrEF therapy are absent. The chapter's own Figure 101.14 abbreviation
   list names ARNi and SGLT2i and also names no MRA, so the omission runs through the chapter and is not a
   table-level slip.
6. Nesiritide appears with a dosing schedule and no result, as it does in Table 49.7.
7. Ivabradine is indicated at an LVEF below 35 percent here; the trial that established it enrolled at or below
   35. One percentage point, and the plate is on the wrong side of it.

### Table 101.1, Acute and Chronic Treatments for Coronary Artery Disease in Patients with Chronic Kidney Disease (p. 1880) [PARTIAL]

Four columns as in 101.6. One section header is legible, Antiplatelet Agents. The crop ends after ticagrelor
with no footnote and no closing rule, so the table continues on a page the crop set does not hold.

- Aspirin. Use: acute MI 160-325 mg by mouth as soon as possible; MI prophylaxis 81-162 mg by mouth once daily;
  PCI 325 mg by mouth 2 hr pre-surgery, then 160-325 mg by mouth maintenance; UA 75-162 mg by mouth once daily.
  CKD: no specific dosing adjustments; a meta-analysis involving patients on dialysis demonstrated a benefit of
  aspirin therapy on cardiovascular outcomes. Pharmacology: liver microsomal enzyme system; renal clearance
  80-100 percent 24-72 hr; excretion principally in urine (80-100 percent), sweat, saliva, feces.
- Clopidogrel. Use: UA/NSTEMI 300-600 mg initial loading dose, then 75 mg by mouth once daily with aspirin;
  STEMI 75 mg by mouth once daily with aspirin 75-162 mg per day; recent MI 75 mg by mouth once daily.
  CKD: no specific dosing adjustments. Pharmacology: CYP3A4, CYP2C19 predominantly and others to generate
  active metabolite; also by esterase to an inactive metabolite; excretion urine and feces.
- Prasugrel. Use: ACS, loading dose 60 mg by mouth once; maintenance 10 mg by mouth once daily with aspirin
  81-325 mg per day; bleeding risk may increase if weight below 60 kg, consider 5 mg by mouth once daily
  (efficacy and safety not established). CKD: no specific dose adjustments. Pharmacology: liver CYP450, CYP2B6,
  CYP2C9/CYP2C19 (minor), CYP3A4 substrate, CYP2B6 (weak) inhibitor; excretion urine 68 percent, feces 27 percent.
- Ticagrelor. Use: ACS with PCI and stent; starting dose 180 mg by mouth once; maintenance 90 mg by mouth twice
  daily; to be given for 1 year with aspirin as an alternative option for dual antiplatelet therapy.
  CKD: no specific dose adjustments. Pharmacology: hepatic CYP450; excretion bile primarily, urine below 1 percent.

Already held: nothing, and nothing needs to be. The cardiorenal pocket has no antiplatelet input and the
hypertension pocket has none either. This table answers no question the engine asks.

What the table alone gives: nothing worth carding for this engine. Recorded here so the chapter's table set is
complete and so nobody reads it twice.

Wrong, internally inconsistent or superseded:
1. "PCI: 325 mg by mouth 2 hr pre-surgery" calls a percutaneous intervention surgery.
2. The aspirin pharmacology cell gives a renal clearance of 80-100 percent and an excretion of 80-100 percent
   in urine, which are the same figure stated twice as if they were two facts.
3. Prasugrel is given no weight-based or age-based contraindication in the CKD column beyond the 60 kg note,
   and the table says "no specific dose adjustments in patients with CKD" for all four agents while the
   pharmacology column for prasugrel gives 68 percent urinary excretion.

### Table 101.2, Beta-Adrenergic Receptor Blockers in Patients with Chronic Kidney Disease (p. 1882)

Four columns as above. Three agents.

- Metoprolol. Use, acute MI: metoprolol tartrate 2.5-5 mg rapid IV every 2-5 min, up to 15 mg over 10-15 min,
  then 15 min after last IV and receiving 15 mg IV or 50 mg by mouth every 6 hr for 48 hr, then 50-100 mg by
  mouth twice daily. Angina: metoprolol tartrate initially 50 mg by mouth twice daily then titrated to 200 mg
  by mouth twice daily. Heart failure: metoprolol succinate 25-100 mg by mouth once daily, target dose
  200 mg/day. CKD: no specific dose adjustments; recommend close monitoring for adverse effects.
  Pharmacology: dialyzable yes; metabolism hepatic CYP2D6; metabolites inactive; excretion urine 95 percent.
- Esmolol. Use, immediate control: for intraoperative treatment give an 80 mg (approximately 1 mg/kg) bolus
  dose over 30 s followed by a 150 mcg/kg/min infusion if needed; maximum infusion rate 300 mcg/kg/min.
  Gradual control: for postoperative treatment, give loading dosage infusion of 500 mcg/kg/min over 1 min
  followed by a 4 min infusion of 50 mcg/kg/min; if no effect within 5 min, repeat loading dose and follow with
  infusion increased to 100 mcg/kg/min. CKD: no specific dose adjustments. Pharmacology: extensively metabolized
  by esterase in cytosol of red blood cells; major acid metabolite (ASL-8123), methanol (inactive); excretion
  urine below 1 to 2 percent.
- Carvedilol. Use: hypertension, HF, and post-MI protection, 6.25-25 mg by mouth twice daily; start at 6.25 mg
  by mouth twice daily, then increase every 3-14 days to 12.5 mg by mouth twice daily, then 25 mg by mouth twice
  daily, then 50 mg twice daily for weight above 85 kg. CKD: no specific dose adjustments; in a small study of
  patients on dialysis with dilated cardiomyopathies, carvedilol improved left ventricular function and
  decreased hospitalization, cardiovascular deaths and total mortality. Pharmacology: elimination mainly
  biliary; excretion primarily via feces.

Footnotes: asterisk, hemodialysis reduces blood levels of atenolol, acebutolol, and nadolol; by contrast,
levels of carvedilol and labetalol do not change significantly. Then: ACS, acute coronary syndromes; CKD,
chronic kidney disease; HF, heart failure; IV, intravenous; MI, myocardial infarction.

Already held: nothing. The cardiorenal pocket records a drug list and not drug doses, and no beta blocker
dosing rule exists.

What the table alone gives: the dialysability statement in the asterisked footnote is the one line in this
table a cardiorenal teacher would use, and it is carded at S in Part 2.

Wrong, internally inconsistent or superseded:
1. The asterisked footnote is about atenolol, acebutolol, nadolol and labetalol. None of those four is a row
   in the table. A footnote that names five agents against a table that lists three, with only one name in
   common, is a footnote attached to the wrong table or a table that lost four rows.
2. The abbreviation list defines ACS, which appears nowhere in the table's cells.
3. Metoprolol's acute MI dosing is the 1980s intravenous schedule, with 15 mg IV then 50 mg every 6 hr for
   48 hr, and nothing in the CKD column or the comments distinguishes it from current practice.
4. Esmolol's urinary excretion is printed "below 1 percent to 2 percent", which is a range whose lower bound
   is itself a bound.

### Table 101.3, Lipid-Lowering Therapy for Primary and Secondary Prevention in Patients with Chronic Kidney Disease (p. 1883)

Four columns as above. Nine agents.

- Rosuvastatin. Use: cardiovascular event protection, 10-40 mg by mouth once daily. CKD: efficacy in LDL-C
  reduction in CKD demonstrated at doses as low as 2.5 mg daily. Pharmacology: liver CYP450 CYP2C9; excretion
  bile primarily, urine below 2 percent.
- Simvastatin. Use: cardiovascular event protection, 20-40 mg by mouth once daily combined with ezetimibe 10 mg
  by mouth once daily; maximum dose 40 mg by mouth given at hour of sleep. CKD: consider starting dose at 5 mg
  in the evening in patients with CKD; in SHARP, lipid lowering with statin plus ezetimibe was beneficial in
  patients with CKD; in HPS, simvastatin reduced the renal decline in patients with CKD. Pharmacology: liver
  CYP450 CYP3A4; excretion bile primarily, urine below 2 percent.
- Atorvastatin. Use: cardiovascular event protection, 10-80 mg by mouth once daily. CKD: no specific dose
  adjustments; atorvastatin 10 mg in patients with CKD revealed a significantly lower risk of the primary end
  point (nonfatal MI or cardiac death) when compared with placebo; with the TNT and GREACE studies, atorvastatin
  showed improvement in renal function in patients with CKD. Pharmacology: liver CYP450 CYP3A4; excretion bile
  primarily, urine below 2 percent.
- Fluvastatin. Use: cardiovascular event protection, 40 mg by mouth twice daily; extended release 80 mg by
  mouth once daily. CKD: no specific dose adjustments; caution for increased risk of rhabdomyolysis; a
  multicenter randomized double blind placebo-controlled trial of fluvastatin was conducted in kidney transplant
  recipients, fluvastatin reduced LDL cholesterol levels by 32 percent, although the primary end point did not
  achieve statistical significance, secondary analysis showed that the fluvastatin group experienced fewer
  cardiac deaths and nonfatal MI than did the placebo group, coronary intervention procedures were not
  significantly different between the two groups. Pharmacology: liver CYP450 CYP2C9 isozyme system (75 percent),
  and to a lesser extent by CYP3A4 (approximately 20 percent) and CYP2C8 (approximately 5 percent); excretion
  bile primarily 90 percent, urine 5 percent.
- Pravastatin. Use: cardiovascular event protection, start 40 mg by mouth once daily, may adjust dose every
  4 weeks; maximum dose 80 mg by mouth once daily. CKD: start at 10 mg by mouth once daily in patients with CKD;
  a randomized trial of pravastatin versus placebo in patients with previous MI and CKD in a secondary analysis
  showed coronary death or nonfatal MI was lower in patients receiving pravastatin. Pharmacology: glucuronidation;
  excretion bile primarily 70 percent, urine 20 percent.
- Pitavastatin. Use: lowering LDL-C and total cholesterol, start 1 mg by mouth once daily, may adjust every
  4 weeks; maximum dose 4 mg by mouth once daily. CKD: start at 1 mg po qd in patients with CKD. Pharmacology:
  glucuronidation; excretion bile primarily 79 percent, urine 15 percent.
- Ezetimibe. Use: lowering LDL-C and total cholesterol, start 10 mg po qd. CKD: start at 10 mg po qd with no
  renal dose adjustment, tested in ESRD. Pharmacology: glucuronidation; excretion bile and feces 78 percent,
  urine 11 percent.
- Colesevelam hydrochloride. Use: lowering LDL-C and total cholesterol, improving glycemic control type 2
  diabetes; start 625 mg tabs, 3 tabs po bid. CKD: start at 3 tabs po bid with no renal dose adjustment.
  Pharmacology: no systemic absorption; excretion feces.
- Evolocumab, humanized monoclonal IgG2 directed against PCSK9. Use: cardiovascular event protection, start
  140 mg SQ q 2 weeks or 420 mg SQ q 4 weeks. CKD: same, with no renal dose adjustment. Pharmacology: saturable
  target binding and proteolysis; excretion none.
- Alirocumab, humanized monoclonal IgG1 directed against PCSK9. Use: cardiovascular event protection, start
  75 or 150 mg SQ q 2 weeks or 300 mg SQ q 4 weeks. CKD: same, with no renal dose adjustment. Pharmacology:
  saturable target binding and proteolysis; excretion none.

Footnote: ACS, acute coronary syndromes; CKD, chronic kidney disease; ESRD, end-stage renal disease; LDL-C,
low-density lipoprotein cholesterol; MI, myocardial infarction.

Already held: nothing, and nothing is needed. Neither pocket holds a lipid input.

What the table alone gives: nothing for this engine.

Wrong, internally inconsistent or superseded:
1. The simvastatin row gives a maximum of 40 mg and a use of 20-40 mg, and separately a CKD starting dose of
   5 mg, with no explanation of why the renal patient starts at an eighth of the usual dose while the table
   says nothing about an interaction. The 5 mg starting dose is not a licensed simvastatin tablet strength
   in most markets.
2. The atorvastatin row attributes improvement in renal function to TNT and GREACE without a hazard ratio, a
   sample size or a direction of the renal endpoint, which is the form of claim the base's own rule against an
   association being an order forbids.
3. The abbreviation list defines ACS, which appears nowhere in the table's cells. The same unused abbreviation
   appears in Table 101.2's list, so it is a boilerplate footnote reused across the chapter's tables.
4. No statin dosing is given for ESRD or dialysis anywhere in the table, in a chapter whose subject is the
   interface with renal disease, and the two largest dialysis statin trials are not mentioned.

### Table 101.4, Intravenous Glycoprotein IIb/IIIa Inhibitors for Unstable Angina/NSTEMI, STEMI, PCI (p. 1884)

Four columns, the CKD column asterisked. Three agents. The asterisked footnote is not inside the crop.

- Abciximab. Use: adjunct to PCI, 0.25 mg/kg IV bolus over at least 1 min, 10-60 min before start of PCI, then
  0.125 mcg/kg/min (not to exceed 10 mcg/min) continuous IV infusion for 12 hr. Unstable angina with PCI planned
  within 24 hr, 0.25 mg/kg IV bolus over at least 1 min, then 0.125 mcg/kg/min (not to exceed 10 mcg/min) IV
  infusion for 18-24 hr concluding 1 hr after PCI. CKD: no specific dose adjustments; abciximab should also be
  considered as adjunctive therapy in patients with ACS on dialysis; in CKD, safety of abciximab has been shown
  for creatinine levels above 152.5 micromol/L; although increased bleeding with abciximab in patients with CKD
  has been reported, other studies have shown no increase in bleeding for CKD versus no CKD for abciximab in PCI.
  Pharmacology: metabolism unknown, but likely by the reticuloendothelial system; CYP450 unknown involvement;
  excretion urine.
- Eptifibatide. Use: ACS 180 mcg/kg IV bolus, then 2 mcg/kg/min IV for up to 72 hr. PCI 180 mcg/kg IV, then a
  continuous infusion at 2 mcg/kg/min with another 180 mcg/kg IV bolus 10 min after first bolus; continue
  infusion for at least 12 hr. CKD: creatinine clearance below 50 mL/min and ACS, 180 mcg/kg IV then continuous
  infusion 1 mcg/kg/min; safety and use during hemodialysis is not established. Pharmacology: metabolism other,
  minimal; CYP450 unknown involvement; excretion urine 50 percent.
- Tirofiban. Use: in patients undergoing PCI, tirofiban is not recommended as an alternative to abciximab.
  ACS 0.4 mcg/kg/min IV for 30 min, then 0.1 mcg/kg/min IV for 48-108 hr. PCI, continue 0.1 mcg/kg/min IV
  through procedure and for 12-24 hr after. CKD: creatinine clearance below 30 mL/min and ACS, reduce dose to
  50 percent of normal rate; safety and use during hemodialysis not established. Pharmacology: excretion urine
  65 percent (primarily unchanged), feces 25 percent (primarily unchanged).

Already held: nothing, and nothing is needed.

What the table alone gives: nothing for this engine.

Wrong, internally inconsistent or superseded:
1. The CKD column carries an asterisk and the footnote it points to is not in the crop. Every renal statement
   in the table is therefore qualified by something nobody has read.
2. The abciximab safety statement is anchored to "creatinine levels above 152.5 micromol/L", which is a
   conversion of 1.725 mg/dL and reads as a precision the underlying study did not have.
3. The tirofiban regimen printed is the 0.4 then 0.1 mcg/kg/min schedule. The high-bolus regimen in general use
   is not in the table. Check the label before quoting either.
4. "Tirofiban is not recommended as an alternative to abciximab" is placed in the USE column, where every other
   cell in the table holds a dose.

### Table 101.5, Antithrombotic Agents for Acute Coronary Syndromes and Other Thrombotic Indications in Patients with Chronic Kidney Disease (p. 1885) [PARTIAL]

Four columns as above. The crop ends with the word "Continued" under the dabigatran row, so the table runs onto
a page the crop set does not hold. Three section headers and four agents are legible.

Indirect Factor Xa Inhibitors
- Unfractionated heparin. Use: recommended dosage and desired aPTT values as per institutional protocol;
  PCI 60-100 units/kg IV given once, target ACT 250-350 sec; in patients receiving a glycoprotein IIb/IIIa
  inhibitor, give 50-70 units/kg IV to target ACT 200 sec; STEMI adjunct treatment, streptokinase use,
  800 units/hr when below 80 kg body weight or 1000 units/hr when above 80 kg body weight; start 5000 units IV,
  adjust dose to target aPTT 50-75 sec; NSTEMI 12-15 units/kg/hr IV; start 60-70 units/kg IV, max 5000 units
  bolus, max rate 1000 units/hr; adjust dose to target aPTT 50-75 sec. CKD: in patients with CKD, suggested
  starting dose of heparin is 50 IU/kg bolus, then 18 IU/kg/hr; monitor aPTT level and adjust accordingly as per
  institutional protocol. Pharmacology: metabolism liver (partial); metabolites none; excretion urine.
- Low-molecular-weight heparin (e.g., enoxaparin). Use: unstable angina, non-Q-wave myocardial infarction,
  1 mg/kg subcutaneously twice daily; STEMI aged below 75 years, 30 mg IV bolus plus 1 mg/kg subcutaneously,
  then 1 mg/kg subcutaneously every 12 hr; PCI, additional 0.3 mg/kg IV bolus if last subcutaneous
  administration given more than 8 hr before balloon inflation; STEMI aged above 75 years, 0.75 mg/kg
  subcutaneously every 12 hr (no IV bolus). CKD: CrCl below 30 mL/min, STEMI aged below 75 years, 30 mg IV bolus
  plus 1 mg/kg subcutaneously, then 1 mg/kg subcutaneously once a day; STEMI aged above 75 years, 1 mg/kg
  subcutaneously once a day. Pharmacology: excretion urine 40 percent.

Direct Factor Xa Inhibitor
- Fondaparinux. Use: unstable angina/NSTEMI; conservative strategy, 2.5 mg subcutaneously once daily; during
  PCI, add unfractionated heparin 50-60 units/kg IV bolus for prophylaxis of catheter thrombosis. CKD:
  CrCl 30-50 mL/min, use with caution; CrCl below 30 mL/min, not indicated. Pharmacology: excretion urine
  (primarily unchanged).

Direct Thrombin Inhibitors
- Bivalirudin. Use: intended for use with aspirin 300-325 mg/day; 0.75 mg/kg IV bolus initially, followed by
  continuous infusion at rate of 1.75 mg/kg/hr for duration of procedure; perform ACT 5 min after bolus dose;
  administer additional 0.3 mg/kg bolus if necessary; may continue infusion following PCI beyond 4 hr (optional
  post-PCI, at discretion of treating healthcare provider) initiated at rate of 0.2 mg/kg/hr for up to 20 hr as
  needed. CKD: CrCl 10-29 mL/min, usual bolus dose, then initial infusion of 1 mg/kg/hr IV up to 4 hr;
  hemodialysis, usual bolus dose, then initial infusion of 0.25 mg/kg/hr IV up to 4 hr; bivalirudin is a direct
  thrombin inhibitor with specific dosing adjustments for patients on dialysis and should be preferentially
  considered. Pharmacology: dialysable, with 25 percent reduction in levels; excretion urine.
- Dabigatran. Use: indicated for prevention of stroke and thromboembolism associated with nonvalvular atrial
  fibrillation; CrCl above 30 mL/min, 150 mg by mouth twice daily. CKD: CrCl 15-30 mL/min, 75 mg by mouth twice
  daily; CrCl below 15 mL/min or hemodialysis, not indicated; for patients currently taking dabigatran, wait
  12 hr (CrCl at or above 30 mL/min) or 24 hr (CrCl below 30 mL/min) after the last dose before initiating
  treatment with a parenteral anticoagulant; if possible, discontinue dabigatran 1-2 days (CrCl at or above
  50 mL/min) or 3-5 days (CrCl below 50 mL/min) before invasive or surgical procedures because of increased risk
  of bleeding. Pharmacology: metabolism liver esterases and microsomal carboxylesterases; excretion feces
  7 percent, urine 86 percent.

Already held: nothing, and nothing is needed.

What the table alone gives: nothing for this engine.

Wrong, internally inconsistent or superseded:
1. Fondaparinux is filed under a heading that reads "Direct Factor Xa Inhibitor". Fondaparinux is an indirect
   factor Xa inhibitor; it has no activity without antithrombin. The two agents the table correctly calls
   indirect, heparin and enoxaparin, work by the same mechanism. The heading is wrong and the error is a
   classification error that a fellow would carry out of the room.
2. The crop ends at "Continued", so rivaroxaban, apixaban, edoxaban and warfarin, if present, are on a page
   nobody has read. Nothing can be said about the table's coverage of the direct oral anticoagulants.

### Table 101.7, Selected Anti-Arrhythmics in Patients with Chronic Kidney Disease (p. 1890)

Four columns as above. Four agents.

- Amiodarone. Use: acute ventricular and acute and chronic atrial arrhythmias. First rapid 150 mg over 10 min
  (15 mg/min); followed by slow 360 mg over 6 hr (1 mg/min); maintenance infusion 540 mg over the remaining
  18 hr (0.5 mg/min); oral 800-1600 mg/day in divided doses until a total of 10 g has been given, then
  200-400 mg/day. CKD: no specific dose adjustments. Pharmacology: eliminated primarily by hepatic metabolism
  and biliary excretion; negligible renal excretion.
- Dronedarone. Use: atrial fibrillation/atrial flutter, 400 mg orally twice a day with morning and evening
  meals. CKD: no specific dose adjustments. Pharmacology: extensively metabolized by the liver.
- Dofetilide. Use: atrial fibrillation/atrial flutter, 500 mcg p.o. bid initially; QTc interval should be
  measured 2-3 hr after the initial dose; if the QTc rises more than 15 percent of baseline, or if the QTc is
  above 500 msec (550 msec in patients with ventricular conduction abnormalities), dofetilide should be
  adjusted; continued monitoring for doses 2-5: QTc interval must be determined 2-3 hr after each subsequent
  dose of dofetilide for in-hospital doses 2-5; if the measured QTc is above 500 msec (550 msec in patients
  with ventricular conduction abnormalities) dofetilide should be stopped. CKD: CrCl above 60 mL/min, 500 mcg
  bid; 40-60 mL/min, 250 mcg twice daily; 20-39 mL/min, 125 mcg twice daily; below 20 mL/min, contraindicated.
  Pharmacology: hepatic metabolism accounts for 20-30 percent, 70-80 percent renal elimination.
- Sotalol. Use: atrial fibrillation/atrial flutter, 80-160 mg orally twice a day. CKD: CrCl 30-59 mL/min, the
  dosage interval should be increased to 24 hr; CrCl 10-29 mL/min, the dosage interval should be increased to
  36-48 hr; CrCl less than 10 mL/min, dose should be individualized. Pharmacology: excreted unchanged in the
  kidney; removed with dialysis.

Footnote: CKD, chronic kidney disease; CrCl, creatinine clearance.

Already held: nothing. Neither pocket holds an antiarrhythmic input.

What the table alone gives: the dofetilide ladder and the sotalol interval ladder are the two clean,
renally-indexed dosing ladders in the two chapters, and they are the clearest teaching example of a drug whose
dose is set by the kidney. Carded at S in Part 2 for that purpose only, with no rule behind them.

Wrong, internally inconsistent or superseded:
1. The dofetilide bands are "above 60", "40-60", "20-39" and "below 20" mL/min. The value 60 falls in two bands
   and the interval between 39 and 40 falls in none. A dosing ladder has to partition.
2. Dronedarone's CKD column says "no specific dose adjustments" and the pharmacology column says it is
   extensively metabolized by the liver, with no mention of the creatinine rise it causes by blocking tubular
   creatinine secretion, which is the one thing about dronedarone a cardiorenal reader needs.

### Table 49.1, Demographics and Comorbidities of Patients Hospitalized with Acute Heart Failure from Selected Studies (p. 948)

Seven study columns: ADHERE (n = 187,565, US), OPTIMIZE-HF (n = 48,612, US), PERNA et al. (n = 2974,
Argentina), EHFS II (n = 3580, Europe), ATTEND (n = 4841, Japan), DAMASCENO (n = 1006, Africa), REPORT-HF
(n = 18,102, Global).

Age (years): 75, 73, 68, 70, 73, 52, 67.
Male (percent): 48, 48, 59, 61, 58, 49, 61.
Preserved EF (percent): 53, 51, 26, 52, 47, 25, 45.
Prior HF (percent): 76, 88, 50, 63, 36, dash, 57.

Medical History
Coronary artery disease: 57, 50, blank, 54, N/A, blank, 48 percent.
Myocardial infarction: 30, N/A, 22, blank, N/A, blank, N/A percent.
Hypertension: 74, 71, 66, 62, 69, 56, 64 percent.
Atrial fibrillation or flutter: 31, 31 (asterisked), 27, 39, 40, 18, 31 percent.
Chronic kidney disease: 30, 20, 10, 17, N/A, 8, 20 percent.
Diabetes: 44, 42, 23, 33, 34, 11, 37 percent.
COPD/asthma: 31, 34, 15, 19, 12, N/A, N/A percent.

Data-from note names ADHERE (Q1 2006 benchmark report), OPTIMIZE-HF (Gheorghiade, JAMA 2006;296:2217),
Perna (Am Heart J 2006;151:84), EHFS II (Nieminen, Eur Heart J 2006;27:2725), ATTEND (Sato, Am J Cardiol
2013;111:1019, plus a personal communication), AFRICA (Damasceno, Arch Intern Med 2012;172:1386) and REPORT-HF
(Tromp, Lancet Global Health 2020;8:e411).

Already held: the base holds no prevalence table for acute heart failure comorbidity, and the cardiorenal
pocket builds no prevalence weighting of its own, so nothing here duplicates an existing card. What the base
does already hold about the kidney in this population is better: `2006-baseline-renal-function-CHARM.md` and
`2005-ADHERE-risk-tree.md` carry outcomes and not simply a prevalence.

What the table alone gives: one line worth having, that chronic kidney disease was recorded in 8 to 30 percent
of patients admitted with acute heart failure across seven registries on five continents. That is a range of
counts, not a pooled figure, and it is quoted as a range with its denominators or not at all. See Part 2.

Wrong, internally inconsistent or superseded:
1. The OPTIMIZE-HF atrial fibrillation cell reads "31*%" and no asterisked footnote exists under the table.
   The footnote is either missing or on another page.
2. The DAMASCENO column header carries an investigator's name and the data-from note calls the same study
   AFRICA. Six columns carry a registry acronym and one carries a surname.
3. Cells are left blank in some places and marked N/A in others, with no key distinguishing them. Six cells are
   blank, four are N/A and one is an em-rule, for what appear to be the same thing.
4. ADHERE's n of 187,565 here is the same figure Table 49.5 gives and three times Table 49.3's 65,275.
5. ATTEND is n = 4841 here and 4,837 in Table 49.5.
6. The Damasceno column's mean age of 52 sits beside six columns of 67 to 75 with no note that it is a
   different population; a reader taking the row as a list of comparable figures gets a false impression of
   acute heart failure's age distribution. The chapter's prose presumably says so; the table does not.

### Table 49.4, Considerations Prior to Discharge after Acute Heart Failure Hospitalization (p. 958)

A two-block checklist, no columns.

Recommended for all heart failure patients: exacerbating factors addressed; near-optimal volume status
observed; transition from intravenous to oral diuretic successfully completed; patient and family education
completed, including clear discharge instructions; LVEF documented; smoking cessation counseling initiated;
near-optimal pharmacologic therapy achieved, including ACE inhibitor and beta blocker (for patients with
reduced LVEF), or intolerance documented; follow-up clinic visit scheduled, usually for 7-10 days.

Should be considered for patients with advanced heart failure or recurrent admissions for heart failure:
oral medication regimen stable for 24 hr; no intravenous vasodilator or inotropic agent for 24 hr; ambulation
before discharge to assess functional capacity after therapy; plans for post-discharge management (scale
present in home, visiting nurse or telephone follow up generally no longer than 3 days after discharge);
referral for disease management, if available.

Footnote: ACE, angiotensin-converting enzyme; LVEF, left ventricular ejection fraction. Adapted from Heart
Failure Society of America; Lindenfeld J, Albert NM, et al. HFSA 2010 comprehensive heart failure practice
guideline. J Card Failure 2010;16(6):e1-e194.

Already held, from a better source: `01-decongestion-trials/2022-STRONG-HF.md` is the trial that answers this
table's two central questions, what the drug target at discharge is and when the patient is seen again, and it
answers both differently.

What the table alone gives: nothing worth carding. The checklist is a 2010 guideline reprint and the guideline
it reprints has been superseded twice.

Wrong, internally inconsistent or superseded:
1. The pharmacologic target is an ACE inhibitor and a beta blocker. Two of the four pillars of HFrEF therapy
   are missing, as they are from Table 101.6, and this checklist is the surface on which a discharge decision
   is actually made.
2. Follow-up "usually for 7-10 days" against STRONG-HF, carded.
3. "Near-optimal volume status observed" is the only congestion criterion and it names no measurement, no
   weight target and no natriuretic peptide, in a chapter whose own Table 49.6 escalates diuretics through
   five tiers.
4. The whole table is HFSA 2010. By the owner's standing rule it is a divergence to record and never a line
   to leave in use.

### Table 49.5, Outcomes in Acute Heart Failure Patients from Selected Trials and Registries (p. 960)

Five columns: STUDY, PATIENTS (N), RE-HOSPITALIZATION, and under a spanning MORTALITY head, IN-HOSPITAL and
POST-DISCHARGE. Two blocks.

Trials
- ASCEND-HF, 7,141. Rehospitalization 6 percent at 30 days. In-hospital blank. Post-discharge 13 percent at 6 mo.
- EVEREST, 4,133. 12 percent at 30 days. 3 percent. 26 percent at 9.9 mo.
- RELAX-AHF, 1,161. 9 percent at 60 days. Blank. 9 percent at 6 mo.
- RELAX-AHF-2, 6,545. 19 percent hospitalization for HF or renal failure at 6 mo. Blank. 12 percent at 6 mo.
- TRUE-HF, 2,157. 7 percent HF hospitalization at 30 days. Blank. 21 percent CV death at 15 mo.

Registries
- Lee (Canada), 4,031. N/A. 8.7 percent. 10.6 percent 30 days; 31 percent 1 year.
- ADHERE (US), 187,565. N/A. 3.8 percent. N/A.
- OPTIMIZE-HF (US), 41,267. 30 percent at 60-90 days. 3.8 percent. 8.0 percent at 60-90 days.
- Tavazzi (Italy), 2,807. 38.1 percent at 6 months. 7.3 percent. 12.8 percent at 6 months.
- EHFS II (EU), 3,580. N/A. 6.7 percent. N/A.
- ATTEND (Japan), 4,837. N/A. 6.3 percent. N/A.
- Damasceno (sub-Saharan Africa), 1,006. 9 percent at 60 days (all cause). 4.2 percent. 18 percent at 6 months.

The data-from note cites O'Connor (ASCEND-HF), Konstam (EVEREST), Teerlink (RELAX-AHF), "Teerlink MM" (serelaxin,
N Engl J Med 2019;381:716), Packer (TRUE-HF), Lee, ADHERE, Gheorghiade, Tavazzi, Nieminen, Sato, Damasceno.

Already held: nothing directly. The base's own in-hospital mortality anchor is the ADHERE tree
(2.1 to 21.9 percent by node), which is better than a single 3.8 percent because it is conditional on the
patient in front of you.

What the table alone gives: the spread of in-hospital mortality across registries, 3.8 to 8.7 percent, with the
denominators. That is worth one line in an existing card, as the figure a teacher needs when a fellow asks how
often these patients die in the hospital. Carded at S in Part 2 as a range with denominators, never pooled.

Wrong, internally inconsistent or superseded:
1. OPTIMIZE-HF is 41,267 here and 48,612 in Tables 49.1 and 49.3.
2. ATTEND is 4,837 here and 4,841 in Table 49.1.
3. The RELAX-AHF-2 report is cited under "Teerlink MM". The first author of RELAX-AHF is Teerlink JR, and the
   same chapter's Figure 49.11 cites the identical pages under a different name. One of the two is a
   misattribution.
4. Five of the twelve in-hospital mortality cells are blank rather than N/A, with no key.
5. The mortality endpoints are not comparable across rows: all-cause at 6 months in one row, cardiovascular
   death at 15 months in another, with the two printed in the same column. A column head of POST-DISCHARGE over
   two different endpoints invites exactly the comparison it cannot support.

### The KDIGO staging table inside the Figure 101.7 crop (Figure 101.8, p. 1879)

The `ch101_F_101-8.jpg` crop holds only the caption of Figure 101.8; the staging table itself is at the foot of
the `ch101_F_101-7.jpg` crop and is cut off after stage 2.

Three columns: Stage, Serum creatinine, Urine output.
- Stage 1: 1.5-1.9 times baseline or an increase of at least 0.3 mg/dl (at least 26.5 mmol/L). Urine output
  below 0.5 mL/kg/h for 6-12 h.
- Stage 2: 2.0-2.9 times baseline. Urine output below 0.5 mL/kg/h for more than 12 h.
- Stage 3: not in the crop.

Caption (from the 101.8 crop): "Stages of acute kidney injury according to the KDIGO classification",
adapted from the KDIGO AKI Work Group, Kidney Int Suppl 2012;17:1-138.

Already held, from a better source: `04-kidney-modifiers/topic-KDIGO-AKI-definition.md` holds the definition
and all three stages from the KDIGO full text, in the correct units. The plate adds nothing and is wrong.

Wrong: the stage 1 rise is printed as "at least 26.5 mmol/L". KDIGO's figure is 26.5 micromol/L, which is what
0.3 mg/dL converts to. A thousandfold unit error, and it sits beside the correct mg/dL figure in the same
parenthesis, which is what makes it findable.

---

## Part 2: what is now carded-worthy

Everything below is tagged S. No line here may be tagged V, because Braunwald 12e is a secondary source and
none of these numbers was read in a primary report. Each line names the book, as the base's rule requires of a
dose only a textbook table gives. Nothing is invented, and nothing is carried from a row this file marks wrong.

### Into `03-low-output-inotropes/`, as a new section of an existing card or as one new file

The subject has no dosing card today and the index already says so. The cleanest home is a new section inside
`2002-OPTIME-CHF.md` headed "Dosing as the book states it", because the base's brief is one file per study and
a dosing table is not a study. If the owner prefers a file, it is `topic-iv-vasoactive-dosing.md`.

- Nitroglycerin, intravenous: initial 20 mcg/min, effective range 40-400 mcg/min. Tolerance with continuous use
  after 24 hr. [S, Braunwald 12e Table 49.7]
- Isosorbide dinitrate, intravenous: initial 1 mg/hr, effective range 2-10 mg/hr. Tolerance with continuous use
  within 24 hr. [S, Braunwald 12e Table 49.7]
- Nitroprusside: initial 0.3 mcg/kg/min, effective range 0.3-5 mcg/kg/min, usually below 4 mcg/kg/min.
  Table 101.6 of the same book prints this drug in mg/kg/min and is a thousandfold wrong; the microgram figure
  is the one to use and the discrepancy is recorded in the card. [S, Braunwald 12e Table 49.7]
- Dobutamine: effective range 2-20 mcg/kg/min, for inotropy and vasodilation. The initial dose is contested
  within the book, 1-2 mcg/kg/min in Table 49.7 and 5.0 mcg/kg/min in Table 101.6, and no initial dose is carded
  until one of the two is checked against a label. [S, Braunwald 12e Tables 49.7 and 101.6]
- Dopamine: 2-4 mcg/kg/min for inotropy and vasodilation; 5-20 mcg/kg/min for inotropy and vasoconstriction.
  The card says beside it that ROSE-AHF found no renal benefit at the low range, since the base already holds
  that trial. [S, Braunwald 12e Table 49.7]
- Milrinone: bolus 25-75 mcg/kg over 10-20 min, which some clinicians omit and which is not recommended in the
  hypotensive patient; infusion 0.10-0.75 mcg/kg/min; renally excreted. [S, Braunwald 12e Table 49.7]
- Milrinone in renal impairment, infusion rate by creatinine clearance in mL/min/1.73 m2: above 50, no change;
  50, 0.43; 40, 0.38; 30, 0.33; 20, 0.28; 10, 0.23; 5, 0.2 mcg/kg/min. [S, Braunwald 12e Table 101.6]
- Epinephrine: 0.05-0.5 mcg/kg/min, for vasoconstriction and inotropy. [S, Braunwald 12e Table 49.7]
- Norepinephrine: 0.2-1.0 mcg/kg/min, for vasoconstriction and inotropy. [S, Braunwald 12e Table 49.7]
- Withheld on purpose, with the reason recorded in the card: levosimendan (the printed infusion range is
  tenfold its trials), nesiritide (dosing with no result, against ROSE-AHF and ASCEND-HF) and enoximone (not
  approved in all countries and not reachable by any input this engine has).

Note for whoever writes these: the pocket has no vasoactive input, so none of these lines may become a rule.
They are a card the right rail can quote and a slide can carry, and the vacant cell at Hypoperfused by
Neurohormonal stays vacant until the pocket gains the input, because a bed nothing can raise is the defect this
project is written against.

### Into `01-decongestion-trials/2011-DOSE.md`, as a section headed "Rates the trial did not randomise"

DOSE randomised bolus against infusion and low against high. It did not state infusion rates for the other
loop agents, and the base has no other source for them.

- Furosemide infusion 5-40 mg/hr; bumetanide infusion 0.5-2 mg/hr with a stated ceiling of 2-4 mg/hr for
  2-4 hours; torsemide infusion 5-20 mg/hr. [S, Braunwald 12e Table 49.6]
- Metolazone 2.5-10 mg once daily, described as more potent below a creatinine clearance of 30 mL/min;
  chlorothiazide 250-500 mg IV or 500-1000 mg po. [S, Braunwald 12e Table 49.6]
- Ultrafiltration 200-500 mL/hr, adjusted to clinical response. [S, Braunwald 12e Table 49.6]
- The same table's acetazolamide row is wrong by three orders of magnitude and its dopamine and spironolactone
  lines are contradicted by trials this base already cards. That sentence belongs in the card, because a card
  that quotes a plate has to say what else was on it.

### Into `04-kidney-modifiers/00-INDEX.md` or the CHARM card, one sentence

- Chronic kidney disease was recorded in 8 to 30 percent of patients admitted with acute heart failure across
  seven registries, the lowest in 1006 patients in sub-Saharan Africa and the highest in 187,565 in the United
  States. Quoted as a range with its denominators and never pooled, as the base's prevalence rule requires.
  [S, Braunwald 12e Table 49.1]

### Into `04-kidney-modifiers/2005-ADHERE-risk-tree.md`, as two sentences

- In-hospital mortality in acute heart failure ranged from 3.8 percent in 187,565 United States registry
  patients to 8.7 percent in 4031 Canadian ones, across seven registries. The ADHERE tree's own 2.1 to 21.9
  percent split is the figure to teach, because it is conditional on the patient rather than averaged over a
  country. [S, Braunwald 12e Table 49.5]
- Seven published risk models in acute heart failure put urea nitrogen or creatinine, or both, among a handful
  of predictors in six of seven, and none reaches a c-index of 0.81. The kidney is in every model and no model
  discriminates well. [S, Braunwald 12e Table 49.3]

### Into a cardiorenal teaching card, the beta blocker line

- Hemodialysis reduces blood levels of atenolol, acebutolol and nadolol; levels of carvedilol and labetalol do
  not change significantly. [S, Braunwald 12e Table 101.2, footnote]

### Into `02-physiology-electrolytes/topic-potassium-in-heart-failure.md`, as a section on the binders

The base holds the potassium thresholds and nothing about what is given for them.

- Patiromer 8.4 g po once daily, advancing up to 25.2 g daily, taken 3 hours away from other medications, and
  usable in heart failure, chronic kidney disease and end-stage renal disease. [S, Braunwald 12e Table 101.6]
- Sodium zirconium cyclosilicate 5 or 10 g po once daily, taken 2 hours away from other medications, same three
  populations. [S, Braunwald 12e Table 101.6]
- Neither entry carries an outcome in the table. The card says so, because the base's rule is that dosing with
  no result beside it is the shape of claim this project refuses.

### Into a renal dosing teaching card, as the clean example

- Dofetilide by creatinine clearance: above 60 mL/min, 500 mcg twice daily; 40-60, 250 mcg twice daily; 20-39,
  125 mcg twice daily; below 20, contraindicated. The bands as printed overlap at 60 and leave a gap between
  39 and 40, which is itself the teaching point about reading a dosing ladder. [S, Braunwald 12e Table 101.7]
- Sotalol by creatinine clearance: 30-59 mL/min, dosing interval to 24 hr; 10-29, to 36-48 hr; below 10,
  individualise. [S, Braunwald 12e Table 101.7]
- Digoxin in chronic kidney disease 0.125 mg po daily or every other day, against 0.25 mg daily; half-life in
  anuric patients 3.5-5 days; not effectively removed by dialysis. [S, Braunwald 12e Table 101.6]

### One figure, from a figure the earlier seat recorded as read

- Cardiogenic shock accounted for 4 percent of acute heart failure presentations in the EuroHeart Failure
  Survey II, and is more common in tertiary care settings. This is chapter prose visible in the right-hand
  column of the `ch49_F_49-6.jpg` crop, not a table. It is a secondary citation of EHFS II, so it is S, and it
  should be replaced by the registry's own report before it reaches a slide. [S, Braunwald 12e chapter 49 text]

### What is explicitly not carded, and why

- Everything in Tables 101.1, 101.3, 101.4 and 101.5. Neither pocket holds an antiplatelet, lipid or
  anticoagulant input, so every line in those four tables would be a card nothing can read.
- The VMAC pulmonary capillary wedge pressure changes and the VERITAS dyspnea areas under the curve. Both trials
  have open abstracts and would be carded V; carding them at S from a plate would be the abstract-level
  discipline applied one search too early, which this file's own rules warn against.
- Every c-index in Table 49.3 except as the one aggregate sentence above. The base builds no risk score.
- Table 49.2 in its entirety. A list of symptoms and signs needs no source, and the two items in it that carry
  numbers elsewhere, proportional pulse pressure and the hypoperfusion signs, are already carded V from primary
  reports.

---

## Part 3: what the prose would still give that these tables cannot

Plainly, as a list, so the owner can decide whether exporting chapters 49 and 101 in full is worth the effort.

1. The denominator for everything in Table 49.6. The table escalates through five tiers of diuretic and names
   no criterion for moving between them. The prose will say what "refractory" means in that chapter, and that
   definition is what the base needs for `r-resistant`, whose loop dose threshold is tagged U today precisely
   because no card defines resistance.

2. Which of the two dobutamine starting doses the chapter believes. Table 49.7 says 1-2 mcg/kg/min, Table 101.6
   says 5.0 and says below 5.0 may cause hypotension. One of the two is a typographical accident and the prose
   will almost certainly use one of them in a sentence.

3. The reasoning behind the acetazolamide row. The plate files it under alkalosis; ADVOR tested it for
   decongestion. The prose says which reading the chapter holds, and whether ADVOR is discussed at all.

4. What the chapter says about the four pillars. Table 101.6 and Table 49.4 both omit mineralocorticoid
   receptor antagonists, and Figure 101.14's abbreviation list omits them too. Either the chapter is silent on
   MRAs in CKD, which is itself a finding, or the prose carries the position and the tables lost it.

5. The response criterion. Nothing in either chapter's tables says when a diuretic dose should rise, and the
   base holds PUSH-AHF and the ENACT-HF protocol, which both answer by urine sodium or urine output at a stated
   hour. The prose is where a textbook states its own threshold, and whether the chapter has one is unknown.

6. Everything about type 2, type 3, type 4 and type 5 cardiorenal syndrome. The pocket's map is declared heart
   to kidney, types 1 and 2. Chapter 101 is the chapter that would define all five, and not one table does.

7. The whole of chapter 101's pathophysiology. Figures 101.12, 101.13 and 101.14 are the chapter's three
   mechanism drawings, and two of the three crops carry only a caption. The prose around them is where the
   chapter argues for the mechanism, and the base's mosaic couplings are exactly the kind of claim that needs
   that argument.

8. The second page of three tables. Table 49.8 stops after four trials from 2002 to 2007, Table 101.1 stops
   after the antiplatelet block, and Table 101.5 ends with the word "Continued". Whatever the chapter says about
   DOSE, CARRESS-HF, ASCEND-HF, RELAX-AHF, statins in dialysis and the direct oral anticoagulants is on pages
   nobody has.

9. Stage 3 of the KDIGO staging table, and the asterisked footnote of Table 101.4, and the asterisk on
   OPTIMIZE-HF's atrial fibrillation figure in Table 49.1. Three footnotes that qualify printed numbers and
   that nobody has read.

10. The numbers the chapter quotes in running text and not in a table. One was found by accident in the margin
    of a figure crop, the 4 percent cardiogenic shock figure from EHFS II. A chapter has dozens of those and the
    crops carry them only where a figure happens to sit beside a text column.

11. What the chapter says about dialysis and ultrafiltration as decongestion. Table 49.6 names both as the last
    tier and gives one a rate and the other nothing. CARRESS-HF is carded; whether the chapter accepts it is
    unknown.

12. Whether the chapter itself flags any of the errors in this file. Four unit and dose errors in two chapters
    is a high rate, and an erratum or a correcting sentence in the prose would change how the rest of the
    tables should be trusted.

A practical note on the second-best option. The figure crops carry chapter prose in their margins wherever a
figure sits beside a text column. The `ch49_F_49-6.jpg` crop alone carries most of two subsections, Severity and
the start of Acuity. If a full export is not possible, re-cropping the existing source at full page width rather
than figure width would recover several hundred words of chapter 49 prose at no extra cost, and that is the
cheapest thing on this list.

---

## Part 4: corrections to the earlier seat

The earlier seat's reading of these plates is accurate. All four of its reported errors were checked against the
crops at high magnification and all four hold.

1. Figure 101.8 KDIGO table, stage 1 rise printed as 26.5 mmol/L where KDIGO's figure is 26.5 micromol/L.
   HOLDS. Verified in the `ch101_F_101-7.jpg` crop, which is where the table body actually sits. One
   refinement: the `ch101_F_101-8.jpg` crop carries only the caption, and the table in the 101.7 crop is cut off
   after stage 2, so stage 3 has never been seen by anyone working from these files.

2. Table 101.6, nitroprusside in mg/kg/min. HOLDS. Verified at seven times magnification: the cell reads
   "0.25-0.8 mg/kg/min IV". The seat's reasoning that the fault is in 101.6 and not in 49.7 is confirmed
   independently: Table 49.7 reads "0.3 mcg/kg/min" and "0.3-5 mcg/kg/min (usually below 4 mcg/kg/min)" at five
   times magnification, with the micro sign legible in all three places.

3. Table 49.7, levosimendan infusion printed as 0.5-2.0 mcg/kg/min. HOLDS as a transcription. The plate does
   print 0.5-2.0 mcg/kg/min, with a 12-24 mcg/kg bolus over 10 min before it. The seat's own caveat stands and
   is repeated here: the comparison figure came from a trial summary table read at S and the label has not been
   opened, so the magnitude of the error is S and the existence of an error is what this file is confident
   about. The debt remains.

4. Table 49.6, acetazolamide entered as 0.5 under a column headed in mg, with the indication printed as
   alkalosis. HOLDS, both halves. The column head reads "DOSE (MG)", the cell reads "0.5", the severity column
   reads "In case of alkalosis", and there is no footnote changing the unit for that row.

Two of the seat's other observations were also checked in passing and hold: Figures 101.12 and 101.14 are
caption-only crops with no drawing, and Figure 101.7's algorithm is likewise absent from its crop, which holds
only the caption and the KDIGO staging table.

One addition rather than a correction. The seat's list of plates that are wrong has four entries drawn from
tables; reading all fifteen tables properly adds these, which nobody had recorded:

5. Table 101.5 files fondaparinux under a heading reading "Direct Factor Xa Inhibitor". Fondaparinux is an
   indirect inhibitor and has no activity without antithrombin, and the table's own first block correctly calls
   heparin and enoxaparin indirect. A mechanism error, not a number error.

6. The book contradicts itself about dobutamine's starting dose: 1-2 mcg/kg/min in Table 49.7, 5.0 mcg/kg/min in
   Table 101.6, with Table 101.6 adding that doses below 5.0 may produce hypotension. Neither row can be cited
   without the other.

7. Table 101.6's dobutamine cell states three different ranges in one cell: 5.0-15, 5.0 initial, and 5-20 with a
   40 ceiling, all mcg/kg/min.

8. Four sample sizes disagree between tables of the same chapter: ADHERE 65,275 in Table 49.3 against 187,565
   in Tables 49.1 and 49.5; OPTIMIZE-HF 41,267 in Table 49.5 against 48,612 in Tables 49.1 and 49.3; OPTIME-CHF
   949 in Table 49.3 against 951 in Table 49.8; ESCAPE 423 in Table 49.3 against 433 in Table 49.8.

9. Table 49.3 prints "SBP" for EFFECT and "Na" for ESCAPE with no direction arrow while every comparable cell
   carries one. A predictor without a direction is not a predictor.

10. Table 101.2's asterisked footnote is about atenolol, acebutolol, nadolol, carvedilol and labetalol, and the
    table lists metoprolol, esmolol and carvedilol. Four of the five names in the footnote are not rows.

11. Table 101.7's dofetilide bands overlap at 60 mL/min and leave the interval between 39 and 40 unassigned.

12. Table 101.4's CKD column carries an asterisk whose footnote is not in the crop, so every renal statement in
    that table is qualified by something unread.

13. Table 49.1 carries an asterisk on one cell, OPTIMIZE-HF's atrial fibrillation figure, with no footnote
    anywhere under the table.

On the commissioning note's own framing, two corrections. Table 49.8 is "Selected Clinical Trials for Acute
Heart Failure" and not an inotrope and vasopressor table; the inotropes and the vasopressors are both inside
Table 49.7, the vasopressors under a heading that reads Inotropes. And Table 49.2 is a symptoms and signs table
and not a clinical profiles table; the profiles are Figures 49.7 and 49.8, both of which are fully legible in
their crops.
