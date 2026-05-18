# Media Asset Cleanup Guide

## Goal

Reduce real-world page load time by shrinking oversized images, removing duplicate assets, and standardizing media output before upload or deployment.

## Why This Matters

Code-side optimization helps, but large media files still dominate:

- homepage banners
- product cover images
- course thumbnails
- welcome screens
- game visual assets

If the original files are too large, pages will still feel slow even after pagination, lazy loading, and caching improvements.

## Local Audit Findings

Based on the current project scan, the heaviest local files are concentrated in duplicated game assets and welcome visuals.

Top examples:

- `public/game-assets/商店背景.png` about `2.09 MB`
- `游戏素材/商店背景.png` about `2.09 MB`
- `游戏素材/卡通人物01无背景.png` about `2.07 MB`
- `public/game-assets/卡通人物01无背景.png` about `2.07 MB`
- `游戏素材/卡通人物01.png` about `1.36 MB`
- `public/game-assets/卡通人物01.png` about `1.36 MB`

This shows two immediate issues:

- several large PNG files are duplicated across source and public directories
- some UI-facing assets are still much heavier than ideal for mobile-first delivery

## Priority Rules

### Priority A

Compress any image above `500 KB` that appears in user-facing pages.

### Priority B

Review all duplicated assets between:

- `public/`
- `游戏素材/`
- `课程视频及商品素材/`

Keep one source-of-truth file where possible.

### Priority C

Prefer:

- `webp` for normal photos and illustrations
- `png` only when transparency is necessary
- smaller export dimensions for mobile cards and thumbnails

## Recommended Size Targets

### Homepage and list cards

- ideal: `60 KB` to `180 KB`
- upper limit: `250 KB`

### Product detail main images

- ideal: `150 KB` to `350 KB`
- upper limit: `500 KB`

### Welcome / splash full-screen images

- ideal: `180 KB` to `400 KB`
- upper limit: `500 KB`

### Decorative game assets

- depends on use, but try to keep each commonly loaded asset under `400 KB`

## Practical Workflow

1. Audit large local assets.
2. Identify whether each asset is:
   - currently used in UI
   - backup/reference only
   - duplicated
3. For used assets:
   - resize to intended display dimensions
   - export to `webp` when transparency is not needed
   - re-test visual quality on phone-sized viewport
4. For duplicate assets:
   - keep the source version
   - keep the deployed `public` version only if necessary
   - archive or remove extras after confirmation

## Current High-Value Targets

### 1. Game assets

These are currently the heaviest local image group.
Start with:

- `商店背景.png`
- `卡通人物01无背景.png`
- `卡通人物01.png`

### 2. Welcome images

Current welcome images are acceptable, but still worth converting to smaller optimized outputs if quality remains good.

### 3. Public content photos

Article and product supporting JPGs in `public/` are already more reasonable, but can still be standardized later.

## Tooling Added

Use this local audit script:

- [audit-media-assets.ps1](/C:/Users/lsh/Desktop/sslyapp/scripts/dev-tools/audit-media-assets.ps1)

Example:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\dev-tools\audit-media-assets.ps1
```

## What To Do With Supabase Assets

For files already stored in Supabase:

1. Export or identify the current originals.
2. Re-compress offline before re-uploading.
3. Keep consistent naming.
4. Prefer replacing oversized covers first, not every asset at once.

## Suggested Next Batch

- optimize duplicated game PNG assets
- optimize welcome images if quality holds
- audit product cover images currently used in homepage/store
- audit course thumbnails currently used in homepage/teaching
