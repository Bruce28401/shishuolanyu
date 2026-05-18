# Tencent Cloud Static Acceleration Guide

Last updated: 2026-05-09

## Purpose

This guide is the practical execution document for speeding up mainland-China access to `sslyapp` by moving high-impact static assets onto Tencent Cloud COS + CDN.

This guide does **not** require migrating Supabase.

## What Has Already Been Prepared in Code

The current project has already been prepared for a low-risk CDN switch:

1. homepage heavy images have been compressed
2. course covers have lighter `.jpg` variants
3. culture covers have lighter `.jpg` variants
4. local asset aliasing already handles old `.png` paths
5. a static asset base URL layer is now available

That means:

- local development still works with current local paths
- when you later provide a Tencent Cloud CDN domain, the project can switch with one environment variable

## The Core Switch Variable

After Tencent Cloud COS + CDN is ready, you will use this environment variable:

```bash
NEXT_PUBLIC_STATIC_ASSET_BASE_URL=https://your-cdn-domain
```

Example:

```bash
NEXT_PUBLIC_STATIC_ASSET_BASE_URL=https://cdn.sslyapp.com
```

If this variable is empty, the project keeps using local asset paths.

If this variable is set, the project will prefer loading matching local public assets from that CDN domain.

## Recommended Migration Scope

Do not migrate everything at once.

Migrate in this order:

### Batch 1

- `article-banners/`
- `home-backgrounds/`

### Batch 2

- `course-covers/`
- `culture-covers/`

### Batch 3

- other first-screen assets used by homepage, teaching, and store

## What You Need To Do in Tencent Cloud

These are manual steps for you.

### Step 1: Create COS bucket

Create a COS bucket dedicated to static assets.

Recommended idea:

- one bucket just for website/app static media
- choose a region with good mainland access
- keep path structure clean

Recommended folder structure inside COS:

```text
article-banners/
home-backgrounds/
course-covers/
culture-covers/
```

### Step 2: Upload the prepared static assets

Upload these folders first:

```text
public/article-banners/
public/home-backgrounds/
public/course-covers/
public/culture-covers/
```

Important:

- keep the folder names unchanged
- keep file names unchanged
- especially keep `.jpg` files exactly as generated

### Step 3: Enable CDN

Bind Tencent Cloud CDN to the COS bucket.

Recommended:

- use a stable custom domain if possible
- enable caching for image/static content
- enable HTTPS

### Step 4: Confirm final CDN base URL

You need the final externally accessible CDN base URL, for example:

```text
https://cdn.sslyapp.com
```

## What You Need To Change on the Server

After CDN is ready, update the server environment file.

If your Tencent Cloud deployment uses `.env.local`, add:

```bash
NEXT_PUBLIC_STATIC_ASSET_BASE_URL=https://your-cdn-domain
```

Then redeploy:

```bash
cd /var/www/sslyapp
git pull origin main
npm install
npm run build
pm2 restart sslyapp --update-env
```

## Validation Checklist

After deployment, verify these:

1. homepage banner images load from the CDN domain
2. homepage background image loads from the CDN domain
3. teaching course covers load from the CDN domain
4. culture article covers load from the CDN domain
5. pages still open normally if some assets are cached and some are not

You can inspect browser requests and confirm they point to:

```text
https://your-cdn-domain/...
```

## Rollback Plan

If CDN switching causes any issue, rollback is simple:

1. remove or empty `NEXT_PUBLIC_STATIC_ASSET_BASE_URL`
2. rebuild and redeploy

Example rollback:

```bash
NEXT_PUBLIC_STATIC_ASSET_BASE_URL=
```

Then redeploy:

```bash
cd /var/www/sslyapp
npm run build
pm2 restart sslyapp --update-env
```

The app will fall back to local bundled asset paths.

## Notes About Current Behavior

### Course covers

Old stored `.png` paths are already tolerated.

The app currently auto-prefers matching `.jpg` files when possible, so you do **not** need to run SQL immediately just to benefit from the lighter files.

### Culture covers

Curated static article cover references have already been updated toward `.jpg`, and runtime asset resolution is compatible with old `.png` references.

## Best Practical Sequence

Use this sequence:

1. finish current code backup
2. create COS bucket
3. upload `article-banners`, `home-backgrounds`, `course-covers`, `culture-covers`
4. enable CDN
5. give the CDN domain to the project via `NEXT_PUBLIC_STATIC_ASSET_BASE_URL`
6. redeploy Tencent Cloud app
7. test homepage, teaching, culture on mobile mainland network

## What You Need To Send Me Next

When you are ready to continue, send me one of these:

1. the final CDN domain
2. a screenshot of your COS/CDN settings
3. the exact COS bucket path plan if you want me to verify it before upload

At that point I can help you do the final project-side switch cleanly.
