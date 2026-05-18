# Performance Audit And Optimization Plan

## Goal

Improve perceived loading speed for local development, future Tencent Cloud deployment, and mobile users by reducing request count, shrinking media cost, and adding cache-friendly data paths.

## Current Findings

### 1. Local development amplifies slowness

- `next dev` is slower than production by design.
- First route visits compile code on demand.
- Local machine performance and local network quality both affect page feel.

### 2. Homepage had too many first-load requests

Before this round, the homepage fetched:

- courses via `/api/courses`
- products directly from Supabase in the browser
- articles directly from Supabase in the browser
- banner data directly from Supabase in the browser

This increased:

- request count
- time-to-content
- client-side data orchestration cost
- dependence on the current network path to Supabase

### 3. Remote images were bypassing Next image optimization

`OptimizedImage` treated all remote images as `unoptimized`, which meant:

- original remote images could be downloaded directly
- no Next.js resizing/compression pipeline for many key visuals
- larger payloads on list pages and detail pages

### 4. Video player loaded real video too early

The previous video component mounted the `<video>` element immediately when a URL existed.
That can trigger metadata/network work before the user actually intends to play.

### 5. Image `sizes` hints were missing in several homepage sections

Without explicit `sizes`, `next/image` may choose larger assets than needed.
This is especially wasteful in:

- course cards
- product cards
- article list thumbnails

## Implemented In This Round

### A. Homepage aggregation endpoint

Added:

- [app/api/home/route.ts](/C:/Users/lsh/Desktop/sslyapp/app/api/home/route.ts)

What it does:

- aggregates homepage courses, products, articles, and banners on the server
- returns one payload instead of multiple browser-side requests
- adds cache headers

Expected benefit:

- fewer homepage requests
- less browser-side waiting
- more stable performance across local and server environments

### B. Homepage now uses the aggregated endpoint

Updated:

- [components/pages/home-page-client.tsx](/C:/Users/lsh/Desktop/sslyapp/components/pages/home-page-client.tsx)

What changed:

- replaced multi-source client fetch logic with one `/api/home` request
- added safe cancellation guard for unmount
- added `sizes` hints to banner, course, product, and article images

Expected benefit:

- cleaner first-screen loading
- less duplicated work in the browser
- smaller image downloads on mobile

### C. Remote image optimization fixed

Updated:

- [components/ui/optimized-image.tsx](/C:/Users/lsh/Desktop/sslyapp/components/ui/optimized-image.tsx)

What changed:

- remote HTTP/HTTPS images are no longer automatically forced to `unoptimized`
- only `data:`, `blob:`, and `svg` cases bypass optimization now

Expected benefit:

- Next.js can resize/compress many remote images properly
- major improvement potential for card/detail imagery

### D. Video loads only when the user actually plays

Updated:

- [components/ui/video-player.tsx](/C:/Users/lsh/Desktop/sslyapp/components/ui/video-player.tsx)

What changed:

- video element is not mounted until user interaction
- `preload="none"` added
- metadata/event handling cleaned up
- previous event cleanup bug fixed

Expected benefit:

- lower first-render cost on pages with video
- reduced unnecessary media requests

### E. Added cache headers to list APIs

Updated:

- [app/api/courses/route.ts](/C:/Users/lsh/Desktop/sslyapp/app/api/courses/route.ts)
- [app/api/products/route.ts](/C:/Users/lsh/Desktop/sslyapp/app/api/products/route.ts)

What changed:

- `revalidate = 120`
- `Cache-Control: public, s-maxage=120, stale-while-revalidate=600`

Expected benefit:

- better repeat-load performance after deployment
- more cache-friendly CDN/server behavior

## Performance Checklist

### Already completed

- homepage request aggregation
- homepage image `sizes` tuning
- list API cache headers
- remote image optimization fix
- click-to-load video strategy

### Recommended next actions

#### Priority 1

- Compress and standardize all homepage, course, product, and article images.
- Replace oversized source images with mobile-appropriate assets.
- Audit Supabase Storage media dimensions and file size.

#### Priority 2

- Add server-side aggregation/caching to store list pages and culture list pages.
- Reduce random fallback/generated values on client where not necessary.
- Review pages that still fetch directly from browser to Supabase for public content.

#### Priority 3

- Introduce progressive image placeholders for critical cards where visual jump is noticeable.
- Consider splitting comments/recommendations into deferred loading on detail pages.
- Review game-related pages separately because they have different data patterns.

## Tencent Cloud Impact

Deploying to Tencent Cloud will help, but only part of the problem automatically.

### Likely improved after deployment

- no `next dev` overhead
- stronger server environment than local machine
- better repeat-load caching
- more stable access for mainland users to the frontend server

### Not automatically solved

- Supabase network latency
- oversized remote images
- heavy videos
- poor asset organization

### Best practical approach

1. Deploy frontend to Tencent Cloud.
2. Keep Supabase temporarily.
3. Continue optimizing image/video assets.
4. Re-test real-user speed after deployment.
5. Only then decide whether backend/media migration is necessary.

## Verification

After this optimization round, run:

- `npm run build`
- core homepage smoke test
- visual checks for homepage, product detail, and video blocks

## Notes For Future Rounds

- Media asset cleanup may produce the biggest real-world gain from this point onward.
- If needed, the next best engineering move is to build more aggregated cached APIs for high-traffic entry pages.
