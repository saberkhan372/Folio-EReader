# Reading scale — first experiment

The display diagonal is not the size of a comic page on glass. For representative print sizes, use aspect-preserving fit with no cropping.

| Candidate | Active portrait area | Manga 112 × 174 mm | Western 168 × 259 mm | 8 pt Western lettering | Lettering on panel |
|---|---|---:|---:|---:|---:|
| 6 in, 300 PPI (1072 × 1448) | 90.8 × 122.6 mm | 70% | 47% | 3.8 pt | ≈ 16 px |
| 6 in, 212 PPI (758 × 1024, EPDiy tested) | 90.8 × 122.7 mm | 71% | 47% | 3.8 pt | ≈ 11 px |
| 6.8 in, 300 PPI (1236 × 1648) | 104.6 × 139.5 mm | 80% | 54% | 4.3 pt | ≈ 18 px |
| 7 in, 300 PPI (1264 × 1680) | 107.0 × 142.2 mm | 82% | 55% | 4.4 pt | ≈ 18 px |

Scale = min(display width / page width, display height / page height). For landscape half-page, swap display dimensions and halve page height; overlapping crops may reduce scale slightly. Lettering on panel converts the scaled point size to pixels at the panel's PPI (points ÷ 72 × PPI); it measures the type size, so capital letters are smaller. Book dimensions and lettering vary.

The two 6 inch panels have the same physical size, so print scale is identical. The 212 PPI panel renders the same lettering with about a third fewer pixels, which matters most for full-page Western comics.

## Cheap experiment
1. Choose a manga page and a densely lettered Western page you have permission to use.
2. Print the same artwork at the fitted physical dimensions (print at 100%, disable fit-to-page, measure with a ruler). Also print top/bottom overlapping landscape views.
3. Read in daylight at natural distance; record ease, eye comfort, missed text and narrative interruptions.
4. Repeat on a real E Ink reader, compare grayscale and crop; track page turns and navigation friction.
5. Try cardboard shapes and grip placement separately; use real panel outline for mechanical design.

Paper tests assess geometry, not E Ink contrast or ghosting. Real E Ink testing is necessary. Record observations in [prototype logs](../prototypes/) and [issue #1](../../../issues/1).

## Expected alternative
For Western comics, ideal non-overlapping landscape halves reach about 70% (6 inch), 81% (6.8 inch) and 83% (7 inch) of print size, with 8 pt lettering at roughly 5.6 to 6.6 pt. In landscape the half-page's height, not its width, is the limiting dimension. Guided panels may be larger; composition and reading order need care. Pre-rendering is a cheap way to test both without custom firmware.

Manga in landscape halves exceeds 100% of print size on every candidate. Above 100%, the source scan's resolution rather than the screen limits sharpness, so this mode matters less for manga than for Western comics.
