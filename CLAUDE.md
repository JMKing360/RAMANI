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
- Navy and white lead; grey for secondary; emphasis by line weight. No gold, no brown. Never Calibri.
- Tokens live in one file so Enkoro can inherit with its own tokens.
- Live slides reveal one line per click; one kind of line per slide; heavy, legible text; no short word stranded on its own line.
- Motion is smooth and restrained.

## Engineering
- Absorb changes into existing files; avoid new docs when one already covers the ground.
- Pockets are data, validated by schema; the core knows no disease.
- Present mode must run fully offline as a single HTML file.
- Never bypass hooks or quality gates; report the failure point instead.
- Checkpoint with the owner before deleting, deploying, merging to main or publishing.
