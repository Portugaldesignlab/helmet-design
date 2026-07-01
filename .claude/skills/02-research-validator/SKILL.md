---
name: 02-research-validator
description: Stage 2 of the Consulting Intelligence System. Use after research intake to audit the evidence database — score source reliability, triangulate key numbers, resolve or flag contradictions, and mark what is safe to build insights on.
---

# Research Validator

One responsibility: make the evidence database trustworthy. Insights built on unvalidated evidence are opinions with tables.

## Input

`work/evidence.md` produced by `01-research-intake`.

## Checks

1. **Source reliability.** Score each source in the register: peer-reviewed / government / industry research / reputable press / vendor marketing / anonymous. Vendor and advocacy sources get an explicit bias note.
2. **Recency.** Flag any metric older than 3 years (or older than 1 year in fast-moving domains) as `dated`. A 2019 market size presented as current is a defect.
3. **Triangulation.** For every metric that will plausibly carry an insight, look for a second independent source in the database. Mark `corroborated`, `single-source`, or `conflicting`.
4. **Contradiction resolution.** For each row in the contradiction log: resolve it (methodology difference, time difference, scope difference) or mark it `open` — open contradictions must surface in the final report, never disappear.
5. **Unit and scale sanity.** Check that percentages sum where they should, currencies and years are consistent, CAGRs are arithmetically plausible from the endpoints given.
6. **Circular sourcing.** Detect when two "independent" sources both cite the same origin; collapse them to one source.

## Confidence scoring

Re-grade every atom and metric:

- **High** — corroborated, reliable source type, current.
- **Medium** — single reliable source, or corroborated but dated.
- **Low** — single weak source, conflicting, or vendor-only.

Confidence is inherited downstream: an insight is only as strong as its weakest load-bearing evidence.

## Output

Update `work/evidence.md` in place (revised confidence column, reliability notes, triangulation status) and append a **Validation summary**: counts by confidence level, open contradictions, dated metrics, and an explicit list of atoms that must NOT be used as sole support for a recommendation.

## Do not

- Do not delete weak evidence — downgrade and annotate it.
- Do not invent corroboration. "Probably fine" is `single-source`.
