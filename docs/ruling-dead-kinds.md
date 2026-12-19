# Ruling: declared kinds with no renderer

Architecture seat, 19 Dec 2026. Branch `m1-core-engine`, on commit 7947360, "figures: the
system, and the renin-angiotensin cascade drawn from its cards".

Every name and every line proposed here is a draft pending the owner's line edit. Nothing in
the repository was changed to write this; the probes are under `/tmp/probe/` and the baseline
was measured first: `npm test` 700 passed in 14 files, `npm run typecheck` clean. The suite is
green and everything below is live, which is the point.

---

## 0. The defect is larger than it was put to me

I was asked about three kinds. The schema declares seven.

`core/schema.ts:802`

    export const Figure = z.discriminatedUnion("kind",
      [DiagramFigure, PairedFigure, RowsFigure, LadderFigure, TiersFigure, HeatFigure, ForestFigure]);

`ui/Figure.tsx:74`

    if (figure.kind !== "diagram") return null;

So six kinds can be authored, will pass the loader, and will draw nothing. The loader does not
merely tolerate them: it has a careful arm for each (`core/schema.ts:1432` to `1478`), which
tells a `heat` author which cell of the grid is missing and tells a `forest` author that an
estimate lies outside its own interval. Those are the signals of a working feature.

Measured, not read (`/tmp/probe/t/dead.test.ts`, 5 assertions, all passing). A `forest`
figure authored exactly as the schema invites, raised from the same factor the one real figure
uses:

| Measurement | Result |
|---|---|
| `Pocket.parse` | accepts |
| `loadPocket` | accepts, no problem reported |
| `FigureDraw({figure, shown: 1, hue})` | `null` |
| `core`'s `figureSteps` | 2 |
| `ui/Figure`'s `figureSteps`, which the app runs | 1 |

The last two lines are the whole failure mode on a stage. The app spends the room's first click
on a reveal that paints nothing, then runs the written lines. A teacher clicks, the ground dims,
a caption and a title rise, and the drawing the slide exists for is not there. No console error,
no boundary, no test.

---

## 1. Ruling: they come out, and the vocabulary is not the thing worth keeping

**`paired`, `rows`, `ladder`, `tiers`, `heat` and `forest` come out of the schema**, with their
loader arms and their cases in `figureSteps`, `figureData` and `presentFigure`. `Figure` becomes
a discriminated union of one, which is still a discriminated union, so the next kind is one
entry and one arm.

I want to argue this against the strongest version of the other side, because the other side is
stronger than the charge allowed for.

### What the other side actually is

The charge says Q20 is a build spec that needs a second kind. That understates it. I went
looking and found the commission (`docs/BRAUNWALD-HARVEST.md:2672` onward, "Seven figures:
decisions and data", 17 Dec 2026). The owner asked for seven redraws. The evidence seat
assembled each one's content from primary sources. The orchestrator ruled on each. And the seven
kinds in the schema are a one-to-one transcription of those seven designs:

| Kind | The figure it was written for |
|---|---|
| `diagram` | 1. RAAS cascade. BUILT, tonight |
| `paired` | 2. Achieved systolic against number of drugs, "as within-trial pairs, not a scatter". The kind's own comment reads "One line per trial joining its arms on two axes" |
| `rows` | 3. Nonpharmacologic interventions, eight rows, dose and two systolic ranges, one row per click |
| `ladder` | 4. "BUILD the doubling ladder only": 115, 135, 155, 175 reading one, two, four, eight. `LadderFigure.rungs` is `{at, multiple}` |
| `tiers` | 5. Two-drug combinations, the two RAS-blocker pairs sharing "the preferred tier". `TiersFigure.items.role` is `"pair" | "trial"` |
| `heat` | 6. The KDIGO heat map, two category axes, eighteen cells, an ordered risk ramp |
| `forest` | 7. Renal denervation, one row per trial with its interval, "the pooled estimate drawn apart from the rows". `ForestFigure.pooled` |

So these are not a builder's guesses about what a future figure might want. They are the shape of
six drawings the owner asked for, specified field by field, with their numbers already assembled
in a data file. That is a real cost on the other side and I do not want to pretend it away.

### Why they still come out

Three reasons, in the order I weight them.

**First, the schema is read by the author of pocket three, and it lies to them.** Nothing in the
file distinguishes `diagram` from `heat`. Both are documented in the same voice, both are
validated with the same care. An author who reads "Items sorted into ordered tiers, revealed one
tier per click" and then authors tiers has done everything the schema asked and gets a blank
slide. A specification is a promise in the schema's own voice, and this project's standing rule
is that a promise nothing can keep is the defect it is written against. CLAUDE.md says it three
ways, and the worked example settles the question of whether a design on paper rescues a dead
declaration: "A large-vessel bed was declared and dropped in one session because the inputs that
reach it have no card." That bed had a design too. What the rule turns on is not whether the
thing is wanted; it is whether anyone can reach it.

**Second, and this is the reason I would put to the owner first: these six kinds hold the fields
for the numbers of six figures whose cards are not written.** The schema's own comment says why
that matters: "a figure is where a number is most easily taken on trust: a plot of fourteen
trials reads as fourteen verified points whether or not anybody opened fourteen papers."
`ForestFigure.pooled` is sitting ready to take a pooled denervation estimate that figure 7's own
spec says must first be "promoted from S to V in `renal-denervation.md` and everywhere it is
quoted". `LadderFigure` is ready to take decade lines that the same spec marks U until the Lancet
full text is opened. An empty container whose shape fits an unverified number is an invitation,
and this base has already been bitten twice in two days by a number that was ready before its
card was.

**Third, the cost of removal is near zero and it is already paid.** The designs live in
`docs/BRAUNWALD-HARVEST.md` with their content, and the numbers live in the evidence seat's data
file. Six Zod object literals are a transcription of that document, and a transcription is cheap
to make again and expensive to leave live. The ledger rows exist: Q20, Q21, and the five "what
waits" rows under the commission. This project's own convention for a design it cannot reach yet
is a ledger row with a build spec, not a live declaration.

### The one option I considered and rejected

Could a kind stay and be marked inert, the way a cell stays and is marked `vacant` with its
reason? No, and the asymmetry is instructive. A vacancy is visible on the surface: the map draws
the slot and tells the room no cell has a clue, which is teaching. A kind flagged inert in the
schema is visible only to whoever reads the schema, and the author who most needs that flag is
the one most likely to think it is stale. More decisively, a vacant cell cannot be authored into
a patient, whereas an inert kind can be authored into a pocket, pass the loader, and reach a room
as a blank. A vacancy is a bed marked as not raisable. A kind with no renderer is a bed marked as
raisable that is not.

### What goes in the ledger when they come out

One line per kind, recording that it was written, measured as unreachable, and removed, with
where its design lives. Without that line somebody writes it a third time believing it is new.

---

## 2. The gate

Yes, a gate is possible, and the strong one is free and already installed. It takes two parts
with an honest division between them, and there is one thing neither can claim.

### (a) The static gate: `tsc`, which `npm run typecheck` already runs

An exhaustive `switch` over the schema's own discriminant, with no `default` and a return type
that does not include `null`, fails the build when a union member has no arm.

It answers all three of the questions put to me:

- **Where it lives.** `npm run typecheck`, which exists, is green, and reads `ui` (`tsconfig.json`
  has `strict: true` and `include` covers `ui`). No new script, no new dependency, no runtime.
- **How it knows what the renderer handles without naming kinds twice.** The switch *is* the
  list, and the discriminant *is* the schema's. There is no second register of kinds to keep in
  step, which is the failure mode of any gate that reads one file's kinds against another's.
- **Whether it covers a kind nobody has invented yet.** It does, and it is the only mechanism in
  this repository that does. Adding a member to `Figure` breaks the switch at compile time,
  before any pocket authors it and before any browser is opened.

Measured on this repository's own TypeScript (`/tmp/probe/ts/exhaust.ts`, run with
`node_modules/.bin/tsc`):

    exhaust.ts(16,40): error TS2366: Function lacks ending return statement
                       and return type does not include 'undefined'.

The same file's `draw_today`, written in the shape `FigureDraw` has tonight, compiles clean.

Three details decide whether the exhaustiveness is real rather than decorative:

1. `if (figure.kind !== "diagram") return null` goes. Narrowing and then discarding is precisely
   what defeats it, and it is why `tsc` is green tonight.
2. The return type carries no `null`. An arm that returns `null` satisfies the compiler and fails
   the room, which is the lesson of `presentable()` claiming for months to strip an unsourced
   practice change it could never strip.
3. `groupsShown` takes the same shape, and the step count moves to one place, see (c).

The pattern is already in this repository. `core/schema.ts:806`'s `figureSteps` is exactly such
a switch, which is why it alone is correct across all seven kinds. The device was skipped only
where it mattered most.

### (b) The behavioural gate: `scripts/verify-surfaces.mjs`, widened

I have to correct the charge here, because the browser gate is not absent. It is partial, and
where it fails it misdiagnoses.

`scripts/verify-surfaces.mjs:1811` already does

    if (seen.missing) { bad.push(`at ${width} step ${i}: the slide carries no drawing`); break; }

So a `forest` raised from a factor, declared first in a pocket, would be caught by `npm run
verify` with an accurate message. What the gate cannot do today:

- It reads `figures[0]` for its step count (line 1789), so a second figure in a pocket is never
  walked. That is "a gate that names one pocket has a hole in it", one level down.
- It looks for `.figmark` on the mosaic and nothing else, so a figure raised from a station, a
  cell, an overlay, a damage bed or a stop fails with "no figure mark is on the mosaic, so the
  figure is reachable only from the rail". That is a failure with the wrong diagnosis: it sends
  the next person to the rail, when what is missing is an opener. Figure 6 in the commission is
  raised "from the kidney bed in hypertension and from the CKD overlay in cardiorenal", so this
  is the message the next build would have got.

Widened, it walks every figure of every pocket, and opens each from the place that figure's own
`raisedFrom` declares, reading the step count from the one expression in (c). That is the gate
that would have caught the five dead raise places.

### (c) The reason this was invisible: three expressions of one question

There are three answers in this repository to "how many clicks does a figure's drawing take", and
the one the room sees is the weakest.

| Where | Expression | Who runs it |
|---|---|---|
| `core/schema.ts:806` | a switch, correct for all seven kinds | nobody |
| `ui/Figure.tsx:69` | `kind === "diagram" ? groups.length : 1` | the app |
| `scripts/verify-surfaces.mjs:1789` | `(figures[0].groups?.length ?? 1) + lines.length` | the gate |

The core function's own comment reads "One place, so the slide, the stage and the gates agree."
It was false the day it was written: nothing imports it. Worse, the gate writes the defect's own
expression a third time inline, so the gate agrees with the defect. This is the owner's ruling of
18 Dec about `openWord` arriving again within a day, and it is the mechanism by which a dead kind
stayed quiet: the gate could not see a step it did not count.

One expression, in the core, read by the app and by the gate.

### What no gate here can claim

Neither part covers a kind that is declared, given an arm, and never authored by any pocket. The
arm would compile and never be exercised, and no honest check can tell a correct unexercised arm
from a broken one. I am not going to propose a generated-fixture gate to cover it: I worked
through what that produces, and a Zod-walked minimum legal `diagram` has two nodes and one edge
whose ends match no node, so the edge filters out and the gate would report the one live kind as
dead. A gate that fails on the only working kind is worse than no gate.

That gap closes only by ruling 1. With a kind entering beside the figure that uses it, there is
never an unexercised arm. That is the sense in which ruling 1 is durable rather than tidy: it is
the half of the guarantee the gates cannot supply.

---

## 3. The general rule

Draft for CLAUDE.md, pending the owner's line edit, in the register of the file:

> A declaration is a promise that something reaches a room, so a kind, a place or an option a
> pocket may declare arrives in the same commit as the surface that draws it, and where that
> surface chooses on the declaration the choice is exhaustive and returns a drawing, never null,
> so the compiler and not a reviewer refuses the next one. The figure schema shipped seven kinds
> against one renderer and six places a figure may be raised from against one opener, and the
> loader checked all thirteen carefully enough to read as a working feature: it would tell a
> `heat` author which cell of the grid was missing and then paint nothing, and a figure raised
> from a damage bed would have opened from nowhere while the gate blamed the rail. Every
> discriminated union in the schema was in that position, `PocketMap` included, where a field
> pocket passes the loader's own field checks and then meets `grid!` in the map view. The
> renderer's `if (kind !== "diagram") return null` is why `tsc` was green: narrowing and
> discarding defeats exhaustiveness, and an arm that returns null defeats it one step later. A
> loader check with no renderer behind it, a helper the engine exports and never calls, and an
> arm that paints nothing are each the same defect as a bed nothing can raise, arriving one layer
> earlier than the bed.

If one sentence has to carry it: **a declaration is a promise that something reaches a room, so
it arrives in the same commit as the surface that keeps it, and where a surface chooses on a
declaration the choice is exhaustive and returns a drawing, never null.**

---

## 4. Everything else in the same position

Measured, not assumed. Probes: `/tmp/probe/audit.mjs` (every enum member against every engine
file), `/tmp/probe/opt.mjs` (every optional field), `/tmp/probe/unused.mjs` (every export against
every other file), `/tmp/probe/t/dead.test.ts` and `/tmp/probe/t/field.test.ts` (8 assertions,
all passing). No file in the repository was changed.

**1. Five of the six places a figure may be raised from open nothing.** `RaisedFrom`
(`core/schema.ts:668`) declares `station`, `factor`, `cell`, `overlay`, `damage` and `stop`, and
refines that exactly one is set. The loader validates all six by name. The only path to a figure
in the whole interface is `ui/Mosaic.tsx:130`:

    (pocket.figures ?? []).find((f) => f.raisedFrom.some((rf) => rf.factor === id))?.id

A figure raised from a station, a cell, an overlay, a damage bed or a stop gets no mark anywhere
and cannot be opened. Four of the five have a named figure waiting on them in the commission
(station 6 for figures 3 and 5, the kidney bed and the CKD overlay for figure 6, a run stop for
figure 7). This is the same ruling as section 1: the place arrives with the opener.

**2. `FieldMap`: a whole map kind, and it is worse than dead.** `PocketMap` is
`z.discriminatedUnion("kind", [GridMap, FieldMap])`. A field pocket is legal as written
(`Pocket.safeParse` accepts, measured), the loader has a live field path whose checks fire by
name (measured: a bad extent key is reported as "extents: unknown node no.such.node"), and the
core is written to serve it, guarding with `isGrid` in both `profile.ts` and `decision.ts`. The
interface is not. `ui/App.tsx:528` is

    <div className="grid" style={{ gridTemplateColumns: `9rem repeat(${grid!.cols.length}, 1fr)` }}>

`grid` is `isGrid(pocket.map) ? pocket.map : null`, so a field pocket does not draw a blank map,
it throws on the non-null assertion and goes to the error boundary. There is no `map.kind ===
"field"` branch anywhere in `ui/` or `scripts/` (measured). Dead with it: `FieldAxis`, `extents`,
`Curve` and its three shapes `line`, `exponential` and `loop`. Nothing in the interface reads any
of those five tokens (measured). This is the larger of the two unions and it has been in the base
far longer than tonight, so it is not mine, but it is in the same position and the rule in
section 3 should be written to cover it.

**3. `figureSource()` is exported, called by nothing, and the room is paying for it tonight.**
This one I would raise first of the four, because it is not a future figure's problem.
`core/schema.ts:863` exists to say "Source V, and S where named. S: ..." and its own comment
gives the reason: "An S datum reaches a room, so the room is told which one it is." Nothing
imports it. The slide puts the caption in the source slot instead (`ui/App.tsx:683` and `:1107`,
`source={openFigure?.caption}`). Meanwhile `fig.raas`, the one figure that ships, carries
**twenty-five S-tagged data**: 6 nodes, 8 edges, 6 drug sites and 5 lines (counted from the
pocket). Its caption says "Every box and every arrow carries its own source tag" and names none
of them. So the room is told the tags exist and is never told which, on a surface CLAUDE.md
governs twice over: an S tag reaches a room and promoting one is a claim about a card, and a
figure says what it left out. The mechanism for saying it was written in the same commit and
never wired.

**4. `figuresAt()` is exported and called by nothing.** `core/schema.ts:853`, the helper whose
entire job is "what the figures raised from this place are", has no caller in `core`, `ui`,
`scripts` or `tests` (measured). The one lookup the interface does is written inline in
`ui/Mosaic.tsx` and reads one of the six places. The core helper reads whichever place it is
given, which is the behaviour finding 1 is missing.

**5. `core`'s `figureSteps()` is exported, called by nothing, and disagrees with the one the app
runs.** Two faces of one finding, set out in section 2(c). The function is right and unused; the
app's is wrong and used; the gate writes the wrong one a third time; and the unused one's comment
claims to be the single source of truth.

**6. `Prevalence.shared` is authored, computed, and read by no surface.**
`core/schema.ts:641`, whose comment says it "says the figure belongs to the cells together and
has not been divided". Three hypertension rows set it: `resistant.share`, `primary.share` and
`renal.all`. `core/profile.ts:227` carries it into `PrevalenceHit.shared`. No surface reads it
(measured; the three `.shared` hits in the interface are a CSS class from `by.length > 1`, which
is a different thing). So an author has marked three ranges as undivided and the room is not told.
Smaller than the others and the same shape: declared, authored, carried, never shown.

### One latent instance, not dead today

`FindingInput` (`ui/App.tsx:1530`) handles the four finding kinds as a chain of
`if (f.kind === ...)` with `number` as the fallthrough. All four are handled, so nothing is dead.
But a fifth kind added to that enum would be drawn silently as a number slider, with no compile
error and no gate, because a chain of ifs with a fallthrough is not exhaustive. It is the same
mechanism one commit from the same defect, and the switch in section 2(a) covers it for free.

### Count

The question's own defect is six kinds, not two. Beyond it: **six further dead capabilities**,
one of them a whole map kind, one of them live on the stage tonight; plus one latent instance.
`npm test` and `npm run typecheck` are green with every one of them in place.
