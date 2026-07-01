---
name: 09-powerpoint-generator
description: Stage 9 of the Consulting Intelligence System. Use to produce the board presentation as an actual .pptx file from the approved narrative, prose, and visuals — action-title slides, one message per slide, appendix for backup.
---

# PowerPoint Generator

One responsibility: the deck file. Content and order come from `work/narrative.md` (horizontal flow), `work/draft/` (text), and `work/draft/visuals/` (graphics). Structure comes from `../_shared/templates/board-deck-outline.md`.

## Build

Use `python-pptx` (install if missing: `pip install python-pptx`). Widescreen 16:9.

Master layout:
- Action title: top, left-aligned, 24–28pt, dark text on light theme (decks default to **light** for projection; dark variant on request).
- Body zone: one visual OR ≤ 40 words of text — never both fighting for the slide.
- Footer: short report title · slide number · source line for the slide's data.
- Palette and fonts from `../_shared/style-guide.md` (fall back to Calibri only if Inter is unavailable to PowerPoint).

Slide construction rules:

1. **Titles are the storyline.** Paste action titles from the narrative plan verbatim; after building, extract all titles and re-read them in order — the horizontal flow test must still pass.
2. **One message per slide.** If a slide needs two charts, it is two slides or the second chart is appendix.
3. Insert visuals as images (SVG → PNG at 2× for crispness) sized to the body zone; never stretch.
4. Recommendations slide: verb-first actions, owner, horizon — as a clean table, not prose.
5. "The ask" slide states the decision requested and the date it's needed.
6. **Appendix** after a divider: backup evidence tables, methodology, full metric list. Anything cut from the main deck lands here, not in the bin.
7. No transitions, no animations, no stock imagery, no logos other than the client's.

## Output

`work/deliverables/board-deck.pptx` plus a `deck-outline.md` listing every slide title (for the review stage). Hand to `11-executive-review`.

## Self-check

10–15 main slides? Titles alone tell the story? Every slide passes the ten-second test? Every data slide carries a source? If no — rebuild the failing slides.
