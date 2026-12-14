# HTN Mastery Evidence Base: Shared Brief for All Research Agents

Owner: Dr. Job Mogire, MD, FACP, FACC (cardiologist, fellowship faculty).
Purpose: evidence base for two cardiology fellows core lectures (1. Hypertension, 2. Secondary Hypertension) and for the owner's own mastery of hypertension as the foundation of cardiovascular evaluation, treatment, monitoring and inference: renal handling, electrolytes, hormones, tubules and fluids, airflow (sleep apnea), vessels.
Today's date: 14 December 2026. Guideline anchors: 2025 AHA/ACC High BP guideline, 2024 ESC, 2023 ESH, 2025 Endocrine Society primary aldosteronism guideline, KDIGO 2021 BP in CKD.

## Non-negotiable evidence rules
1. Every number (N, effect size, HR, CI, p, NNT, thresholds, dates) must come from the primary paper or the guideline itself, read via PubMed tools (load with ToolSearch "+PubMed"), WebFetch of the journal/PMC page, or WebSearch. Never from memory alone.
2. Tag every number: [V] verified against primary source (give PMID or DOI), [S] from a secondary source only (name it), [U] unverified, needs checking. Never present [U] as fact.
3. If two sources disagree, record both and say which you trust and why.
4. Copyright: paraphrase everything. At most one quote per source, under 15 words. Never paste abstracts or reproduce published figures. Illustrations are described as original specs to be drawn later.
5. Separate clearly: verified fact, inference, guideline opinion, and the owner's own framework (the 30-cell Hypertension Precision Matrix is his teaching scaffold, not a guideline classification).
6. No em dashes in any file. Plain, precise clinical English.

## Study card template (one markdown file per study, named `<year>-<ACRONYM>.md`)

```
# <ACRONYM>: <full title>
Citation: <authors et al.>, <journal> <year>;<vol>:<pages>. PMID: ... DOI: ...
Era / place in the timeline: <one line>

## The question
<one or two sentences: what was unknown and why it mattered then>

## Design
Type, randomization, blinding, sites/countries, years enrolled, follow-up (median), sponsor.

## Population
N randomized. Key baseline (age, % women, race/ethnicity, baseline BP, comorbidity).
Inclusion: bullets
Exclusion: bullets (note who was left out, e.g. diabetes in SPRINT, stroke, age > X)

## Intervention vs comparator
Arms, drugs/doses/protocol, BP achieved in each arm (separation).

## Endpoints
Primary: definition. Key secondary. Safety.

## Results
Primary result with HR (95% CI), absolute rates, ARR, NNT over follow-up. Key secondaries. Harms with numbers. Each number tagged [V]/[S]/[U].

## Considerations and limitations
Measurement method (e.g. unattended AOBP), stopping early, generalizability, who it does not apply to, controversies, later reanalyses.

## What it changed
Guideline or practice impact, with the guideline and year.

## Teaching
- Board pearl (one line)
- The common misconception it corrects
- Matrix cell(s) it informs (row x column) or "none / general"

## Illustration spec
Describe 1 or 2 original figures to draw: e.g. trial schema (population -> randomization -> arms -> endpoint), event-rate bar or schematic cumulative-incidence curve with the real numbers, achieved-BP separation plot. Give exact labels and numbers. Navy on white, grey for secondary, emphasis by line weight.

## Sources
PMID/DOI/URLs actually opened.
```

## Topic and guideline notes (non-trial files)
Use the same discipline: headed sections, every number tagged, sources listed, a "Teaching" section with pearls and misconceptions, and an "Illustration spec" section.

## Deliverable from each agent
- One file per study/topic in your assigned folder under /home/claude/htn-mastery/
- A `00-INDEX.md` in your folder: list of files, one-line takeaway each, and a "Gaps and unverified items" section listing every [U] item.
- Final report back (under 300 words): files written, the 5 most important findings, anything that contradicts the owner's existing deck or common teaching, open items.
