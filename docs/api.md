# API Reference

All endpoints are prefixed with `/api`.

## Auth
- `POST /auth/login`
  - Body: `{ email: string, password: string }`
  - Response: `{ accessToken, user }`
- `POST /auth/forgot-password`
  - Body: `{ email: string }`
  - Response: `{ message, resetToken?, resetTokenExpiresAt? }`
- `POST /auth/reset-password`
  - Body: `{ token: string, password: string }`
  - Response: `{ message }`

## Clients
- `GET /clients` (admin)
- `GET /clients/:id` (admin)
- `POST /clients` (admin)
- `PATCH /clients/:id` (admin)
- `PATCH /clients/:id/settings` (admin)
- `GET /clients/self` (client) — profile + invite settings
- `PATCH /clients/self/settings` (client) — `{ autoApproveInvites: boolean }`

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

## Users (admin only)
- `GET /users`
- `POST /users`
  - Body: `{ name, email, role, clientId?, invite?: boolean, temporaryPassword? }`
  - Response includes optional `requiresApproval` when the client's auto-approval toggle is off (no reset token will be generated until approved).
- `PATCH /users/:id`
  - Body supports `{ name?, role?, clientId?, status? }`
- `POST /users/:id/reset-password`
  - Body: empty; returns `{ resetToken?, resetTokenExpiresAt?, email }`

> See `apps/backend/src/modules` for implementation details including Prisma queries and response payloads.
