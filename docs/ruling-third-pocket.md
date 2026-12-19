# Ruling: the durable path only

Durability seat, 19 Dec 2026. Working copy /home/claude/ramani, branch m1-core-engine.
No file in the repository was changed. Every measurement was taken in a throwaway copy at
/tmp/durable-seat-18dec with a structurally minimal third pocket registered.

Every line proposed here is a draft pending the owner's line edit.

## Method

1. **Id scan.** Pulled every content id out of both `pocket.json` files (cells, rows, cols,
   overlays, mosaic factors, findings, derived, rules, presets, topics, cantMiss, runs,
   sections, pearls, figures, prevalence, damage): 333 distinctive ids after excluding those
   that collide with ordinary English or UI vocabulary (`map`, `back`, `patient`, `close`,
   `ground`, `volume`, `renal`, `sbp`, `osa` and the like, 130 in all). Scanned all 37
   `.ts/.tsx/.mjs/.json` files in `core/`, `ui/`, `tests/`, `scripts/`, matching only inside
   quoted string literals, which is how a pocket id reaches engine code. Script:
   `/tmp/durable-seat-18dec/scan.mjs`.
2. **Word scan.** `grep -niI` over `core/` and `ui/` for 36 disease and clinical words.
3. **Probe pocket.** Built the smallest pocket `loadPocket` will accept, registered it as a
   third entry in `ui/pockets.ts`, and ran `npx vitest run`, `npx tsc`, `npx vite build` and
   `node scripts/verify-surfaces.mjs` against it.
4. **Assertion instrument.** A vitest `setupFiles` hook wrote
   `expect.getState().assertionCalls` and the test name after every test, so "reports ok while
   checking nothing" is measured and not inferred. Baseline: 14 files, 700 tests, green. With a
   third pocket: 768 tests, so a third pocket adds 68.

## 1. Is `ui/pockets.ts` the only file in the engine that names a disease?

**No, and the browser gate's own header claims it is.** The registry is the only file in `ui/`
that names a *pocket id*: of 333 distinctive content ids, `ui/` holds zero hits outside
`ui/pockets.ts:2,3,12`. But three other kinds of naming are live.

### Hits by file (distinctive content ids, quoted literals)

| File | Hits | Reading |
|---|---|---|
| `core/breaks.ts` | 1 (line 119) | `pheochromocytoma`, a break-table key |
| `core/citations.json` | 6 | generated from `evidence/` by `scripts/build-citations.mjs`; not authored |
| `scripts/verify-surfaces.mjs` | 17 | see below, mixed |
| `tests/hypertension.test.ts` | 1036 | that pocket's own suite |
| `tests/cardiorenal.test.ts` | 196 | that pocket's own suite |
| `tests/cardiorenal-review.test.ts` | 81 | that pocket's own suite |
| `tests/overcall.test.ts` | 45 | hypertension fixture at line 7 |
| `tests/pockets.test.ts` | 32 | mostly declared-exception tables |
| `tests/damage.test.ts` | 15 | hypertension fixture at line 58 |
| `tests/impossible.test.ts` | 11 | hypertension fixture at line 6 |
| `tests/couples.test.ts` | 5 | hypertension and cardiorenal fixtures at 203, 204 |
| `tests/present.test.ts` | 1 (line 130) | `dm-kidney`, a hypertension damage bed |
| `core/*` other, `ui/*` other | 0 | clean |

### Legitimate: a pocket named to describe a declared exception

These name a pocket in order to say something true about it, and each has a companion check
that the exception is still real. This is the house pattern and should be the model for
everything in category 3.

- `tests/pockets.test.ts` exception tables, each keyed by pocket id with a written reason:
  `ROOM_STATE` (279), `SHARED_OVERLAY` (472), `NO_MARK` (486), `NO_COUPLINGS` (619, empty
  today), `VISIBLE_IN` (632), `UNDRIVEN` (703), `STARTING_PATIENT` (786), `UNVERIFIED_STATE`
  (834, empty today), `SILENT_BELOW` (1122), `UNSHOWN_REACH` (1191). Six of these have a
  "keeps the exceptions honest" test beside them.
- `scripts/verify-surfaces.mjs:1552-1566`, `PULL_READS`: a per-pocket declared patient for the
  combined differential, and line 1572 **fails** a pocket that has a mosaic and no entry. This
  is the correct shape: named, reasoned, and it fails rather than skips.
- `scripts/verify-surfaces.mjs:1781`: `ok(id + " declares no figure")`. It says by name that it
  checked nothing.
- `scripts/verify-surfaces.mjs:767`: `ok(id + " declares no number that starts not measured")`.
- `tests/hypertension.test.ts`, `tests/cardiorenal.test.ts`, `tests/cardiorenal-review.test.ts`:
  a pocket's own suite, by design.

### Not legitimate: silently hypertension only, outside the registry

1. **`ui/App.tsx:1524`** `{cell.cards.map((c) => <li key={c}>{c.replace(/^hypertension\//, "")}</li>)}`
   The cell detail strips one pocket's card prefix. Cardiorenal's citations already print with
   their prefix on screen; a third pocket's would too. (Missed by the id scan because it is a
   regex literal, not a quoted string.)
2. **`ui/Timeline.tsx:139`** `aria-label="The history of treating hypertension"`, with
   **line 158** `SYSTOLIC THRESHOLD TO TREAT` and the mmHg scale hardcoded at **161 to 172**
   (`(180 - s.mmHg) / 60`). The timeline is pocket data and renders for any pocket that holds
   `history`; cardiorenal holds 12 points, none of them a guideline, none with `systolicAt`, so
   the band and staircase already draw nothing for it under a heading that names the other
   pocket's variable.
3. **`ui/App.tsx:374`** `useState<string>(pocket.standards?.[0]?.id ?? "us")`. `"us"` is a
   hypertension standard id used as the engine's fallback.
4. **`core/breaks.ts`**, 131 entries, of which roughly 30 are disease and drug words
   (`hypertension`, `cardiorenal`, `aldosteronism`, `pheochromocytoma`, `preeclampsia`,
   `hyperthyroidism`, `nephrotoxin`). CLAUDE.md puts this decision in core on purpose and the
   file says so, so this is not a defect of judgment, but it does mean core names diseases and
   that a third pocket cannot land without editing core. Measured: adding a 15-character word
   to the probe pocket's cell name fails `tests/breaks.test.ts` with
   "add these to core/breaks.ts, with break points you have checked".
5. **`scripts/verify-surfaces.mjs:15`**: "Nothing here names a pocket." The `STATES` list
   immediately below (lines 67 to 113) holds 22 states, **18 of which name a pocket id, a topic
   id, a run id or a stop number**. Plus single-state gates at 1389, 1398
   (`[data-raise="resistant.volume"]`), 1680, and `REGISTRY[1]` at 1432, which covers the
   second pocket and no later one.

## 2. Would "one import and one line" add a third pocket?

**No.** Measured, in order of when it bites.

### A. Before the pocket will load (schema plus `loadPocket`)

Required by the schema: `id`, `title`, `status: "review-pending"`, `disclaimer`, `map`,
`findings`, `derived`, `rules`, `presets`, `cantMiss`. Reaching a clean load took six
iterations, each from the loader's own message:

1. every finding needs `group` (free string, no default);
2. a condition is `{f, is|eq|in|has|recorded|op+v}`, and a rule with a numeric cut-off needs
   `cutoffs: V|S|U` or the load fails;
3. a shift targets exactly one of `row`, `col`, `node`, `overlay`, `damage`;
4. every can't-miss item needs `detectedBy` naming a rule that raises an `alert`, plus `src`,
   `window`, `cue`, `cards`;
5. the map must project onto at least three axes across its lanes;
6. a cell needs `entity` and `teach` and `cards`, or `vacant` with a `teach` over 20 characters
   and no `note`; a grid map must be full.

### B. Before the unit suite is green

With the minimal pocket registered, 9 tests failed; with every row gated, 6. Each is a
requirement that is not in the schema:

7. **Evidence cards must exist on disk** under `evidence/<pocket>/...` and the citation index
   must be rebuilt (`npm run citations`): two failures, "points every citation at an evidence
   card that exists" and "resolves every cited card in the compiled index". Note `npm run build`
   runs the builder; a bare `vite build` does not.
8. **Every row must be `gated`** ("every row is a state a rule has to open"), and no cell may be
   lit in an ungated row in any preset or topic pair.
9. **A mosaic is mandatory in practice.** `tests/pockets.test.ts:567` asserts
   `wired.length > 0`: "a mosaic with no cause wired to a rule has nothing to rename". The
   schema has `mosaic` optional.
10. **Couplings, or a declared exception.** Line 648 asserts `couplings.length > 0` unless
    `NO_COUPLINGS[pocket.id]` carries a reason; line 688 then asserts some declared patient makes
    one visible, which needs a `VISIBLE_IN` entry.
11. **At least one `reach`.** `tests/pockets.test.ts:1319` throws
    `TypeError: Cannot read properties of undefined (reading 'id')` for a pocket with no reach:
    it does not skip, and it does not say why.
12. **A break-table entry in `core/breaks.ts`** for every word of 11 or more characters in a
    narrow field (`name`, `label`, `title`, `short`, `note`, `beat`).

### C. Before any gate actually checks the pocket

Optional in the schema, load-bearing in practice. This is the trap list.

13. `sections` whose `typical` minutes total **exactly 50**, and `runs` each totalling **exactly
    50** minutes.
14. `journey` stations, or every rule's `station` goes unchecked.
15. At least two `topics`, or every topic-pair sweep is skipped.
16. A `couple`, or the pressure gates and the "pair stays apart" browser gate are skipped. With
    no couple the browser gate does not skip: it **reports a false defect**,
    "probe pair: diastolic reached the systolic :: undefined/undefined".
17. **A findings group whose name starts with "Presentation"**: `tests/pockets.test.ts:1133`
    filters on `/^presentation/i`. Cardiorenal's groups are Exam, Vitals, Labs, Treatment,
    History, so its complaint sweep is silently skipped today. "Presenting complaint" would not
    match either.
18. A `prevalence` table and a map `open` weight, or the prevalence and open-cell gates are
    empty.
19. `damage` beds, `figures`, `standards`, `divergences`, each gating its own checks.
20. A `STATES` entry in `scripts/verify-surfaces.mjs`, or the pocket is never rendered by the
    main browser sweep.
21. A `PULL_READS` entry, if it has a mosaic (this one fails loudly, which is right).
22. Something tagged `U`, or the Present-mode U gate reports that it cannot see.

### Two findings the question did not ask for, and both bear on the durable path

- **The schema advertises a map kind the UI cannot draw.** `PocketMap` is a discriminated union
  of `GridMap` and `FieldMap`; `core/profile.ts` computes a field map (lines 307, 394, 512);
  `ui/App.tsx:278` does `isGrid(pocket.map) ? pocket.map : null` and then line 528 reads
  `grid!.cols`, with `grid={baseGrid!}` and `grid: GridMap` at 1345 and 1491. Measured: a probe
  pocket with a legal field map loads, typechecks, builds, passes every browser gate, and
  renders **"RAMANI stopped, TypeError: Cannot read properties of null (reading 'cols')"**. No
  gate says so. Shock, tier 1 in the README and the natural field-map pocket, is the next one
  due.
- **A pocket that fails to load takes the whole app down, not its own tab.** `POCKETS` is built
  eagerly at module evaluation, so one bad pocket blanked the page for hypertension too: the
  error boundary never saw it. Measured with a missing `cutoffs` tag.

## 3. Which gates pass vacuously for a third pocket?

Measured by assertion count, not by reading. Of the **68 tests that name the third pocket, 23
executed zero assertions** (34 percent), against 3 of 88 for hypertension and 4 of 71 for
cardiorenal.

### 3a. Four that stay vacuous however complete the pocket becomes

These are the ones whose subject is declared by hypertension alone, so cardiorenal scores zero
on them too. Counted as tests with hypertension assertions above zero and both other pockets at
zero.

| Gate | HTN | CR | probe |
|---|---|---|---|
| `the prevalence table > every row can be reached by a patient the engine can be set to` | 49 | 0 | 0 |
| `the prevalence table > Present mode takes an unverified row away` | 2 | 0 | 0 |
| `a presenting complaint that speaks at one pressure speaks at every pressure` | 1 | 0 | 0 |
| `Present mode > every end-organ bed can still be raised` | 4 | 0 | 0 |

### 3b. Three more that are not generated at all, so they report nothing

`tests/damage.test.ts` filters `POCKETS.filter((p) => (p.damage ?? []).length > 0)`, which drops
two tests; `every occupied cell has a mechanism on the mosaic` is not generated without a
mosaic. Silence is better than a false ok and worse than a statement.

### 3c. Nineteen that go green through the whole build-up

Zero assertions for a pocket that has not yet declared the optional content, with nothing said:
`declares both halves of every couple`, `gives every number finding a range and a step`, `sits
every rule at a station`, `combines its topics into one patient`, all seven of `the talks`, both
`Test Me` sweeps, two `mosaic couplings`, `a printed value carries its unit`, `a number that
starts not measured holds no value at rest`, `the mosaic agrees with the map about every reach`.
These bite once the content lands, which is why they are a different and smaller risk: the
danger is that they read as coverage during the months when they are covering nothing.

### 3d. The browser gate

- The main sweep (`for (const state of STATES)`, line 476) carries the checks CLAUDE.md says all
  shipped and were found by looking: overlap, clipping, unsanctioned breaks, horizontal
  overflow, bar inflation, stage fill, widows, painted size. A third pocket gets **0 of its 132
  readings**, because all 22 states are hand written and 18 name existing content. Measured:
  hypertension 12 named ok lines plus the default and run states, cardiorenal 41 lines of which
  30 are `STATES` sweeps, probe 4 lines.
- Of the per-pocket browser gates, the probe produced 4 ok lines, 3 of them statements
  (`declares no figure`, `declares no number that starts not measured`, `0 topics`), and **4
  gates emitted nothing at all**: the three mosaic gates (silent `continue` at 1496, 1570,
  1630 and 1632) and the stage run walk.
- One already does the right thing and is the model for the rule below:
  `FAIL probe Present mode: the pocket declares nothing tagged U, so this gate cannot see
  whether Present mode strips it`.

**Headline count: 23 unit gates report ok while checking nothing on the day a third pocket is
imported, 4 of which stay that way for good; 3 more are not generated; 4 browser gates say
nothing; and the main browser sweep never renders it.**

## 4. The durable rule, as a sentence for CLAUDE.md

Draft, pending the owner's line edit:

> A gate that cannot check a pocket says so by name with the reason, and never passes in
> silence: the thing it checks is read from the registry, and where a pocket declares none of it
> the gate reports that pocket and the field it lacks, as the figure gate reports "declares no
> figure" and the Present-mode gate reports that it cannot see what it was built to see. A
> declared exception is a line in a table beside the gate with a written reason and a check that
> the exception is still true, and silence is not a declaration: a green suite that proves
> nothing teaches whoever reads it that the pocket was checked.

A second sentence, if the owner wants the harder half:

> A gate that reads a pocket's content states what it read, counted, so that nothing checked
> zero of anything without saying zero.

## Note on the working tree

Measurements were taken between 08:09 and 08:29 on 19 Dec 2026. `core/schema.ts`, `ui/App.tsx`
and `ui/Figure.tsx` were modified by another session at 08:22, in the middle of this work; every
line number cited above was re-checked against the file as it stands at 08:29 and still holds. A
parallel session also overwrote `/tmp/probe`, which is why the probe copy lives at
`/tmp/durable-seat-18dec`. Nothing in the repository was changed by this seat.

## What must change before a third pocket lands, hardest first

1. **Decide whether the UI draws a field map.** The schema, the loader and the profile all
   support one; the interface crashes on it and no gate notices. Either implement the field map,
   or remove `FieldMap` from `PocketMap` so the schema stops advertising it, or gate it with a
   load-time refusal that names the reason. Until then any pocket authored from the schema alone
   can reach the room broken.
2. **Make the main browser sweep read the registry.** `STATES` is hand written and 18 of 22
   entries name existing content, so the gate that catches every defect CLAUDE.md says shipped
   renders a third pocket zero times while reporting 132 ok lines. Derive each pocket's states
   from its own first preset, its first pair of topics, its first run and its last stop, and fail
   a pocket that cannot produce them.
3. **Turn every silent skip into a named statement.** 23 unit tests and 4 browser gates, listed
   in section 3. The mechanical form already exists in this repo twice: `ok(id + " declares no
   figure")` and the Present-mode U failure. Four of them (3a) will stay vacuous for good and
   need the pocket named in an exception table with the reason, in the shape of `UNDRIVEN` and
   `SILENT_BELOW`.
4. **Fix the three gates that misbehave rather than skip.** `tests/pockets.test.ts:1319` throws a
   `TypeError` on a pocket with no reach; the couple gate in `verify-surfaces.mjs` reports
   "diastolic reached the systolic :: undefined/undefined" for a pocket with no couple; the cell
   slide gate fails for citations that exist but are not in the compiled index. A false defect is
   as bad as a false ok, because it teaches re-running until green.
5. **Write down the practice-mandatory fields.** Items 7 to 22 of section 2 belong in
   `README.md` section 3 ("A pocket ships only when it has"), which today lists content and not
   structure. The sharpest ones are the ones no author would guess: a findings group whose name
   starts with "Presentation", sections and runs totalling exactly 50 minutes, every row gated, a
   mosaic with wired causes, at least one reach, and break-table entries in `core/breaks.ts`.
6. **Decide what the schema should make required.** `mosaic`, `journey`, `sections`, `runs`,
   `topics` and `couples` are optional in `core/schema.ts` and mandatory in the gates. Either the
   schema requires them, with the refusal naming the gate that needs them, or the gates stop
   requiring them. The present arrangement is the trap: a pocket that parses and loads is not a
   pocket that can be taught from.
7. **Take the four hypertension literals out of `ui/` and `core/`.** The card-prefix strip at
   `App.tsx:1524`, the standards fallback `"us"` at `App.tsx:374`, and the timeline's
   `aria-label` and `SYSTOLIC THRESHOLD TO TREAT` heading with its 180-over-60 scale. The
   timeline needs the pocket to name its own threshold measure, or to say it has none.
8. **Guard the eager registry.** One unloadable pocket blanks the app for every pocket. Load
   each pocket behind its own boundary, or fail the build rather than the room.
9. **Reconsider `core/breaks.ts`.** It is the one place in `core/` that names diseases, by a
   ruling that is sound, and it is also a file every new pocket must edit. If it stays in core,
   `README.md` should say that a new pocket edits core, so "one import and one line" stops being
   printed next to a rule it contradicts.
10. **Correct the two sentences themselves.** `ui/pockets.ts:8` says adding the next pocket is
    one import and one line; `scripts/verify-surfaces.mjs:15` says nothing there names a pocket.
    Both are false today, and a comment that promises what the code does not do is the same
    defect as a gate that passes while checking nothing.
