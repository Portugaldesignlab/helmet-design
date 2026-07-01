---
name: 01-research-intake
description: Stage 1 of the Consulting Intelligence System. Use when raw research (PDF, Word, Markdown, CSV, Excel, JSON, SQL, interviews, surveys, academic papers, government reports, news, books, transcripts) needs to be converted into a structured evidence database before any writing or analysis happens.
---

# Research Intake

One responsibility: extract every piece of structured knowledge from raw research into `work/evidence.md`. **Never summarize immediately.** Summarizing at intake destroys evidence; extraction preserves it.

## Input

Research may arrive as: PDF, Word, Markdown, CSV, Excel, JSON, SQL, interviews, survey results, academic papers, government reports, news, books, transcripts. Read every source in full before extracting (for large files, process in passes but cover 100% of the material).

## Step 1 — Extract knowledge atoms

Identify and store each of these **separately**, one row per atom:

Facts · Numbers · Claims · Evidence · Sources · Quotes · Regions · Industries · Technologies · Dates · Companies · Researchers · Frameworks · Predictions · Contradictions

Rules:
- One atom = one row with a stable ID (`E001`, `E002`, …). Never merge two facts.
- Distinguish **fact** (verifiable) from **claim** (asserted) from **prediction** (forecast). Mislabeling here corrupts every later stage.
- Record contradictions between sources in the contradiction log — do not silently pick a side.
- Quotes are verbatim, with speaker and context.

## Step 2 — Classify

Tag every atom with: Themes, Subthemes, Keywords, Region, Time Horizon, Confidence Level, Source Type, Industry, Technology, Business Function, Stakeholders.

## Step 3 — Structure every number

Every numerical value becomes a structured metric row:

Metric · Value · Unit · Source · Year · Confidence · Geography · Category

No number may exist in the database without its unit, source, and year.

## Output

Write `work/evidence.md` using the schema in `../_shared/templates/evidence-database.md`: knowledge atoms table, metrics table, classification index, contradiction log, and source register.

## Handoff

Report to the pipeline: number of atoms, number of metrics, number of contradictions found, and any source that could not be fully processed. Next stage: `02-research-validator`.

## Do not

- Do not write insights, narrative, or recommendations here.
- Do not drop "boring" data — later stages decide relevance.
- Do not paraphrase numbers or quotes.
