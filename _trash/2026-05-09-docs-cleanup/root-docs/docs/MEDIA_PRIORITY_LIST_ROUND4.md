# Media Priority List Round 4

## Purpose

List the highest-value image cleanup targets based on current project structure and likely user-facing impact.

## Highest Priority

### 1. Duplicated large game assets

These files are currently the heaviest local assets and appear duplicated between source and deployed directories.

- `public/game-assets/商店背景.png` about `2.09 MB`
- `游戏素材/商店背景.png` about `2.09 MB`
- `public/game-assets/卡通人物01无背景.png` about `2.07 MB`
- `游戏素材/卡通人物01无背景.png` about `2.07 MB`
- `public/game-assets/卡通人物01.png` about `1.36 MB`
- `游戏素材/卡通人物01.png` about `1.36 MB`

Action:

- confirm which copy is the real source
- compress the deployed version first
- remove redundant duplicates after verification

## Medium Priority

### 2. Welcome screen images

These are not huge, but they are full-screen and shown early.

- `public/welcome/slide-02.png` about `509 KB`
- `public/welcome/slide-03.png` about `454 KB`
- `public/welcome/slide-01.png` about `440 KB`
- `public/welcome/slide-04.png` about `377 KB`

Action:

- test `webp` conversions
- keep visual quality, but try to bring each image down further if possible

## Lower Priority

### 3. General public JPG content images

Most current article/product JPGs are much healthier than the big PNG assets.
Still worth normalizing later, especially if new media is uploaded without compression.

Examples:

- `public/ancient-indigo-dyeing-history-silk-road.jpg` about `303 KB`
- `public/wax-resist-dyeing-technique.jpg` about `273 KB`
- `public/traditional-wax-resist-cushion.jpg` about `258 KB`

## Rule Of Thumb

When deciding what to optimize first:

1. files already used in current pages
2. full-screen assets
3. duplicated assets
4. files above `500 KB`
5. transparent PNGs that may be convertible or resizable

## Tool

Use:

- [audit-media-assets.ps1](/C:/Users/lsh/Desktop/sslyapp/scripts/dev-tools/audit-media-assets.ps1)

Example:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\dev-tools\audit-media-assets.ps1
```
