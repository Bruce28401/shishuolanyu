# Project Handover Summary

## Project Positioning

This project is an indigo-dyeing culture app built with Next.js and Supabase. It is part cultural presentation app, part course platform, part store, and part experimental interactive product.

From the current codebase, the app is not a single-purpose site. It contains several product layers at once:

- culture and article pages
- teaching and course detail pages
- store and product detail pages
- AI creation entry points
- game/workshop themed modules
- user center, favorites, cart, notifications, and admin pages

## Tech Stack

- Next.js 14 App Router
- React 18
- TypeScript
- Tailwind CSS
- Radix UI based component layer
- Supabase for database, auth, and storage
- Vercel for deployment
- Vitest and Playwright for testing

## Main Code Areas

- `app/`: routes and page-level features
- `components/`: reusable UI and feature components
- `hooks/`: data and interaction hooks
- `lib/`: utilities, service helpers, and shared config
- `supabase/`: schema, policies, and migrations
- `scripts/`: setup, import, verification, and maintenance scripts
- `docs/`: active docs plus archived development history

## Key Product Modules

- `app/store`, `app/api/products`: store, product detail, and product management
- `app/teaching`, `app/api/courses`: courses, details, and related media
- `app/culture`: cultural content and articles
- `app/profile`, `app/cart`, `app/checkout`: user and purchase flow
- `app/admin`: visible admin-side management pages
- `app/game`, `app/workshop`, `app/drift`, `app/museum`: themed experiential routes
- `app/welcome`, `components/welcome`: welcome/onboarding experience

## What Changed Recently

Recent development history shows several repeated themes:

- replacing placeholder experiences with stronger branded UI
- fixing broken routes, back navigation, and dead-end pages
- moving toward real Supabase-backed data instead of mock content
- refining card layouts, homepage hierarchy, and responsive behavior
- cleaning the repository so runtime code, historical notes, and external reference materials are more clearly separated

## Current Priorities

The main roadmap is already captured in [product-revamp-roadmap.md](./product-revamp-roadmap.md). In practical terms, the next important priorities are:

1. finish interaction completeness
2. replace remaining mock or weak content with real data
3. improve media quality and course-to-video correctness
4. continue the visual polish of welcome, homepage, store, and culture sections
5. prepare cleaner graduation-project support materials outside runtime code paths

## How To Start Developing Quickly

1. Configure `.env.local` with Supabase keys.
2. Run `npm install`.
3. Run `npm run cli:check-env`.
4. Confirm Supabase schema/migrations are applied.
5. Start with `npm run dev`.
6. Use `npm run build` and `npm test` before and after structural changes.

## How To Read The Docs Folder

- Start with [README.md](./README.md)
- Use active top-level docs for setup and operations
- Use `docs/archive/` only when you need historical troubleshooting context

## Current Documentation Strategy

The docs folder is now treated as two layers:

- active operational docs at the top level
- archived process history in subfolders

That keeps the repo easier to understand without losing the reasoning behind earlier fixes.

