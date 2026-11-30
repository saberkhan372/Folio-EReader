# Hardware landscape — starting hypotheses

No component has been validated for Folio. These are leads from the initial discussion, not a procurement list. Verify manufacturer datasheets, exact revisions, connectors, pinout, waveforms, operating voltages, availability and total cost.

| Path | Candidate | Why investigate | Key uncertainty |
|---|---|---|---|
| Existing reader | Kobo Clara BW (6 in), BOOX Go 6/Go 7, Kindle Paperwhite (7 in) | Finished enclosure and battery; reference for ergonomics or software experiments | Hackability, boot chain, software access, cost |
| Microcontroller firmware reference | XTEINK X4 family | Minimalist physical controls and low-power design | Too small for project; firmware portability |
| Open driver | [EPDiy](https://github.com/vroland/epdiy) | Open ESP32-based bare-panel driver | Exact 6–7 inch compatibility and sourcing |
| Integrated kit | [Inkplate](https://docs.soldered.com/inkplate/) | Bench learning and lower integration risk | Resolution, size, physical integration |
| Controller kit | [Waveshare e-paper](https://www.waveshare.com/e-paper.htm) / IT8951 | Potential alternative to bare-panel driving | Refresh modes, host power, exact kit compatibility |
| Open hardware | [The Open Book](https://github.com/joeycastillo/The-Open-Book), [Free Ink](https://freeink.org/) | Design and fabrication reference | Current project maturity and availability |

## Bare panel leads (not confirmed compatible)
- ED060KC1 — nominal 6 inch, 1072 × 1448.
- ED068KC1 — nominal 6.8 inch, 1236 × 1648.
- ED070KC4 / ED070KH4 — nominal 7 inch, 1264 × 1680.
- ED078KC1 — 7.8 inch reference only, outside preferred size range.

Verify each part against a datasheet and controller compatibility table; model names/specifications are preliminary leads. A matching connector does not establish electrical compatibility.

## Comparison rubric
Record source URL and date, panel active and outer dimensions, resolution, waveform support, grayscale refresh time, ghosting, frontlight/touch, controller RAM and power, firmware access, price including shipping, risk and sourcing. Prefer documented pairings over cheapest listings.

## Pocket mockups
6 inch: 108 × 150 mm; 6.8 inch: 125 × 165 mm; 7 inch: 129 × 165 mm. These are paper-test dimensions, not final CAD.
