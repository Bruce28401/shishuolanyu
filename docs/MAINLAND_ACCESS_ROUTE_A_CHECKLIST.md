# Mainland Access Route A Checklist

Last updated: 2026-05-09

## Purpose

This document is the practical checklist for improving mainland-China access speed under Route A.

Route A means:

- do not buy a new domain for now
- do not continue Tencent Cloud CDN or EdgeOne custom-domain setup for now
- keep the current live entry as `http://43.129.231.176:3000`
- continue improving real user speed with low-risk code, asset, and deployment optimization

This is the preferred route when time is tight and the current priority is:

1. keep the demo stable
2. reduce first-screen waiting
3. avoid introducing new infrastructure complexity

## Scope

Route A still allows meaningful performance optimization, but within these boundaries:

- keep Supabase unchanged
- keep Tencent Cloud server deployment unchanged
- do not depend on a new domain
- do not depend on CDN custom-domain access
- prefer changes that are reversible and easy to verify

## What Route A Can Still Improve

Even without a domain or CDN rollout, Route A can still improve:

1. homepage first-screen responsiveness
2. teaching/store/culture list loading speed
3. image loading behavior on mobile mainland networks
4. repeat-visit speed through cache-friendly rendering
5. perceived stability for judges and teachers during demos

## What Route A Does Not Try To Solve

Route A is intentionally not trying to solve these right now:

1. custom domain access
2. formal CDN domain switch
3. HTTPS/domain polish for the final public address
4. full static-asset migration onto Tencent Cloud acceleration

Those can be resumed later if needed.

## Current Baseline

Current baseline before further Route A work:

- current live access remains `http://43.129.231.176:3000`
- Tencent Cloud server deployment is already usable
- COS bucket for static assets has already been created
- static asset folders have already been uploaded into COS
- domain and CDN rollout has been intentionally paused
- homepage image work and some rendering/cache optimization have already been started
- teaching page has switched from `force-dynamic` to `revalidate = 120`
- homepage aggregate first-screen payload has already been trimmed conservatively
- image preloading range and image quality have already been tuned one round
- teaching and store list requests now fail faster on weak networks instead of waiting through an extra automatic retry

## Execution Order

Use this order under Route A unless a blocker appears:

1. stabilize current deployment and demo path
2. continue code-side rendering and cache optimization
3. continue image and first-screen asset slimming
4. reduce homepage and list API payload pressure
5. re-check mainland mobile access feeling

## Phase A1: Stabilize Current Demo Path

### Goal

Keep the current `IP + :3000` route stable and demo-safe.

### Tasks

1. verify `pm2` process remains online
2. verify `npm run build` can pass before redeploy
3. verify homepage, teaching, store, and culture can open normally
4. avoid further infrastructure changes during feature acceptance

### Acceptance

- `http://43.129.231.176:3000` opens reliably
- no new deployment-side regressions are introduced

## Phase A2: Rendering and Cache Optimization

### Goal

Reduce server-side pressure and improve repeat-visit speed without changing product structure.

### Tasks

1. continue removing unnecessary `force-dynamic` usage
2. prefer `revalidate` or cache-friendly rendering for list pages
3. keep API cache headers aligned with actual freshness needs
4. avoid introducing new server-only blocking work on first paint

### Acceptance

- repeat visits feel faster
- no stale-content confusion appears in critical pages

## Phase A3: Image and Asset Slimming

### Goal

Reduce the bytes and request pressure that mainland mobile users feel first.

### Tasks

1. continue auditing first-screen images in homepage, teaching, store, and culture
2. keep preferring lighter `.jpg` assets where visually acceptable
3. remove oversized PNG usage when transparency is not needed
4. continue tuning image quality conservatively
5. make sure lazy loading does not over-prefetch too many images

### Priority

1. homepage banners
2. homepage background
3. teaching course covers
4. culture article covers
5. store featured and first-grid images

### Acceptance

- no obvious visual collapse
- faster visible image appearance on mobile

## Phase A4: API Payload Slimming

### Goal

Reduce the amount of work required before useful content appears.

### Tasks

1. keep homepage aggregate payload lean
2. avoid over-fetching for first-screen sections
3. trim list-page responses only when field stability is confirmed
4. avoid risky schema assumptions that can cause API failures

### Important Rule

When slimming Supabase selects in this project:

- verify the real field stability first
- do not assume all environments have exactly the same schema
- prefer stability over aggressive field pruning during the final project stage

### Acceptance

- no "加载失败" regression caused by schema mismatch
- first-screen sections complete earlier

## Phase A5: Demo-Oriented Verification

### Goal

Verify the improvements from the perspective that actually matters: teacher and judge access.

### Tasks

1. test homepage on mainland mobile network
2. test teaching list and course detail open speed
3. test store list and product detail open speed
4. test culture list and article detail open speed
5. note the pages that still feel slow even if technically working

### Acceptance

- the app no longer feels stuck on first open
- visible content appears quickly enough for a demo

## Immediate Task Board

### Can do now

1. continue image-size audit for first-screen assets
2. review homepage aggregate payload and lower-priority sections
3. run focused build and lint checks before each deployment
4. verify whether culture first-screen images still need another conservative slimming pass

### Do carefully

1. field-level Supabase response slimming
2. further quality reduction for images
3. any further change that touches shared data-fetch hooks
4. remaining `force-dynamic` API routes, because they are currently user-state or auth-related

### Do not do now

1. buy a new domain just for this route
2. continue EdgeOne or CDN custom-domain setup
3. mix visual redesign with performance batches
4. move core backend logic away from Supabase

## Rollback Rules

If any Route A optimization causes instability:

1. rollback the last optimization batch
2. keep the current `IP + :3000` demo route usable first
3. do not stack multiple unverified performance edits before redeploy

## Next Recommended Action

The next best Route A action is:

1. keep the Tencent Cloud domain and CDN work paused
2. continue code-side mainland access optimization in small batches
3. validate each batch against homepage, teaching, store, and culture

That gives the best balance between speed gain and delivery stability at the current project stage.
