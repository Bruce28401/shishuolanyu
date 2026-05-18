# Deployment Status - 2026-05-06

## Scope

Tencent Cloud Lighthouse deployment for `sslyapp`.

## Instance

- Region: Hong Kong Zone 2
- Instance name: `Ubuntu-hDtF`
- Instance ID: `lhins-2oc1mzj9`
- Public IPv4: `43.129.231.176`

## Confirmed Good

These items were verified and do not need repeated re-checking unless configuration changes again:

1. App builds successfully on the server.
2. PM2 process `sslyapp` can run and reports `online`.
3. Nginx service is installed, enabled, and starts successfully.
4. Nginx site config exists at `/etc/nginx/sites-available/sslyapp`.
5. Nginx local reverse proxy works:
   - `curl http://127.0.0.1` returns `200 OK`
6. Next.js local app works:
   - `curl http://127.0.0.1:3000` returns homepage HTML
7. Homepage API works:
   - `curl http://127.0.0.1/api/home` returns valid JSON
8. Homepage featured product images were uploaded to Supabase Storage.
9. `featuredProducts[*].imageUrl` now points to Supabase public URLs instead of `/api/files/local/...`.
10. UFW is inactive:
   - `sudo ufw status` => `inactive`
11. Nginx listens on port 80:
   - `ss -tlnp | grep :80`

## Server Config Snapshot

### PM2

- Process name: `sslyapp`
- Start command:
  - `pm2 start npm --name sslyapp -- start`

### Nginx

- Reverse proxy target:
  - `http://127.0.0.1:3000`

### Firewall Rules Seen In Console

- TCP 80 allowed from all IPv4
- TCP 3000 allowed from all IPv4

## Remaining Problem

External access is still not behaving correctly.

Observed behavior:

1. Browser access to `http://43.129.231.176` does not work reliably.
2. `Test-NetConnection 43.129.231.176 -Port 80` hangs at `Waiting for response`.
3. `Test-NetConnection 43.129.231.176 -Port 3000` also hangs at `Waiting for response`.
4. When external browser access was attempted, `nginx access.log` showed no new entries.

## Current Best Hypothesis

The remaining issue is outside the app/runtime stack and is most likely in the public network path to the Lighthouse instance, for example:

- instance firewall/rules not actually taking effect on the instance
- public ingress path problem at Tencent Cloud side
- external requests not reaching this VM despite local services being healthy

## Do Not Recheck First Next Time

Unless we change app config again, do not start by rechecking:

- `npm run build`
- Supabase credentials validity
- homepage API correctness
- local PM2 app startup
- local nginx proxy config
- local image URL source for featured products

## Next Checks

Focus only on public ingress:

1. Verify instance-level effective firewall, not just template existence.
2. Check whether Tencent Cloud has another network/security layer bound to this instance.
3. Re-test from an external machine:
   - `Test-NetConnection 43.129.231.176 -Port 80`
   - `Test-NetConnection 43.129.231.176 -Port 3000`
4. While testing externally, tail:
   - `/var/log/nginx/access.log`
   - `/var/log/nginx/error.log`
5. If still no access-log entries appear, treat it as a cloud/network ingress issue, not an app issue.
