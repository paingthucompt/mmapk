# Payout → Invoice → PDF Manual Test Guide

Use the following steps after running migrations and the seed script to confirm the main workflow works end-to-end.

## 1. Login as Admin
```
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "admin@example.com",
    "password": "Admin@123"
  }'
```
Copy the `accessToken` for subsequent calls.

## 2. Upload Payout Data
```
curl -X POST http://localhost:4000/api/payouts/import \
  -H "Authorization: Bearer <ADMIN_ACCESS_TOKEN>" \
  -H 'Content-Type: application/json' \
  -d '[
    {
      "platformAccountId": 1,
      "payoutMonth": "2024-04-01",
      "sourceAmount": 1000,
      "convertedThbAmount": 35000,
      "exchangeRateUsedThb": 35,
      "rawReferenceId": "FB-APR-2024"
    }
  ]'
```
Adjust `platformAccountId` to match the seeded account if needed.

## 3. Create Exchange Rate (THB→MMK)
```
curl -X POST http://localhost:4000/api/exchange-rates \
  -H "Authorization: Bearer <ADMIN_ACCESS_TOKEN>" \
  -H 'Content-Type: application/json' \
  -d '{
    "rateDate": "2024-04-01",
    "usdToThb": 35,
    "thbToMmk": 70,
    "notes": "Daily rate"
  }'
```

## 4. Generate Invoices for Month
```
curl -X POST http://localhost:4000/api/invoices/generate \
  -H "Authorization: Bearer <ADMIN_ACCESS_TOKEN>" \
  -H 'Content-Type: application/json' \
  -d '{ "billingMonth": "2024-04" }'
```
The response contains issued invoices and the stored `pdfPath`.

## 5. Login as Client
```
curl -X POST http://localhost:4000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "clientuser@example.com",
    "password": "Client@123"
  }'
```

## 6. Download Invoice PDF
```
curl -X GET http://localhost:4000/api/invoices/<INVOICE_ID>/pdf \
  -H "Authorization: Bearer <CLIENT_ACCESS_TOKEN>" \
  --output invoice.pdf
```

Successfully opening `invoice.pdf` confirms the full flow.

## Optional Enhancements to Explore
- Extend payout import route to accept CSV/Excel uploads (Multer + csv-parse / xlsx)
- Add email notifications (e.g., Nodemailer) when invoices are issued
- Track payment status updates and reminders via additional endpoints
- Automate exchange-rate syncing from trusted APIs (requires network access)
