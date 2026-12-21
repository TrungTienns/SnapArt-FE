# Safe FE deployment

Run this on the VPS from the FE repository:

```bash
cd /var/www/snapart-fe
bash scripts/deploy-fe.sh
```

The script keeps the current `.next` build aside, installs dependencies, builds a fresh production bundle, and only then restarts PM2. It checks `http://127.0.0.1:3000` after restart. If installation, build, or the health check fails, it restores the previous `.next` build and restarts the previous version. This prevents a failed build from being promoted and causing an Nginx 502.

Optional overrides:

```bash
APP_DIR=/var/www/snapart-fe PM2_APP=snapart-fe HEALTH_URL=http://127.0.0.1:3000 bash scripts/deploy-fe.sh
```
