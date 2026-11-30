# Folio

**An experiment in portable digital reading.**

What would a pocketable digital reader look like if it were designed for comics, manga and graphic novels rather than prose? Inspired by the simplicity of XTEINK, we want to explore a paper-like screen, tactile controls, long battery life and a device we can understand, repair and modify.

[Project website (once Pages is enabled)](https://saberkhan372.github.io/Folio-EReader/) · [Open issues](../../issues) · [First conversation](docs/kickoff.md)

## Three experiments, not a finished specification

| Experiment | First action |
|---|---|
| 01 — Can small comics be enjoyable? | Print manga and Western comic pages at 6–7 inch display sizes; compare full-page and landscape views on real E Ink. [Issue #1](../../issues/1) |
| 02 — Can low-power hardware do this? | Try a supported development device, measure rendering and refresh, and compare candidate hardware. [Issue #3](../../issues/3) |
| 03 — What feels good to carry? | Make physical mockups based on actual panel outlines, grip and protection. [Issue #5](../../issues/5) |

The initial idea is a 6–7 inch monochrome E Ink device, offline-first, with physical controls and an eventual open-source release. These are starting hypotheses to discuss together, not an implementation contract.

## The two biggest unknowns

- **Reading scale:** full-page Western comic lettering may be less than 5 pt on a pocketable screen. Half-page and panel views are central experiments, not polish.
- **Display support:** EPDiy lists candidate 6 inch 300 PPI panels as “Should work”; the proposed 6.8 and 7 inch panels are not listed. We need to compare architectures before choosing one.

## Start here

- [Project brief](PROJECT-BRIEF.md) — hypotheses and reading criteria
- [Roadmap](ROADMAP.md) — experiment-first plan
- [Decisions](DECISIONS.md) — open questions to settle together
- [Hardware research](research/hardware.md) · [Firmware research](research/firmware.md)
- [Reading scale experiment](research/reading-scale.md)
- [Collaboration](CONTRIBUTING.md) · [Kickoff](docs/kickoff.md)
- [Prototype logs](prototypes/) · [BOM](hardware/bom.csv)

**Status:** discovery. No Folio hardware or performance claims have been validated. Development kits and used readers are reasonable learning purchases after agreeing on a small budget; bare panels require documented compatibility. Prices are estimates. Licenses are not yet selected; respect upstream terms before reuse. The site is a friendly overview; this repository and its issues hold the evolving technical record.
