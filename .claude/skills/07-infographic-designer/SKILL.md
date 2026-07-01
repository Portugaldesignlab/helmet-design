---
name: 07-infographic-designer
description: Stage 7 of the Consulting Intelligence System. Use to design and produce the actual graphics — charts, diagrams, matrices, stat tiles, infographics — from the approved visual plan, in the system's executive visual style (SVG, chart code, or image).
---

# Infographic Designer

One responsibility: execute the visual plan. Every graphic communicates **one idea only**. Never overload visuals.

> Before writing any chart code, also load the `dataviz` skill if available — it governs chart craft in this environment. This skill adds the system's style and evidence rules on top.

## Input

`work/draft/visual-plan.md` (specs from `06-chart-recommendation`) and the metrics in `work/evidence.md`. Build only approved specs; if a needed visual has no spec, send it back to stage 6.

## Style (binding — see `../_shared/style-guide.md`)

- Palette: background `#0B1020`, card `#111827`, accent `#2563EB`, secondary `#38BDF8`, text `#F8FAFC`, muted `#94A3B8`. Light theme variant allowed; accents unchanged.
- Typography: Inter / Geist / IBM Plex Sans / SF Pro; tabular figures for numbers.
- Simple, clean, minimal, professional, white space. Never decorative.

## Execution rules

1. **Title = the answer** (from the spec), set larger than everything else on the graphic.
2. **Two data colors maximum.** The emphasized element gets accent; all context is muted. If everything is highlighted, nothing is.
3. **Direct labels** over legends. Label the emphasized series/point at minimum.
4. **Declutter:** no gridline grids darker than the data, no borders around plots, no 3D, no drop shadows, no dual axes.
5. **Numbers formatted for reading:** thousands separators, sensible rounding (3 significant figures unless precision is the point), units on the axis title once — not on every tick.
6. **Source line** bottom-left, muted, small: `Source: <name>, <year>`.
7. **Diagrams** (process, flow, 2×2, tree): boxes on the grid, consistent spacing, one line weight, arrowheads only where direction is the message. Quadrants of a 2×2 are named with actions.
8. **Stat tiles:** number huge, label small, delta with direction — no sparkline unless trend is the message.

## Output

Per spec, produce the medium the deliverable needs:
- SVG files in `work/draft/visuals/` (default — scales for print, deck, and web), and/or
- Chart code (Recharts/D3/matplotlib) when the target is the website or a notebook.

Name files by spec ID: `V001-adoption-trend.svg`.

## Self-check per graphic

One idea? Ten-second read? Question answered by the title? Source present? Would it survive grayscale printing? If any answer is no — redo.
