# Hardware research

## Experimental devices
| Candidate | Why | Planning allowance |
|---|---|---:|
| [LilyGO T5 E-Paper S3 Pro / variants](https://wiki.lilygo.cc/products/t5-series/t5-e-paper-s3-pro/) | 4.7 inch 960 × 540, 16 grayscale levels, ESP32-S3, 8 MB PSRAM on documented Pro; [reader port](https://github.com/ShallowGreen123/t5s3-reader). Learn refresh, SD, current draw and buttons | $40–90 |
| Used Kobo Libra 2 or other supported Kobo | 7 inch monochrome and physical controls on Libra 2; [KOReader](https://koreader.rocks/user_guide/) reading-mode test | $60–130 |

Check exact variant, firmware compatibility, availability and condition before ordering. Allow ~$30 for print/mockup materials and misc supplies: combined planning range $130–250, not a current quote or spending authorization.

## EPDiy compatibility: important risk
Reference: [EPDiy supported displays](https://github.com/vroland/epdiy). Snapshot of prior research; recheck against current revision.
| Panel | Size / resolution | EPDiy status |
|---|---|---|
| ED047TC1 | 4.7 in, 960 × 540 | Tested on LilyGO |
| ED060XC3 / ED060XD4 | 6 in, 212 PPI | Tested |
| ED060KC1 / ED060KD1 | 6 in, ~300 PPI | “Should work”, not tested |
| ED068KC1 | 6.8 in, 1236 × 1648 | Not listed |
| ED070KC4 / ED070KH4 | 7 in, 1264 × 1680 | Not listed |
| ED078KC1 | 7.8 in, 1404 × 1872 | Tested on V7; outside initial size range |

Not listed does not mean incompatible, but may require adapting drivers, waveforms and panel timing. Compare tested lower-PPI options, other controllers and repurposing instead of assuming a 7 inch EPDiy build.

## Other paths
- [Inkplate](https://docs.soldered.com/inkplate/), [Waveshare e-paper](https://www.waveshare.com/e-paper.htm): supported development kits; compare resolution, refresh, power and physical size.
- [The Open Book](https://github.com/joeycastillo/The-Open-Book), [Free Ink](https://freeink.org/): open design references.
- Kobo Clara BW, Libra 2, BOOX Go series, Kindle Paperwhite: reference devices; check hackability before selecting a repurposing path.

## Compare panel + controller + enclosure together
Record exact panel revisions, active AND outline dimensions, connector/pinout, voltage, waveform support, refresh/ghosting, controller RAM, sleep/active energy, supplier and price. Frontlight is part of the optical/mechanical stack; source it with the panel if needed. Include protective backing, walls, grip/button clearance and safe battery charging. A nominal 15 mm grip is a mockup hypothesis, not a universal minimum.

Before adopting EPDiy hardware or firmware, review [upstream license information](https://github.com/vroland/epdiy) (LGPL-3.0 firmware, CC BY-SA 4.0 hardware, MIT utilities in prior review).
