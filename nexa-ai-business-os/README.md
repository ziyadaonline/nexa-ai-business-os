# NEXA — AI Business Operating System

Landing page and MVP workspace for NEXA.

## Run locally
1. Install Node.js 20+.
2. Copy `.env.example` to `.env` and configure the database and API keys.
3. Run `npm install`.
4. Run `npx prisma generate`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Current website
- Public landing page in Indonesian.
- Product feature overview, process, payment information, plans, and WhatsApp consultation CTA.
- WhatsApp contact: 0858 0407 2870.
- Existing MVP workspace routes: `/app-builder`, `/research`, `/workforce`, `/campaigns`, `/approvals`.

## Important implementation status
The public payment section describes intended payment coverage. It does not mean payment gateways are connected or live. Before accepting money:
- Create and obtain approval for merchant accounts.
- Configure provider API credentials and verified webhook endpoints.
- Confirm country, currency, tax, refund, recurring billing, and crypto eligibility with each provider.
- Keep Indonesian domestic checkout in Rupiah; do not offer crypto as a domestic payment instrument.
- Test successful, failed, duplicate, refund, and delayed payment flows.
- Never store raw card details on the NEXA server.

AI app generation, live marketplace research, ad publishing, subscriptions, and payment execution require further backend integration and production security review.


## Member Area & Affiliate Program (UI preview)

Added routes:
- `/member` — member dashboard and links to NEXA tools
- `/member/affiliate` — affiliate overview, referral link preview, commission summary and program rules
- `/admin/affiliates` — admin affiliate management preview

Added Prisma data model:
- `AffiliateProfile`
- `AffiliateReferral`
- `AffiliateCommission`

Important: these pages are frontend previews. Real registration/login, authenticated member data, referral cookie/link attribution, payment-confirmed commission calculation, admin authorization, payout workflow and notifications are not enabled yet. Configure authentication, database migrations, server-side authorization, payment webhooks and legal affiliate terms before production use. No referral link or commission shown in the preview is live.
