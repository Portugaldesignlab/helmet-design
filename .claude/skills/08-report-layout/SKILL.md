---
name: 08-report-layout
description: Stage 8 of the Consulting Intelligence System. Use to compose finished pages — assembling written sections and graphics onto a twelve-column grid as a print-ready report (HTML/CSS → PDF) or executive dashboard, with consistent margins, typography, and cards.
---

# Report Layout

One responsibility: page composition. Content comes from `work/draft/` (prose) and `work/draft/visuals/` (graphics); this stage arranges, it does not rewrite or redraw.

## Grid system

- **Twelve-column grid**, consistent gutters; consistent margins on every page (≥ 48px print, 24px web).
- Standard page patterns:
  - *Full-bleed statement:* action title + one big number or one chart (cols 1–12)
  - *Split:* prose cols 1–5, visual cols 6–12 (or mirrored)
  - *Dashboard row:* 3–4 stat cards across, chart row beneath
  - *Evidence page:* chart cols 1–8, takeaway card cols 9–12
- Cards (`#111827` on dark / `#F8FAFC` on light, 1px hairline or none, radius 8–12px) group related evidence.

## Typography & color

Apply `../_shared/style-guide.md` exactly: Inter/Geist/IBM Plex Sans/SF Pro; the six-token palette; large headings; minimal colours; white or dark theme. Never decorative.

## Page rules

1. **One core message per page.** The action title (from the narrative plan) is the largest text on the page.
2. Reading gravity: title top-left → visual → takeaway. Never make the eye backtrack.
3. White space is structure — do not fill it. A page at 60% density reads as confident; 95% reads as noise.
4. Footer on every page: report title, page number, confidentiality line.
5. Section openers get a chapter number and the chapter's insight headline — nothing else.
6. Charts are placed at the size they were designed for; never squeeze a chart to fit leftover space (send it back to stage 7 for a resized variant).

## Implementation

- **Print/PDF:** semantic HTML + print CSS (`@page` margins, page-break rules), rendered to PDF. One HTML file per report in `work/deliverables/`.
- **Dashboard:** same grid as a single scrolling page; KPI row first, then evidence sections in narrative order.
- Do not use Word-style layouts or slide tools for the report format.

## Output

`work/deliverables/report.html` (+ `report.pdf` when a renderer is available), or dashboard equivalent. Then hand the assembled deliverable to `11-executive-review`.

## Self-check per page

One message? Ten-second read? Grid respected? Would McKinsey publish this page? If no — recompose.
