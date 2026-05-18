# Mainland Access Performance Plan

## Goal

Improve perceived and real performance for users accessing `sslyapp` from mainland China without migrating the Supabase backend.

This plan keeps the current product direction unchanged:

- Supabase remains the primary database and auth backend
- existing page structure and product flows stay intact
- optimization work is done in small, reversible steps

## Success Criteria

The plan is considered effective when most mainland users can feel these changes:

1. homepage opens faster and stops feeling "stuck on first screen"
2. large images and covers load progressively instead of blocking the page
3. teaching/store/homepage card images become visibly faster
4. repeat visits become much faster because caching starts working well
5. Tencent Cloud deployment stays simple and maintainable

## Constraints

- Do not do a backend migration just for performance
- Do not break current Supabase data flows
- Prefer low-risk, high-yield changes first
- Prefer reversible changes over one-shot large rewrites

## Current Real Bottlenecks

Based on the current codebase and assets, the main bottlenecks are:

### 1. Heavy homepage media

- `public/home-backgrounds/home-page-full-01.png` is still large
- `public/article-banners/*.png` are very large for mobile delivery
- some course/product visuals are acceptable in dimension but still too heavy in bytes

### 2. Homepage is still forced dynamic

- `app/page.tsx` uses `dynamic = "force-dynamic"`
- this weakens cache reuse and makes the homepage more dependent on server response time

### 3. Cross-border access path

- frontend users in mainland may request:
  - Tencent Cloud deployed app
  - Supabase-backed APIs
  - Supabase storage or other remote media
- this mixed path can make the first load feel slow even when the app itself is functional

### 4. Homepage data aggregation is still relatively heavy

- `/api/home` fetches courses, products, product media, and culture articles together
- this is reasonable for product structure, but it is not ideal for weakest-network first paint

## Execution Strategy

Work in 4 phases. Do not skip forward unless the current phase has been measured.

---

## Phase 1: Asset Compression and Delivery Cleanup

### Objective

Reduce the weight of the assets that hurt first paint the most.

### Tasks

1. audit all homepage and teaching/store first-screen images
2. convert oversized PNG assets to WebP or AVIF where practical
3. keep transparent PNG only when transparency is truly needed
4. compress article banner images to a mobile-friendly byte size
5. compress course cover images and product cards further if quality remains acceptable

### Priority Order

1. `public/article-banners/*`
2. `public/home-backgrounds/*`
3. `public/course-covers/*`
4. homepage/store/teaching hero and first-card assets

### Recommended Asset Targets

- first-screen banner image: ideally `200KB - 500KB`
- background image: ideally `< 250KB` when possible
- course/product card images: ideally `80KB - 220KB`

### Acceptance Check

- homepage should visually remain consistent
- file weights should drop materially
- no broken image references
- no obvious quality collapse on mobile

---

## Phase 2: Static Resource Acceleration via Tencent Cloud

### Objective

Move static media delivery closer to mainland users without changing core backend ownership.

### Tasks

1. create a dedicated Tencent Cloud COS bucket for app media
2. bind Tencent Cloud CDN to that bucket
3. migrate high-impact static assets first:
   - homepage banners
   - homepage backgrounds
   - course covers
   - product first-screen images where practical
4. update image URLs in a controlled way
5. keep fallback compatibility during the transition

### Scope Rule

Move static media first. Do not move database/auth logic in this phase.

### Acceptance Check

- media loads from Tencent Cloud CDN URLs
- image access from mainland is noticeably faster
- old asset paths can be rolled back if needed

---

## Phase 3: Homepage Rendering and Cache Optimization

### Objective

Make the homepage more cache-friendly and less dependent on per-request server rendering.

### Tasks

1. evaluate removing `dynamic = "force-dynamic"` from `app/page.tsx`
2. keep homepage on ISR/cache-first behavior where possible
3. verify `/api/home` cache headers are still correct after the change
4. make sure homepage content freshness remains acceptable for the product

### Expected Direction

Preferred direction:

- homepage shell becomes more static/cacheable
- data freshness is handled by revalidation instead of forced dynamic rendering

### Acceptance Check

- homepage still shows real content
- repeat visits are faster
- first-byte and first-screen feel improved
- no regression in homepage data correctness

---

## Phase 4: API Payload and Progressive Loading Optimization

### Objective

Reduce the amount of work required before the user sees useful content.

### Tasks

1. review `/api/home` response payload size
2. keep first-screen essentials only in the initial request
3. defer lower-priority sections when appropriate
4. reduce unnecessary data fields returned to the client
5. confirm card lists do not fetch more than needed for first paint

### Candidate Changes

- first screen first, lower sections later
- keep homepage featured cards small and focused
- avoid over-fetching media lists when only first image is needed

### Acceptance Check

- homepage visible content appears earlier
- user can start interacting before the whole page has fully finished loading
- no perceived regression in content completeness

---

## Optional Phase 5: Video Delivery Optimization

### Objective

Improve teaching-page media responsiveness after image/static wins are already captured.

### Tasks

1. separate video-cover optimization from video-file optimization
2. keep covers on Tencent Cloud CDN
3. evaluate actual video host latency for mainland users
4. only upgrade video delivery if image/static optimization is still not enough

### Note

This phase is optional and should not be the first move.

## Recommended Execution Order

Use this strict order unless new evidence changes the priority:

1. compress homepage and banner media
2. move static media to Tencent Cloud COS + CDN
3. remove or relax homepage forced dynamic rendering
4. slim `/api/home` and defer lower-priority content
5. only then revisit video delivery

## Measurement Checklist

For each phase, check at least:

1. mainland mobile first-screen feeling
2. homepage image visible load speed
3. teaching/store card image speed
4. repeat-visit speed
5. deployment complexity increase or decrease

## Practical Work Rules

- make one small batch of changes at a time
- deploy after each completed batch
- compare before/after using the same network conditions if possible
- do not mix visual redesign with performance work in the same batch
- keep rollback easy

## Suggested Batch Breakdown

### Batch A

- compress homepage background and article banners
- verify no visual break

### Batch B

- move those assets to Tencent Cloud COS + CDN
- update references

### Batch C

- evaluate and change homepage rendering mode
- verify cache behavior

### Batch D

- reduce homepage payload and secondary section blocking

### Batch E

- optimize teaching/store remaining first-screen media

## Risks and Rollback

### Main Risks

- compressed assets become visually unacceptable
- CDN path replacement misses some references
- homepage cache changes cause stale content confusion
- mixed asset sources become hard to track

### Rollback Rules

1. keep original assets until the new batch is verified
2. replace asset references in small groups, not all at once
3. change homepage rendering mode in one isolated commit
4. keep each phase independently reversible

## Current Progress Snapshot

Completed so far:

- homepage background has been switched to a lighter asset
- homepage article banners have been compressed and switched to lighter files
- homepage no longer forces `dynamic = "force-dynamic"`
- lighter `.jpg` variants have been prepared for `course-covers/` and `culture-covers/`
- runtime asset resolution now tolerates older `.png` data while preferring lighter `.jpg` assets
- the codebase is prepared for future Tencent Cloud static acceleration through `NEXT_PUBLIC_STATIC_ASSET_BASE_URL`

## Current Recommended Next Step

Continue with **Phase 2, Batch B**:

- create Tencent Cloud COS bucket for static assets
- upload `article-banners/`, `home-backgrounds/`, `course-covers/`, `culture-covers/`
- bind Tencent Cloud CDN
- switch the project with `NEXT_PUBLIC_STATIC_ASSET_BASE_URL`

That is now the highest-yield next step because the easiest local media wins have already been captured.
