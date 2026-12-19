# The seven, the open cells, and the mosaic disc

Engine seat, 19 December 2026. Branch m1-core-engine. No file in the repository was changed: every
number below was measured by running the real engine over scratch copies in /tmp, and each is
marked with the patient it came from.

Status: a proposal, review-pending. Nothing here is attested, nothing here is canon, and every
sentence offered for CLAUDE.md is a draft pending the owner's line edit.

Method. Three scratch copies of the repository. One pristine, instrumented only to record each
cell's weight and openness before the cap zeroes them. One with the ruling below applied. One with
the ruling and the cardiorenal seat's row-level `open` field, to measure the cardiorenal
consequence. Patients: for each pocket, the untouched patient, every preset, every topic and every
pair of topics. That is 71 declared patients for hypertension and 60 for cardiorenal.

---

## 0. What is actually happening now

### The seven removes unexcluded possibilities, and the alphabet decides which

Measured, hypertension, as shipped: across the 71 declared patients the cap removes **58 cells that
were held open**, in 14 of those patients. They do not appear in the still-open list, they do not
carry a dashed edge, and the cell says "Below the seventh" instead of "Open, common".

The clearest single case is the pocket's own **Resistant hypertension topic** (`topic:resistant`,
no other finding set). Nine cells qualify as open; four are shown and five are removed. Two of the
nine are `resistant.vascular` (Stiffness-dominant resistant ISH) and `resistant.metabolic`
(Obesity-related resistance). Measured, they are identical in every quantity the cap reads: both
sit on the one shared prevalence row `resistant.share`, 12.0 to 15.95 percent of US adults with
treated hypertension, so both are common tier, both have a midpoint of 13.975, and both hold an
open weight of exactly 0.60. The obesity cell is shown open and the stiffness cell is removed. The
only expression that separates them is `a.id.localeCompare(b.id)`.

CLAUDE.md already says of that row that "how resistance divides between volume, stiffness and
obesity has not been measured, so it is not a share for each cell". The cap then uses the midpoint
of that unmeasured division as its tie-break, and where it ties, the spelling of the cell id.

The flagship resistant preset is worse. Measured, `preset:resistant-osa`: seven cells are lit by
clues and **both kidney cells are removed**, `sdh.renal` and `resistant.renal`, uncommon tier,
leaving that patient with no open cell at all. Hypertension's own test was written to accept it:
`tests/hypertension.test.ts:1349` asserts `res.open === true || res.capped === true` for the renal
cell in a resistant patient, with the comment "open, or counted below the seventh cell". A gate
that accepts either answer is a gate that was written around this.

### Nothing clue-lit has ever been displaced, in either pocket

Measured over all 131 declared patients of both pockets: in **zero** of them is a cell lit by a
clue dropped while a cell held open is kept. The displacement is reachable by construction, since
a common-tier open cell holds 0.60 against a lit cell's floor of 0.15 plus its deltas, and
hypertension's smallest delta is 0.25; the cardiorenal seat measured the same tie at 0.6 against
0.6. It has not happened yet. So the seven is not currently taking evidence off the map. What it is
taking off the map is the work-up that remains.

### Cardiorenal is the same defect from the other side

Measured, with the row-level `open` field on the resistant row and nothing else changed: a
resistant patient (`topic:t-resistant`) carries six lit cells, so one open slot is left and the
abdomen at a midpoint of 61.65 takes it from the chloride at 27.4, in the row whose entire lecture
is which of the two it is. That is the cardiorenal seat's finding, reproduced here.

### The mosaic is drawn mostly from cells nobody evaluated

Measured, hypertension. With open cells counted in the discs, as they are today:

- In the **untouched patient**, where one cell is lit, **seven of the eight factors carry a lent
  ring**. With open cells excluded, one does.
- Across the 71 declared patients, total rings drawn fall from **439 to 254** when open cells are
  excluded, and no patient gains a ring.
- In **15 of the 71**, the factor the mosaic draws largest changes when open cells are excluded.
  The untouched patient, the Pregnancy topic and the Hypertensive heart disease topic all read
  Vascular caliber as dominant today and read Vascular reactivity on the patient's own cells alone.
  `pair:ckd+thyroid` reads Volume today and Chemical on its own cells.

`ui/Mosaic.tsx` already carries the comment that "once every open possibility holds a little weight
almost every factor is lent a little", and the two-unit ring clearance exists to suppress that
noise. The measurement says the clearance is suppressing the symptom of a cause that can be
removed.

---

## 1. Does the cap count open cells

**Ruling: the seven counts cells that carry a share of the profile, and an open cell carries none.**
An open cell is not a small claim about the patient, it is the absence of a claim: nothing in the
record put it there. So it holds no weight, it is never capped, and it never competes with a cell a
clue has lit for a place in the seven. The seven is unchanged and still bounds what the map claims.

The reason this is the durable form and not a compromise: today a lit cell's weight is a prior plus
authored deltas and an open cell's weight is an authoring constant times a tier scale, and the cap
ranks the two against each other on one number. Two scales that answer different questions are made
to compete, and the loser is dropped in silence. That is the same shape as the lent share the
project already keeps out of the disc, and the same shape as a filter written field by field: it
holds until someone builds a pocket where the two quantities land in a different order.

For CLAUDE.md, as I would write it:

> The seven counts the cells that carry a share, and a cell held open carries none: nothing in the
> record put it there, so an open cell is never capped, never ranked against a cell a clue has lit,
> and never counted into any share, row, column, axis or disc. The cap bounds what the map claims
> and an open cell claims nothing. Before this, the seven ranked an authoring constant times a
> tier scale against a prior plus authored deltas and dropped the loser in silence: 58 unexcluded
> possibilities went off hypertension's declared patients that way, and in the Resistant topic the
> stiffness cell and the obesity cell sat on one shared prevalence row at an identical weight and
> an identical midpoint, so which of the two the room saw was decided by the spelling of the cell
> id.

What it costs, hypertension: the still-open list grows. Measured, `topic:resistant` goes from four
open cells to nine, `pair:pregnancy+resistant` from five to ten, and ten is the largest open list
any declared patient reaches. Ten of thirty cells then carry an "Open, ..." word on the map. In the
rail those ten are three grouped lines, because `stillOpen` groups by tier. Nothing clue-lit moves:
measured, the set of cells lit by a clue, and every cell's step, is identical in all 131 declared
patients of both pockets.

What it costs, cardiorenal: nothing today, measured, because cardiorenal holds no cell open at all;
0 of its 60 declared patients change in any respect. If the row-level open field lands, the
resistant patient shows six lit cells and three open ones, `rs-fwd`, `rs-lyte` and `rs-intr`, with
nothing capped and the chloride among them. The abdomen against chloride tie-break stops existing
rather than being decided.

## 2. What the open bound is a function of

**Ruling: there is no cardinal bound on open cells in the engine, and a number would be the wrong
kind of answer.** The open cells are the complement of the profile: the cells of the rows the
patient is in that no clue has lit, nothing has ruled out, and the pocket has not declared vacant
or not-open. That structure already bounds them, at the row's width times the rows the patient is
in, and it bounds them for a pocket nobody has built yet.

Truncating that list at a number is a different act from truncating the differential. A learner
reads a short list of likely causes as a ranking and a short list of what has not been excluded as
complete, which is the failure this project has already named twice: an alert that cannot fire is
worse than no alert because a teacher reads it as cover, and a surface that stops at a count is
read as complete. The engine must not drop an unexcluded possibility.

Where the room cannot hold the list, the bound is a display budget on the surface that lists them,
spent strongest first with the remainder counted and said, which is the rule the raised cell slide
already follows for its reasons. It is declared in `ui/`, with the component that lays the list
out, and not in `core/`, because `PROFILE_CELLS` is in the core for the reason the owner gave,
that the seven is the engine's: it bounds a claim the engine makes. How much type fits in a rail is
not a claim, and a pocket cannot answer it either, since the same pocket is read on a phone, a
laptop and a 1600 by 900 stage.

The one thing a pocket does declare is whether a row's cells are alternatives at all. That is the
cardiorenal seat's row-level `open`, and it belongs on the row in the pocket because whether cells
are competing answers to one question or simultaneous mechanisms of one state is a clinical fact
about that row, not about the map: cardiorenal's resistant row is a differential and its congested
row is not. Under this ruling that field stops being a weight and becomes a declaration, which is
the consequence in section 5.

## 3. Does an open cell contribute to a factor's disc

**Ruling: no.** A disc is what the patient's own cells put in a factor, and a cell nobody has
evaluated is not the patient's own. The argument the project already accepted for the lent ring
holds here word for word: counted in the disc, the loan is said twice and the ring no longer stands
clear. Measured, the same thing is happening with open cells, only wider: seven of eight factors
ringed in a patient with one lit cell, and the dominant factor chosen by unevaluated cells in 15 of
71 declared patients. Excluding them is one change to one line, because `mosaicActivity` already
reads a cell's own weight and the weight is where this is decided.

This also settles the cardiorenal seat's measurement without a special case: in the
decongested-and-rising patient, where nothing is lit, Tubular handling read 0.700 of the figure off
three open cells and no epidemiology. With open cells out of the disc that patient's mosaic is
empty, which is what "no figure with nothing recorded" has meant everywhere else in this engine.

For CLAUDE.md, as I would write it:

> An open cell puts nothing in a factor's disc, for the reason a lent share puts nothing there: it
> is not the patient's own. Counted, it drew seven rings of eight factors in a patient with one lit
> cell, and in 15 of hypertension's 71 declared patients it chose which factor the mosaic draws
> largest. A patient about whom nothing is recorded shows no mosaic.

What it costs: this changes a surface the owner has seen and accepted. The 15 patients above are
named in section 0, the ring count across declared patients falls from 439 to 254, and the untouched
hypertension patient goes from a mosaic with seven rings to one ring and a single dominant disc.
Every other factor then sits at the drawing's 9-unit floor, which is the honest reading of one lit
cell but is a different picture from the one he has looked at.

## 4. The gates

All three go in `tests/pockets.test.ts`, because that file is written against the registry and the
next pocket is where the defect will be, and all three are swept over the untouched patient, every
preset, every topic and every pair of topics of every pocket.

1. **An unexcluded possibility is never removed by the cap.** No cell carries both `open` and
   `capped`, and no cell that would be held open is counted out of the seven. Written as a
   property of the result it cannot be dodged by a later rename: for every patient, every cell with
   `open` has `capped` undefined and a non-zero prevalence read or the uncarded word, and the
   count of cells with a share is at most `PROFILE_CELLS`.
2. **An open cell carries no share anywhere.** For every patient, every open cell has
   `weight === 0`, and the shares of the cells that are lit still sum to one. This is what makes
   the first gate structural rather than a rule the cap happens to follow.
3. **An open cell is in no disc.** For every pocket with a mosaic, every factor's `direct` equals
   the sum of its own cells' own weights with open cells read as zero, and in a patient where
   nothing is lit every disc and every ring is zero.

Can they fail for a pocket nobody has built? The first and third can, and the second always can.
Gate 2 is a property of every cell in every pocket, so it bites the moment a pocket is added. Gates
1 and 3 would pass vacuously on a pocket that holds nothing open or declares no mosaic, which is
cardiorenal today, so each must name such a pocket rather than pass on it, in the pattern the file
already uses for the open word: assert the property, or name the pocket as one that holds nothing
open, with the reason. That is the only form in which a gate about an absent thing can fail for a
pocket that does not exist yet.

The browser gate, `scripts/verify-surfaces.mjs`, has to be run with the build and is not run here.
Two things in it bear on this: the open-cell check at line 1051 counts dashed cells and requires
each to say it is open, and the mosaic line check at line 1661 fails if no line or ring is drawn in
the declared patient. Ring counts fall under section 3 and two topics lose their rings entirely,
measured, so whoever builds this runs that gate before it lands.

## 5. What breaks

Measured on the scratch copy with the ruling applied: **6 of 700 tests fail, all in
`tests/hypertension.test.ts`, and every one of them asserts a share that an open cell is no longer
to hold.** None of them asserts anything about a clue-lit cell's standing, step or order, about the
can't-miss band, or about impossibility.

- "leaves the untouched patient short of certainty, with the common pattern well in front": the
  leading cell now holds all of the lit share. The map prints no figure, so nothing on any surface
  says 100 percent, and the five open words beside it are what keep the patient short of certainty.
  The assertion moves from the share to the words.
- "closes the thyroid cells on a normal TSH and keeps them open while it is unmeasured", and "does
  not rule primary aldosteronism out on a renin drawn on a drug that raises renin": both read an
  open cell's weight as the evidence that it is open. They read `open === true` instead.
- "no longer holds every open cell at one share": the share is gone, and what distinguishes one
  open cell from another is the tier word and the group it is listed in.
- "orders the untouched patient as a clinician would": the order moves from weights to the order of
  the groups in `stillOpen`, which is already commonest first.
- "keeps a lent share out of the Volume disc": the identity still holds, over a total that no
  longer includes open cells.

One further consequence has to be said plainly, because this project calls a number nothing reads a
defect. With open cells out of every share, the magnitude of `map.open`, and of the row-level
`open` if it lands, is read by exactly one expression, `openWeight > 0`, and `OPEN_SCALE` is read
by nothing that reaches the room. The tier still reaches the room, from the prevalence table, as
the word on the cell and the group in the rail. So the honest form is that the open weight collapses
to a declaration that this map, or this row, holds its unanswered cells open, and `OPEN_SCALE`
retires with the share. What the owner ruled on 17 December, that open cells are held, ordered by
one table, never leading, and never a flat printed figure, survives in full; what is withdrawn is
the arithmetic that let a possibility compete with evidence.

## 6. For the owner

1. **The mosaic.** Section 3 is a change to a surface he has looked at. The evidence is measured
   and I have ruled it, but the 15 patients whose dominant factor changes are his to look at before
   this lands, and the first of them is the untouched patient.
2. **How many open words a map may carry.** Measured, a resistant hypertensive goes to nine or ten
   cells carrying "Open, ...", out of thirty. The engine side is ruled: nothing unexcluded is
   dropped. Whether the map itself needs a display budget is a judgement about what reads as
   formulaic on a slide he reads out loud, it is a question about a surface and not about the
   engine, and he is the one who called a spread share formulaic.
3. **The uncarded open cell.** `sdh.neuro`, Sympathetic drivers, is held open with no prevalence
   row, so it says "Open, not carded" on the map. Under the old arithmetic its rare-tier weight
   made it first out of the cap, so the debt was hidden. It is now visible in every resistant
   patient, which is better, and it is still a debt: a common mechanism with no carded figure.
