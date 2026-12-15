# Working rules for RAMANI

Owner: Job Mogire, MD, FACP, FACC. Read README.md for the architecture before changing anything.

## Clinical content
- Every number traces to a card in `evidence/`, tagged [V], [S] or [U]. [U] never appears in Present mode.
- Every profile rule carries a grade: E (evidence), P (physiological inference), C (contested), and a one-sentence `because`.
- Composite teaching patients only. No real patient data, ever.
- Clinical content stays review-pending until the owner attests it. Never mark it attested.
- RAMANI teaches reasoning. It never presents itself as a validated calculator or issues patient-specific orders.
- The 30-cell hypertension matrix is the owner's teaching framework, not a guideline classification. Apply the fixes in `evidence/hypertension/07-matrix-audit/` before any cell is shown.

## Writing
- No em dashes or en dashes anywhere: code comments, content, scripts.
- Clinical text is neutral and precise. Spoken scripts are written for the ear: full flowing sentences, contractions, plain words, no melodrama.
- Paraphrase sources. At most one quote per source, under 15 words.
- Figures: redraw rather than copy, and caption every redraw "Adapted from" with the full citation, never "original". Page's 1949 mosaic is shown in its published form alongside the adaptation, with its citation, because the history is the teaching point (owner ruling, 14 Dec 2026).

## Design
- RAMANI has a design system of its own and is not bound to the House of Mastery palette (owner ruling, 14 Dec 2026). House surfaces stay navy and white; this product has colour freedom.
- Colour is the encoding, not the decoration: one hue per axis of the shared physiological state space, so the forces in play read before the words do. Two cells sharing a hue because they share axes is the encoding working, not a collision, and it has been reported as one more than once. The property that matters is that a hue never stands for two different sets of forces, and `tests/legibility.test.ts` holds it. `npm run colour` measures the rest: how much chroma survives mixing, and how far apart the hues sit in luma, which is what a 4:2:0 encoder keeps when it throws chroma away.
- A dark instrument ground, so the hues read as light and the room can be dark.
- Legibility is the hard constraint, and it is tested, not eyeballed: `tests/legibility.test.ts` is the gate and it fails the build. Body text stays above 7 to 1 on every node fill at every weight, secondary text and labels above 4.5 to 1, and every value is measured against the same arithmetic the components paint with, at five points across the weight range rather than only at the endpoints. Never Calibri.
- Weight is carried by the rail and the ghosted figure, so text colour never changes. The ghosted figure is held to the secondary floor against every fill a node can hold: a weight carrier nobody can see is not carrying weight, and a faint numeral is the first thing a video encoder discards. The ghost states the share, so the node never prints the same number twice. It is laid out by the meta row, never floated over the node: positioned absolutely it was free to land on whatever else sat at the foot of the cell, and moving it clear of the name put it onto the badge instead. Overlap is prevented by the layout, not by a chosen offset, and no text in a node may overlap any other text in it.
- Overlap is tested at states where things actually meet. A clean reading taken where almost nothing is on screen says nothing: the badge collision survived a sweep of four surfaces because the state swept had one ghost in the whole matrix. Every sweep runs the combinations that put the most ink in one box.
- Where a long word may break is decided in `core/breaks.ts` and nowhere else. `hyphens` is `manual`, never `auto`: `auto` does not mean "break only when a word cannot fit", it lets the line breaker hyphenate whenever that evens the rag, from a general English dictionary that does not know medical words, which is where "dias-tolic" came from. A soft hyphen is an invitation as much as a permission, so a word is marked only when it has been measured and will not fit its box, in the font the component paints with and in layout pixels, because the stage scales its geometry and a bounding rect there reports painted pixels. Break points are morpheme first, they strand no orphan at either end, and because they are medical words the table is review-pending until the owner attests it. `tests/breaks.test.ts` is the gate: a long name word with no break points fails the build.
- Neutral ramp values are measured, not chosen: the lowest step still carries meaning on the darkest fill, and each step is far enough from the next to be a step.
- Tokens live in one file so Enkoro can inherit with its own tokens.
- The stage fills its canvas. A graphic that stops two thirds down leaves a dead band a recording will show, and `height: 100%` only resolves if every box above it in the chain has a height of its own.
- A weight carrier keeps its own height. An inline box ignores height, so a bar whose span is inline hands its fill's percentage to whichever ancestor does have one, which looks right until a layout stretches and then inflates into a blob.
- `scripts/verify-surfaces.mjs` is the browser gate, run with `npm run verify`. Everything in it is a defect that shipped and was found by looking: unsanctioned word breaks, text landing on text, bars inflating, the stage half filled, a link opening the wrong pocket. None of it can be checked in jsdom, because each one asks what the browser actually laid out.
- A phone is a real target, not a courtesy breakpoint: the owner rehearses on one. Three columns stack to one below 760px, the reading rail drops under the map below 1180px, and every view must show zero horizontal page overflow at 390, 820 and 1440 wide.
- A wide graphic keeps its geometry and scrolls inside its own container. It never shrinks its text to fit, and it never drags the column around it sideways.
- The stage (`?stage=1`) is the surface the room, the projector and the camera see: fixed 1600x900 design geometry scaled to any canvas, never scrolling, never clipped. The spoken line is never on it. Verified at 1920x1080 and 1280x720 for an OBS browser source.
- The teacher's window and the stage talk over BroadcastChannel, so a second screen or an OBS source follows the talk without a server. Effect dependencies there are primitives, never a fresh object, or the stage re-renders continuously.
- A clicked element raises a hovering slide, not a modal: the ground dims, the slide rises from just below, there is no chrome and no close button in a corner. Escape or a click anywhere dismisses it.
- Live slides reveal one line per click; one kind of line per slide; heavy, legible text; no short word stranded on its own line. The click that raises a slide reveals its first line, and the click after the last line dismisses it, so the whole thing is driven by one repeated gesture with nothing to aim at. The progress pips are a reading and not a control, and they leave once everything is out, so the last frame on camera carries no chrome. The stage follows the reveal over the same channel as the stop, and the reset belongs to the gesture rather than to an effect on the raised id: an effect would fire on a raise arriving from the channel and wipe the count that arrived with it.
- Motion is smooth and restrained.

## Engineering
- Absorb changes into existing files; avoid new docs when one already covers the ground.
- Pockets are data, validated by schema; the core knows no disease. `ui/pockets.ts` is the only file in the engine that names one, and adding the next pocket is one import and one line there.
- A gate that names one pocket is a gate with a hole in it. Anything checked across content checks every pocket in the registry, because the next pocket is where the defect will be.
- Switching pocket resets everything. A node, topic, run or history id belongs to one pocket and means nothing in another, so nothing carries across.
- Present mode must run fully offline as a single HTML file.
- Never bypass hooks or quality gates; report the failure point instead.
- Checkpoint with the owner before deleting, deploying, merging to main or publishing.
