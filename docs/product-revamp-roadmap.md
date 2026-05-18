# Product Revamp Roadmap

## Purpose

This document is used to plan the next stage of product refinement for the app. It focuses on visual quality, interaction completeness, real data replacement, content quality, media correctness, and graduation-project documentation. It is intentionally written as a living draft so we can keep improving it step by step.

## Core Goals

1. Upgrade the app from "prototype with many functions" to "polished product with consistent experience".
2. Replace placeholder behavior, mock data, and low-quality content with production-ready assets and real Supabase data.
3. Improve visual quality, navigation completeness, and content credibility.
4. Separate product code from thesis materials and standardize naming and structure.
5. Build a parallel documentation track for graduation-project delivery.

## Overall Strategy

The work should not be done as scattered fixes. It should be handled in five coordinated tracks:

1. Brand and visual system
2. Interaction and route completeness
3. Real data and content governance
4. Media and course correctness
5. Graduation-project documentation and repository cleanup

## Task Breakdown

### 1. Design a logo

#### Objective

Create a logo that matches the app's positioning around indigo dyeing, cultural heritage, craft, and modern product presentation.

#### Planned Output

- A primary logo for app header and splash/welcome page
- A simplified icon version for favicon, small navigation, and launcher usage
- A basic brand usage note with color, spacing, and background rules

#### Design Direction

- Keep the visual language tied to indigo, textile, water, dyeing, handcraft, or seal-style cultural identity
- Avoid generic AI-looking badges or overly game-like icons
- Balance "cultural elegance" with "mobile product usability"

#### Acceptance Criteria

- Works on light backgrounds and dark/gradient backgrounds
- Readable at small sizes
- Can be reused in header, favicon, app launcher, loading page, and share preview

### 2. Add an artistic welcome page

#### Objective

Create a dedicated welcome or opening page with stronger atmosphere and better first impression.

#### Planned Output

- One welcome page before entering the main app or as an optional entry page
- Strong visual composition, typography, and motion
- Clear primary actions such as "Enter App", "Explore Courses", "Visit Store"

#### Design Direction

- Emphasize indigo craft atmosphere, texture, handmade feeling, and cultural depth
- Use intentional typography, layered background, and restrained animation
- Avoid default template look

#### Acceptance Criteria

- Mobile-first layout works cleanly
- Visual style matches the rest of the app after refinement
- Entry actions are all functional and route correctly

### 3. Make menus and commands actually usable

#### Objective

Audit and repair all non-working menus, buttons, and dead-end pages.

#### Scope

- Header actions
- Bottom navigation
- Profile menu entries
- Admin menu entries
- Contact page
- Search shortcuts
- Home quick-entry cards
- Buttons that currently render but do not navigate or trigger real actions

#### Specific Concerns

- Some menus/buttons cannot be entered
- Some pages, such as "Contact Us", have no obvious back navigation
- Some routes may exist visually but not be functionally complete

#### Planned Work

- Build a clickable-route inventory
- Mark each item as working, partially working, dead route, placeholder, or hidden
- Repair missing navigation, missing back buttons, missing loading states, and broken empty states

#### Acceptance Criteria

- Every visible interactive entry has a meaningful action
- No major dead-end page without back navigation
- All menu items are either functional or intentionally hidden

### 4. Improve layout and visual quality

#### Objective

Refine pages that still feel rough, crowded, inconsistent, or low-end.

#### Focus Areas

- Homepage hierarchy
- Store cards
- Course detail layout
- Article list/detail readability
- Profile pages
- Admin views where users can directly see poor spacing or weak visual hierarchy

#### Design Principles

- Better spacing rhythm
- Cleaner typography hierarchy
- Better card proportions
- Better image cropping
- More consistent section headers and button language
- Reduce "patchwork" feeling between old and new pages

#### Acceptance Criteria

- Core pages look intentionally designed
- Similar modules follow similar layout rules
- Visual quality feels consistent across homepage, store, teaching, culture, and profile

### 5. Remove mock data and switch to real Supabase data

#### Objective

Eliminate remaining fake/demo/sample content in the user-facing product and replace it with real database-backed content.

#### Scope

- Products
- Courses
- Articles
- Favorites-related displays
- Recommended sections
- Banners
- Search results
- Any hardcoded placeholders currently shown to users

#### Planned Work

- Audit mock data files and hardcoded arrays
- Identify which are temporary UI fallback only and which are actually rendered in production
- Replace them with real Supabase queries and controlled fallbacks
- Keep placeholders only for loading/error states, not as fake business content

#### Acceptance Criteria

- User-facing content comes from Supabase wherever business data is expected
- No fake product/course/article appears in production unless explicitly marked as seed/demo content

### 6. Upgrade products, images, and articles

#### Objective

Improve the quality of visual assets and editorial content so the app looks premium and trustworthy.

#### Product and Image Direction

- Review all product images and article cover images
- Remove low-quality, irrelevant, distorted, or visually weak images
- Replace with better assets aligned to brand tone
- Standardize cover proportions and cropping behavior

#### Article Direction

- Replace weak placeholder articles with genuinely relevant content
- Curate topics related to indigo dyeing, textile craft, heritage, design, workshops, artisans, and contemporary applications
- Rewrite or edit article content for clarity, quality, and consistency

#### Important Note

If we source images or article materials from the web later, we should separately track:

- copyright and licensing
- source links
- attribution requirements
- whether the content can be commercially or publicly displayed

#### Acceptance Criteria

- Homepage, store, and culture sections no longer feel "cheap" because of weak imagery/content
- Content quality supports the product tone
- Covers and copy are visually and editorially consistent

### 7. Make tutorial videos match their categories correctly

#### Objective

Ensure each teaching page shows the correct video and corresponding material.

#### Planned Work

- Build a mapping table for course category -> course detail -> video asset -> cover -> title -> description
- Check for mismatches, reused wrong videos, and mislabeled course media
- Verify page routes and API responses match the intended course identity

#### Acceptance Criteria

- No cross-wired teaching video
- Course title, cover, metadata, and video are aligned

### 8. Remove overly verbose AI-generated explanatory text

#### Objective

Trim redundant explanation text that makes the interface feel bloated or obviously AI-generated.

#### Scope

- AI create page
- product intro sections
- empty-state text
- long helper paragraphs
- duplicated descriptions on teaching/store/culture pages

#### Editing Principle

- Keep text useful, concise, and human
- Preserve necessary instruction copy
- Remove decorative verbosity

#### Acceptance Criteria

- Interface text feels cleaner and more intentional
- Pages become easier to scan

### 9. Complete graduation-project text materials

#### Objective

Prepare complete written materials required for graduation design, while reducing AI-detection risk by basing the writing on the actual code and then manually refining it.

#### Required Themes

- research background
- problem analysis
- product positioning
- app information architecture
- functional modules
- technical architecture
- technical route
- UI style and visual system
- database design
- implementation summary
- testing and deployment

#### Recommended Writing Process

1. Extract factual structure from the codebase and existing documents
2. Generate a rough draft only as raw material
3. Rewrite manually in a more natural, project-authentic style
4. Align wording with actual implemented features
5. Avoid directly copying generated text into final thesis materials

#### Output Direction

- Product-style documents
- Graduation-project supporting materials
- More detailed module introductions than current scattered notes

#### Acceptance Criteria

- Materials are complete, detailed, and tied to the actual app
- Writing sounds human-edited rather than directly pasted from AI

### 10. Keep thesis materials out of code files and standardize English naming

#### Objective

Separate code and paper materials clearly, and normalize filenames toward English naming to reduce maintenance risk.

#### Planned Work

- Move thesis-related files out of code-facing paths
- Keep documentation organized under dedicated non-runtime directories
- Standardize naming conventions for files and folders used by code
- Use batch-assisted refactor for renaming rather than manual one-by-one changes

#### Risks

- File renaming can break imports, route assumptions, scripts, and content references
- Some Chinese filenames may also be referenced in docs, scripts, or launcher files

#### Execution Rule

- Do not mass-rename blindly
- First build a file-reference map
- Then rename in batches with reference updates
- Verify with search, tests, and route checks after each batch

#### Acceptance Criteria

- Runtime code paths use stable, consistent names
- Thesis materials are separated from product code
- No broken imports or route regressions after renaming

## Recommended Phases

### Phase 1: Product baseline cleanup

- Audit non-working routes, menus, and buttons
- Add missing back navigation
- Remove the most obvious placeholder/mock user-facing content
- Trim overlong AI-style explanatory text

### Phase 2: Data and correctness

- Replace remaining mock content with real Supabase data
- Fix course/video/category mismatches
- Audit and stabilize content loading logic

### Phase 3: Visual upgrade

- Design logo
- Design and implement welcome page
- Improve homepage and core page layout quality
- Unify card, spacing, and typography system

### Phase 4: Content quality uplift

- Curate better images
- Curate and rewrite better articles
- Improve product presentation quality

### Phase 5: Documentation and repository governance

- Complete graduation-project documents
- Separate thesis materials from code-facing areas
- Standardize English naming with safe refactors

## Priority Order

If we want the fastest visible improvement, the current recommended order is:

1. Fix dead routes, broken buttons, and missing back navigation
2. Replace mock data with real Supabase data
3. Correct video/course/content mismatches
4. Improve low-quality images and weak article content
5. Add welcome page and logo
6. Polish layout and typography further
7. Complete graduation-project documents
8. Clean up naming and separate thesis materials safely

## Execution Notes

### Notes for asset and article collection

- Do not directly import random web images into the project without checking usage rights
- Prefer a tracked asset list with source, license, and intended page
- Prefer editing and curating fewer high-quality items rather than adding many mediocre ones

### Notes for AI-assisted writing

- AI can help form a first draft based on the real code
- Final graduation text should be manually rewritten and expanded
- Avoid leaving obviously AI-generated repetition, generic phrasing, or inflated descriptions

### Notes for data migration

- Sample seed content may still be useful for local testing, but should not remain as visible production content
- Seed/demo content should be explicitly labeled and isolated if retained

### Notes for renaming

- Batch renaming should be done together with import/path updates
- Each rename batch should be verified with search, build, and tests

## Suggested Working Checklist

### Product experience

- [ ] Route and button audit
- [ ] Back-navigation audit
- [ ] Contact page completion
- [ ] Homepage visual review
- [ ] Core page typography review

### Data and content

- [ ] Mock data inventory
- [ ] Supabase source mapping
- [ ] Product data cleanup
- [ ] Article data cleanup
- [ ] Course/video mapping verification

### Brand and design

- [ ] Logo exploration
- [ ] Welcome page concept
- [ ] UI spacing system refinement
- [ ] Image quality replacement plan

### Documentation and structure

- [ ] Graduation-document outline
- [ ] Code-derived product doc draft
- [ ] Thesis material directory strategy
- [ ] English filename refactor plan

## Next Recommended Document Additions

This roadmap is the master overview. Later we should split it into dedicated supporting documents:

- `docs/route-audit-checklist.md`
- `docs/real-data-migration-plan.md`
- `docs/content-curation-plan.md`
- `docs/logo-and-visual-system.md`
- `docs/graduation-doc-outline.md`
- `docs/safe-rename-plan.md`

## Current Status

Status on 2026-04-29:

- Planning document created
- Waiting for phased execution and detailed subtask breakdown
