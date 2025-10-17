# Deployment Guide (Hetzner VPS)

## 1. Prepare VPS
1. **Reset/obtain root password or SSH key** via Hetzner console if required.
2. SSH into server as root: `ssh root@46.62.202.56`.
3. Run bootstrap script:
   ```bash
   bash <(curl -fsSL https://raw.githubusercontent.com/deskhei9-bot/bill-invoicing/main/scripts/bootstrap-hetzner.sh)
   ```
   - Creates `deploy` user, installs Node 20, pnpm, nginx, and clones repo.
4. Switch to deploy user: `su - deploy`.

## 2. Configure Environment
1. Copy env file and edit with production values:
   ```bash
   cd /var/www/bill
   cp apps/backend/.env.example apps/backend/.env
   nano apps/backend/.env
   ```
   Set:
   - `DATABASE_URL=postgresql://USER:PASS@localhost:5432/bill_prod`
   - `JWT_SECRET=` strong random string
   - `CORS_ORIGIN=https://admin.mmapkdownload.com,https://client.mmapkdownload.com`
   - `STORAGE_PATH=/var/www/bill/storage/invoices`
2. Ensure storage directory exists: `mkdir -p storage/invoices`.

## 3. Database
- If using Docker Postgres, create `docker-compose.prod.yml` (based on `docker-compose.dev.yml`) and run `docker compose -f docker-compose.prod.yml up -d`.
- Otherwise point `DATABASE_URL` to managed DB.

## 4. Deploy Application
1. From `/var/www/bill` run:
   ```bash
   ./scripts/deploy.sh
   ```
   This installs dependencies, runs Prisma migrations & seed, builds frontend/backends, syncs static files to `/var/www/public`, and restarts pm2 process `bill-backend`.

## 5. Nginx & SSL
1. Create Nginx server blocks for admin/client (see below) pointing to `root /var/www/public/...` and proxy `/api` to `http://127.0.0.1:4000/api/`.
2. Enable configs:
   ```bash
   sudo ln -s /etc/nginx/sites-available/admin.conf /etc/nginx/sites-enabled/
   sudo ln -s /etc/nginx/sites-available/client.conf /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   ```
3. Issue HTTPS certificates:
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d admin.mmapkdownload.com
   sudo certbot --nginx -d client.mmapkdownload.com
   ```

### Sample Nginx Config
```
server {
  server_name admin.mmapkdownload.com;
  root /var/www/public/admin;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  location /api/ {
    proxy_pass http://127.0.0.1:4000/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
Duplicate for client domain.

## 6. Verification Checklist
- `curl http://127.0.0.1:4000/health`
- Login to admin & client portals using seeded credentials.
- Follow `docs/workflow-test.md` to upload payout, generate invoices, and download PDF.
- Check pm2 & nginx logs: `pm2 logs bill-backend`, `journalctl -u nginx`.
- Confirm SSL auto-renew: `sudo systemctl list-timers certbot.timer`.

## 7. Ongoing Maintenance
- Update flow:
  ```bash
  cd /var/www/bill
  git pull
  ./scripts/deploy.sh
  ```
- Enable Hetzner snapshots/backups and periodically copy `storage/invoices` to offsite storage.
- After confirming deploy success, disable password SSH (set `PasswordAuthentication no`) and rely on SSH keys.
