---
name: 06-chart-recommendation
description: Stage 6 of the Consulting Intelligence System. Use to decide which visualization (if any) each insight or data set needs — mapping the message to the one right chart form via the decision tree, and writing the chart spec before anything is drawn.
---

# Chart Recommendation

One responsibility: choose the visual. Never randomly choose graphics — the message type determines the form.

## Input

`work/insights.md` (each card's suggested visual is a proposal, not a decision) and the metrics table in `work/evidence.md`.

## Method

For each insight/data point that may need a visual:

1. **Write the question the chart answers.** No question, no chart.
2. **Classify the message** and apply `../_shared/chart-decision-tree.md`:

   Trend → Line · Comparison → Horizontal bar · Ranking → Ordered bar · Distribution → Histogram · Relationship → Scatter · Network → Network graph · Timeline → Timeline · Journey → Process diagram · Hierarchy → Tree · Strategy → 2×2 matrix · Risk → Heat map · Portfolio → Bubble · Geography → Map · Workflow → Flow diagram

3. **Consider the non-chart options first:**
   - One number → a big-number stat tile, not a chart.
   - Exact-value lookup → a table.
   - Fewer than three data points → prose.
4. **Verify the data supports the form.** A "trend" of two points is a comparison. A map with data for three countries is a bar chart. Downgrade honestly.
5. **Write the spec** — one per approved visual:

```
### V0__ — <Chart title = the answer, not the topic>
Question answered:  …
Insight:            I0__      Data: M___, M___ (IDs)
Form:               <from decision tree>
Emphasis:           which series/bar/point carries the message (gets accent color; rest muted)
Axes/units:         …
Source line:        Source: <name>, <year>
```

## Output

`work/draft/visual-plan.md` — the list of chart specs, plus a list of insights that explicitly need **no** visual (with reason). Hand to `07-infographic-designer`.

## Do not

- Do not draw or code anything — this stage decides, stage 7 designs.
- Do not approve two charts answering the same question.
- Do not use pie charts unless exactly one share vs. the whole is the message.
