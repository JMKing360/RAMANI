# Two undriven hypertension cells, settled on evidence

Panel seat: hypertension and cardiorenal physiology. 18 Dec 2026.
Scope: the two `UNDRIVEN` entries in `tests/pockets.test.ts` that read "owner to rule".
No file in the repository was changed. Every PMID and DOI below was opened and verified
in PubMed in this sitting; the three marked "new" are not in `evidence/` today.

---

## 1. `hypertension/crisis.volume` (Flash pulmonary edema)

### Verdict
**Permanently undriven.** No factor of Page's mosaic drives this cell. It is the same
shape of thing as `crisis.vascular`: the cell is named for the organ the pressure injured,
not for a regulator of the pressure. The Volume column placement is not a mechanism claim
and the mosaic must not be made to read it as one.

### Mechanism, in two sentences
Acute pulmonary edema in a hypertensive patient is the lung filling because an abrupt rise
in load is imposed on a ventricle that cannot accept it, which is injury downstream of the
pressure rather than a force that raised the pressure. Each of the cell's culprits that is
genuinely a culprit of the pressure, bilateral renal artery stenosis and interdialytic
overload, already reaches the mosaic through another cell, so nothing is lost by leaving
this cell undriven.

### Why no factor, with the measurement behind it
- Gandhi 2001, 38 patients with acute pulmonary edema and a systolic above 160, echo during
  the episode and one to three days after treatment: systolic 200 plus or minus 26 falling
  to 139 plus or minus 17, and across that fall the ejection fraction was unchanged
  (0.50 plus or minus 0.15 during, 0.50 plus or minus 0.13 after), the regional wall motion
  index unchanged (1.6 both), and no patient had severe mitral regurgitation. The authors
  conclude the edema was the exacerbation of diastolic dysfunction **by** the hypertension.
  This is the only human measurement in this exact population, and it runs from the pressure
  to the lung, not the other way. **New** [V, abstract]. PMID 11136955,
  DOI 10.1056/NEJM200101043440103.
- The engine already says so in its own voice. `crisis.pe` is the only rule that lights this
  cell, its `because` reads "Acute pulmonary edema with a raised pressure is acute
  target-organ injury", and the input it reads, `pulm_edema`, records nothing but the injury.
  A factor assignment here would mean the mosaic shows a mechanism on the strength of a wet
  lung, which is the rule that end-organ damage is damage and never a cause.
- The owner's own audit badges this cell with `crisis.vascular` and not with the driver cells:
  `evidence/hypertension/07-matrix-audit/cell-audit.md` section 2.1 ("several of its cells are
  target-organ emergencies (aortic dissection, flash pulmonary edema), not drivers"), the
  row 5 table row 25 ("Mechanism mislabeled"), and the illustration spec, which puts the
  target-organ badge on cells 25 and 27 alone.
- The injury already reaches the room without a factor: `cantMiss.ahf`, "Hypertensive acute
  heart failure", is detected by `crisis.pe` and so appears in the band over the map. The lung
  is not one of the four declared `damage` beds, so the excuse costs the room nothing it was
  otherwise being shown.

### Grade
The `UNDRIVEN` map carries no grade field. The exclusion itself rests on human measurement in
the population named, which is E-level support; the cell stays in the map and in the band.

### What this means for the Volume column
Three carded sources point away from accumulation, and none points toward it:
- Cotter 1998, randomised, 110 patients with severe pulmonary oedema and saturation below 90:
  high-dose intravenous isosorbide dinitrate with low-dose furosemide against high-dose
  furosemide, mechanical ventilation 13 percent against 40 percent (p = 0.0041) and myocardial
  infarction 17 percent against 37 percent (p = 0.047). The diuretic-first reflex, which is the
  volume reflex, lost. Already carded. PMID 9482291, DOI 10.1016/S0140-6736(97)08417-1.
- Cotter 2008, the base's redistribution source, carries the mechanism as "reduced capacitance
  in the venous system ... and increasing arterial stiffness and resistance", with little weight
  change before an event. Already carded. PMID 18279771, DOI 10.1016/j.ejheart.2008.01.007.
- Gandhi 2001 above.

So the column is a filing convention inherited with the matrix and not a statement about the
force in play, and the cell's own `teach` already says so. Two consequences for the builder,
neither of them mine to make:
1. The audit's recommended rename, "Hypertensive acute heart failure (flash pulmonary edema)",
   is already the wording the engine uses in `cantMiss.ahf`, so the cell name and the can't-miss
   label disagree today on the same surface. That is a line edit for the owner.
2. The cell's first cause, "Afterload rise with fluid redistribution", is not a culprit of the
   pressure. It is a description of how the pressure makes the lung wet, which is the pattern
   the 17 Dec panel ruling forbids inside a crisis cell ("A crisis cell's `causes` are culprits
   of the pressure"). Flagged, not changed.

### Where the culprits do reach the mosaic
- Bilateral renal artery stenosis or stenosis to a solitary kidney: filed under **Vascular
  caliber**, whose "Atherosclerotic renal artery stenosis" cause is already `suspectedBy`
  `crisis.pe`, and the declared `caliber -> volume` coupling already names "recurrent flash
  pulmonary edema" in its reason. Pickering 1988: 11 patients with repeated pulmonary oedema,
  7 bilateral and 2 to a solitary kidney, revascularisation virtually eliminated it; in a
  second series of 55 azotaemic patients it occurred in 13 (23 percent), predicted by coronary
  disease and bilateral disease and not by pressure or renal function. Already carded.
  PMID 2900930, DOI 10.1016/s0140-6736(88)92668-2.
- Interdialytic volume overload: filed under **Volume** as "Dialysis-dependent kidney failure",
  recorded by the `dialysis` rule.

### Precise edit
In `tests/pockets.test.ts`, replace the entry:

```ts
  "hypertension/crisis.volume": "owner to rule: the cell sits in the volume column and its own teaching says redistribution more often than retention",
```

with:

```ts
  "hypertension/crisis.volume": "acute pulmonary edema is what the pressure did to the lung and not a regulator of it; its culprits reach the mosaic elsewhere, bilateral stenosis through Vascular caliber and interdialytic overload through Volume",
```

No change to any factor's `profiles`.

### Considered and declined
- A **Neural** assignment on the reduced-capacitance half of the redistribution story.
  Fudim 2021 is the nearest human work: splanchnic nerve block lowered stressed blood volume
  by about 10 percent in 11 decompensated patients and by 532 plus or minus 264 mL per 70 kg
  at rest in 14 ambulatory patients. Declined on two grounds, and both matter here: the
  stressed blood volume was **simulated** from haemodynamics and not measured, and the
  population was heart failure with a mean ejection fraction of 21 plus or minus 11 percent,
  the opposite of the preserved-fraction hypertensive patient this cell describes. Verified
  for the record, not used. PMID 33714749, DOI 10.1016/j.jchf.2020.12.006.
- A **Reactivity** or **Elasticity** assignment on the afterload half. The base's only support
  is Cotter 2008, which is a review and whose abstract hedges ("Redistribution **may** be the
  result of"). A factor on a review's hypothesis would be plausibility, which this project
  does not accept. I searched for a primary measuring stiffness or resistance in this
  population and found none.

---

## 2. `hypertension/crisis.renal` (Renal hypertensive crisis)

### Verdict
**Driven by `chemical` (Chemical).** The excuse is withdrawn: a card does say which regulator
the malignant phase belongs to, and the base simply did not hold it. Two primaries, both
verified at abstract level in this sitting, measure the renin-angiotensin-aldosterone system
in the malignant phase in humans.

### Mechanism, in two sentences
In the malignant phase the injured intrarenal microvasculature releases renin, and the
resulting angiotensin II and aldosterone raise the pressure further and accelerate the vascular
damage that is releasing the renin, which is a self-sustaining chemical loop rather than a
volume or a neural state. That is why the one intervention that changed the natural history of
scleroderma renal crisis was blockade of that loop and not a better antihypertensive in general.

### Evidence
- van den Born 2007, prospective, 30 consecutive patients, 18 with malignant hypertension and
  12 with severe hypertension, plasma renin activity and aldosterone drawn supine and before
  therapy: PRA 8.8 ng angiotensin I/mL/h (IQR 4.8 to 20) against 2.8 (IQR 0.6 to 6.3), p less
  than 0.01; aldosterone 1.30 plus or minus 1.02 nmol/L against 0.44 plus or minus 0.37 nmol/L,
  p less than 0.01; PRA correlated with LDH (r = 0.76, p less than 0.001). The comparison group
  is severe hypertension at small blood pressure differences, which is what makes this a
  statement about the phase and not about the height of the pressure. **New** [V, abstract].
  PMID 17679041, DOI 10.1016/j.amjhyper.2007.02.018.
- Traub 1983, 68 patients with scleroderma renal crisis over 25 years. Renin is not an
  association here, it is one of the four defining features of the syndrome ("elevations of
  peripheral renin activity to at least twice the upper limit of normal"), and over 90 percent
  of those in whom the criteria could be determined had at least three of the four at onset.
  **New** [V, abstract]. PMID 6355755, DOI 10.1097/00005792-198311000-00001.
- Steen 1990, already carded [V]: ACE inhibitors took one-year survival in scleroderma renal
  crisis from 15 percent to 76 percent, p less than 0.001, in 108 patients, and 11 of 20 who
  survived dialysis beyond three months on an ACE inhibitor came off it against 0 of 15 who
  did not. Blocking the regulator changed the outcome. PMID 2382917,
  DOI 10.7326/0003-4819-113-5-352.
- Halimi 2022, already carded [V]: blood pressure could not separate isolated malignant
  hypertension (220/132) from malignant hypertension with aHUS (223/131). This is why the
  factor is assigned to the **phase** every culprit in the cell presents as, rather than to one
  culprit. PMID 35057750, DOI 10.1186/s12882-022-02672-3.

### Grade
**P.** The measurements are human, direct and in the right population, but they are
observational: van den Born's own sentence is that the correlation "suggests a renin-mediated
acceleration", and an association is not an order. Traub's definitional criterion and Steen's
before-and-after on ACE inhibition push the scleroderma arm close to E, and E would still be an
overstatement for the cell as a whole, because the cell is a class and two of its four culprits
have no renin measurement of their own.

### Precise edit
1. `pockets/hypertension/pocket.json`, `mosaic.factors[]` where `id` is `chemical`: the
   `profiles` array gains `"crisis.renal"`. It becomes:

```json
"profiles": ["sdh.endocrine", "resistant.endocrine", "ish.endocrine", "idh.endocrine", "crisis.endocrine", "crisis.renal"]
```

2. The same factor's `causes` array gains two entries. Their `label`, `overlay`, `recordedBy`
   and `suspectedBy` are copied from the map cell's own causes so the two surfaces cannot
   disagree about whether the entity is in the patient or merely suspected, which is the rule
   that matched the mosaic to the map by printed name:

```json
{
  "label": "Malignant hypertension with thrombotic microangiopathy",
  "grade": "P",
  "src": "S",
  "suspectedBy": ["crisis.renal", "crisis.retina"],
  "cards": ["hypertension/06-physiology/04-raas-and-hormones", "hypertension/00-guidelines/2023-ESH"]
},
{
  "label": "Scleroderma renal crisis",
  "grade": "P",
  "suspectedBy": ["crisis.renal"],
  "cards": ["hypertension/06-physiology/04-raas-and-hormones", "hypertension/07-matrix-audit/cell-audit"]
}
```

   `suspectedBy` and not `recordedBy` on both, because `crisis.renal` has two arms and its
   firing does not name which culprit is present. The `src` of the first matches the map's
   entry for the same name.

3. `evidence/hypertension/06-physiology/04-raas-and-hormones.md` absorbs the two new primaries
   (van den Born 2007 and Traub 1983) under a short heading for the malignant phase. The base's
   own convention would allow a dedicated card per primary, but the RAAS physiology card is
   already the card every Chemical coupling cites, so absorbing avoids file sprawl.
   `pockets/hypertension/pocket.json` cell `crisis.renal` adds the same card to its `cards`,
   so the cell and the factor rest on one source.

4. `tests/pockets.test.ts`: delete the line

```ts
  "hypertension/crisis.renal": "owner to rule: no card in the base says which regulator a malignant phase belongs to",
```

   The honesty half of that describe block asserts every named cell is still undriven, so the
   line must go in the same commit as the `profiles` change or the suite fails.

### Why Chemical and not Vascular caliber or Volume
- Not **Vascular caliber**, although the narrowing is intrarenal and real. The fibrinoid
  necrosis and intimal proliferation that narrow those arterioles are produced by the pressure,
  so filing the cell under caliber would make damage a regulator. The engine already carries
  the legitimate half of that thought as the declared `caliber -> chemical` coupling, where a
  narrowed renal artery releases renin; the malignant phase reaches Chemical directly instead.
- Not **Volume**, although the cell's glomerular-disease culprit retains sodium primarily. That
  mechanism, ENaC activation by filtered plasminogen, is secondary-sourced in this base
  (`topic-renal-parenchymal-disease.md`, tagged S), and a profile is unconditional, so adding
  Volume would put a volume load in a patient whose only recorded fact is acute kidney injury
  with hemolysis. Named below as a debt rather than built on an S tag.
- No new coupling is needed and none was added. Chemical's three declared couplings run
  `through` endocrine cells only, so a Chemical disc raised from `crisis.renal` lends nothing
  to Volume, Caliber or Neural, and nothing is said twice.

### A note on the detector, not a change
`crisis.renal` fires on acute kidney injury or microangiopathic hemolysis with a severe
pressure, which is injury, and injury opening a crisis cell is sanctioned by the project's own
ruling that an emergency is defined by what it has injured. So the factor here says what drives
the pressure in that state; it does not say the hemolysis drove it. The distinction belongs in
the cause reason if the owner wants it on screen.

---

## Still genuinely indeterminate

1. **aHUS has no factor.** Complement-mediated endothelial injury is not a regulator on Page's
   mosaic and has no analogue among the nine factors. The Chemical assignment covers this
   culprit only to the extent that it presents as a malignant phase with the same measured renin
   (Halimi 2022 shows the pressure cannot separate the two). Whether the panel wants a tenth
   factor, or wants aHUS marked as a culprit with no mechanism of its own, is a design question
   and not an evidence one. Not settled here.
2. **The glomerular-disease route into Volume** waits on one primary for the plasminogen and
   ENaC mechanism in humans. I did not find one at abstract level in this sitting and did not
   search exhaustively. Until it is carded, Volume stays off `crisis.renal`.
3. **Whether `crisis.volume` should keep its name and its column at all.** The audit's
   recommended rename is already the engine's own can't-miss wording, so there is a live
   disagreement on one surface. This is a naming ruling and under the 17 Dec standing rule every
   name an agent proposes is a draft pending the owner's line edit, so I propose nothing.
4. **Whether `crisis.pe` should be the only way into `crisis.volume`.** As it stands the cell
   can be lit only by the lung injury, so a patient whose bilateral stenosis or dialysis state
   is not recorded shows the cell with the mosaic at rest. That is the same gap the permanent
   excuse accepts for `crisis.vascular`, and closing it would mean an input the pocket does not
   have. Named, not solved.

## Sources opened in this sitting
According to PubMed, the following were verified by abstract:
PMID 11136955 [DOI](https://doi.org/10.1056/NEJM200101043440103) (new),
PMID 17679041 [DOI](https://doi.org/10.1016/j.amjhyper.2007.02.018) (new),
PMID 6355755 [DOI](https://doi.org/10.1097/00005792-198311000-00001) (new),
PMID 33714749 [DOI](https://doi.org/10.1016/j.jchf.2020.12.006) (verified, declined),
PMID 26350222 [DOI](https://doi.org/10.1007/s12265-015-9650-4) (verified, wrong population, unused),
PMID 18279771 [DOI](https://doi.org/10.1016/j.ejheart.2008.01.007) (already carded),
PMID 9482291 [DOI](https://doi.org/10.1016/S0140-6736(97)08417-1) (already carded),
PMID 2900930 [DOI](https://doi.org/10.1016/s0140-6736(88)92668-2) (already carded),
PMID 2382917 [DOI](https://doi.org/10.7326/0003-4819-113-5-352) (already carded),
PMID 35057750 [DOI](https://doi.org/10.1186/s12882-022-02672-3) (already carded).
