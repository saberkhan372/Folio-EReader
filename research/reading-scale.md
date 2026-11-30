# Reading scale — first experiment

The display diagonal is not the size of a comic page on glass. For representative print sizes, use aspect-preserving fit with no cropping.

| Candidate | Active portrait area at 300 PPI | Manga 112 × 174 mm | Western 168 × 259 mm | 8 pt Western lettering |
|---|---|---:|---:|---:|
| 6 in (1072 × 1448) | 90.8 × 122.6 mm | 70% | 47% | 3.8 pt |
| 6.8 in (1236 × 1648) | 104.6 × 139.5 mm | 80% | 54% | 4.3 pt |
| 7 in (1264 × 1680) | 107.0 × 142.2 mm | 82% | 55% | 4.4 pt |

Scale = min(display width / page width, display height / page height). For landscape half-page, swap display dimensions and halve page height; overlapping crops may reduce scale slightly. Book dimensions and lettering vary.

## Cheap experiment
1. Choose a manga page and a densely lettered Western page you have permission to use.
2. Print the same artwork at the fitted physical dimensions (print at 100%, disable fit-to-page, measure with a ruler). Also print top/bottom overlapping landscape views.
3. Read in daylight at natural distance; record ease, eye comfort, missed text and narrative interruptions.
4. Repeat on a real E Ink reader, compare grayscale and crop; track page turns and navigation friction.
5. Try cardboard shapes and grip placement separately; use real panel outline for mechanical design.

Paper tests assess geometry, not E Ink contrast or ghosting. Real E Ink testing is necessary. Record observations in [prototype logs](../prototypes/) and [issue #1](../../../issues/1).

## Expected alternative
For Western comics, landscape views at ~73% (6 inch) and ~85% (7 inch) of print size are possible with ideal nonoverlapping halves. Guided panels may be larger; composition and reading order need care. Pre-rendering is a cheap way to test both without custom firmware.
