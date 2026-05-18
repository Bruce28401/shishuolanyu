# Tencent Cloud Purchase Summary

## Purpose

This note records the current Tencent Cloud server selection decision for the app so deployment work can continue later without re-evaluating the same choices.

## Current Conclusion

The current Tencent Cloud direction is reasonable and can be used as the baseline purchase plan for the first deployment attempt.

Recommended current selection:

- Product: `Lighthouse`
- Creation mode: `Based on operating system image`
- OS: `Ubuntu 22.04 LTS`
- Region: `Hong Kong (China)`
- Billing cycle: `1 month`
- Quantity: `1`
- Server name: `sslyapp`

## Current Package Choice

The currently selected package is:

- `54 RMB / month`
- `2 vCPU`
- `2 GB RAM`
- `50 GB SSD`
- `30 Mbps peak bandwidth`
- `1 TB / month traffic`

This is the current recommended balance point for the project.

It is more comfortable than the minimum package, while still keeping the first deployment cost low.

## Why This Choice Was Recommended

### 1. Region

`Hong Kong (China)` is the preferred first deployment region because:

- mainland users can usually access it directly
- it avoids the immediate complexity of mainland ICP filing
- it is more practical for a Next.js + Supabase project than starting with a mainland server

### 2. Operating System

`Ubuntu 22.04 LTS` was chosen because:

- it is stable
- deployment tutorials are abundant
- Node.js, Nginx, PM2, and SSL setup are straightforward on it

### 3. Product Type

`Lighthouse` was chosen instead of `CVM` because:

- the control panel is simpler
- it is sufficient for the current scale of the project
- it is better for a first deployment and short-term trial

## Comparison of Package Options

### Minimum package: `38 RMB / month`

Configuration:

- `2 vCPU`
- `2 GB RAM`
- `40 GB SSD`
- `20 Mbps`
- `0.5 TB / month`

Obvious impact:

- slower `npm install` and `npm run build`
- less memory headroom during build and update
- more likely to feel pressure when several users access the site at the same time

Light impact:

- less room for logs, cache, and temporary build files
- lower traffic allowance
- future upgrades may come sooner

Judgment:

- usable for short-term testing and demonstration
- acceptable if budget is very tight
- not the most relaxed option for repeated deployment and iteration

### Current selected package: `54 RMB / month`

Configuration:

- `2 vCPU`
- `2 GB RAM`
- `50 GB SSD`
- `30 Mbps`
- `1 TB / month`

Judgment:

- currently the best balance of cost and practical deployment comfort
- suitable for the first real online deployment attempt

### Higher package: `90 RMB / month`

Configuration:

- `2 vCPU`
- `4 GB RAM`
- `70 GB SSD`
- `30 Mbps`
- `2 TB / month`

Judgment:

- the safest option among the three
- better if more frequent builds, more concurrent access, or longer-term use is expected

## Login Method Recommendation

Current page status:

- login method can be `auto-generated password`, `custom password`, or `SSH key`

Recommended choice:

- prefer `custom password` for the first deployment

Reason:

- easier for the first login
- easier to record and manage during initial setup

## Options That Can Stay Unchecked For Now

These do not need to be enabled during the first purchase:

- automatic renewal
- one-click domain resolution
- extra shared storage package

Reason:

- the goal of the first purchase is only to get one clean server online
- domain binding, storage expansion, and renewal strategy can be handled later

## Can Supabase Continue To Be Used

Yes.

At the current stage, the project does not need to migrate away from Supabase.

Recommended architecture:

- frontend and Node service on Tencent Cloud Lighthouse
- database, auth, and related backend capabilities continue on Supabase

This is the simplest current path.

## Network Environment Conclusion

The current plan does not assume VPN as a deployment requirement.

Expected usage pattern:

- Tencent Cloud Hong Kong server accesses Supabase over normal public network
- no special private line setup is planned at this stage

## Follow-Up Work For Later

When deployment work actually begins, continue in this order:

1. purchase and initialize the server
2. log in through SSH
3. install Node.js, Nginx, and PM2
4. upload project code
5. configure environment variables
6. run `npm install`
7. run `npm run build`
8. run `npm run start`
9. configure Nginx reverse proxy
10. bind domain and SSL if needed

## Final Recommendation

If deployment is not started immediately, keep the current purchase decision as:

- `Lighthouse`
- `Ubuntu 22.04 LTS`
- `Hong Kong (China)`
- `54 RMB / month package`
- `1 month`
- `1 server`

This can be treated as the default deployment purchase plan unless later testing changes the resource estimate.
