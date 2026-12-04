# The Mutable Muse — *"A story by design"*

A whimsical, maximalist storybook e-commerce boutique for **The Mutable Muse** (`@themutablemusee`), supporting **instant digital downloads**, **printed & shipped physical goods**, **mixed carts**, **custom commissions**, **phone OTP authentication**, **5-stamp loyalty rewards**, and a full **Creator Studio Admin Dashboard**.

---

## 1. Quick Start (Local Development)

```bash
cp .env.example .env.local
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

- **Local Database**: Runs automatically with zero external setup using Node 22's built-in `node:sqlite` (`data/mutable-muse.db`), pre-seeded with 14+ digital, physical & dual-edition products, sample coupons (`MUSE10`, `CANDY50`, `ATELIER20`), shipping rules, reviews, and a demo tracked parcel (`MM-2026-1008`, phone `+919876543210`).
- **Mock OTP Mode**: With `AUTH_DEV_MOCK_OTP=true`, sign in on `/account` with any phone number and enter **`123456`**.
- **Creator Studio Admin (`/admin`)**: Sign in with passcode **`muse-studio-2026`** (or phone `+919999999999` + OTP `123456`).
- **Razorpay Test Simulator**: Without Razorpay keys, checkout opens an interactive Test Mode simulator to test successful payments and failed-payment retries.

Run the automated end-to-end flow suite:
```bash
npm run test:e2e
```

---

## 2. Environment Variables Reference

| Variable | Purpose | Required in Production? |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical store URL (e.g. `https://themutablemuse.in`) | Yes |
| `SESSION_SECRET` | 32+ char secret for HMAC-signed HTTP-only session cookies | Yes |
| `DOWNLOAD_SIGNING_SECRET` | 32+ char secret for expiring signed digital download URLs | Yes |
| `ADMIN_PHONE` | Creator's mobile number with `+91` granted `/admin` access | Yes |
| `ADMIN_EMAIL` | Creator's email granted `/admin` access & commission alerts | Yes |
| `ADMIN_PASSCODE` | Optional studio passcode for `/admin` quick entry | Recommended to rotate |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (`rzp_test_...` for test, `rzp_live_...` for live) | Yes |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret (server-only, never exposed to client) | Yes |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Razorpay Key ID for client Checkout script | Yes |
| `RAZORPAY_WEBHOOK_SECRET` | Webhook secret configured in Razorpay Dashboard | Yes |
| `AUTH_DEV_MOCK_OTP` | Set to `false` in production to disable `123456` dev OTP | Yes (`false` in prod) |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Web SDK config (`API_KEY`, `AUTH_DOMAIN`, `PROJECT_ID`, `APP_ID`) | If using Firebase Phone OTP |
| `FIREBASE_PROJECT_ID` / `CLIENT_EMAIL` / `PRIVATE_KEY` | Firebase Admin service account credentials | If using Firebase Phone OTP |
| `SHIPPING_PROVIDER` | `shiprocket`, `delhivery`, or `manual` | Yes |
| `SHIPROCKET_EMAIL` & `SHIPROCKET_PASSWORD` | Shiprocket API login for automated AWB & shipment creation | Optional (`manual` fallback) |
| `DELHIVERY_API_TOKEN` | Delhivery API token if using Delhivery directly | Optional |
| `WAREHOUSE_PINCODE` | Studio dispatch PIN code (default `400001`) | Yes |
| `EMAIL_FROM` | Sender identity (`"The Mutable Muse <hello@themutablemuse.in>"`) | Yes |
| `RESEND_API_KEY` | Resend API key for transactional emails + invoice PDF attachments | Recommended (or SMTP) |
| `SMTP_HOST` / `PORT` / `USER` / `PASS` | Nodemailer SMTP credentials (alternative to Resend) | Alternative to Resend |
| `NOTIFICATION_WEBHOOK_URL` | Optional WhatsApp/SMS webhook URL (Interakt/Gupshup/Twilio) | Optional |
| `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` | Supabase Postgres + Private Storage for persistent serverless hosting on Vercel | Yes on Vercel |
| `SUPABASE_STORAGE_BUCKET` | Private Supabase Storage bucket name for digital PDFs/ZIPs | Yes with Supabase |

---

## 3. Going Live Checklist (Step-by-Step)

### A) Database & Private Storage (Vercel + Supabase)
1. Create a Supabase project and run [`supabase/migrations/001_init.sql`](supabase/migrations/001_init.sql) in the SQL Editor.
2. Create a **Private** Storage bucket named `mutable-muse-private` (never public!) and upload your master digital files (`.pdf` / `.zip`) matching each variant's `digital_file_key`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel Environment Variables.

### B) Razorpay Payments (Test → Live)
1. Start in **Razorpay Test Mode**: generate `rzp_test_...` keys in the Razorpay Dashboard → Account & Settings → API Keys.
2. Set `RAZORPAY_KEY_ID`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET` in `.env.local` / Vercel.
3. Add a Webhook in Razorpay Dashboard pointing to `https://yourdomain.com/api/webhooks/razorpay` subscribed to `payment.captured`, `order.paid`, and `payment.failed`, and copy the secret into `RAZORPAY_WEBHOOK_SECRET`.
4. Once KYC is approved, switch Razorpay Dashboard to **Live Mode**, generate `rzp_live_...` keys, and update the environment variables.

### C) Phone OTP Authentication (Firebase Production)
1. In Firebase Console → Authentication → Sign-in method, enable **Phone**.
2. Add your production domain (`themutablemuse.in`, `*.vercel.app`) under **Authorized domains**.
3. Upgrade Firebase to the **Blaze (pay-as-you-go)** billing plan (required for real SMS OTP beyond test phone numbers) and ensure Invisible reCAPTCHA is active.
4. Set `AUTH_DEV_MOCK_OTP=false` in production so `123456` is disabled.

### D) Transactional Emails & GST Invoices
1. Verify your sending domain in **Resend** (add SPF/DKIM DNS records) and set `RESEND_API_KEY`, or configure `SMTP_*` credentials.
2. Open `/admin` → **Shipping, COD & GST** to set your shipping rates, free-shipping threshold, COD toggle, and optional GSTIN (leave GSTIN blank and uncheck *Show GSTIN on PDF Invoices* if you are not GST-registered).

### E) Shipping (Shiprocket / Manual)
1. Create an API User in **Shiprocket** → Settings → API and set `SHIPPING_PROVIDER=shiprocket`, `SHIPROCKET_EMAIL`, and `SHIPROCKET_PASSWORD`.
2. If you prefer packing & booking couriers manually, keep `SHIPPING_PROVIDER=manual` and enter the courier name & AWB tracking number directly inside `/admin` → **Orders & Fulfillment**.
