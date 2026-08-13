<div align="center">

# 🛒 Bharat Inventory Manager AI

### *Smarter Stock. Sharper Decisions. Zero Waste.*

**The next-generation, AI-powered inventory & business management platform for India's retail shops.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_%26_Auth-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Groq](https://img.shields.io/badge/AI-Groq_Llama_3.3-F55036?style=for-the-badge)](https://groq.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](https://github.com/kushagra486/Bharat-Inventory-Manager-/pulls)

**Three connected apps, one platform: an Owner Dashboard for retailers, the
Bharat Store marketplace for their customers, and Bharat Door Droppers for
the riders who fulfill the orders — all sharing one live database.**

<a href="https://bharat-inventory-manager.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1200&color=6D5AE6&center=true&vCenter=true&multiline=true&repeat=true&width=720&height=80&lines=9+live+shops+%C2%B7+350%2B+real+products+%C2%B7+zero+mock+data;Row-Level+Security+as+the+access-control+layer%2C+not+app+code;Supabase+Realtime%3A+one+order%2C+three+apps%2C+zero+refresh" alt="Typing summary of the BIM AI platform" />
</a>

**🏪 [Owner Dashboard — Live](https://bharat-inventory-manager.vercel.app)** ·
**🛍️ [Bharat Store Marketplace — Live](https://bharat-inventory-manager.vercel.app/shop)** ·
**🛵 [Bharat Door Droppers — Live](https://bharat-inventory-manager.vercel.app/delivery)** ·
[Vision & Roadmap](./VISION.md) · [Report a bug](https://github.com/kushagra486/Bharat-Inventory-Manager-/issues)

</div>

<br />

<div align="center">
  <img src="./docs/screenshots/dashboard.png" alt="BIM AI dashboard overview" width="90%" />
</div>

<br />

---

## 📖 Table of contents

- [About](#-about)
- [App logos](#-app-logos)
- [Three apps, one platform](#-three-apps-one-platform)
- [Try it now — demo accounts](#-try-it-now--demo-accounts)
- [The platform tree](#-the-platform-tree)
- [Vision, mission & motto](#-vision-mission--motto)
- [Screenshots — Owner Dashboard](#-screenshots--owner-dashboard)
- [Screenshots — Bharat Store Marketplace](#-screenshots--bharat-store-marketplace)
- [Screenshots — Bharat Door Droppers](#-screenshots--bharat-door-droppers)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [How it works](#-how-it-works)
- [Algorithms](#-algorithms)
- [Getting started](#-getting-started)
- [Environment variables](#-environment-variables)
- [Deployment](#-deployment)
- [Testing](#-testing)
- [Project structure](#-project-structure)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

<br />

## 🧭 About

**Bharat Inventory Manager AI (BIM AI)** is an open-source, cloud-based
inventory and business management platform built for the shop around the
corner — grocery stores, medical stores, electronics shops, and every small
Indian retailer who needs real software without enterprise-software prices.

It's a real, working app, not a mockup: authentication, row-level-secured
multi-tenant data, a point-of-sale checkout that actually decrements stock,
revenue reports computed from real transactions, and an AI assistant that
answers questions grounded in your live inventory — all free to run on
generous free tiers (Supabase, Vercel, Groq).

## 🏷️ App logos

<table>
  <tr>
    <td width="33%" align="center">
      <img src="./docs/logos/bharat-inventory-manager.png" alt="Bharat Inventory Manager (BIM) logo" width="140" /><br />
      <sub><b>Bharat Inventory Manager</b> · Owner Dashboard</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/logos/bharat-store-marketplace.png" alt="Bharat Store Marketplace logo" width="140" /><br />
      <sub><b>Bharat Store</b> · Marketplace</sub>
    </td>
    <td width="33%" align="center">
      <img src="./docs/logos/bharat-door-droppers.png" alt="Bharat Door Droppers logo" width="140" /><br />
      <sub><b>Bharat Door Droppers</b> · Delivery partners</sub>
    </td>
  </tr>
</table>

## 🔗 Three apps, one platform

BIM AI ships as **three connected front-ends on top of one Supabase project** —
they're not integrated after the fact, they *are* the same data.

| | 🏪 Owner Dashboard | 🛍️ Bharat Store Marketplace | 🛵 Bharat Door Droppers |
|---|---|---|---|
| **Who it's for** | The shop owner | Their customers | Delivery riders, fleet-wide |
| **URL** | `/dashboard` | `/shop` (directory) and `/shop/[ownerId]` (one shop) | `/delivery` |
| **What it does** | Manage products, categories, suppliers, POS checkout, orders, customers, reports, AI insights | Browse every shop in the marketplace, search across all of them with AI, cart, checkout, track orders, loyalty points | Go online, see every shop's ready-for-pickup orders, claim one, see the product list + payment method, share live location, mark delivered |
| **Auth** | Supabase Auth (owner account) | Supabase Auth (separate customer account, same project) | Supabase Auth (separate partner account, same project) |

**How they're actually connected:**

- **Same tables, not a sync job.** A customer's storefront checkout calls a
  `SECURITY DEFINER` Postgres function that writes directly into the
  `sales_orders` / `sales_order_items` tables and decrements `products.quantity`
  — the exact rows the owner's Orders page and the delivery partner's feed
  already read. There is no export/import or webhook relay between the apps.
- **Row-Level Security draws the line**, not app code: owners see and edit only
  their own inventory; customers can browse every shop's public catalog but can
  only ever touch their own orders and profile; a delivery partner can see any
  shop's unclaimed "packed" order plus whichever ones they've claimed, and can
  only ever assign an order to *themselves* — a `WITH CHECK` clause in Postgres
  blocks reassigning someone else's claim, not just app-level validation. All
  three are enforced in Postgres, not just hidden in the UI.
- **Supabase Realtime pushes every direction live.** The moment a customer
  places an order, the owner's dashboard shows a toast and a live pending-orders
  badge. The moment the owner marks it "Packed," it appears in every online
  delivery partner's Available feed — and disappears from the others the
  instant one of them claims it, a real race condition resolved by the
  database, not a client-side lock. The moment the partner marks it
  delivered, both the owner's Orders table and the customer's tracking screen
  update in place, no refresh, no polling.
- **The owner controls what customers see**: business name, delivery-time
  estimate, and service area are set once in Settings and shown everywhere in
  the marketplace and that shop's storefront page.
- **Delivery is marketplace-wide, not per-shop.** A partner signs up once —
  not per shop, no invite code — and can pick up a ready order from *any* of
  the shops on the platform, closer to a real gig-delivery fleet than a
  single restaurant's own rider.

## 🔑 Try it now — demo accounts

**9 real shops are live on the marketplace today**, spanning grocery,
electronics, beauty, stationery, pharmacy, bakery, hardware, and clothing —
**350+ real products**, each with a real photo, real pricing in ₹, and real
stock. Sign in to any owner account below at
[`/login`](https://bharat-inventory-manager.vercel.app/login) to see that
shop's Owner Dashboard, or just browse all nine as a shopper at
[`/shop`](https://bharat-inventory-manager.vercel.app/shop) — no account
needed to look around, only to check out.

| Shop | Category | Owner login | Items |
|---|---|---|---|
| 🥬 Bharat Grocery Store | Grocery & fresh produce | `demo.grocery@bharatinventory.demo` | 58 |
| 🛒 Bharat General Store | Daily essentials | `demo.general@bharatinventory.demo` | 35 |
| 📱 Bharat Electronics Hub | Mobiles, computers, gaming | `demo.electronics@bharatinventory.demo` | 36 |
| 💄 Bharat Beauty & Care | Skincare, makeup, grooming | `demo.cosmetics@bharatinventory.demo` | 35 |
| ✏️ Bharat Stationery Mart | Stationery & office supplies | `demo.stationery@bharatinventory.demo` | 37 |
| 💊 Bharat Pharmacy | Medicines & health supplements | `demo.pharmacy@bharatinventory.demo` | 38 |
| 🍰 Bharat Bakery & Sweets | Bakery, cakes, Indian sweets | `demo.bakery@bharatinventory.demo` | 35 |
| 🔨 Bharat Hardware & Paints | Tools, fittings, paints | `demo.hardware@bharatinventory.demo` | 40 |
| 👗 Bharat Clothing & Apparel | Men's, women's, kids' wear | `demo.clothing@bharatinventory.demo` | 36 |

**Password for every demo owner account:** `BharatDemo2026!`
*(these are public demo accounts seeded for this repo — don't reuse that
password anywhere real.)*

Each shop was seeded end-to-end through the app's own public sign-up flow —
`scripts/seed-demo-shops.mjs` — not inserted directly into the database, so
what you see is exactly what a real owner's onboarding produces. Product
photos were sourced and hand-verified per item via
`scripts/backfill-demo-product-images.mjs` (see
[`scripts/demo-product-image-map.json`](./scripts/demo-product-image-map.json)
for the full id → image mapping).

## 🌳 The platform tree

One deployment, one database, three doors in — and the marketplace door
currently opens onto all nine shops above.

```mermaid
flowchart TD
    ROOT["🇮🇳 Bharat Inventory Manager AI\none Next.js app · one Supabase project"]

    ROOT --> DASH["🏪 Owner Dashboard\n/dashboard"]
    ROOT --> STORE["🛍️ Bharat Store Marketplace\n/shop"]
    ROOT --> DOOR["🛵 Bharat Door Droppers\n/delivery"]

    DASH --> D1["Products · Categories · Suppliers"]
    DASH --> D2["Sales POS · Orders · Customers"]
    DASH --> D3["Reports · AI Insights · Settings"]

    STORE --> S1["🥬 Grocery"]
    STORE --> S2["🛒 General Store"]
    STORE --> S3["📱 Electronics Hub"]
    STORE --> S4["💄 Beauty & Care"]
    STORE --> S5["✏️ Stationery Mart"]
    STORE --> S6["💊 Pharmacy"]
    STORE --> S7["🍰 Bakery & Sweets"]
    STORE --> S8["🔨 Hardware & Paints"]
    STORE --> S9["👗 Clothing & Apparel"]

    DOOR --> P1["Available feed\n(every shop, marketplace-wide)"]
    DOOR --> P2["My deliveries · Profile"]

    classDef app fill:#6D5AE6,color:#fff,stroke:none,font-weight:bold;
    classDef shop fill:#EDE9FE,color:#3D2E8C,stroke:#C4B5FD;
    classDef mod fill:#F5F5F7,color:#1A1A1A,stroke:#DDD;
    class DASH,STORE,DOOR app;
    class S1,S2,S3,S4,S5,S6,S7,S8,S9 shop;
    class D1,D2,D3,P1,P2 mod;
```

## 🎯 Vision, mission & motto

| | |
|---|---|
| **Motto** | *Smarter Stock. Sharper Decisions. Zero Waste.* |
| **Vision** | A fully cloud-based, open-source, AI-native ERP that any small Indian business — retail, grocery, medical, electronics, or wholesale — can run for free, with a connected customer-facing app in real time. |
| **Mission** | Give small retailers the same caliber of inventory intelligence that large chains pay lakhs for — demand forecasting, restock suggestions, expiry-loss prevention — for the price of an internet connection. |

Read the full long-term product vision — what's shipped and what's genuinely
still ahead (native mobile apps, multi-store franchise management, IoT
integrations, a plugin marketplace) — in **[VISION.md](./VISION.md)**.

## 📸 Screenshots — Owner Dashboard

The retailer's side: a real ERP loop. Add stock with batch and expiry
tracking, ring up sales through POS which decrements that same stock live,
watch revenue reports compute themselves from those real transactions, and
ask an AI assistant that can only ever talk about what's actually on the
shelf.

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/products.png" alt="Products — master-detail inventory view" /><p align="center"><sub>Products — master-detail inventory view</sub></p></td>
    <td width="50%"><img src="./docs/screenshots/sales-pos.png" alt="Sales POS with live cart" /><p align="center"><sub>Sales · POS — real checkout, real stock decrement</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/screenshots/ai-insights.png" alt="AI Insights chat grounded in real data" /><p align="center"><sub>AI Insights — Groq-powered chat, grounded in your data</sub></p></td>
    <td width="50%"><img src="./docs/screenshots/reports.png" alt="Reports with real revenue charts" /><p align="center"><sub>Reports — revenue & category breakdowns</sub></p></td>
  </tr>
</table>

## 📱 Screenshots — Bharat Store Marketplace

The shopper's side: every shop above is one directory. Cross-shop AI search
finds an item wherever it's actually in stock, a single cart can hold picks
from several shops at once, and checkout quietly splits that into one real
order per shop — the customer never has to think about the seams.

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/marketplace-all-shops.png" alt="Marketplace directory listing all nine live shops" /><p align="center"><sub>Marketplace — all 9 live shops, real delivery estimates & item counts</sub></p></td>
    <td width="50%"><img src="./docs/screenshots/storefront-home.png" alt="Browsing a single shop's live stock" /><p align="center"><sub>Shop view — that shop's real live stock and categories</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/screenshots/storefront-cart.png" alt="Cart grouped by shop with split checkout" /><p align="center"><sub>Cart — items from multiple shops, split into separate orders</sub></p></td>
    <td width="50%"><img src="./docs/screenshots/storefront-ai-search.png" alt="Cross-shop AI search results" /><p align="center"><sub>Bharat AI search — grounded across every shop's real catalog</sub></p></td>
  </tr>
</table>

## 🛵 Screenshots — Bharat Door Droppers

The rider's side: one signup, every shop. Go online to see the marketplace-
wide feed of orders any shop has marked "Packed," claim one before another
partner does, and the claim itself is resolved by a database constraint —
not a click-speed race the UI has to referee.

<table>
  <tr>
    <td width="33%"><img src="./docs/screenshots/delivery-home.png" alt="Delivery partner home screen with today's stats" /><p align="center"><sub>Home — today's stats and a live nudge to go online</sub></p></td>
    <td width="33%"><img src="./docs/screenshots/delivery-signin.png" alt="Delivery partner sign-in overlay" /><p align="center"><sub>Sign in — one shared account across every shop</sub></p></td>
    <td width="33%"><img src="./docs/screenshots/delivery-signup.png" alt="Delivery partner sign-up form with vehicle type" /><p align="center"><sub>Sign up — name, phone, vehicle, done</sub></p></td>
  </tr>
</table>

## ✨ Features

Every module below is a **real, working feature** backed by Postgres +
Row-Level Security — not a mockup, and every one of them is live today
across all three apps.

**Owner Dashboard**

| Module | What it does |
|---|---|
| 🔐 **Auth** | Email/password sign-up & login via Supabase Auth, RLS-scoped per user, plus a full password-reset flow |
| 📦 **Products** | Master-detail inventory: search, category/low-stock filters, batch & expiry tracking, camera barcode scanning |
| 🏷️ **Categories** | Shared defaults + per-shop custom categories |
| 🚚 **Suppliers** | Contact management, linked to products |
| 👥 **Customers** | Profiles with real order-count & lifetime-value stats |
| 🛒 **Sales · POS** | Product grid → cart → checkout, decrements stock, blocks overselling, barcode scan-to-add, UPI QR + deep-link at checkout |
| 📋 **Orders** | Every transaction rung up through the POS, with editable status and a downloadable GST-compliant tax invoice / bill-of-supply PDF |
| 📊 **Reports** | Revenue & category charts, average order value, CSV/PDF export — computed from real orders |
| 🤖 **AI Insights** | Restock suggestions, expiry-risk alerts, best-sellers, an OCR label/invoice scanner (self-hosted Tesseract.js), and a Groq-powered chat you can also talk to via voice (Web Speech API) |
| 👤 **Staff accounts** | Owners can invite employees with a POS-only, role-scoped account — full inventory stays owner-only |
| 🔔 **Notifications** | Real browser push (Web Push + VAPID) for expiry reminders, configurable thresholds |
| ⚙️ **Settings** | Business profile, delivery estimate & service area, UPI ID, account info, notification preferences, shareable storefront link |

**Bharat Store Marketplace**

| Module | What it does |
|---|---|
| 🗺️ **Marketplace directory** (`/shop`) | All **9 live shops** listed with real delivery estimates and item counts; a Groq-grounded search that finds an item across *every* shop's live catalog |
| 🛍️ **Shop view** (`/shop/[ownerId]`) | One shop's mobile storefront: browse live stock, ask Bharat AI for a basket by text or voice, add to cart |
| 🛒 **Marketplace cart** | A single cart can hold items from multiple shops — checkout splits it into one real order per shop automatically, paid via UPI deep-link/QR or cash on delivery |
| 📦 **Customer orders & profile** | Order history and loyalty points aggregated across every shop the customer has bought from, live-updated the instant the owner changes an order's status |
| 📍 **Live delivery tracking** | Owner-driven status (Packed → Out for delivery → Delivered) plus optional live GPS on a free OpenStreetMap tile map, synced in real time |

**Bharat Door Droppers**

| Module | What it does |
|---|---|
| 🛵 **Delivery partner app** (`/delivery`) | One shared account, marketplace-wide: go online, see every shop's unclaimed "packed" orders in real time, claim one — a `WITH CHECK` RLS clause resolves the claim race, not client code |
| 💰 **Payment visibility** | See upfront whether an order is cash-on-delivery or already paid online via UPI |
| 📍 **Live location sharing** | Share live location while out for delivery; mark delivered when done |
| 🚚 **Delivery on the owner & customer side** | Once claimed, the owner's Orders table shows the partner's name and phone in place of the old manual pickup flow, and the customer's tracking screen shows who's delivering with a tap-to-call link |

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Server Actions, TypeScript) |
| UI | [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com) |
| Design system | Custom **"Nocturne"** dark theme |
| Database & Auth | [Supabase](https://supabase.com) — Postgres, Row-Level Security, Auth |
| AI | [Groq](https://groq.com) (Llama 3.3 70B) — real-time inference, free tier |
| Hosting | [Vercel](https://vercel.com) — auto-deploy on every push to `main` |
| CI | GitHub Actions — lint + build on every push |
| Icons | [Lucide](https://lucide.dev) |

## 🔄 How it works

All three apps are one Next.js deployment talking to one Supabase project —
the diagram below is the actual data path, not an idealized one.

```mermaid
flowchart TB
    subgraph OwnerSide["🏪 Owner Dashboard  /dashboard"]
        OwnerUI["Products · POS · Orders\nCustomers · Reports · Settings"]
    end

    subgraph CustomerSide["🛍️ Bharat Store Marketplace  /shop"]
        MarketUI["Shop directory · Cross-shop search\nCart · Checkout · Orders · Profile"]
    end

    subgraph PartnerSide["🛵 Bharat Door Droppers  /delivery"]
        PartnerUI["Available feed · Claim · Deliver\nLive location · Profile"]
    end

    DB[("Supabase Postgres\nRow-Level Security")]
    RT{{"Supabase Realtime"}}
    RPC["place_customer_order()\nSECURITY DEFINER"]
    AI["Groq LLM\n(Llama 3.3 70B)"]

    OwnerUI -->|"Server Actions\n(owner-scoped RLS)"| DB
    MarketUI -->|"Public read\n(products, categories, shops)"| DB
    MarketUI -->|"Checkout"| RPC --> DB
    PartnerUI -->|"Claim / status / location\n(partner-scoped RLS,\nmarketplace-wide read)"| DB

    DB -->|"new order INSERT"| RT -->|"live toast + badge"| OwnerUI
    DB -->|"status UPDATE"| RT -->|"live toast"| MarketUI
    DB -->|"packed / claimed / delivered"| RT -->|"live feed + location"| PartnerUI

    OwnerUI -->|"Grounded prompt"| AI
    MarketUI -->|"Grounded prompt\n(every shop's catalog)"| AI
    AI -->|"Answer, real products only"| OwnerUI
    AI -->|"Answer, real products only"| MarketUI

    subgraph Flow["A single order, start to finish"]
        direction LR
        A["1. Owner lists\na product"] --> B["2. Customer finds it\nin the marketplace"]
        B --> C["3. Checkout writes\na real order + decrements stock"]
        C --> D["4. Owner marks it\nPacked"]
        D --> E["5. Any online partner\nclaims it, live"]
        E --> F["6. Partner delivers,\nshares live location"]
        F --> G["7. Owner & customer both\nsee it delivered, live"]
    end
```

## 🧠 Algorithms

"How it works" above is the *architecture* — which component talks to which.
These are the actual *decision logic* underneath the three apps: what the
system checks, in what order, and what it does on each branch.

### Platform-wide: one order, decision by decision

The order lifecycle from a customer's search to a partner's delivery,
as an algorithm rather than a component diagram — every branch below is a
real `if` in the codebase, not a simplification.

```mermaid
flowchart TD
    START(["Customer searches\nor browses"]) --> AI{"AI query?"}
    AI -->|yes| PROMPT["Build grounded prompt\nfrom live catalog rows"]
    PROMPT --> GROQ["Groq Llama 3.3 70B\nreturns real product ids only"]
    AI -->|no| BROWSE["Browse shop directory\n/ single shop catalog"]
    GROQ --> ADD
    BROWSE --> ADD["Add to cart"]

    ADD --> MORE{"More items\nfrom another shop?"}
    MORE -->|yes| ADD
    MORE -->|no| GROUP["Group cart by shop_id"]

    GROUP --> RPC["For each shop group:\ncall place_customer_order() — SECURITY DEFINER"]
    RPC --> STOCK{"quantity ≤\nlive stock?"}
    STOCK -->|no| REJECT["Reject that line,\nkeep the rest of checkout"]
    STOCK -->|yes| WRITE["Insert order + items,\ndecrement stock — one transaction"]

    WRITE --> NOTIFY["Realtime: new order\npushed to owner"]
    NOTIFY --> PACK{"Owner marks\nPacked?"}
    PACK -->|not yet| PACK
    PACK -->|yes| FEED["Order appears in every\nonline partner's Available feed"]

    FEED --> CLAIM["Partner taps Claim"]
    CLAIM --> CAS{"UPDATE … WHERE\ndelivery_partner_id IS NULL\nRETURNING id"}
    CAS -->|0 rows| LOST["Someone else already\nclaimed it — feed refreshes"]
    CAS -->|1 row| WIN["Assigned to this partner —\nremoved from every other feed, live"]

    WIN --> DELIVER["Partner delivers,\nshares live location"]
    DELIVER --> DONE["Mark Delivered"]
    DONE --> SYNC["Realtime pushes to both\nowner's Orders and customer's tracking screen"]
    SYNC --> END(["Order complete"])
```

<details>
<summary><b>🏪 Owner Dashboard — POS checkout & AI Insights algorithm</b></summary>

```mermaid
flowchart TD
    A(["Owner rings up a sale"]) --> B["Scan barcode or\nsearch product grid"]
    B --> C["Add line to cart"]
    C --> D{"Checkout?"}
    D -->|add more| B
    D -->|yes| E["For each cart line:\ncheck quantity ≤ products.quantity"]
    E --> F{"Any line\noversells stock?"}
    F -->|yes| G["Block checkout,\nflag the offending line"]
    F -->|no| H["Insert sales_order +\nsales_order_items"]
    H --> I["Decrement products.quantity\nper line, atomically"]
    I --> J["Update customer's\norder-count & lifetime value"]
    J --> K["Generate GST invoice PDF\non demand"]
    K --> L(["Sale complete —\nReports recompute live"])

    M(["Owner opens AI Insights"]) --> N["Query: products expiring\nwithin N days"]
    N --> O["Query: quantity below\nlow-stock threshold"]
    O --> P["Query: best-sellers\nfrom real order history"]
    P --> Q["Build prompt grounded\nin those query results only"]
    Q --> R["Groq Llama 3.3 70B"]
    R --> S{"Model references a\nproduct not in the prompt?"}
    S -->|yes| T["Discarded — answer must cite\nonly rows actually queried"]
    S -->|no| U(["Answer shown, or spoken back\nvia Web Speech API"])
```

</details>

<details>
<summary><b>🛍️ Bharat Store — cross-shop AI search & split-checkout algorithm</b></summary>

```mermaid
flowchart TD
    A(["Customer asks Bharat AI\nor types a search"]) --> B["Fetch every live product,\nevery shop, in one query"]
    B --> C["Group by category so the model\nreasons within a category"]
    C --> D["Build grounded prompt:\nid · name · price · stock · shop"]
    D --> E["Groq Llama 3.3 70B —\nprecision over coverage"]
    E --> F{"Result count"}
    F -->|zero good matches| G["Return fewer results,\nnever pad with loosely related items"]
    F -->|matches found| H["Return real product ids,\nnever a hallucinated one"]
    G --> I(["Shown to customer"])
    H --> I

    I --> J["Customer adds picks\nfrom one or more shops"]
    J --> K{"Checkout"}
    K --> L["Group cart by shop_id"]
    L --> M["For each shop group,\ncall place_customer_order()"]
    M --> N{"Stock still available\nat checkout time?"}
    N -->|no| O["That shop's order fails,\nothers still complete"]
    N -->|yes| P["Order written + stock\ndecremented, that shop"]
    O --> Q
    P --> Q(["Confirmation: N orders,\none per shop, shown together"])
```

</details>

<details>
<summary><b>🛵 Bharat Door Droppers — claim race-resolution algorithm</b></summary>

```mermaid
flowchart TD
    A(["Partner toggles Online"]) --> B["Subscribe to Realtime:\nsales_orders WHERE status='packed'"]
    B --> C["Available feed shows every shop's\nunclaimed packed orders, live"]
    C --> D["Partner taps Claim\non an order"]
    D --> E["UPDATE sales_orders\nSET delivery_partner_id = me\nWHERE id = X AND delivery_partner_id IS NULL"]
    E --> F{"Rows returned\nby that UPDATE"}
    F -->|"0 — someone else\nclaimed it first"| G["Toast: already taken —\norder removed from this feed"]
    F -->|"1 — this partner won"| H["Order moves to\nMy Deliveries"]
    G --> C

    H --> I["Partner shares live location\nwhile en route"]
    I --> J["Realtime pushes location\nto customer's tracking map"]
    J --> K{"Delivered?"}
    K -->|not yet| I
    K -->|yes| L["UPDATE status = 'delivered'"]
    L --> M["Realtime pushes final state to\nowner's Orders + customer's tracking screen"]
    M --> N(["Delivery complete —\ncounts toward partner's lifetime stats"])
```

</details>

## 🚀 Getting started

```bash
git clone https://github.com/kushagra486/Bharat-Inventory-Manager-.git
cd Bharat-Inventory-Manager-
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the **Owner Dashboard**
— unauthenticated users are redirected to `/login`; sign up at `/signup` to
create an owner account. Open
[http://localhost:3000/shop](http://localhost:3000/shop) for the **Bharat
Store Marketplace** — sign up there separately as a customer. Open
[http://localhost:3000/delivery](http://localhost:3000/delivery) for the
**Bharat Door Droppers** — sign up there as a rider (one account works across
every shop, no invite code needed).

### Database setup

If you're pointing this at your **own** fresh Supabase project (rather than
reusing the one in `.env.local.example`), run the schema in your project's
SQL Editor. The base schema (products, categories, suppliers, auth trigger,
seed categories) and the sales/CRM extension (customers, sales_orders,
sales_order_items) are documented in [VISION.md](./VISION.md) and this
project's commit history. Bharat Door Droppers' schema is tracked as a
real migration — `supabase/migrations/20260808_delivery_partners.sql` — the
start of a proper migrations folder; run it after the base schema to get
`delivery_partners`, `sales_orders.delivery_partner_id`, and the RLS that
powers the marketplace-wide available-deliveries feed.

## 🔑 Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Supabase project API URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | ✅ | Supabase publishable (anon) key — safe to expose client-side |
| `GROQ_API_KEY` | Optional | Server-only. Enables the AI Insights chat. Get a free key at [console.groq.com/keys](https://console.groq.com/keys) |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` | Optional | Enables real browser push notifications. Generate with `npx web-push generate-vapid-keys` |
| `CRON_SECRET` | Optional | Guards the `/api/cron/check-notifications` route that Vercel Cron calls daily. Any random string |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-only. Lets the notifications cron job read across all owners, and lets the E2E test suite clean up after itself. From Supabase → Project Settings → API |

`.env.local.example` ships pre-filled with a working Supabase URL/key so
`npm run dev` works out of the box. Rotate these if you fork this project for
your own deployment, and never commit a real `GROQ_API_KEY`.

## 📦 Deployment

**Vercel** (recommended, and what powers all three live apps —
[Owner Dashboard](https://bharat-inventory-manager.vercel.app),
[Bharat Store Marketplace](https://bharat-inventory-manager.vercel.app/shop),
and the
[Bharat Door Droppers](https://bharat-inventory-manager.vercel.app/delivery)
— from the same deployment):

1. Import this repository at [vercel.com/new](https://vercel.com/new)
2. Add the environment variables above under Project Settings
3. Run `supabase/migrations/*.sql` against your Supabase project (see
   [Database setup](#database-setup))
4. Deploy — every push to `main` redeploys automatically, updating all three
   apps

**GitHub Actions** (`.github/workflows/ci.yml`) runs lint + build on every
push and pull request against `main`.

## 🧪 Testing

A real Playwright E2E suite lives in `tests/e2e/` — signup, staff invites,
POS checkout + invoice download, the marketplace UPI checkout, the barcode
scanner dialog, and a full delivery-partner run (owner packs an order → an
online partner claims it → marks it delivered → the owner sees who delivered
it). Every test creates its own throwaway account
(`e2e-<name>-<timestamp>@example.com`) rather than touching real data.

```bash
npx playwright install --with-deps chromium   # one-time
npm run test:e2e                              # headless
npm run test:e2e:ui                           # interactive
```

Tests run against `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
from `.env.local`, i.e. the same project the app talks to — point those at a
dedicated test/staging Supabase project if you don't want E2E runs mixed
into production data. Set `SUPABASE_SERVICE_ROLE_KEY` and each run's test
accounts are deleted automatically afterwards; without it, they're printed
so you can remove them by hand:

```sql
delete from auth.users where email like 'e2e-%@example.com';
```

**`.github/workflows/e2e.yml`** runs this suite nightly and on-demand
(`workflow_dispatch`) — deliberately not on every push/PR, since it exercises
a real Supabase project rather than a mock. Configure the same secrets as
`ci.yml`, plus `SUPABASE_SERVICE_ROLE_KEY` for auto-cleanup.

## 🗂️ Project structure

```
src/
  app/
    login/, signup/            # Auth pages (Supabase Auth, email+password)
    dashboard/
      layout.tsx               # Sidebar shell, requires an authenticated user
      page.tsx                 # Overview: stats, category breakdown, alerts
      products/                # Products CRUD (master-detail)
      categories/, suppliers/  # Categories & Suppliers CRUD
      customers/               # Customer CRM
      sales/                   # POS: cart + real checkout
      orders/                  # Order history & status
      reports/                 # Revenue/category analytics + CSV/PDF export
      ai/                      # AI Insights + Groq-powered chat
      settings/                # Business profile, account, notifications
    shop/                      # Bharat Store — customer-facing marketplace
      layout.tsx               # Manrope/DM Mono fonts + storefront theme scope
      page.tsx                 # Marketplace directory: every shop + all products
      data.ts                  # Shared marketplace data fetch (shops, products)
      [ownerId]/page.tsx       # Deep link into one shop within the same app
      _components/
        marketplace-app.tsx    # Root client app: auth, global cart, realtime sync
        marketplace-screen.tsx # Shop directory screen (+ "become a partner" card)
        home-screen.tsx        # One shop's browsing screen
        search-screen.tsx      # Cross-shop Groq-grounded search
        cart-screen.tsx        # Cart grouped by shop, split checkout
        orders-screen.tsx, profile-screen.tsx, auth-overlay.tsx, bottom-nav.tsx
      actions.ts, ai-actions.ts  # Checkout RPC call, marketplace-wide AI search
    delivery/                  # Bharat Door Droppers — one shared, marketplace-wide account
      page.tsx                 # Renders the root client app (no server data fetch needed)
      login/, signup/          # Thin redirects into / (auth lives in the app shell)
      actions.ts                # claimOrder / toggleOnline server actions
      _components/
        delivery-partner-app.tsx  # Root client app: session, realtime order feed
        partner-auth-overlay.tsx  # Sign-up (name/phone/vehicle) + sign-in, one form
        home-screen.tsx           # Today's stats + "how it works" for new partners
        available-screen.tsx      # Marketplace-wide unclaimed "packed" orders
        deliveries-screen.tsx     # Claimed orders: in progress + completed
        profile-screen.tsx        # Online/offline toggle + lifetime stats
        order-card.tsx            # Shared product list / payment badge / route info
    auth-actions.ts            # signIn / signUp / signOut server actions
  components/
    app-sidebar.tsx            # Dashboard navigation
    ui/                        # shadcn/ui components
  lib/
    insights.ts                # Shared real-data context for AI Insights
    supabase/                  # Browser/server clients, middleware, types
  proxy.ts                     # Route protection (Next.js 16 proxy convention)
supabase/
  migrations/                  # Bharat Door Droppers schema + RLS (the start of a real migrations folder)
scripts/
  demo-data.json                        # All 9 demo shops' catalogs (category, code, name, pack, price)
  seed-demo-shops.mjs                   # Seeds a demo shop through the real public sign-up flow (SEED_ONLY=email filters to specific shops)
  demo-product-image-map*.json          # Curated product id → hand-verified image URL, per shop batch
  backfill-demo-product-images.mjs      # Applies the image maps via owner-scoped RLS updates, safe to re-run
docs/
  logos/                        # Official app logos (BIM, Bharat Store, Bharat Door Droppers)
  screenshots/                  # README screenshots for all three apps
```

## 🗺️ Roadmap

The Owner Dashboard, the **Bharat Store** marketplace (`/shop`), and
**Bharat Door Droppers** (`/delivery`) are all built and live, connected in
real time: browse every shop, add items from several to one cart, check out
into real per-shop orders, have any online partner claim and deliver it, and
watch status updates arrive live in all three apps.

### ✅ Shipped

- Password reset flow
- Employee/staff accounts with POS-only role-based permissions
- Real Web Push delivery for expiry reminders (open-source `web-push` + VAPID, no third-party sender)
- UPI payment deep-link + QR at checkout (no payment gateway required)
- GST-compliant tax invoice / bill-of-supply PDFs, generated server-side
- Camera barcode scanning for products, in both Products and POS
- Maintained Playwright E2E suite (`tests/e2e/`, see [Testing](#-testing))
- OCR product label scanning (open-source Tesseract.js, self-hosted — no cloud OCR API)
- Voice input for both AI chats (dashboard Ask BIM AI + storefront Bharat AI search), via the browser's built-in Web Speech API — no cloud speech service
- Live delivery tracking for storefront orders — owner-driven status (Packed → Out for delivery → Delivered) plus optional live GPS shared from the owner's own device, shown to the customer on a free OpenStreetMap tile map, all synced in real time
- A third app: **Bharat Door Droppers** (`/delivery`) — one shared, marketplace-wide account (not per-shop, no invite code) that goes online, claims any shop's ready order via a race-safe RLS policy, sees the real product list and whether to collect cash or it's already paid online, shares live location, and marks it delivered — visible live to both the owner and the customer
- **The marketplace grew from 5 demo shops to 9** — added Pharmacy, Bakery & Sweets, Hardware & Paints, and Clothing & Apparel, each seeded through the app's real sign-up flow with its own categories, pricing, and stock (see [Try it now](#-try-it-now--demo-accounts))
- **Every one of the 350+ demo products got a real, hand-verified photo** — sourced from Wikipedia/Wikimedia Commons per item, not a stock-photo API, with every image visually reviewed before being written to the database (`scripts/backfill-demo-product-images.mjs`)
- **Official app logos** for all three apps, wired into the README, browser favicons, and in-app branding
- The live marketplace is now **restricted to the 9 real Bharat shops** — automated e2e test accounts created against production never show up to real visitors, present or future (`shop/data.ts`, `shop/ai-actions.ts`)

That's the full roadmap from the original scope in [VISION.md](./VISION.md),
shipped end to end. Everything below is genuinely still ahead — see
[VISION.md](./VISION.md) for the complete long-term vision this project is
still working towards.

### 🔮 What's next

- Native mobile apps (React Native / Flutter) for all three roles
- Offline-first sync + installable PWA for low-connectivity areas
- Multi-store / franchise management for owners running more than one location
- A public REST API + webhooks, and a plugin marketplace on top of it
- WhatsApp-based ordering bot for customers without the app installed
- IoT integration — barcode scanners, smart shelves, connected weighing scales
- Computer-vision shelf/stock counting from a phone camera
- Multi-language product listings (AI-assisted translation) and multi-currency support
- An admin panel for platform-wide oversight across every shop

## 🤝 Contributing

This is open source — PRs welcome.

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit: `git commit -m 'Add my feature'`
4. Push and open a Pull Request

## 📜 License

[MIT](./LICENSE) — free for personal and commercial use.

<br />

<div align="center">

Made with ❤️ for India's small retailers.

</div>
