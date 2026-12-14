# Physiology of aldosterone and primary aldosteronism

Tag key for this file:
- [V] = checked against a primary source in this run (PMID given).
- [phys] = standard renal and endocrine physiology (textbook consensus). It was not re-checked against a primary paper in this run, so treat it as teaching consensus, not a cited number. No numbers carry this tag.
- [inf] = the agent's inference or synthesis.

The enzymatic steps of aldosterone synthesis (CYP11B2 and its upstream substrates) are covered in 2025-SPARK-PA-BAXDROSTAT.md and 2024-DEXFADROSTAT-PA.md. Selective CYP11B2 blockade raises upstream corticosterone and DOC metabolites [V, PMID 37827219]. This file starts with regulation.

## 1. What drives aldosterone production: angiotensin II, potassium, ACTH
- Angiotensin II, acting through AT1 receptors on zona glomerulosa cells, is the main volume-linked stimulus. Low effective circulating volume leads to more renin, more angiotensin II and more aldosterone [phys].
- Potassium is a direct stimulus, independent of renin. A small rise in serum K depolarizes the glomerulosa cell, opens voltage-gated calcium channels and raises aldosterone. This closes a feedback loop: aldosterone then increases renal K excretion [phys].
- ACTH stimulates aldosterone acutely and follows a circadian rhythm, but it is not a major sustained regulator in health [phys]. Practical consequence: aldosterone is higher in the morning and after upright posture, which is why screening is standardized to a morning, seated draw [inf; ES 2025 morning seated sampling, V, PMID 40658480].
- The common signal is glomerulosa membrane depolarization followed by calcium entry, which drives aldosterone synthase expression [V, PMIDs 21311022, 23913001, 25907736, 29403011]. Every known PA mutation (KCNJ5, CACNA1D, CACNA1H, CLCN2, ATP1A1, ATP2B3) turns on this same switch without the need for angiotensin II or potassium. That is the molecular meaning of "renin-independent" [V for the mechanism in each abstract; inf for the unifying statement].
- In PA the high aldosterone expands volume, which suppresses renin. A suppressed renin with an inappropriately normal or high aldosterone is the biochemical signature of the disease [phys; operationalized as PRA <= 1 ng/mL/h or DRC <= 8.2 mU/L in ES 2025, V].
- FH-I is the exception that proves the rule. A chimeric gene puts aldosterone synthase under the ACTH-responsive CYP11B1 promoter, so aldosterone follows ACTH and falls with glucocorticoid suppression [V, ES 2016 PMID 26934393].

## 2. What aldosterone does in the collecting duct
Sections 2 to 5 were written by the lead session from standard physiology after the research agent's writes were interrupted. Mechanism statements carry [phys]. Every number points to a verified card in this folder.

- Aldosterone enters the principal cell of the late distal tubule and collecting duct and binds the mineralocorticoid receptor (MR). The hormone-receptor complex raises the number and open time of apical epithelial sodium channels (ENaC) and the activity of basolateral Na-K-ATPase [phys].
- Cortisol binds the MR with about the same affinity as aldosterone and circulates at far higher concentration. Target cells are protected by 11-beta-hydroxysteroid dehydrogenase type 2, which converts cortisol to inactive cortisone. When that enzyme is blocked (licorice, glycyrrhetinic acid) or deficient (apparent mineralocorticoid excess), cortisol occupies the MR and the patient looks like PA with low renin and low aldosterone [phys].
- Sodium moving in through ENaC without an anion makes the tubular lumen electrically negative. That negative lumen drives potassium out of the principal cell through ROMK and flow-activated BK channels [phys].
- In the neighbouring alpha-intercalated cell, aldosterone stimulates the apical H+-ATPase, and the negative lumen favours H+ secretion as well. Each H+ secreted returns a new bicarbonate to blood [phys].
- Distal sodium delivery sets how much potassium is lost. Aldosterone excess plus a high-salt diet or a thiazide or loop diuretic means more sodium reaches ENaC and more potassium leaves [phys].
- The drugs that act here are MR antagonists (spironolactone, eplerenone, finerenone), ENaC blockers (amiloride, triamterene), and aldosterone synthase inhibitors upstream (baxdrostat, lorundrostat) [phys; regulatory status in the 03-drugs-resistant folder].

## 3. Why hypokalaemia and alkalosis happen, and why most PA patients have normal potassium
- Hypokalaemia comes from the lumen-negative potassium secretion in section 2. Metabolic alkalosis comes from H+ secretion. Hypokalaemia then sustains the alkalosis: low cell potassium shifts H+ into cells, raises proximal ammoniagenesis and bicarbonate reclamation, and increases distal H+-K+-ATPase activity [phys].
- Hypokalaemia is the exception, not the rule. It appears in only 20 to 50% of PA [V, 2025 AHA/ACC]: 45.6% in Douma 2008 [V, PMID 18539224], and all 9 PA cases were normokalaemic in Kayser 2018 [V, PMID 29335324].
- Reasons most patients are normokalaemic [inf from physiology]: (a) PA is a continuum, and most cases sit at the mild end (see 2020-BROWN card); (b) dietary sodium and potassium vary, and a lower-salt diet means less distal sodium delivery and less potassium loss; (c) potassium itself regulates aldosterone, so as potassium falls, aldosterone production falls with it and limits further loss.
- Bedside traps that follow [phys]: a thiazide or loop diuretic unmasks hypokalaemia that was latent; an ACE inhibitor or ARB can hide it; and hypokalaemia suppresses aldosterone, which can produce a false-negative screen. That is why potassium should be corrected before the draw (ES 2025 and AHA/ACC 2025, see diagnosis-pathway.md).

## 4. Aldosterone escape: why PA patients don't get oedematous
- With continuing mineralocorticoid excess, sodium retention lasts only a few days. Then the kidney returns to sodium balance at a higher extracellular volume and a higher blood pressure [phys].
- Mechanisms: pressure natriuresis (the higher perfusion pressure raises sodium excretion), natriuretic peptides released by atrial stretch, and downregulation of the thiazide-sensitive NCC in the distal convoluted tubule [phys].
- Potassium wasting does not escape. ENaC-driven potassium secretion continues as long as distal sodium delivery continues [phys].
- Bedside consequence: oedema in a patient labelled PA points elsewhere (heart failure, nephrotic syndrome, liver disease, or a dihydropyridine calcium channel blocker) [inf]. The volume expansion of PA is real but limited, and it shows up as suppressed renin rather than swelling.

## 5. Effects beyond the kidney: the MR in heart, vessels and kidney tissue
- The MR is present in cardiomyocytes, cardiac fibroblasts, vascular smooth muscle, endothelium, macrophages and podocytes. In a high-salt setting, MR activation promotes inflammation, oxidative stress and fibrosis independent of blood pressure [phys].
- The clinical result is more cardiovascular disease than the blood pressure alone explains: higher stroke, coronary disease, atrial fibrillation and heart failure than in matched primary hypertension. Exact odds ratios are on the Monticone 2018 card [V, PMID 29129575]. More LVH and atrial fibrosis is the likely substrate [inf].
- The kidney paradox: aldosterone excess causes glomerular hyperfiltration. eGFR looks normal or high and albuminuria rises. After adrenalectomy or adequate MRA, eGFR falls as hyperfiltration resolves, which unmasks CKD that was already there. eGFR declined faster with MRA therapy but not after surgery [V, PMID 29987110]. Teach this before patients start treatment so a falling creatinine-based eGFR is expected and not mistaken for drug toxicity [inf].
- Renin as the treatment readout: an MRA dose that leaves renin suppressed leaves the MR effects at least partly unopposed. In Hundemer 2018, the excess risk sat with patients whose renin stayed suppressed (see that card) [V via card].

## Bedside consequence
- Normal potassium never excludes PA. Screen on clinical triggers, not on potassium.
- Correct potassium before drawing aldosterone and renin. Hypokalaemia lowers aldosterone and can produce a false-negative screen.
- A low-renin, low-aldosterone hypertensive patient with hypokalaemia has an MR agonist that isn't aldosterone: licorice, apparent mineralocorticoid excess, Liddle syndrome (ENaC gain of function, which responds to amiloride and not spironolactone), deoxycorticosterone excess, or exogenous fludrocortisone.
- Expect eGFR to fall after effective PA treatment. Recheck creatinine and potassium within weeks.
- Titrate MRA dose against renin as well as blood pressure.

## Common misconception
"Primary aldosteronism is a hypokalaemic disease." Hypokalaemia appears in a minority. It reflects sodium delivery and disease severity, not the presence of the disease. Fellows who wait for low potassium will miss most cases.

## Illustration spec
1. Principal cell and intercalated cell side by side. Lumen on the left, blood on the right. Principal cell: MR inside, ENaC apically, ROMK and BK apically, Na-K-ATPase basolaterally, 11-beta-HSD2 shown converting cortisol to cortisone. A lumen-negative charge marker. Intercalated cell: apical H+-ATPase, basolateral chloride-bicarbonate exchanger. Drug labels at their targets: MRA at the MR, amiloride at ENaC. Navy lines on white, the potassium arrow emphasized by line weight.
2. Escape curve. X axis: days of mineralocorticoid excess (0 to 14). Y axis: daily sodium excretion relative to intake, with body weight and blood pressure as two thin secondary lines. Sodium excretion dips for 3 to 4 days, then returns to intake. Weight plateaus at a higher level, blood pressure stays elevated, and a separate line shows potassium excretion staying high. Label "escape" at the return point. This is a schematic, not trial data, and should be labelled as such.
