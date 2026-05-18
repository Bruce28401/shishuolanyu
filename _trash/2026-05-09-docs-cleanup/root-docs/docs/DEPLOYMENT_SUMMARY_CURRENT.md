# Current Deployment Summary

## Current usable online address

Use this address for now:

`http://43.129.231.176:3000`

## Current status

The app itself is deployed and running.

Verified working:

- Next.js app runs successfully on the server
- PM2 process `sslyapp` is online
- Homepage API works
- Homepage featured product images were migrated to Supabase Storage
- External access to port `3000` works

## Current known limitation

Direct access on port `80` is still not working externally, even though:

- local nginx works
- local reverse proxy works
- local `curl http://127.0.0.1` returns `200`

So for the current graduation-project stage, keep using:

`http://43.129.231.176:3000`

## Restart steps

If the app needs to be restarted:

```bash
cd /var/www/sslyapp
pm2 restart sslyapp
```

Check status:

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

## Update steps

If code was updated on GitHub:

```bash
cd /var/www/sslyapp
git pull
npm install
npm run build
pm2 restart sslyapp
```

## Notes on speed

Current speed can still feel slow because:

1. the server is in Hong Kong, and access from mainland networks can fluctuate
2. Supabase remains external to the current server
3. images and media still depend on remote fetching and cross-region paths
4. videos and large images are naturally more sensitive to network quality

## IPv6 note

Enabling IPv6 is not expected to meaningfully improve the current experience by itself.

It may help only if:

- the client network has good IPv6 connectivity
- the full path to the server over IPv6 is better than IPv4

For the current project stage, IPv6 is optional, not a primary fix.
