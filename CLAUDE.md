# Working rules for RAMANI

Owner: Job Mogire, MD, FACP, FACC. Read README.md for the architecture before changing anything.

## Clinical content
- Every number traces to a card in `evidence/`, tagged [V], [S] or [U]. [U] never appears in Present mode.
- Every profile rule carries a grade: E (evidence), P (physiological inference), C (contested), and a one-sentence `because`.
- Composite teaching patients only. No real patient data, ever.
- Two numbers that must stay apart are a `couple` in the pocket, enforced by the engine and not by the control. The gap is the measurement increment, which is what makes them two readings rather than one, and never a physiological floor: no minimum pulse pressure in humans has been published, and a floor in mmHg would encode the wrong physiology, since 25 mmHg is 12 percent of a systolic of 200 and 29 percent of a systolic of 85, which are opposite patients. There is deliberately no upper bound, because the widest pulse pressures belong to the patients the engine exists to teach. Not capping means naming: the engine reads the proportion out loud, against the one threshold that carries a sensitivity and a specificity (Stevenson and Perloff 1989, proportional pulse pressure below 25 percent, 91 and 83 percent for a cardiac index under 2.2). The slider the hand is on holds still and its partner gives way, or the control fights the hand. An impossible pair is not merely an ugly number: at 60 over 120 the engine put 39 percent on cardiogenic shock, the same profile it gives a real narrow pulse at 85 over 72.
- Clinical content stays review-pending until the owner attests it. Never mark it attested.
- End-organ damage is damage, never a cause. It is a consequence of the exposure, so it is scored outside the distribution and never moves the patient across the map: recording a damaged kidney must not pull anyone toward the renal column. A rule reaches it through a `damage` shift and the right rail gives it its own heading, well away from the causes. The engine had to be able to say this before the content could: hypertensive heart disease could only be reached through an abnormal LV geometry, so the engine argued against the owner's own teaching that hypertensive heart disease is often not hypertrophy. A normal geometry with reduced strain or a grade 2 filling pattern now reaches the heart, held by `tests/damage.test.ts`.
- A bed nothing can raise is the same defect as an alert nothing can fire. A large-vessel bed was declared and dropped in one session because the inputs that reach it have no card. Inventing a threshold to fill a bed is the thing this project exists to avoid.
- Present mode drops a can't-miss item whose detecting rule it has stripped, and any tagged U. It did not, and two of cardiorenal's three printed to the lecture surface undetectable: cardiogenic shock and hyperkalemia. An alert that cannot fire is worse than no alert, because a teacher reads it as cover.
- A contested threshold is taught as a state, never as a number. Global longitudinal strain is vendor-dependent and no primary cohort in this base shows it falling before mass does, so it is three states and no cut-off reaches a slide.
- RAMANI teaches reasoning. It never presents itself as a validated calculator or issues patient-specific orders.
- A number corrected in a card is corrected everywhere it was quoted. The pooled renal denervation
  estimate had its inverted confidence interval fixed in the card and kept it in the algorithm file
  that quotes the card, which is the file a lecture is built from. An interval written with positive
  bounds under a negative point estimate states a rise where the trial showed a fall, and
  `tests/evidence-numbers.test.ts` reads every card for it: on its first run it found a second,
  in SPARK-PA, which had been in the base since the card was written.
- Weight says how likely, and it is a different question from whether the patient can have the
  entity at all. Ranking preeclampsia last for a man still offers it, and the can't-miss list did
  exactly that, because it is written per topic and was read per topic with no input able to
  withdraw it. Cells, overlays and can't-miss items carry `impossibleWhen`, the engine removes
  rather than down-ranks, and `profile.ruledOut` names what went, because a list that quietly
  shortens itself teaches nothing. Impossibility rests on a recorded fact and never on a proxy:
  male sex excludes and a recorded postmenopausal state excludes, age does not, because women
  conceive at every age the slider reaches. `tests/impossible.test.ts` is the gate.
- The most recently published guidance that actually addresses the question wins, every time
  (owner ruling, 15 Dec 2026). Newest that addresses it, not newest overall: AHA/ACC 2025 sets the
  out-of-office thresholds because its Table 7 answers them, while ESC 2024 still defines nocturnal
  hypertension because the 2025 document does not. The guidance that loses is recorded as a
  divergence and never left in a rule. This has already been live: the home and 24-hour rules sat on
  ESC values behind a note saying the US table could not be opened, months after it was opened and
  carded, so the engine called an office of 132 with a home mean of 134 white coat and reassured a
  patient with sustained hypertension.
- An alert may quote no figure that is not in a card. One reaching the lecture surface claimed night
  systolic carried 591 percent of clinic systolic's information, which is in no card here and is not
  a quantity that can exist.
- The owner rules only on what is truly indeterminate (15 Dec 2026). Where the cards, the guidelines
  and these rules settle a question, decide it and say what was decided; escalate a genuine tie.
- The 30-cell hypertension matrix is the owner's teaching framework, not a guideline classification. Apply the fixes in `evidence/hypertension/07-matrix-audit/` before any cell is shown.

## Writing
- No em dashes or en dashes anywhere: code comments, content, scripts.
- Clinical text is written for cardiologists, at their reading level, not the public's (owner ruling, 15 Dec 2026). A finding label names the thing and stops: "Nocturnal dipping", not "Dipping pattern (night fall as a share of day)". Use the terms a cardiologist uses, abbreviations included, and keep a parenthesis only where it carries precision the reader needs (assay, units, which pressure), never where it explains a term they already own. The House of Mastery grade 5 ceiling applies to House copy and must never leak in here. Enkoro-style teaching for fellows sits between the registers: a bedside teacher talking to a colleague, accurate and decision-useful, never simplified.
- Clinical text is neutral and precise. Spoken scripts are written for the ear: full flowing sentences, contractions, plain words, no melodrama.
- Paraphrase sources. At most one quote per source, under 15 words.
- Figures: redraw rather than copy, and caption every redraw "Adapted from" with the full citation, never "original". Page's 1949 mosaic is shown in its published form alongside the adaptation, with its citation, because the history is the teaching point (owner ruling, 14 Dec 2026).

## Design
- RAMANI has a design system of its own and is not bound to the House of Mastery palette (owner ruling, 14 Dec 2026). House surfaces stay navy and white; this product has colour freedom.
- Colour is the encoding, not the decoration: one hue per axis of the shared physiological state space, so the forces in play read before the words do. Two cells sharing a hue because they share axes is the encoding working, not a collision, and it has been reported as one more than once. The property that matters is that a hue never stands for two different sets of forces, and `tests/legibility.test.ts` holds it. `npm run colour` measures the rest: how much chroma survives mixing, and how far apart the hues sit in luma, which is what a 4:2:0 encoder keeps when it throws chroma away.
- A dark instrument ground, so the hues read as light and the room can be dark.
- Legibility is the hard constraint, and it is tested, not eyeballed: `tests/legibility.test.ts` is the gate and it fails the build. Body text stays above 7 to 1 on every node fill at every weight, secondary text and labels above 4.5 to 1, and every value is measured against the same arithmetic the components paint with, at five points across the weight range rather than only at the endpoints. Never Calibri.
- Weight is carried by the rail and the ghosted figure, so text colour never changes. The ghosted figure is held to the secondary floor against every fill a node can hold: a weight carrier nobody can see is not carrying weight, and a faint numeral is the first thing a video encoder discards. The ghost states the share, so the node never prints the same number twice. It is laid out by the meta row, never floated over the node: positioned absolutely it was free to land on whatever else sat at the foot of the cell, and moving it clear of the name put it onto the badge instead. Overlap is prevented by the layout, not by a chosen offset, and no text in a node may overlap any other text in it.
- Overlap is every text in a node against every other text in it, not one chosen element against its neighbours. The probe used to start from the ghosted figure, so the cell name running over the Secondary badge was invisible to it and shipped in eight states at three widths. The fix was layout, not an offset: the meta row is in flow and a flow item cannot overlap its siblings.
- Overlap is tested at states where things actually meet. A clean reading taken where almost nothing is on screen says nothing: the badge collision survived a sweep of four surfaces because the state swept had one ghost in the whole matrix. Every sweep runs the combinations that put the most ink in one box.
- Where a long word may break is decided in `core/breaks.ts` and nowhere else. `hyphens` is `manual`, never `auto`: `auto` does not mean "break only when a word cannot fit", it lets the line breaker hyphenate whenever that evens the rag, from a general English dictionary that does not know medical words, which is where "dias-tolic" came from. A soft hyphen is an invitation as much as a permission, so a word is marked only when it has been measured and will not fit its box, in the font the component paints with and in layout pixels, because the stage scales its geometry and a bounding rect there reports painted pixels. Break points are morpheme first, they strand no orphan at either end, and because they are medical words the table is review-pending until the owner attests it. `tests/breaks.test.ts` is the gate: a long name word with no break points fails the build.
- A ground is a theme, and weight, font smoothing and `color-scheme` belong to it. Dark strokes on a light ground look optically thinner, and `-webkit-font-smoothing: antialiased` thins them further, which was most of why paper read as flimsy. The weight floor is measured by rendering the same string on each ground and comparing the block's mean CIE L* against its own ground, not borrowed: paper comes out 14 percent lighter at body weight, which is about 490 and not the 450 that Enkoro uses. A weight that cannot paint is a lie: the static Inter ladder carried 400, 600 and 700, so a floor of 450 rendered byte-identical to 400 and the fix was decoration with a green suite. `tests/fonts.test.ts` reads `THEME_WEIGHT` as well as the stylesheet, because the number moved and the gate did not.
- A gate that measures one theme has the same hole as one that names one pocket. Both grounds shipped failing the legibility floor, with quiet at 6.22 against 7 and the ghosted figure failing on both pockets in both new grounds, and the suite stayed green because the gate read whichever palette happened to be loaded.
- The palette changes during render, never in an effect. `mix()` and `ghost()` read it while the tree is being built, and an effect runs after paint, so switching ground left the cells painted for the previous one until an unrelated re-render: dark cells carrying light numerals on a white page, corrected by nudging a slider.
- The ghost solves its lift against the fill it sits on, and the axis hues reach a light ground through `axisMark`, which scales every channel equally and so moves lightness without moving the hue angle. The hues themselves never change between grounds, because colour is the encoding. Undarkened they sat between 1.89 and 3.41 against paper, so half of them were invisible as marks. A mark is not text, so it is held to 3:1 and not 4.5:1.
- Containment is a different question from overlap, and both are asked. The overlap probe compares intersections and a clipped element intersects nothing, so a share of 24 percent ran 29px past its cell under `overflow: hidden` and printed as "24". That is the third outing for one defect, after the figure landing on the name and then on the badge, and the first two were each fixed by choosing an offset. The meta row wraps now, so the layout refuses the shared line at any width.
- A control must not lie about where it is. The ground toggle marked DARK as pressed whenever the theme was not paper, which was true at a default it could not reach.
- Neutral ramp values are measured, not chosen: the lowest step still carries meaning on the darkest fill, and each step is far enough from the next to be a step.
- Tokens live in one file so Enkoro can inherit with its own tokens.
- Painted size is what the camera sees, and it is not the declared size. The stage paints 1600x900 design geometry through a transform, and an SVG scales its own user units on top of that: at the tightest stop on a 1280x720 source the two together came to 0.588, so a badge declared at 0.6rem arrived at 7.6 painted pixels and five timeline classes arrived between 5.9 and 7.8. The floor is 9 painted pixels, 10 for uppercase, and the sizes that satisfy it are derived from the measured ratio rather than chosen. The surface gate walks every stop of every run on that canvas and reads the real scale from the stage transform and from getScreenCTM, instead of assuming one.
- A viewport unit is the wrong unit on the stage. `vh` keeps referring to the real viewport while the stage content is in scaled design units, so `max-height: 76vh` on the mosaic resolved to 547 design pixels and painted as 438 against a 554px body: the drawing stopped 116 painted pixels short and left exactly the dead band the rule below forbids. On the stage the body sets the height and a viewport cap has to get out of the way.
- The stage fills its canvas. A graphic that stops two thirds down leaves a dead band a recording will show, and `height: 100%` only resolves if every box above it in the chain has a height of its own.
- A weight carrier keeps its own height. An inline box ignores height, so a bar whose span is inline hands its fill's percentage to whichever ancestor does have one, which looks right until a layout stretches and then inflates into a blob.
- A surface that does not scroll is bounded by its layout, never by hoping the writing stays short.
  The raised cell slide was already capped at five reasons and still cut a sentence in half once a
  cardiorenal cell had four long ones, because a count is not a budget. It now takes reasons
  strongest first until a character budget is spent and counts what is left, since a learner who
  cannot see that there is more reads the list as complete.
- An agent that cannot run a gate will ship what that gate catches. The cardiorenal work was
  partitioned away from `core/` and from `npm run build`, so it could not rebuild the citation
  index its own new cards needed and could not see that its longer reasoning clipped the slide.
  Whoever holds the gates runs them before the work lands.
- `scripts/verify-surfaces.mjs` is the browser gate, run with `npm run verify`. Everything in it is a defect that shipped and was found by looking: unsanctioned word breaks, text landing on text, bars inflating, the stage half filled, a link opening the wrong pocket. None of it can be checked in jsdom, because each one asks what the browser actually laid out.
- A phone is a real target, not a courtesy breakpoint: the owner rehearses on one. Three columns stack to one below 760px, the reading rail drops under the map below 1180px, and every view must show zero horizontal page overflow at 390, 820 and 1440 wide.
- A wide graphic keeps its geometry and scrolls inside its own container. It never shrinks its text to fit, and it never drags the column around it sideways, and the scroll belongs to the drawing and not to the panel that holds it. A `min-width` on a drawing sets the width of every box that shares a grid with it: while the timeline svg and the four summary cards above it sat in one scrolling panel, the cards were stretched to 864px inside a 700px column and the fourth was cut through the middle of a word at rest. The surface gate checks it, that nothing beside a scroller is wider than the column they stand in.
- The stage (`?stage=1`) is the surface the room, the projector and the camera see: fixed 1600x900 design geometry scaled to any canvas, never scrolling, never clipped. The spoken line is never on it. Verified at 1920x1080 and 1280x720 for an OBS browser source.
- The teacher's window and the stage talk over BroadcastChannel, so a second screen or an OBS source follows the talk without a server. Effect dependencies there are primitives, never a fresh object, or the stage re-renders continuously.
- A hook's dependency list names everything the hook reads. Three defects here have been that one mistake wearing different clothes: a fresh object literal made the stage a render loop, an effect on the raised id wiped the reveal count that arrived with it, and a findings list memoised on an empty list meant that once the switcher shipped, the cardiorenal pocket drew hypertension's sliders, a systolic labelled office standardized running to 260 in twos over a map that declares 60 to 200 in fives. The linter for this is `react-hooks/exhaustive-deps`, and it cannot run here: typescript-eslint does not support this project's TypeScript 7, and downgrading TypeScript to satisfy a linter is the wrong trade. So the surface gate checks the consequence instead, that every control on screen belongs to the pocket on screen, with its own range and step.
- A switcher carries short names (`short` on the pocket), never titles. A chip holding a sentence wraps under the wordmark, and the full title is said once, on its own line.
- A clicked element raises a hovering slide, not a modal: the ground dims, the slide rises from just below, there is no chrome and no close button in a corner. Escape or a click anywhere dismisses it.
- Live slides reveal one line per click; one kind of line per slide; heavy, legible text; no short word stranded on its own line. The click that raises a slide reveals its first line, and the click after the last line dismisses it, so the whole thing is driven by one repeated gesture with nothing to aim at. The progress pips are a reading and not a control, and they leave once everything is out, so the last frame on camera carries no chrome. The stage follows the reveal over the same channel as the stop, and the reset belongs to the gesture rather than to an effect on the raised id: an effect would fire on a raise arriving from the channel and wipe the count that arrived with it.
- Motion is smooth and restrained.

## Engineering
- Every piece of state in App is reset when the pocket switches, or named in the gate's exceptions list with the reason it survives. The list of setters grows every time state is added, and that is exactly how this defect kept coming back: `tests/pockets.test.ts` reads the source and fails on any setter the reset does not call. It caught the raised cell slide within minutes of it being written.
- A gate's threshold sits where its own claim bites, not just above the last measurement. The
  stage-at-rest check failed when DOM mutations passed 200 against a measured baseline of about
  165, a margin of a fifth, so it failed roughly one run in five with nothing changed, while its
  own comment said a render loop produces thousands. A flaky gate is worse than no gate, because
  it teaches whoever runs it to re-run until green, and that is what I did before I read it: I
  committed on a red gate and then re-ran until it passed. Every failure now writes a screenshot
  and a line to artifacts/, because a failure nobody can reproduce is a failure nobody can fix.
- The gate waits for document.fonts.ready before it measures. Inter Variable and Source Serif 4
  swap in asynchronously and carry different metrics from the fallback, so overlap, clipping,
  painted size and word breaks sampled before the swap describe a page the room never sees. Same
  lesson as measuring mid-animation, one layer earlier.
- A measurement taken while something is still animating is not a measurement. The browser gate samples only once two consecutive frames give identical geometry, because fixed waits were reading widths that never settle and reporting them as defects.
- Absorb changes into existing files; avoid new docs when one already covers the ground.
- Pockets are data, validated by schema; the core knows no disease. `ui/pockets.ts` is the only file in the engine that names one, and adding the next pocket is one import and one line there.
- A gate that names one pocket is a gate with a hole in it. Anything checked across content checks every pocket in the registry, because the next pocket is where the defect will be.
- A stop carries a values patch that layers onto the patient on screen, and never replaces them. Without it the engine could show conditions accumulating and could not show a dial moving, so the one thing it can do that no slide can could not be driven from a run.
- Switching pocket resets everything. A node, topic, run or history id belongs to one pocket and means nothing in another, so nothing carries across. Where it can be derived against the current pocket instead of reset, derive it: a reset list grows every time state is added and the two it forgot, the pulled mosaic factors and the raised station, took the engine to the error boundary on a stale id.
- Present mode must run fully offline as a single HTML file.
- Never bypass hooks or quality gates; report the failure point instead.
- Checkpoint with the owner before deleting, deploying, merging to main or publishing.
