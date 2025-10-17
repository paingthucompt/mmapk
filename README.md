# Automated Payout & Invoicing System

Full-stack reference implementation for automating monthly payout calculations, currency conversions, and invoice delivery for multi-platform creator payouts.

## Tech Stack

- **Backend**: Node.js, Express, Prisma ORM
- **Frontend (Admin & Client portals)**: React + Vite + React Query
- **Database**: PostgreSQL (via Prisma) — easily adaptable to MySQL
- **PDF Generation**: PDFKit

## Repository Layout

```
apps/
  backend/          # Express API + business logic
  admin-frontend/   # Admin dashboard (upload payouts, manage clients, generate invoices)
  client-frontend/  # Client portal (invoice lookup, dashboard)
db/
  prisma/schema.prisma
storage/
  invoices/         # Generated PDF invoices (ignored by git)
```

## Getting Started

1. **Install dependencies**
   ```bash
   pnpm install
   # or npm install --workspaces, yarn workspaces, etc.
   ```

2. **Configure environment**
   Create `apps/backend/.env`:
   ```ini
   DATABASE_URL="postgresql://user:password@localhost:5432/billing"
   JWT_SECRET="change-me-super-secret"
   CORS_ORIGIN="http://localhost:5173,http://localhost:5174"
   STORAGE_PATH="storage/invoices"
   ```

3. **Generate Prisma client & run migrations**
   ```bash
   cd apps/backend
   pnpm prisma:generate
   pnpm prisma:migrate --name init
   ```

4. **Run the services in development**
   ```bash
   # Backend API (port 4000 by default)
   pnpm backend

   # Admin portal (http://localhost:5173)
   pnpm admin

   # Client portal (http://localhost:5174)
   pnpm client
   ```

5. **Seed data (optional)**
   Add your own SQL insert statements or create a Prisma seed script to create:
   - An admin user with hashed password (`bcryptjs`) and role `admin`
   - Client users with role `client` linked to their `clientId`
   - Exchange rates and platform accounts

## Database Schema Highlights

- `Client`: Preferred currency (THB/MMK), deduction %, contact info
- `PlatformAccount`: Links each client to their Facebook/YouTube/TikTok account
- `Payout`: Monthly payouts in USD + converted THB amount
- `ExchangeRate`: Daily USD→THB and THB→MMK rates
- `Invoice` + `InvoiceLineItem`: Generated invoices with PDF path and line items
- `InvoicePayout`: Pivot table linking payouts captured in each invoice
- `User`: Admin/Client roles with optional `clientId`
- `AuditLog`: Centralized activity log for admin auditing

See `db/prisma/schema.prisma` for the full model definitions (including enums for currencies, platforms, statuses).

## Key API Routes (prefix `/api`)

- `POST /auth/login` — authenticate admin/client, returns JWT
- `GET /clients` / `POST /clients` — manage client profiles (admin only)
- `GET /exchange-rates` / `POST /exchange-rates` — maintain rate history (admin)
- `POST /payouts/import` — bulk create payouts with USD→THB conversions (admin)
- `GET /payouts` — list payouts (admin + scoped client view)
- `POST /invoices/generate` — monthly invoice generation & PDF creation (admin)
- `GET /invoices` / `GET /invoices/:id/pdf` — list & download invoices (role-aware)
- `GET /dashboard/admin` / `GET /dashboard/client` — dashboard summaries
- `GET /audit-logs` — latest system actions (admin)

## Frontend Overview

### Admin Portal (`apps/admin-frontend`)
- **Dashboard**: Monthly totals & client breakdown charts
- **Clients**: CRUD interface for client preferences and deduction %
- **Payout Upload**: Manual table entry (extendable to CSV upload)
- **Exchange Rates**: Maintain daily USD→THB and THB→MMK rates
- **Invoices**: Generate monthly invoices, list history, download PDFs
- **Audit Logs**: Inspect recent changes across the system

### Client Portal (`apps/client-frontend`)
- **Dashboard**: Recent payouts and invoices at a glance
- **Invoices**: Filterable list + detail pages with PDF download
- **Profile**: View-only client information

Both portals use shared conventions:
- React Query for data fetching & caching
- Axios instance pointed at `/api`
- Local storage for persisting JWT + user metadata

## PDF Invoice Generation

The backend service `apps/backend/src/services/pdf/invoicePdf.service.ts` uses PDFKit to:
- Render invoice metadata (client, totals, line items)
- Persist PDFs under `storage/invoices/<invoiceNumber>.pdf`
- Stream the generated PDF via `GET /api/invoices/:id/pdf`

## Deployment Notes

- Build frontends with `pnpm -r build`, then serve the static assets via your web server or CDN.
- Run the backend with `node dist/server.js` after `pnpm --filter backend build`.
- Configure reverse proxy routes (e.g., Nginx) to serve:
  - `/admin` → Admin SPA assets
  - `/client` → Client SPA assets
  - `/api` → Backend Express server
- Ensure the storage volume for invoice PDFs is persisted and secured (e.g., S3 bucket or VPS volume with appropriate permissions).

## Next Steps / Extensions

- Hook up CSV/Excel ingestion for payout uploads
- Implement email notifications with secure invoice download links
- Add role management UI to invite/manage client users
- Integrate a payment status tracker (paid / unpaid)
- Add automated tests (Jest + React Testing Library + Supertest) covering financial calculations

---

ဆော့ဖ်ဝဲကို တိုးတက်အောင် ဆက်လက်တည်ဆောက်နိုင်အောင် ဤပရိုဂျက်အခြေခံအစိတ်အပိုင်းများကို လုပ်ဆောင်ပြီးဖြစ်ပါသည်။

## Deployment Quick Start

See `docs/deployment.md` for a step-by-step Hetzner VPS guide. Once the server is prepared, run:
```bash
./scripts/deploy.sh
```
from `/var/www/bill` to install dependencies, run Prisma migrations, build frontends, sync static assets, and restart the backend process via pm2.
