# Homepage Card Frame Assets

## Purpose

This document records the lightweight card-frame assets prepared for the homepage and how they should be used.

The current goal is to keep the homepage visual style aligned with the indigo theme while keeping runtime and transfer cost low.

## Asset Sets

Two output formats are prepared for each selected frame:

- Transparent PNG: preserves the original watercolor / ink texture
- Lightweight SVG: used by default for repeated homepage cards

Files:

- `public/ui/card-frames/png/frame-01-ink.png`
- `public/ui/card-frames/png/frame-02-ink.png`
- `public/ui/card-frames/png/frame-03-ink.png`
- `public/ui/card-frames/svg/frame-01-lite.svg`
- `public/ui/card-frames/svg/frame-02-lite.svg`
- `public/ui/card-frames/svg/frame-03-lite.svg`
- `public/ui/card-frames/svg/home-course-card-frame.svg`
- `public/ui/card-frames/svg/home-shop-card-frame.svg`
- `public/ui/card-frames/svg/home-article-card-frame.svg`

## Placement Rules

- `frame-01`
  - Primary use: `匠心优品`
  - Reason: balanced decoration, complete frame, suitable for product cards

- `frame-03`
  - Primary use: `精选教程`
  - Primary use: `文化速读`
  - Reason: cleaner structure, better for information-dense cards

- `frame-02`
  - Reserved for low-frequency highlight cards
  - Suggested use: campaign card, featured recommendation card, special collection card

## Runtime Strategy

- Homepage repeated cards should use the `lite.svg` version first
- PNG versions should be reserved for low-frequency emphasis cards or future dedicated modules
- Frame overlays should be decorative only:
  - absolute positioning
  - `pointer-events: none`
  - no layout dependency

## Current Homepage Mapping

- `匠心优品` -> `home-shop-card-frame.svg`
- `精选教程` -> `home-course-card-frame.svg`
- `文化速读` -> `home-article-card-frame.svg`

## Notes

- Do not use all three frame styles in the same repeated list
- Prefer one frame family per module to avoid visual noise
- If a card contains dense text or strong photography, reduce frame opacity before changing layout
