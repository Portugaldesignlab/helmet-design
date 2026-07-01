# Style Guide — Consulting Intelligence System

Single source of truth for the visual and verbal identity of every deliverable.

## Visual inspiration

McKinsey, BCG, IDEO, Deloitte Digital, Apple, Stripe, Linear, Vercel, Notion.

Executive minimalism: generous white space, restrained color, typography does the work. Never decorative.

## Color palette

| Token | Hex | Use |
|---|---|---|
| `background` | `#0B1020` | Page background (dark theme) |
| `card` | `#111827` | Cards, panels, chart surfaces |
| `accent` | `#2563EB` | Primary data series, links, key numbers |
| `secondary` | `#38BDF8` | Second data series, highlights |
| `text` | `#F8FAFC` | Headings and body text |
| `muted` | `#94A3B8` | Captions, axis labels, sources |

Light theme inverts: white `#FFFFFF` background, `#F8FAFC` cards, `#0F172A` text — accent colors unchanged.

Rules:
- Maximum two data colors per chart; everything else is muted gray.
- Color signals meaning, never decoration. If two elements share a color, they share a meaning.
- Semantic exceptions: risk/negative may use `#EF4444`, positive delta `#22C55E` — sparingly.

## Typography

Preferred stacks (first available wins):
- **Headings / body:** Inter, Geist, IBM Plex Sans, SF Pro, system-ui
- **Numbers in dashboards:** same family, tabular figures (`font-variant-numeric: tabular-nums`)

Scale (report/website):
- Page title: 40–48px, semibold, tight leading
- Section heading: 28–32px, semibold
- Action title (page/slide message): 20–24px, medium
- Body: 15–16px, regular, 1.6 line height
- Caption / source line: 12–13px, muted color

## Layout

- Twelve-column grid, consistent margins (min 48px page margin print, 24px web).
- One core message per page. The action title states it; everything else supports it.
- Cards for grouped evidence; executive dashboards for KPI rows.
- White or dark theme only. Never decorative backgrounds, gradients as ornament, or clip art.

## Verbal identity

Avoid: amazing, revolutionary, game-changing, groundbreaking, cutting-edge, unlock, leverage (as verb), journey (metaphorically), delve.

Prefer: evidence suggests, research indicates, data demonstrates, market trends reveal, projected growth, strategic implication, executive consideration.

Voice: declarative, quantified, sourced. Every superlative replaced by a number.
