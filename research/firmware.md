# Firmware and reading experience research

## Projects to inspect
- [CrossPoint Reader](https://github.com/crosspoint-reader/crosspoint-reader): lightweight reader firmware, navigation, sleep and portability.
- [EPDiy](https://github.com/vroland/epdiy): panel driving and grayscale.
- [Free Ink](https://freeink.org/): open hardware and firmware ecosystem.
- [KOReader](https://github.com/koreader/koreader): reading experience, cropping and comic support; not assumed suitable for a microcontroller.
- [The Open Book](https://github.com/joeycastillo/The-Open-Book): open hardware reference.

Check current support, RAM requirements, drivers and licenses before choosing a fork or library.

## Proposed architecture
A desktop tool prepares images (resize, crop, luminance conversion, gamma, dithering, optional compression). The reader loads a prepared page from removable storage, displays it, records progress and sleeps until input. Native CBZ decoding is a subsequent goal if practical. Keep display drivers isolated from book/navigation logic.

A 1264 × 1680 frame at 4 bits per pixel needs 1,061,760 bytes (~1.01 MiB) before overhead. Multiple buffers, archive decoding and temporary memory need additional RAM. Measure on the selected board.

## Experiments
Compare grayscale conversion, contrast enhancement and dithering with the same authorized test pages. Evaluate small text, screentones, color-dependent detail and ghosting. Measure refresh latency and energy per turn; record current draw at sleep and with frontlight if fitted.

Initial controls: previous/next and menu. Explore reading direction, landscape half-page, crop, zoom and panel navigation after basic reliability. Avoid feature creep until a complete book can be read.
