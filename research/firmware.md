# Firmware and reading experience

## First experiment: reading modes
Full page, landscape overlapping half-page and panel views need comparison during discovery. See [reading scale](reading-scale.md). Pre-rendering these views on a desktop allows simple sequential page turns without dynamic zoom or a fast partial refresh requirement. Later interactive zoom requires suitable high-resolution source assets, memory and display responsiveness.

## Existing work to examine
- [CrossPoint Reader](https://github.com/crosspoint-reader/crosspoint-reader) and [T5S3 Reader](https://github.com/ShallowGreen123/t5s3-reader): lightweight navigation, sleep, board port.
- [EPDiy](https://github.com/vroland/epdiy): waveform/driver and grayscale.
- [Free Ink](https://freeink.org/), [The Open Book](https://github.com/joeycastillo/The-Open-Book): portability and open hardware.
- [KOReader](https://github.com/koreader/koreader): real reader UX and navigation; not assumed microcontroller-compatible.
- [Kindle Comic Converter](https://github.com/ciromattia/kcc): baseline conversion workflow. Evaluate before recreating features.

Review exact revision licenses before reuse, including LGPL-3.0 firmware, CC BY-SA 4.0 hardware and MIT utilities for EPDiy as reported by upstream. Independently authored code need not automatically adopt an unrelated upstream license.

## Folio Lab — proposed software experiment
Local browser/desktop tool to load authorized page images or CBZ, compare sizes, grayscale/gamma/contrast/dithering, prepare half-page/panel sequences and export true-size print tests and device-ready images. Start with images and measurable scale; compare existing converters. No need for new archive format initially.

A 1264 × 1680 4-bit framebuffer takes 1,061,760 bytes (~1.01 MiB), excluding stride, extra buffers, decode and temporary storage. Measure RAM, SD read time, refresh/ghosting and energy per turn on chosen hardware. Record actual supported modes, not only driver API promises. Native CBZ and on-device zoom are later experiments.
