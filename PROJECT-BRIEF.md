# Folio — project brief

## Why make it?
We want to explore a reader we actually carry and enjoy. The project is as much about learning electronics, creative software and fabrication together as the finished object.

## Starting hypotheses (for joint discussion)

| Idea | Why / what to test |
|---|---|
| 6–7 inch monochrome E Ink, ~4:3, 300 PPI preferred | Paper-like daylight reading; compare 212 vs 300 PPI and actual readability |
| Pocket or near-pocket size | Try clothing, sitting, grip, protective case and weight |
| Physical page controls, offline files | Distraction-free, one-handed navigation |
| Low power, weeks of battery life as a goal | Define reading usage and measure energy per page and idle |
| Custom graphic-novel-first software | Full-page manga, landscape half-page and guided/panel views for Western comics |
| Open design, repairability | Document build and make parts accessible |

Exploratory body envelope: roughly 105–130 mm wide, 145–170 mm tall, 8–12 mm thick, under 200 g. These are not constraints on the collaborator; panel outline, grip, frontlight stack, battery and protection determine feasible dimensions. Color is a possible later direction.

## Main tension: reading vs portability
A representative 168 × 259 mm Western comic page fits at ~47% (6 inch) or 55% (7 inch) of print scale; 8 pt lettering becomes ~3.8 or 4.4 pt. Manga is closer to 70–82%. Test alternative modes in discovery, before hardware selection. [Reading scale experiment](research/reading-scale.md).

## What we want to learn first
1. Which screen size and navigation mode make real pages enjoyable?
2. Can inexpensive supported hardware show grayscale pages and turn them without distracting latency or ghosting?
3. What physical layout works for pockets, grip, and panel protection?

A desktop-prepared page sequence (including overlapping half-pages or panels) is a valid early solution. Native CBZ and interactive zoom can follow if justified. Frontlight must be considered with the panel; do not assume it can be retrofitted.

## Later success criteria
Read a complete book offline, preserve progress, provide comfortable navigation, measure power and refresh behavior, protect the display and validate safe charging, and enable someone else to reproduce the documented design.

Budget, exact architecture, ownership, roles, licenses and schedule remain joint decisions.
