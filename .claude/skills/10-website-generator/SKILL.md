---
name: 10-website-generator
description: Stage 10 of the Consulting Intelligence System. Use to publish the report as an interactive website — scrolling executive narrative with live charts, KPI dashboard, and evidence explorer — built from the same narrative, prose, and visual plan as the print report.
---

# Website Generator

One responsibility: the interactive deliverable. Same evidence, same narrative, same style — a different medium. Do not rewrite content; adapt it.

## Input

`work/narrative.md`, `work/draft/`, `work/draft/visual-plan.md`, `work/evidence.md`.

## Stack

- **Inside this repository:** it is a TanStack Start + React 19 app with Tailwind 4, shadcn/ui, and Recharts already installed. Add the report as routes under `src/routes/` (e.g. `/report`), reusing `src/components/ui/*`. Follow existing code conventions; run `bun run build` to verify.
- **Standalone:** a single self-contained `index.html` (inline CSS/JS, Recharts or D3 via CDN) in `work/deliverables/site/`.

## Page architecture

1. **Hero** — report title (the answer), one-line subtitle, date, overall confidence.
2. **Executive summary band** — the 3–5 insight headlines as cards with their key numbers.
3. **KPI dashboard row** — stat tiles for the headline metrics (tabular figures, deltas).
4. **Narrative sections** — one per chapter in storyline order: action title, prose from `work/draft/`, interactive chart per the visual plan.
5. **Recommendation section** — actions with owner and horizon; impact/effort matrix if planned.
6. **Evidence explorer** — searchable/filterable table of the metrics database (theme, region, year, confidence) — this is the CIOS payoff: readers can interrogate the evidence behind every claim.
7. **Sources & methodology** — full register, confidence conventions.

## Interaction rules

- Charts render from the same data as print; tooltips show value + source + year. Hover emphasizes; nothing critical is hover-only.
- Every insight card links to its evidence rows; every chart links to its source.
- Scroll is the only navigation metaphor plus a sticky section index. No carousels, no scrolljacking.
- Responsive: the twelve-column grid collapses 12 → 6 → 4; charts reflow, never shrink below legibility.
- Meets WCAG AA contrast with the style-guide palette; charts readable to color-blind users (emphasis is never color-alone).

## Style

`../_shared/style-guide.md` is binding: dark theme default (`#0B1020` / `#111827`, accent `#2563EB`), Inter/Geist, cards, generous white space, never decorative.

## Output

Routes/components in `src/` (in-repo) or `work/deliverables/site/` (standalone), plus a screenshot for review. Verify it builds and renders before handing to `11-executive-review`.
