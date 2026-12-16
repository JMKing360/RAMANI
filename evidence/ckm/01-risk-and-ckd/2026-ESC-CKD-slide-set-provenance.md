# What the "2026 official slides CKD" deck is, and how it is tagged

File read: 2026_official_slides_CKD.pdf, 83 slides, owner's upload. Read slide by slide, 16 Dec 2026.

Status: review-pending. Nothing in this folder is attested.

## What it actually is
- It is the European Society of Cardiology's own branded slide set for the 2026 ESC CKD guideline. Slide 1 reads "2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease" and, beneath it, "Official Slide set". Every slide carries an ESC Congress 2026 Munich footer and the guideline DOI [V slide 1 and footer of every slide].
- Slide 2, headed "Slide set history", states that the material was adapted from the 2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease, in collaboration with the European Renal Association (ERA), European Heart Journal 2026, doi 10.1093/eurheartj/ehag098, as published on 28/08/26 [V slide 2].
- So: an official ESC slide set, but an adaptation of the guideline, not the guideline. It is the publisher's own summary of its own document.

## Verdict on source class, and the tagging rule applied
- Official guideline slide set, therefore authoritative for what ESC published, but still a derivative of the full text. The full European Heart Journal guideline was NOT opened here.
- Every clinical number, threshold, class and level taken from this deck is tagged [S], because the primary source for each is the guideline text the deck adapts, and because the deck's own tables are abbreviated (several recommendation rows carry footnote markers whose footnotes are not reproduced on the slide).
- Facts about the deck itself (its title, its DOI, its adaptation date, its authorship list, the fact that a given recommendation appears on it at a given class) are [V], because the deck is the primary source for those.
- Nothing in this folder from the deck is tagged [V] as a clinical number. If a figure here is to reach a lecture surface at [V], the EHJ full text must be opened.

## Underlying guideline, citation confirmed
Damman K, ter Maaten JM, Mayne KJ, Bolignano D, Brown EM, da Costa BR, Dagre A, Gansevoort RT, Gavina C, Goette A, Gorog DA, Gotcheva NN, Kaluzna-Oleksy M, Kelly DM, Korzh O, Lees JS, Manfrini O, Martens P, Nunez J, Stabile E, Sudano I, Theodorakopoulou MP, Winther S, Herrington WG; ESC Guidelines Advisory Group. 2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease, in collaboration with the European Renal Association (ERA). Eur Heart J. Published 28 August 2026. PMID 42661426. DOI 10.1093/eurheartj/ehag098 [V metadata via PubMed].
- Chairpersons: Kevin Damman (Netherlands) and William G. Herrington (United Kingdom). Task Force Co-ordinators: Jozine M. ter Maaten and Kaitlin J. Mayne. Four members represent the ERA: Bolignano, Lees, Theodorakopoulou, and one further ERA representative marked on the slide [V slide 3; the superscript marker is on Bolignano, Lees and Theodorakopoulou].

## A correction exists, and this deck predates it
- Correction to: 2026 ESC Guidelines for the management of cardiovascular disease and chronic kidney disease. Eur Heart J. 2026 Oct 26:ehag884. PMID 42927774. DOI 10.1093/eurheartj/ehag884 [V metadata via PubMed].
- The slide set states it was adapted from the guideline as published on 28 August 2026. The correction is dated 26 October 2026. The deck therefore cannot reflect it [V, from the two dates].
- The content of the correction was not retrieved here. Until it is, any number in this folder sourced to the deck carries the residual risk that it was corrected [U, which item or items the correction touches].
- This is the kind of defect this repo's rules name: a number corrected in a source must be corrected everywhere it was quoted. Reading the correction is the first task for whoever takes this folder forward.

## ESC grading system printed in this deck
Classes of recommendation [V slides 4]:
- I: evidence or general agreement that a treatment or procedure is beneficial, useful, effective. Wording: is recommended, or is indicated.
- II: conflicting evidence or divergence of opinion. IIa: weight of evidence or opinion is in favour, wording "should be considered". IIb: usefulness or efficacy less well established, wording "may be considered".
- III: evidence or agreement that it is not useful or effective and in some cases may be harmful. Wording: is not recommended.

Levels of evidence, therapy and prevention [V slide 5]. This is a four-level scheme, not the familiar A/B/C, and it is new enough that a reader of older ESC documents will misread it:
- A: conclusive evidence, usually from at least two adequately powered RCTs free of major bias, with substantial evidence against the play of chance when combined in meta-analysis (for example P below 0.005 for superiority).
- B1: suggestive evidence from at least one adequately powered RCT free of major bias, or a meta-analysis of such trials, with some evidence against the play of chance (for example P below 0.05 for superiority).
- B2: limited evidence from at least two adequately powered non-randomized studies with careful control of major sources of bias and substantial evidence against the play of chance (P below 0.005), or from a meta-analysis of small, underpowered RCTs with some evidence against chance (P below 0.05).
- C: preliminary evidence from non-randomized studies without careful control of bias, a single small underpowered RCT, or expert consensus.

Levels of evidence, diagnostic tests and prediction models [V slide 6]. A separate three-level scheme:
- Diagnostic test: A, conclusive evidence of adequate diagnostic ability from at least two high-quality studies. B, suggestive evidence from a single high-quality or at least two moderate-quality studies. C, preliminary evidence from a single moderate-quality study, any number of low-quality studies, or expert consensus.
- Prediction model (diagnostic and prognostic): A, conclusive evidence of adequate predictive ability from at least one high-quality derivation study and two or more external validation studies of at least moderate quality. B, suggestive evidence from one or more derivation and one or more external validation studies of at least moderate quality. C, preliminary evidence from a derivation study of at least moderate quality with external validation absent or low-quality, or a low-quality derivation study.

Teaching consequence: a level B on an ESC 2026 risk-score recommendation is a prediction-model B (derivation plus external validation), not a therapy B1. The KFRE recommendation carries level A on the prediction-model scale, which is a statement about validation, not about an RCT.

## The central illustration, STAMP on CKD
Slide 7 is the central illustration, organised as the mnemonic STAMP [V slide 7]:
- S, Screen for CKD: who (all patients with CVD, Class I), what (eGFR and uACR, Class I), when (at diagnosis of CVD, and at least annually in patients with diabetes or at high risk of worsening kidney function, Class I).
- T, Triage and stage CKD: diagnosis (eGFR below 60 mL/min/1.73 m2 or uACR 3 mg/mmol or higher, persistent 3 months or longer), stage with KDIGO eGFR by uACR, consider cause (urine dipstick for microscopic haematuria Class I; urinary tract ultrasound for new CKD or unexplained sudden eGFR decrease, Class IIa).
- A, Address CKD risk: general recommendations (smoking cessation, weight control, physical activity, Class I); slow CKD progression and lower CV risk (ACEI/ARB, SGLT2i, statin, Class I; SBP target 120 to 129 mm Hg, Class I; in CKD and type 2 diabetes, GLP-1RA and nonsteroidal MRA, Class I); calculate individual risk (kidney failure risk by KFRE, ASCVD risk by SCORE2 or SCORE2-OP with CKD Add-on, Class I).
- M, Modify approach to CVD management: HF, ASCVD and arrhythmia columns, each keyed to eGFR bands.
- P, Plan health services: recognise high-risk and special considerations in CKD; minimise treatment delay due to CKD (Class I); cross-collaborate among specialties and communicate with patients.

## Teaching
- Board pearl: ESC 2026 uses a four-tier level of evidence for therapy (A, B1, B2, C) and a separate three-tier scale for diagnostic tests and prediction models. Quoting "level B" without saying which scale is meaningless.
- Misconception corrected: an official slide set is not the guideline. It is adapted, abbreviated, and in this case frozen at a date before the guideline was corrected.

## Sources
- Owner's PDF 2026_official_slides_CKD.pdf, all 83 slides read.
- PubMed records 42661426 (guideline) and 42927774 (correction).
