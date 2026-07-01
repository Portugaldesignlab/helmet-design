# Consulting Intelligence System (CIOS)

A Claude skill suite that transforms raw research into executive decision-making documents — reports, board decks, interactive websites, dashboards — the way consulting firms separate responsibilities: each skill has **one** responsibility, and every deliverable is one output of a reusable evidence base.

```
Research
    ↓  01 Research Intake        → work/evidence.md   (knowledge extraction)
    ↓  02 Research Validator     → validated evidence  (the Evidence Database)
    ↓  03 Insight Engine         → work/insights.md    (the "so what")
    ↓  04 Storytelling Engine    → work/narrative.md   (the argument)
    ↓  05 Executive Writer       → work/draft/         (the words)
    ↓  06 Chart Recommendation   → visual-plan.md      (which visual, and why)
    ↓  07 Infographic Designer   → visuals/            (the graphics)
    ↓  08 Report Layout          → report / dashboard  (the pages)
    ↓  09 PowerPoint Generator   → board-deck.pptx
    ↓  10 Website Generator      → interactive site
    ↓  11 Executive Review       → SHIP / REWRITE      (quality gate)
    ↓  12 Citation Validator     → CLEAN / DEFECTS     (traceability gate)
```

## How to use

- **Full pipeline:** invoke `consulting-report-designer` (the master skill) with your research and target deliverable — it orchestrates stages 1–12 in order.
- **Single stage:** invoke the numbered skill directly (e.g. `06-chart-recommendation` to pick a chart for existing data, `05-executive-writer` to rewrite text to executive standard, `11-executive-review` to red-team an existing document).
- Intermediate artifacts live in `work/` so the same evidence base can later feed a book, proposal, deck, or website without redoing research.

## Shared resources (`_shared/`)

| File | Contents |
|---|---|
| `style-guide.md` | Palette, typography, layout, and verbal identity — binding for all outputs |
| `chart-decision-tree.md` | Message type → chart form mapping and chart rules |
| `frameworks.md` | Pyramid Principle, MECE, SCR, 2×2s, and when (not) to use them |
| `templates/evidence-database.md` | Schema for the evidence base |
| `templates/insight-card.md` | Required fields for every insight |
| `templates/consulting-report.md` | Report skeleton and section spine |
| `templates/board-deck-outline.md` | 10–15 slide deck structure and slide rules |
| `templates/executive-summary.md` | One-page summary format |

## Non-negotiables

Every deliverable answers: **What happened? Why does it matter? What should we do? What evidence supports it?**
Every page has one message and passes the ten-second test. Every recommendation cites evidence. Nothing ships without stages 11 and 12 passing.
