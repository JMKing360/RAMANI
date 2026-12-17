# Hypertension Precision Matrix: Cell-by-Cell Evidence Audit

Status: owner's teaching framework (5 rows x 6 columns = 30 cells, plus a 4-group macro layer). This file audits it against the literature. It is not a guideline classification, and nothing here implies any guideline endorses the matrix.

Tags: [V] verified against the primary source (PMID or DOI given), [S] secondary source only, [U] unverified. "Inference" marks reasoning that is mine, not a source's.

## 1. How to read the grades

Each cell gets three judgments.

1. Entity: does the entity exist as described? Established / Partial (real but described differently in the literature) / Not established.
2. Phenotype-specific beats generic? Yes / No / Unknown. "Generic" means guideline-standard therapy (RAS blocker, dihydropyridine CCB, thiazide-like diuretic, then spironolactone for resistance) applied without phenotyping.
3. Grade for the evidence behind the cell's management claim:
   - A: randomized trial evidence in that phenotype (including trials that show the specific approach does NOT beat generic care; those are marked "A, negative").
   - B: cohort, crossover-mechanistic, or large non-randomized effect.
   - C: physiological inference only.
   - D: questionable, misnamed, misplaced or conflated as currently written (the grade is about the cell as labeled; a fixed version may grade higher).

## 2. Structural findings that apply to the whole matrix

These are the points a sharp reviewer will raise before looking at any single cell.

### 2.1 The rows are three different kinds of category
- Rows 1 to 3 (Isolated Systolic, Classic Combined, Isolated Diastolic) are BP patterns.
- Row 4 (Resistant) is a treatment-response state. A resistant patient still has ISH, SDH or IDH.
- Row 5 (Labile/Crisis) is an acuity state, and several of its cells are target-organ emergencies (aortic dissection, flash pulmonary edema), not drivers.
- Consequence: the rows are not mutually exclusive. One patient can sit in three rows at once. Inference.

### 2.2 The BP-pattern rows are largely determined by age and arterial stiffness
- In Framingham, SBP rose linearly from age 30 to 84, while DBP fell after age 50 to 60 and pulse pressure rose steeply, a pattern the authors attributed to large-artery stiffness rather than "burned-out" diastolic hypertension (N = 2036) [V] PMID 9236450.
- In NHANES III, ISH was 65% of uncontrolled hypertension overall, and about 80% in untreated and inadequately treated people aged 50 or older [V] PMID 11244010.
- New-onset IDH was predicted by younger age, male sex and BMI; ISH by older age and female sex (Framingham) [V] PMID 15723980.
- Consequence: an "ISH" cell is mostly an "older person with a stiff aorta" cell whatever its column, and an "IDH" cell is mostly a "younger, heavier man with high resistance" cell. Columns that contradict this physiology (for example a hyperthyroid ISH, which is high output with LOW resistance) need to say so explicitly. Inference from the above.

### 2.3 The columns mix mechanisms with organ systems
- Volume, Neurogenic and Vascular are hemodynamic mechanisms.
- Endocrine, Renal and Metabolic are organ systems or etiologies, and each acts THROUGH volume, sympathetic tone or vascular tone. Primary aldosteronism is endocrine and volume; CKD is renal and volume; obesity is metabolic, volume and sympathetic (Hall et al. review: obesity drives renal sodium reabsorption, RAAS activation and sympathetic activation) [V] PMID 25767285.
- Consequence: many patients fit two columns. Inference.

### 2.4 The cells mix three kinds of entity
- Primary hypertension phenotypes (salt-sensitive, hyperkinetic, obesity, stiffness).
- Secondary causes (primary aldosteronism, Cushing, hyperthyroidism, renovascular, pheochromocytoma, scleroderma renal crisis, preeclampsia).
- Target-organ emergencies (acute aortic syndrome, hypertensive acute heart failure).
- Teaching implication: the cells with the strongest evidence that specific therapy beats generic therapy are almost all secondary causes or emergencies. For primary hypertension phenotypes, the evidence mostly supports generic combination therapy. That is a finding to own openly, not hide (see defense-brief.md, question 2).

### 2.5 Overlaps (same idea in more than one cell)
| Idea | Cells that carry it |
|---|---|
| Sodium and volume retention | Geriatric Volume HTN, Salt-Sensitive HTN, Young Volume HTN, True Volume-Resistant, CKD-Resistant ("Volume Overload"), Volume Crisis |
| Primary aldosteronism | Primary Aldosteronism (Conn Artist), Endocrine Resistant (Hidden Hormone) |
| Sympathetic overdrive | Sympathetic ISH, Stress HTN, Hyperadrenergic IDH, Neurogenic Resistant |
| Obesity and insulin resistance | Metabolic ISH, Metabolic Syndrome HTN, Obesity IDH, Cardiometabolic Resistant |
| Large-artery stiffness | Arteriosclerotic ISH, Vascular HTN ("Rigid Vessel"), Atherosclerotic Resistant |

### 2.6 Important entities that have no cell
- Obstructive sleep apnea. In 125 consecutive resistant hypertensives, OSA (AHI > 15) was present in 64.0%, versus 5.6% for primary aldosteronism and 2.4% for renal artery stenosis [V] PMID 21968750. Given the owner's stated interest in airflow as a driver, this is the largest gap in the grid.
- Drug- and substance-induced hypertension (NSAIDs, decongestants, stimulants, calcineurin inhibitors, VEGF inhibitors, oral contraceptives, anabolic steroids, licorice) [U] for any specific effect size; oral contraceptives were 1.6% of causes in the resistant cohort above [V] PMID 21968750.
- Hypothyroidism (a classic diastolic pattern; see cell 16 fix).
- Coarctation of the aorta, monogenic low-renin syndromes (Liddle, glucocorticoid-remediable aldosteronism).
- Measurement phenotypes (white-coat, masked, nocturnal/non-dipping), which change treatment more often than any etiologic phenotype. Covered by 01-measurement.

## 3. Summary table (30 cells)

| # | Row x Column | Cell (nickname) | Entity | Specific beats generic? | Grade | Flag |
|---|---|---|---|---|---|---|
| 1 | ISH x Volume | Geriatric Volume HTN (Salty Senior) | Partial | No | B | Overlap |
| 2 | ISH x Neurogenic | Sympathetic ISH (Stressed Elder) | Not established | Unknown | D | Replace |
| 3 | ISH x Vascular | Arteriosclerotic ISH (Stiff Pipe) | Established | No (treat ISH, class secondary) | A for treating ISH; B for class choice | Keep |
| 4 | ISH x Endocrine | Thyroid ISH (Hyperthyroid Senior) | Established, but secondary | Yes | B | Rename, label secondary |
| 5 | ISH x Renal | CKD-ISH (Filtered Failure) | Partial | Only via albuminuria, not ISH | B | Overlap, nickname |
| 6 | ISH x Metabolic | Metabolic ISH (Sweet Stiffness) | Partial | Unknown | C | Keep as C |
| 7 | SDH x Volume | Salt-Sensitive HTN (Sodium Hoarder) | Established | Unknown | B | Mechanism contested |
| 8 | SDH x Neurogenic | Stress HTN (Burnt-Out Exec) | Partial | Unknown | C | Overlap, stereotype |
| 9 | SDH x Vascular | Vascular HTN (Rigid Vessel) | Established (high SVR) | No | D as named | Misnamed |
| 10 | SDH x Endocrine | Primary Aldosteronism (Conn Artist) | Established, secondary | Yes for BP; outcomes unproven | B | Overlap with #22 |
| 11 | SDH x Renal | Renovascular HTN (Stenotic System) | Established, secondary | No for atherosclerotic stenting | A, negative | Keep, reframe |
| 12 | SDH x Metabolic | Metabolic Syndrome HTN (Insulin Resistant) | Established | Add-on weight loss helps; no head-to-head | B | Keep |
| 13 | IDH x Volume | Young Volume HTN (Salty Millennial) | Not established as IDH | Unknown | C, D as named | Rename |
| 14 | IDH x Neurogenic | Hyperadrenergic IDH (Anxious Youth) | Partial | Some (AB/CD, renin) | B | Rename |
| 15 | IDH x Vascular | Athletic IDH (Overtrained) | Not established | Unknown | D | Replace |
| 16 | IDH x Endocrine | Cushing IDH (Cortisol Crisis) | Not established as IDH | Yes (treat cause) | D as placed | Replace with hypothyroid |
| 17 | IDH x Renal | Early CKD-IDH (Hidden Nephropathy) | Partial, direction reversed | Unknown | C | Reframe |
| 18 | IDH x Metabolic | Obesity IDH (Young Metabolic) | Established | Unknown | B | Keep |
| 19 | Resistant x Volume | True Volume-Resistant (Sodium Trap) | Established | Yes (MRA) | A | Keep |
| 20 | Resistant x Neurogenic | Neurogenic Resistant (Sympathetic Storm) | Partial | No validated selection | B | Misnomer |
| 21 | Resistant x Vascular | Atherosclerotic Resistant (Calcified Crisis) | Partial | Unknown | C | Misnamed |
| 22 | Resistant x Endocrine | Endocrine Resistant (Hidden Hormone) | Established | Yes (screen, then MRA or surgery) | B | Overlap with #10 |
| 23 | Resistant x Renal | CKD-Resistant (Volume Overload) | Established | Yes (chlorthalidone in stage 4) | A | Nickname overlap |
| 24 | Resistant x Metabolic | Cardiometabolic Resistant (Syndrome X Plus) | Established | Unknown | B | Ambiguous nickname |
| 25 | Crisis x Volume | Volume Crisis (Flash Pulmonary Edema) | Established | Yes (vasodilator first) | A (small RCT) | Mechanism mislabeled |
| 26 | Crisis x Neurogenic | Autonomic Crisis (Dysautonomia) | Partial | Yes, by case series | C | Misnomer |
| 27 | Crisis x Vascular | Vascular Emergency (Dissection Risk) | Established | Yes (beta-blocker first) | B (guideline, non-RCT) | Target-organ, not driver |
| 28 | Crisis x Endocrine | Endocrine Emergency (Catecholamine Crisis) | Established | Yes (alpha first) | B | Keep |
| 29 | Crisis x Renal | Renal Crisis (Scleroderma Storm) | Established, rare | Yes (ACE inhibitor) | B | Too narrow |
| 30 | Crisis x Metabolic | Preeclampsia/HELLP (Pregnancy Crisis) | Established | Yes (delivery, MgSO4) | A | Misplaced column |

Tally (my count from the table, counting cell 3 as A and cell 13 as D as named): A 6 (one of them negative), B 14, C 5, D 5. Cells flagged for rename, replace, reframe or move: 16 of 30 (cells 2, 4, 9, 13, 14, 15, 16, 17, 20, 21, 24, 25, 26, 27, 29, 30). Of the 6 grade-A cells, 4 are secondary causes, CKD or emergencies; only cells 3 and 19 are primary-hypertension phenotypes.

## 4. Cell-by-cell detail

### Row 1. Isolated Systolic Hypertension

**1. Geriatric Volume HTN (The Salty Senior)**
- Entity: Partial. Salt sensitivity rises with age: in Weinberger's protocol (378 normotensives, 198 hypertensives), sodium-sensitive people were older and had lower renin [V] PMID 3522418. But the dominant hemodynamic cause of ISH in older adults is aortic stiffness, not volume [V] PMID 9236450.
- Treatment evidence: SHEP (chlorthalidone-based, N = 4736, age 60+, SBP 160 to 219, DBP < 90) cut total stroke, RR 0.64 [V] PMID 2046107. Syst-Eur (nitrendipine-based, N = 4695) cut stroke from 13.7 to 7.9 per 1000 patient-years, a 42% reduction [V] PMID 9297994. A diuretic and a CCB both work in older ISH; no trial shows a diuretic beats a CCB BECAUSE the patient is "volume" type.
- Grade B. Specific beats generic: No.
- Fix: merge into cell 3 as "ISH of aging (stiffness plus low-renin salt sensitivity)", or keep and retitle "Low-renin, salt-sensitive ISH of aging" with the teaching line "thiazide-like diuretic or CCB, plus sodium restriction; both classes are trial-proven".

**2. Sympathetic ISH (The Stressed Elder)**
- Entity: Not established. I found no literature defining a sympathetic subtype of ISH in older adults. Sympathetic activity rising with age is described in physiology reviews [U] (not verified here), but it is not a recognized clinical ISH phenotype with its own treatment.
- Grade D. Specific beats generic: Unknown.
- Fix (recommended): replace with **Neurogenic supine hypertension of autonomic failure**. This is a real, consensus-defined, older-adult neurogenic phenotype: in patients with neurogenic orthostatic hypotension, supine SBP 140 or higher and/or DBP 90 or higher after 5 minutes supine (AAS/EFAS consensus, endorsed by ESH) [V] PMID 29766366. Management differs sharply from generic care (avoid lowering daytime upright BP; treat at bedtime; head-up sleep), but long-term benefit of treating it is unproven [V] PMID 31021876. Fixed cell grade: C for treatment, Established entity. Suggested nickname: "The Supine Surge".

**3. Arteriosclerotic ISH (The Stiff Pipe)**
- Entity: Established. Framingham hemodynamic patterns [V] PMID 9236450. Note a distinct young-adult ISH also exists, driven by high stroke volume and aortic stiffness rather than high resistance (ENIGMA, N = 1008, age 17 to 27) [V] PMID 15867140; young-adult ISH carried higher 31-year CVD mortality than optimal BP (men HR 1.23, women HR 1.55) [V] PMID 25634830.
- Treatment: SHEP and Syst-Eur (above) prove treating older ISH reduces stroke. No drug class has been shown to "de-stiffen" arteries in a way that changes outcomes. [U] for any claim that one class lowers central pressure more and improves outcomes.
- Grade A for treating ISH; B for class choice. Specific beats generic: No.
- Fix: keep. Clarify "arteriosclerosis" means stiffening of the media, not atherosclerosis. Add a teaching sub-bullet on young-adult ISH so fellows do not assume ISH equals old.

**4. Thyroid ISH (The Hyperthyroid Senior)**
- Entity: Established, but it is a secondary cause, not an essential phenotype. Hyperthyroidism raises cardiac output, contractility and heart rate, widens pulse pressure and LOWERS systemic vascular resistance; hypothyroidism does the opposite (lower output, narrow pulse pressure, higher SVR) [V] PMID 14594573.
- Treatment: restore euthyroidism; beta-blockade for symptoms and rate. This clearly beats generic antihypertensives, but the evidence is mechanistic and clinical consensus rather than trials. [U] for specific beta-blocker trial data in thyrotoxic hypertension.
- Grade B. Specific beats generic: Yes.
- Flags: "Senior" is misleading because hyperthyroidism is not confined to older adults [U for age distribution]. Hemodynamically it is the opposite of the stiffness ISH that defines this row (high output, low SVR), so it is a mimic within the row.
- Fix: rename "Hyperthyroid high-output ISH (secondary)" and mark the cell visually as a secondary cause. Nickname option: "The Overclocked Heart".

**5. CKD-ISH (The Filtered Failure)**
- Entity: Partial. Arterial stiffness and wide pulse pressure are common in CKD [U] (no CKD-specific stiffness source verified in this pass). Note the evidence I verified runs the other way in the young: ISH and IDH in Korean adults aged 20 to 39 (N = 3,030,884) predicted incident CKD (stage 2 ISH HR 1.84) [V] PMID 33787312.
- Treatment: RAS blockade for albuminuric CKD is guideline standard (see 00-guidelines, KDIGO 2021); chlorthalidone lowered 24-hour SBP by 10.5 mm Hg versus placebo in stage 4 CKD (CLICK, N = 160) [V] PMID 34739197. Both are driven by CKD stage and albuminuria, not by the ISH pattern.
- Grade B. Specific beats generic: only through albuminuria.
- Fix: collapse the three CKD cells (5, 17, 23) into one "CKD hypertension" concept with modifiers (albuminuria, stage, volume status). Nickname "Filtered Failure" is unclear; consider "The Leaky Filter" (albuminuric) or drop.

**6. Metabolic ISH (The Sweet Stiffness)**
- Entity: Partial. Diabetes and even prediabetes and metabolic syndrome are associated with increased arterial stiffness, with AGEs and nitric oxide dysregulation as proposed mechanisms; whether targeting stiffness improves outcomes is unknown [V] PMID 25558032.
- Treatment: no trial shows a diabetes-specific antihypertensive strategy beats generic therapy for ISH. [U] for SGLT2 inhibitor or GLP-1 RA BP effects (check 03-drugs-resistant).
- Grade C. Specific beats generic: Unknown.
- Fix: keep as a mechanism-teaching cell, labeled C. Good nickname.
- Beyond stiffness, read by the panel's mechanisms seat on 17 Dec 2026:
  - Sodium: 19 patients with non-insulin-dependent diabetes (7 normotensive, 12 hypertensive) and 7 controls under metabolic balance, 6 days at 20 mEq and 6 days at 250 mEq sodium: 8 of 12 hypertensive diabetics were salt-sensitive on integrated 24-hour pressure and no normotensive diabetic or control was; diabetics retained more sodium on the high intake and had larger pressor responses to infused angiotensin II on both diets [V, abstract; Tuck M et al., Am J Med 1990;88:210-216. PMID 2309737. DOI 10.1016/0002-9343(90)90144-3]. A review of the same field puts exchangeable sodium 10 percent above normal on average in metabolically stable nonazotemic diabetes, with circulatory volume normal or low and systolic pressure tending to follow exchangeable sodium (r 0.47) [S, abstract; Weidmann P et al., Hypertension 1985;7(6 Pt 2):II33-42. PMID 3908320. DOI 10.1161/01.hyp.7.6_pt_2.ii33].
  - Autonomic neuropathy: 200 hypertensive type 2 diabetic outpatients aged 65 to 75 after a 2-week washout, 86 dippers, 80 non-dippers and 34 reverse dippers: orthostatic hypotension in 9.3, 30 and 79.4 percent [V, abstract; Costa A et al., Clin Auton Res 2016;26:433-439. PMID 27624333. DOI 10.1007/s10286-016-0381-7]. Supine pressure was not measured.

### Row 2. Classic Combined (systolic-diastolic)

**7. Salt-Sensitive HTN (The Sodium Hoarder)**
- Entity: Established as a trait, but continuous and hard to measure. AHA scientific statement on salt sensitivity [V existence] PMID 27443572. Research protocols (saline load then sodium/volume depletion) classify people, and plasma renin did not predict sodium responses in Weinberger's cohort [V] PMID 3522418. There is no validated office test.
- Mechanism is contested: the "Hoarder" (abnormal renal retention, Guyton) model [V concept] PMID 2063193 is challenged by the "vasodysfunction" model, in which salt-sensitive people fail to lower vascular resistance with salt loading, without abnormal sodium retention [V] PMID 26927006.
- Treatment: sodium reduction lowers BP in people with and without hypertension, in Black and other participants, and in women and men (DASH-Sodium, N = 412) [V] PMID 11136953. Because the benefit is broad, phenotyping for salt sensitivity has not been shown to change management.
- Grade B. Specific beats generic: Unknown.
- Fix: keep the cell, but teach the mechanism debate. Consider nickname "The Salt Responder" (neutral on mechanism).

**8. Stress HTN (The Burnt-Out Exec)**
- Entity: Partial. Job strain was associated with hypertension (case-control, OR 3.1, men aged 30 to 60) and higher LV mass index [V] PMID 2138234. Causality is not established by that design.
- Treatment: no trial found showing stress-targeted or sympatholytic therapy beats generic therapy in a "stress" phenotype.
- Grade C. Specific beats generic: Unknown.
- Flags: overlaps cells 2, 14 and 20. "Burnt-Out Exec" carries a class and occupation stereotype that fellows may challenge.
- Fix: merge with cell 14 into one "Hyperkinetic / sympathetic" phenotype that spans ages, or retitle "Psychosocial-stress-associated HTN" with grade C stated.

**9. Vascular HTN (The Rigid Vessel)**
- Entity: the high-resistance state is Established: in Lund-Johansen's 20-year invasive follow-up, young hypertensives moved from high cardiac index with normal resistance to low cardiac index with high resistance [V] PMID 1937687.
- Naming error: "Rigid" describes large-artery stiffness (pulse pressure, ISH). High SVR is a small-artery (resistance vessel) property that raises mean pressure. The nickname conflates stiffness with resistance and duplicates cell 3.
- Treatment: vasodilating CCB and RAS blockers are generic first-line drugs; no phenotype-specific advantage shown.
- Grade D as named (B for the underlying entity). Specific beats generic: No.
- Fix: rename "Resistance-vessel (high-SVR) hypertension", nickname "The Narrow Pipe" or "The Tight Arterioles". Reserve "Rigid" for stiffness cells only.

**10. Primary Aldosteronism (The Conn Artist)**
- Entity: Established secondary cause. Note "Conn" strictly refers to aldosterone-producing adenoma; PA also includes bilateral hyperplasia. Detailed coverage in 04-primary-aldosteronism.
- Treatment-specific evidence:
  - Spironolactone response is predicted by low renin and high aldosterone-to-renin ratio in resistant hypertension (PATHWAY-2 substudy) [V] PMID 29655877.
  - Medically treated PA (N = 602) had more CV events than matched essential hypertension (56.3 vs 26.6 per 1000 person-years, adjusted HR 1.91), with excess risk confined to patients whose renin stayed suppressed on MRA [V] PMID 29129576.
  - Adrenalectomy vs MRA: 44 non-randomized cohorts (N = 12,147), office SBP difference -4.5 mm Hg favoring surgery, certainty very low by GRADE [V] PMID 43077311.
- Grade B (no outcome RCT of targeted vs generic). Specific beats generic: Yes for BP.
- Flags: overlaps cell 22 (resistant hypertension is where PA most often hides).
- Fix: keep here as the archetypal endocrine cause; make cell 22 a screening cell (see below).

**11. Renovascular HTN (The Stenotic System)**
- Entity: Established secondary cause (atherosclerotic and FMD).
- Treatment: CORAL (N = 947) showed renal stenting added to medical therapy did not reduce the composite CV and renal endpoint (35.1% vs 35.8%, HR 0.94, 95% CI 0.76 to 1.17); SBP was 2.3 mm Hg lower with stenting [V] PMID 24245566. FMD angioplasty is a different question [U] (not verified here).
- Grade A, negative: the phenotype-specific procedure does NOT beat generic medical therapy for atherosclerotic disease.
- Fix: keep, but teach it as "recognize, treat medically, intervene only for specific high-risk features". Link to cell 25: bilateral renal artery stenosis predisposes to recurrent pulmonary edema (Pickering series) [V] PMID 2900930.

**12. Metabolic Syndrome HTN (The Insulin Resistant)**
- Entity: Established. Hall et al. estimate excess weight accounts for 65% to 75% of the risk for primary hypertension (review estimate) [V as the review's claim] PMID 25767285.
- Treatment: weight-loss therapy lowers BP; head-to-head "phenotype-guided vs generic" data are limited to a small ICG-guided RCT in metabolic syndrome (N = 82), which lowered office SBP more (18.1 vs 10.7 mm Hg) [V] PMID 22718380. [U] for incretin-based BP effect sizes.
- Grade B. Specific beats generic: Weight loss as add-on, yes; drug-class choice, unknown.
- Fix: keep. Good nickname.

### Row 3. Isolated Diastolic Hypertension

Context for the whole row: IDH prevalence in US adults was 6.5% by the 2017 ACC/AHA definition and 1.3% by JNC7; IDH (ACC/AHA definition) was not associated with incident ASCVD (HR 1.06), HF or CKD over a median 25 years in ARIC [V] PMID 31990314. Framingham IDH strongly predicted later systolic-diastolic hypertension (HR 23.12) [V] PMID 15723980. Teaching implication: IDH matters mainly as a stage on the way to SDH in young, heavy men; its own prognostic weight is debated.

**13. Young Volume HTN (The Salty Millennial)**
- Entity: Not established as an IDH entity. Young-adult hypertension is classically high-output with normal resistance early on [V] PMID 1937687; young ISH is high stroke volume [V] PMID 15867140. I found no literature describing volume-driven IDH as a recognized phenotype.
- Grade C (physiology), D as named. Specific beats generic: Unknown.
- Flags: "Millennial" dates the label (millennials are roughly in their 30s to mid-40s by 2026) [U for exact generational boundaries]. Overlaps cells 1, 7 and 19.
- Fix: replace with "Low-renin, salt-sensitive young adult" if the owner wants a volume IDH cell, labeled C, or delete and let cell 7 cover salt sensitivity at all ages.

**14. Hyperadrenergic IDH (The Anxious Youth)**
- Entity: Partial. In Tecumseh, 37% of young borderline hypertensives were hyperkinetic (higher heart rate, cardiac index, forearm blood flow and plasma norepinephrine) [V] PMID 1848264. Borderline hypertensives in Tecumseh averaged 130/94 mm Hg, a diastolic-predominant pattern [V] PMID 2362331. So a sympathetic, diastolic-leaning young phenotype is supportable.
- Treatment: in the VA Cooperative trial, captopril worked best in younger White men and atenolol in older White men, diltiazem in Black men [V] PMID 8446138; renin-dependent younger patients respond to A or B drugs (AB/CD rule) [V] PMID 10376615, 12574784. This supports drug choice by age/renin, not by an "anxiety" label.
- Grade B. Specific beats generic: Some.
- Flags: "Anxious" implies a psychiatric diagnosis.
- Fix: rename "Hyperkinetic young hypertension", nickname "The Racing Engine".

**15. Athletic IDH (The Overtrained)**
- Entity: Not established. A systematic review of 51 studies (N = 138,390 athletes) found strength-trained athletes had higher BP than endurance athletes (131/77 vs 119/72 mm Hg), but no overall difference between athletes and controls, and poorly standardized measurement [V] PMID 25631543. I found no literature describing an "overtraining IDH" entity.
- Grade D. Specific beats generic: Unknown.
- Fix (choose one):
  - Option A, physiological: replace with **Resistance-artery IDH** (high SVR with a compliant aorta, the hemodynamic signature of IDH in young adults). Grade C. Nickname "The Tight Arterioles".
  - Option B, clinical: replace with **Substance-associated hypertension in the young** (anabolic steroids, stimulants, decongestants, NSAIDs, energy drinks). Grade C [U for effect sizes]. This keeps the athlete teaching story honestly.

**16. Cushing IDH (The Cortisol Crisis)**
- Entity: Not established as an IDH pattern. Hypertension is common in Cushing syndrome and its mechanisms are debated [V] PMID 25415766. The best-documented BP signature is loss of nocturnal dipping (non-dipping 56% vs 16% in matched controls) [V] PMID 27179657. I found no literature showing Cushing produces isolated diastolic hypertension. [U] for any prevalence figure.
- "Crisis" is a misnomer for a chronic disease.
- Treatment: treat hypercortisolism; MRA and other agents per the review's algorithm [V existence] PMID 25415766.
- Grade D as placed (B for treating the cause). Specific beats generic: Yes.
- Fix (recommended): replace with **Hypothyroid diastolic hypertension**. After radioiodine-induced hypothyroidism, DBP rose above 90 mm Hg in 16 of 40 patients (40%); hypothyroidism was found in 3.6% of 688 referred hypertensives, and thyroxine restored DBP below 90 in a subset (1.2% of the whole referral population) [V] PMID 3338842. Mechanism is raised SVR [V] PMID 14594573. Grade B. Nickname "The Sluggish Thyroid". Move Cushing to cell 22 (resistant endocrine screening) or to row 2.
- Bonus teaching symmetry: hyperthyroid = high-output ISH (cell 4); hypothyroid = high-resistance IDH (cell 16).

**17. Early CKD-IDH (The Hidden Nephropathy)**
- Entity: Partial, with the arrow reversed. The verified association is IDH predicting future CKD in young adults (stage 1 IDH HR 1.19, stage 2 IDH HR 1.88) [V] PMID 33787312. I found no source establishing IDH as the characteristic pattern of early CKD.
- Grade C. Specific beats generic: Unknown.
- Fix: reframe as a workup rule rather than a phenotype: "Any young adult with hypertension gets urinalysis, ACR and eGFR, because occult kidney disease presents as hypertension." Or fold into the single CKD concept (see cell 5).

**18. Obesity IDH (The Young Metabolic)**
- Entity: Established. Younger age, male sex, baseline BMI and weight gain predicted new IDH in Framingham [V] PMID 15723980.
- Treatment: weight loss; no IDH-specific drug trial found.
- Grade B. Specific beats generic: Unknown.
- Fix: keep. This is the strongest cell in the IDH row. Teach that the ACC/AHA-defined IDH had no excess ASCVD risk in ARIC [V] PMID 31990314, so the main reason to act is trajectory to SDH and the weight itself.

### Row 4. Resistant

**19. True Volume-Resistant (The Sodium Trap)**
- Entity: Established. Resistant hypertensives (N = 279) had higher aldosterone and higher BNP and ANP than controls, consistent with intravascular volume expansion [V] PMID 18541823.
- Treatment: PATHWAY-2 (N = 335 randomized, crossover) spironolactone lowered home SBP by 8.70 mm Hg vs placebo and 4.26 mm Hg vs the mean of bisoprolol and doxazosin [V] PMID 26414968. Thoracic fluid content fell 6.8% with spironolactone and not with other drugs; amiloride 10 mg lowered clinic SBP by 20.4 mm Hg vs 18.3 with spironolactone 25 mg [V] PMID 29655877. Impedance-guided care in resistant hypertension supported occult volume expansion and led to higher diuretic doses [V] PMID 12019280.
- Grade A. Specific beats generic: Yes (MRA beats non-diuretic add-ons).
- Fix: keep. Consider merging with cell 23 under "Volume" with CKD as a modifier.

**20. Neurogenic Resistant (The Sympathetic Storm)**
- Entity: Partial. Sympathetic activation plausibly contributes, and renal denervation lowered daytime ambulatory SBP versus sham in resistant hypertension on a triple pill (median difference -4.5 mm Hg) [V] PMID 34010611. But no validated biomarker selects a "neurogenic" patient, and in PATHWAY-2 the sympatholytic add-ons (bisoprolol, doxazosin) were inferior to spironolactone on average [V] PMID 26414968.
- Grade B. Specific beats generic: No validated selection.
- Flags: "Sympathetic storm" is an established term for paroxysmal sympathetic hyperactivity after brain injury [U, not verified in this pass]; using it here invites confusion.
- Fix: rename "Sympathetically driven resistant HTN", nickname "The Overdriven", and anchor it to OSA (64% prevalence in resistant hypertension) [V] PMID 21968750. This also fills the airflow gap.

**21. Atherosclerotic Resistant (The Calcified Crisis)**
- Entity: Partial. Resistant ISH with severe arterial stiffness is clinically recognizable, but "atherosclerotic" is the wrong word for stiffness, and "Crisis" collides with row 5.
- Treatment: no stiffness-specific therapy shown to beat generic resistant-HTN care. Watch for pseudohypertension and orthostatic hypotension in this group [U].
- Grade C. Specific beats generic: Unknown.
- Fix: rename "Stiffness-dominant resistant ISH", nickname "The Calcified Pipe".

**22. Endocrine Resistant (The Hidden Hormone)**
- Entity: Established. Primary aldosteronism was confirmed by suppression testing in 18 of 88 (20%) resistant hypertensives, similar in Black and White patients [V] PMID 12468575. In the Brazilian cohort, PA was 5.6% and OSA 64% [V] PMID 21968750; the difference likely reflects case-finding method and population (inference).
- Grade B. Specific beats generic: Yes (screening changes therapy).
- Fix: define this cell as the screening cell for all hidden endocrine causes (PA first, then Cushing, pheochromocytoma, thyroid), so it no longer duplicates cell 10.

**23. CKD-Resistant (The Volume Overload)**
- Entity: Established.
- Treatment: CLICK, stage 4 CKD (mean eGFR 23.2), chlorthalidone vs placebo: 24-hour SBP -10.5 mm Hg (95% CI -14.6 to -6.4); albuminuria fell by 50 percentage points more; more hypokalemia, reversible creatinine rise, hyperglycemia [V] PMID 34739197.
- Grade A. Specific beats generic: Yes (thiazide-like diuretic works in advanced CKD, contrary to older teaching).
- Fix: nickname "Volume Overload" duplicates cell 19; consider "The Failing Filter".

**24. Cardiometabolic Resistant (The Syndrome X Plus)**
- Entity: Established clinically; obesity-related hypertension becomes harder to control with target-organ injury [V as review claim] PMID 25767285.
- Grade B. Specific beats generic: Unknown.
- Flags: "Syndrome X" is ambiguous (Reaven's insulin-resistance syndrome vs cardiac syndrome X, microvascular angina). Cardiologists will hear the second.
- Fix: rename "Obesity-related resistant hypertension", nickname "The Heavy Load" or "The Metabolic Lock".

### Row 5. Labile / Crisis

**25. Volume Crisis (Flash Pulmonary Edema)**
- Entity: Established, but the mechanism label is wrong for many patients. Acute heart failure congestion often reflects fluid redistribution (reduced venous capacitance plus increased afterload) rather than net fluid gain, with little weight change before events [V] PMID 18279771.
- Treatment: in severe pulmonary edema (N = 110), high-dose IV isosorbide dinitrate with low-dose furosemide reduced mechanical ventilation (13% vs 40%) and MI (17% vs 37%) compared with high-dose furosemide [V] PMID 9482291. Bilateral renal artery stenosis is a specific, treatable predisposition (Pickering) [V] PMID 2900930.
- Grade A (one small RCT). Specific beats generic: Yes (vasodilator first).
- Fix: rename "Hypertensive acute heart failure (flash pulmonary edema)" and move it under a Vascular/afterload heading, or keep in Volume with an explicit caveat "redistribution, not just retention". The current label teaches the wrong reflex (diuretic first).

**26. Autonomic Crisis (The Dysautonomia)**
- Entity: Partial. Baroreflex failure produces hypertensive crisis acutely and volatile hypertension with hypotensive valleys long term; it needs specific therapy [V] PMID 12034659. Autonomic dysreflexia after spinal cord injury is another true autonomic hypertensive crisis [U].
- Flags: "Dysautonomia" is commonly heard as POTS or orthostatic hypotension, which are low-BP problems.
- Grade C (case series and expert review). Specific beats generic: Yes, by expert consensus.
- Fix: rename "Baroreflex failure and autonomic dysreflexia", nickname "The Broken Brake".

**27. Vascular Emergency (The Dissection Risk)**
- Entity: Established, but it is a target-organ emergency (acute aortic syndrome), not a driver phenotype.
- Treatment: 2022 ACC/AHA aortic disease guideline: IV beta-blocker first (COR 1, LOE B-NR), SBP below 120 mm Hg or the lowest pressure that maintains perfusion (COR 1, LOE C-LD), heart rate 60 to 80 (COR 1, LOE C-LD), vasodilators only after beta-blockade [V] guideline table, Circulation 2022;146:e334, PMC9876736.
- Grade B (guideline, no RCT). Specific beats generic: Yes.
- Fix: rename "Acute aortic syndrome" (the nickname "Dissection Risk" suggests a chronic risk state, which is a different thing).

**28. Endocrine Emergency (The Catecholamine Crisis)**
- Entity: Established (pheochromocytoma/paraganglioma crisis; also sympathomimetic toxicity).
- Treatment: Endocrine Society guideline recommends preoperative blockade for functional PPGL [V existence] PMID 24893135. PRESCRIPT RCT (N = 134): time outside intraoperative BP targets 11.1% with phenoxybenzamine vs 12.2% with doxazosin (P = .75) [V] PMID 31714582. Alpha before beta is consensus; no RCT tests it against generic therapy.
- Grade B. Specific beats generic: Yes.
- Fix: keep. Consider adding cocaine and amphetamine to the cell description.

**29. Renal Crisis (The Scleroderma Storm)**
- Entity: Established but rare. ACE inhibitors changed 1-year survival in scleroderma renal crisis from 15% to 76% (cohort of 108, before and after ACE inhibitor availability) [V] PMID 2382917.
- Grade B (dramatic non-randomized effect). Specific beats generic: Yes.
- Flag: too narrow for a whole column-row slot. The common renal hypertensive crisis is malignant hypertension with acute kidney injury or thrombotic microangiopathy; BP alone could not separate isolated malignant hypertension from malignant hypertension with atypical HUS [V] PMID 35057750.
- Fix: retitle "Renal hypertensive crisis (malignant hypertension with TMA or AKI; scleroderma renal crisis)", keep the nickname for the scleroderma example. Done 17 Dec 2026 on the panel's ruling.
- Pressure and thrombotic microangiopathy: of 563 adjudicated thrombotic microangiopathies 43.1% presented with a normal pressure; 17 of 18 patients with TTP were normotensive or grade 1; isolated malignant hypertension (median 220 over 132) could not be separated by pressure from malignant hypertension with atypical HUS (223 over 131) [V, abstract, Halimi 2022, BMC Nephrol 23:39, PMID 35057750].
- Organs involved in malignant hypertension, first 302 patients of the HAMA cohort: eye 86.7%, kidney 58.6%, heart 50%, brain 32.8%, thrombotic microangiopathy 15.6% [V, abstract, Boulestreau 2024, J Hypertens 42:2131, PMID 39351849].
- Renal histology in malignant hypertension, 1781 biopsied patients: nephrosclerosis 68.4%, IgA nephropathy 11.8%, focal segmental glomerulosclerosis 6.9%, atypical HUS 4.1% [V, abstract, Maisons 2026, Hypertension 83:177, PMID 41185998].
- Term: malignant hypertension is kept by ESH 2023 Table 24, BIHS 2023 (Kulkarni 2023, PMID 36418425, full text) and ESC 2024; it is not used in AHA/ACC 2025; Braunwald 12e chapter 26 would retire it, and is overtaken [S for ESC 2024, V for the rest at the level read]. Definitions table: ISH 2020, NICE 2019 and ESC/ESH 2018 all define it by severe pressure with advanced retinopathy (Boulestreau 2022, J Am Heart Assoc 11:e023397, PMID 35289189, full text) [V].

**30. Preeclampsia/HELLP (The Pregnancy Crisis)**
- Entity: Established.
- Misplaced: it sits in the Metabolic column, but its core mechanism is placental antiangiogenic imbalance (excess sFlt1, reduced free VEGF and PlGF, endothelial dysfunction) [V] PMID 12618519. That is vascular/endothelial.
- Treatment: CHAP (N = 2408, mild chronic hypertension in pregnancy) showed treating to below 140/90 lowered the composite adverse outcome (30.2% vs 37.0%, adjusted RR 0.82) and any preeclampsia (24.4% vs 31.1%) [V] PMID 35363951. Delivery and magnesium sulfate are the disease-specific treatments [U for MAGPIE numbers; check 05-secondary-other].
- Grade A. Specific beats generic: Yes.
- Fix: move to the Vascular column, or better, treat pregnancy as a separate modifier layer, because pregnancy changes drug choice for every cell.

## 5. Audit of the macro layer (Runners, Resistors, Retainers, Rigid)

| Group | Hemodynamic meaning | Precedent | Verdict |
|---|---|---|---|
| Runners | High cardiac output, high heart rate | Hyperkinetic borderline hypertension (Julius) [V] PMID 1848264; high cardiac index in young hypertensives (Lund-Johansen) [V] PMID 1937687 | Supported |
| Resistors | High systemic vascular resistance | Laragh's "R" (vasoconstriction) type [V] PMID 4355699; established hypertension is high-TPR [V] PMID 1937687 | Supported |
| Retainers | Sodium-volume excess, low renin | Laragh's "V" type [V] PMID 4355699; resistant HTN volume expansion [V] PMID 18541823, 29655877 | Supported |
| Rigid | Large-artery stiffness, wide pulse pressure | Franklin [V] PMID 9236450; young ISH [V] PMID 15867140 | Supported |

Strengths:
- Three of the four groups match the hemodynamic profiles used in impedance-guided trials, which described hypertension as related to "fluid retention, increased vascular resistance or hyperdynamic heart function" [V] PMID 26634615. The fourth (Rigid) adds the stiffness axis those trials lacked. This is honest precedent and makes the macro layer the most defensible part of the framework.
- Each group maps to a measurable variable (heart rate and cardiac index; SVR; renin, natriuretic peptides, thoracic fluid; pulse pressure and PWV).

Limitations to state openly:
- Groups are not stable: individuals move from high output to high resistance over 10 to 20 years [V] PMID 1937687.
- Groups are not independent: in the Guyton model, volume excess becomes high resistance through whole-body autoregulation [V concept] PMID 2063193; the vasodysfunction model argues the initiating defect is failure to lower resistance [V] PMID 26927006. Either way, Retainers and Resistors overlap.
- Rigid acts on pulse pressure, the other three on mean pressure. Rigid is a different axis, not a fourth peer. Inference.

Recommendation (owner's decision): promote the 4R layer to be the primary column axis (mechanism), and convert Endocrine, Renal and Metabolic from columns into "cause flags" that sit on top of whichever R they drive. Treat Resistant, Crisis and Pregnancy as state modifiers rather than rows. A leaner v2 would be 3 BP patterns x 4 Rs = 12 primary cells, plus a secondary-cause overlay (PA, OSA, CKD, renovascular, thyroid, Cushing, pheochromocytoma, coarctation, drugs) and three state modifiers. This is inference and design advice, not evidence.

## 6. Teaching

- Pearl: the matrix is a mnemonic for mechanisms and secondary causes; the evidence for choosing drugs by phenotype in primary hypertension is modest, so screen for causes and use combination therapy.
- Misconception it corrects: "flash pulmonary edema is a volume problem, so give more furosemide". Vasodilator-first was superior in an RCT [V] PMID 9482291.
- Misconception it corrects: "Cushing causes diastolic hypertension". The verified signature is non-dipping [V] PMID 27179657; the classic diastolic endocrine cause is hypothyroidism [V] PMID 3338842.
- Misconception it corrects: "renal stenting fixes renovascular hypertension". CORAL was neutral [V] PMID 24245566.

## 7. Illustration spec

Figure 1, "Audit heat map": the 5 x 6 grid with original cell names. Fill each cell by grade (A navy, B mid-navy, C light grey, D white with a heavy navy border). Put a small "S" badge in cells that are secondary causes and a small "T" badge for target-organ emergencies (cells 25, 27). Overlap groups drawn as thin grey connector lines between cells in section 2.5.

Figure 2, "Proposed v2": three rows (ISH, SDH, IDH) x four columns (Runners, Resistors, Retainers, Rigid), with a side rail listing secondary-cause flags and a top rail listing state modifiers (Resistant, Crisis, Pregnancy). Navy on white, grey for modifiers, emphasis by line weight.

## Sources (opened in this session)
PubMed records: 9236450, 11244010, 15723980, 25767285, 21968750, 3522418, 2046107, 9297994, 29766366, 31021876, 15867140, 25634830, 14594573, 33787312, 34739197, 25558032, 27443572, 2063193, 26927006, 11136953, 2138234, 1937687, 29655877, 29129576, 43077311, 24245566, 2900930, 22718380, 31990314, 1848264, 2362331, 8446138, 10376615, 12574784, 25631543, 25415766, 27179657, 3338842, 18541823, 26414968, 12019280, 34010611, 12468575, 18279771, 9482291, 12034659, 24893135, 31714582, 2382917, 35057750, 12618519, 35363951, 4355699, 26634615.
Guideline table: 2022 ACC/AHA Aortic Disease Guideline, acute medical management of AAS, https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/table/T88
