# API Reference

All endpoints are prefixed with `/api`.

## Auth
- `POST /auth/login`
  - Body: `{ email: string, password: string }`
  - Response: `{ accessToken, user }`

## Clients (admin only)
- `GET /clients`
- `GET /clients/:id`
- `POST /clients`
- `PATCH /clients/:id`
- `PATCH /clients/:id/settings`

## Exchange Rates (admin)
- `GET /exchange-rates?from=YYYY-MM-DD&to=YYYY-MM-DD`
- `POST /exchange-rates`
- `PATCH /exchange-rates/:id`

## Payouts
- `GET /payouts?clientId=` (admin sees all, clients scoped automatically)
- `GET /payouts/:id`
- `POST /payouts/import` (admin; accepts JSON array of payout objects)

## Invoices
- `GET /invoices?status=&clientId=`
- `GET /invoices/:id`
- `GET /invoices/:id/pdf`
- `POST /invoices/generate` (admin) — `{ billingMonth: 'YYYY-MM' }`

## Dashboard
- `GET /dashboard/admin?month=YYYY-MM`
- `GET /dashboard/client?month=YYYY-MM`

## Audit Logs
- `GET /audit-logs` (admin)

> See `apps/backend/src/modules` for implementation details including Prisma queries and response payloads.
