# Bharat Inventory Manager AI (BIM AI) — Product Vision

> The Next Generation AI-Powered Inventory & Business Management Platform.

This document is the long-term product vision for BIM AI **and** the
authoritative record of how much of it is actually built. Read
[`README.md`](./README.md) first for the live links, demo accounts, and
feature/architecture detail on what's shipped — this file goes deeper on
*why* the platform is shaped the way it is, and what's genuinely still ahead.

## Project vision

Create a fully cloud-based, open-source AI-powered platform for:

- Retail Shops
- Grocery Stores
- Medical Stores
- Electronics Stores
- Clothing Stores
- Hardware Shops
- Bakeries & Sweet Shops
- Restaurants
- Warehouses
- Small Businesses
- Wholesalers
- Distributors

— an owner-side ERP connected in real time to a customer shopping app and a
marketplace-wide delivery-partner app, with no export/import or sync job
between any of them: one Postgres database, three front doors.

## ✅ Current status — what's actually live

Three apps, one Next.js 16 deployment, one Supabase project, deployed on
Vercel and reachable right now:

| App | Route | Status |
|---|---|---|
| 🏪 Owner Dashboard | `/dashboard` | **Live.** Full ERP loop: products, categories, suppliers, customers, POS, orders, reports, AI insights, staff accounts, settings. |
| 🛍️ Bharat Store Marketplace | `/shop` | **Live.** 9 real shops, 350+ real products, cross-shop AI search, multi-shop cart with split checkout, live order tracking, loyalty points. |
| 🛵 Bharat Door Droppers | `/delivery` | **Live.** One shared, marketplace-wide delivery-partner account — claim any shop's ready order, race-safe, with live location sharing. |

See the [Features](./README.md#-features), [Try it now — demo
accounts](./README.md#-try-it-now--demo-accounts), [Platform
tree](./README.md#-the-platform-tree), and [Algorithms](./README.md#-algorithms)
sections of the README for the full breakdown of what each app does and how
the decision logic underneath it actually works.

**Also shipped, beyond the original MVP scope:** password reset, GST invoice
PDFs, UPI payment deep-link + QR, camera barcode scanning, OCR label
scanning (self-hosted Tesseract.js — no cloud OCR API), voice input on both
AI chats (browser Web Speech API — no cloud speech service), real Web Push
notifications (VAPID, no third-party sender), live delivery-tracking maps
(free OpenStreetMap tiles), and a maintained Playwright E2E suite.

**What's *not* built yet**, from the original scope below: a dedicated admin
panel, multi-store/franchise management for owners running more than one
physical location, native mobile apps, and most of the "AI features" list
further down beyond AI Insights / AI chat / AI search / OCR / barcode /
voice — demand forecasting, price optimization, fraud detection, and the
rest are still aspirational. The [Roadmap](./README.md#-roadmap) section of
the README tracks this precisely, split into shipped vs. next.

## Technology stack

**As actually built** (see [Tech stack](./README.md#-tech-stack) in the
README for the definitive list):

- **Frontend:** Next.js 16 (App Router, Server Actions), TypeScript, Tailwind CSS v4, shadcn/ui on Base UI
- **Backend:** Supabase — Postgres, Row-Level Security, Auth, Realtime
- **AI:** Groq (Llama 3.3 70B) — chosen for free-tier real-time inference speed
- **Deployment:** Vercel (auto-deploy on push to `main`), GitHub Actions for CI + nightly E2E
- **Maps:** OpenStreetMap tiles (free, no API key)
- **Payments:** UPI deep-link + QR (no payment gateway integration needed)

**Originally scoped, not adopted:** the earliest version of this document
listed React Query, Zustand, Framer Motion, OpenRouter, Tremor/Recharts/
ECharts, Novu/OneSignal, and Razorpay/Stripe as likely dependencies. None of
those turned out to be necessary — Server Actions plus Supabase's own
client covered data-fetching and mutation state without a query-caching
library, native CSS transitions covered the motion the UI actually needed,
Groq alone has been sufficient for the AI layer, and UPI deep-links avoided
needing a payment gateway at all for a demo-scale deployment. That's a
deliberate simplification, not a gap — reintroducing any of these is a
Roadmap item, not a missing dependency.

## Applications

1. **Owner Dashboard** — ✅ live, full ERP for a single shop, plus staff accounts with a POS-only role
2. **Bharat Store Marketplace** — ✅ live, the customer shopping app across every shop on the platform
3. **Bharat Door Droppers** — ✅ live, the marketplace-wide delivery-partner app
4. **Admin Panel** — 🔮 not built — platform-wide oversight across every shop

## Modules

Marked against what's actually implemented today.

- **Inventory** ✅ — products, categories, batch, expiry, suppliers, barcode/QR scanning. *Not yet: brands, variants, multi-warehouse.*
- **Sales** ✅ — POS, online orders, GST invoice, UPI payment. *Not yet: discounts, coupons, refunds.*
- **Customers** ✅ — profiles, purchase history, loyalty points. *Not yet: membership tiers, wallet, credit balance.*
- **Supplier** 🟡 partial — contact management, linked to products. *Not yet: purchase orders, outstanding payments, delivery status dashboard.*
- **Finance** 🟡 partial — revenue reports, CSV/PDF export. *Not yet: expense tracking, cash-flow statements.*
- **Employee** 🟡 partial — staff accounts with POS-only role. *Not yet: attendance, salary, task assignment.*
- **CRM** 🔮 not built — leads, notes, follow-ups, AI CRM assistant.
- **Analytics** ✅ — revenue & category reports today. *Not yet: forecasting, custom date-range dashboards.*

## AI features

What's real today vs. still vision, listed against the original wishlist:

**✅ Live:** AI Inventory Assistant (Groq-powered chat grounded in real
stock/expiry/order data), AI Smart Search (natural-language, both dashboard
and marketplace), AI OCR (Tesseract.js label/invoice scanning), AI Barcode
Detection (phone camera), AI Voice Assistant (Web Speech API on both AI
chats), AI Chatbot (the "Ask BIM AI" / "Bharat AI" assistants themselves).

**🔮 Still vision, not built:** AI Demand Forecast, AI Smart Purchase
(suggested order quantities), AI Price Optimizer, AI Supplier Recommendation,
AI Business Health Score, AI Customer Insights segmentation, AI Fraud
Detection, AI Expense Analyzer, AI Receipt Scanner (distinct from the label
OCR that already exists), AI Marketing copy generation, AI Review Analysis,
AI Product Description generation, AI Auto Translation, AI Image Generator,
AI Recommendation Engine (frequently-bought-together / trending /
personalized).

## Customer application

**✅ Live:** login, browse, search (text + voice), categories, cart across
multiple shops, AI shopping assistant, order tracking with live location,
loyalty points.

**🔮 Not yet:** wishlist, image search, offers/coupons, wallet, ratings &
reviews, referral system, subscription orders.

## Design direction

The shipped design is a deliberately restrained subset of the original
mood board: a custom **"Nocturne"** dark theme for the Owner Dashboard, a
light **"Bharat Store"** theme for the marketplace, dark/light handled per
app rather than a single global toggle, and command-palette-style AI search
bars on both the dashboard and marketplace. Glassmorphism, a persistent AI
sidebar, and dynamic draggable widgets were explored in the original vision
and deliberately not pursued — they didn't earn their complexity for a
platform this focused.

## Security

**✅ Live:** Row-Level Security on every table (the actual access-control
boundary — see [Algorithms](./README.md#-algorithms) in the README for the
exact policies), Supabase Auth (JWT-based), scoped Server Actions.

**🔮 Not yet:** MFA, API rate limiting, audit logs, encrypted-at-rest
storage beyond Supabase's own defaults, automated backup verification.

## Database tables (actual)

`user_profiles`, `products`, `categories`, `suppliers`, `customers`,
`sales_orders`, `sales_order_items`, `notification_settings`,
`notification_logs`, `push_subscriptions`, `shop_staff`,
`delivery_partners` — every one of these is a real table with real RLS
policies, not a target schema. The originally-scoped `businesses`, `stores`,
`employees` (as a full HR module), `product_images` (images live as a URL
column on `products` instead), `brands`, `warehouses`, `inventory` (folded
into `products.quantity`), `stock_movements`, `purchase_orders`, `invoices`
(generated on demand from `sales_orders`, not a separate table),
`payments`, `expenses`, `returns`, `reviews`, `coupons`, `ai_logs`,
`audit_logs`, and `analytics_events` remain future scope.

## Architecture (actual, not target)

The originally-scoped microservice architecture (API Gateway, one service
per domain, Redis) was never built and isn't the plan — it would be over-
engineering for this platform's actual scale. What's live:

```
   Owner Dashboard    Bharat Store       Bharat Door Droppers
      /dashboard          /shop               /delivery
          │                 │                     │
          └─────────────────┼─────────────────────┘
                             │
              Next.js 16 Server Actions
             (one deployment, all three apps)
                             │
              ┌──────────────┼──────────────┐
              │              │              │
        Supabase Auth  Supabase Postgres  Supabase Realtime
                        (Row-Level Security
                         is the access-control
                         layer for all three apps)
                             │
                        Groq LLM (AI layer)
```

See [How it works](./README.md#-how-it-works) in the README for the full
data-flow diagram and [Algorithms](./README.md#-algorithms) for the actual
decision logic (checkout, claim-race resolution, AI grounding) underneath
each box above.

## Workflow (actual)

The originally-scoped 10-step workflow, checked against what really happens
today:

1. ✅ Owner adds products (with batch/expiry, barcode scan-to-add)
2. ✅ Inventory is the live table — there's no separate sync step
3. ✅ Marketplace instantly shows available stock (same rows, public-read RLS)
4. ✅ Customer places an order (single- or multi-shop cart, split checkout)
5. ✅ Inventory updates automatically (atomic decrement in the checkout function)
6. 🔮 AI recommends related products — not built (AI today answers questions, doesn't yet recommend proactively)
7. ✅ Owner receives live analytics and low-stock/expiry alerts (Reports + AI Insights + push notifications)
8. 🔮 Supplier purchase orders suggested automatically — not built
9. 🔮 AI generates sales reports and forecasts — reports are real today, forecasting isn't built
10. 🔮 Marketing campaigns generated from customer behavior — not built

## 🔮 Future roadmap

Genuinely ahead of where the platform is today — see the [Roadmap](./README.md#-roadmap)
section of the README for this same list kept in sync with what ships next:

Native mobile apps (React Native / Flutter), offline-first sync + installable
PWA, multi-store/franchise management, a public REST API + webhooks and a
plugin marketplace built on it, a WhatsApp ordering bot, IoT integration
(barcode scanners, smart shelves, connected weighing scales), computer-vision
shelf/stock counting, multi-language product listings, multi-currency
support, and an admin panel for platform-wide oversight.
