---
name: 03-insight-engine
description: Stage 3 of the Consulting Intelligence System. Use to convert a validated evidence database into executive insights — headline findings with evidence, business implication, recommendation, statistics, and confidence. The step that turns data into "so what".
---

# Insight Engine

One responsibility: synthesis. Evidence says what is true; an insight says why an executive should care and what to do.

## Input

Validated `work/evidence.md` (after `02-research-validator`).

## Method

1. **Cluster** atoms by theme using the classification index. Look for the patterns that generate insights:
   - Convergence — independent sources pointing the same way
   - Divergence — the interesting contradiction or outlier
   - Change — inflection, acceleration, reversal in the metrics
   - Gap — what the market/competitors do that the client does not (or vice versa)
   - Asymmetry — where effort/investment and results don't match
2. **Draft a headline** per cluster: one complete declarative sentence containing the "so what". Not "Adoption trends" but "Adoption doubled in two years while budgets stayed flat — a cost advantage window is open".
3. **Complete the card.** Every insight must include ALL of:
   - Headline
   - Evidence (atom/metric IDs — traceable, minimum two independent sources for High confidence)
   - Business implication
   - Recommendation (verb-first, owned, time-bound)
   - Supporting statistics (the 1–3 numbers that carry it)
   - Confidence (inherited from weakest load-bearing evidence)
4. **Test each card:**
   - So-what test: does the headline alone tell a CEO what to do?
   - Surprise test: would the client already know this? If yes, it's context, not an insight.
   - Evidence test: remove the evidence — does the claim collapse? It should.
5. **Rank** insights by (business impact × confidence). The top 3–5 become the executive summary.

## Output

`work/insights.md` — one card per insight using `../_shared/templates/insight-card.md`, ranked, plus a short list of rejected candidates and why (kept for the appendix and future engagements).

## Do not

- Do not write narrative flow or polished prose here — that is stages 4–5.
- Do not launder Low-confidence evidence into confident insights; label hypotheses as hypotheses.
- Do not exceed ~10 insights. If you have 20, you have clusters, not insights — synthesize harder.
