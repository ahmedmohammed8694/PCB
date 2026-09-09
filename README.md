# PCB (PC Bazaar) 🖥️⚡

> **A Hybrid P2P Classifieds & Escrow Marketplace for PC Hardware, Components & Peripherals.**

PCB (PC Bazaar) is a full-stack e-commerce and classifieds platform designed specifically for the PC building community in India. Inspired by platforms like OLX and MD Computers, PCB bridges local peer-to-peer buying with secure nationwide courier escrow fulfillment.

---

## 🌟 Key Features

### 1. 🏬 Dual Fulfillment Tracks
* **Local Pickup (P2P Classifieds)**:
  * OLX-style direct buyer-to-seller connections.
  * Contact reveal mechanism (Phone call, WhatsApp, in-app chat with masked calling support).
  * Safe-swap meetup points for in-person transactions.
* **Courier Escrow Track**:
  * Nationwide delivery powered by **Shiprocket Courier API**.
  * Payment held securely via **Cashfree Nodal Escrow**.
  * 48-hour buyer inspection window upon delivery.

### 2. 📽️ Video Verification & Anti-Fraud Protection
* **Seller Packing Video Upload**: Sellers record and upload a continuous video showing item packing before shipping.
* **Buyer Unboxing Video Upload**: Buyers record unboxing video upon delivery to back any dispute claims.
* **Audit Trail**: Every order status transition is logged with actor IDs and timestamped notes in `OrderAuditLog`.

### 3. 🎯 Hardware-Centric Taxonomy & Geo-Location
* **PC Building Taxonomy**: Comprehensive category and spec mapping for CPUs, GPUs, RAM, Motherboards, PSUs, Cabinets, Coolers, Storage, and Peripherals (inspired by MD Computers).
* **PostGIS Radius Search**: Location-aware search using PostgreSQL PostGIS extensions for finding listings by city, pincode, or distance radius.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | [Next.js 14 (App Router)](https://nextjs.org/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) + PostCSS |
| **Icons & UI** | [Lucide React](https://lucide.dev/) + `clsx` + `tailwind-merge` |
| **Database & ORM** | [Prisma ORM 5](https://www.prisma.io/) + [PostgreSQL](https://www.postgresql.org/) with **PostGIS** |
| **Authentication** | [Firebase Auth](https://firebase.google.com/) + Cloudflare Turnstile CAPTCHA |
| **File / Media Storage** | [Cloudflare R2 Storage](https://www.cloudflare.com/developer-platform/r2/) (S3-compatible bucket) |
| **Cloud & Deployment** | [Cloudflare Pages](https://pages.cloudflare.com/) + `wrangler` |
| **Payments & Escrow** | Cashfree Nodal Escrow Sandbox Integration |
| **Shipping & Logistics**| Shiprocket Courier API Sandbox Integration |

---

## 📂 Project Structure

```
PCB/
├── apps/                         # Sub-apps directory (e.g. Cloudflare Pages output)
├── documents/                    # Product specification & business model docs
│   ├── PCB_Business_Model_and_Requirements.pdf
│   └── PCB_Website_Implementation_Plan.pdf
├── prisma/
│   ├── schema.prisma             # Data models & PostgreSQL PostGIS schema
│   └── README.md                 # Database setup and CLI guide
├── src/
│   ├── app/                      # Next.js 14 App Router routes & API endpoints
│   │   ├── admin/                # Platform administration dashboard
│   │   ├── api/                  # REST API routes (auth, listings, orders, webhooks)
│   │   ├── computer-parts/       # Dedicated PC component listings view
│   │   ├── peripherals/          # PC peripherals page
│   │   ├── item/[id]/            # Listing detail page
│   │   ├── orders/               # Order status & escrow tracking
│   │   ├── post/                 # Sell item posting flow
│   │   └── page.tsx              # Homepage
│   ├── components/               # Reusable React components
│   │   ├── auth/                 # Login & Phone verification widgets
│   │   ├── escrow/               # Escrow tracking & video upload components
│   │   ├── listings/             # Hardware cards, filters & search
│   │   ├── map/                  # Radius search & meetup point maps
│   │   └── olx/                  # Header, navigation, category ribbons
│   ├── lib/                      # Core utility functions and clients
│   │   ├── api.ts                # Client API fetcher functions
│   │   ├── db.ts                 # Prisma Client singleton
│   │   ├── firebase.ts           # Firebase SDK setup
│   │   ├── r2.ts                 # Cloudflare R2 S3 storage client
│   │   ├── mdComputersTaxonomy.ts# Spec filters & categories mapping
│   │   └── olxData.ts            # Mock listings & location data
│   └── types/                    # TypeScript interfaces & types
├── .env.example                  # Environment variables template
├── MD_COMPUTERS_CATEGORIES.md    # Category reference & specifications
├── package.json                  # Dependencies & scripts
├── tailwind.config.ts            # Tailwind CSS design system settings
├── tsconfig.json                 # TypeScript configuration
└── wrangler.jsonc                # Cloudflare Pages & R2 bindings configuration
```

---

## 🗄️ Database Schema Overview

The database is built on PostgreSQL with the `postgis` spatial extension.

```mermaid
erDiagram
    USER ||--o{ LISTING : "creates"
    USER ||--o{ ORDER : "buyer"
    USER ||--o{ ORDER : "seller"
    USER ||--o{ CONTACT_REVEAL : "reveals"
    LISTING ||--o{ ORDER : "ordered in"
    LISTING ||--o{ CONTACT_REVEAL : "has reveals"
    ORDER ||--o{ ORDER_AUDIT_LOG : "audited by"
```

### Core Entities:
* **User**: Buyers, Sellers, Verified Retailers, and Admins.
* **Listing**: Hardware details, tech specs JSON, pricing, geo-coordinates (`latitude`/`longitude`), city/pincode, contact reveal toggles, and fulfillment track options.
* **ContactReveal**: Tracks direct buyer contact clicks for OLX-style P2P interactions.
* **Order**: Manages the escrow lifecycle (`CREATED`, `PAYMENT_HELD_IN_ESCROW`, `SELLER_PACKING_VIDEO_UPLOADED`, `SHIPPED`, `DELIVERED`, `BUYER_INSPECTION_WINDOW_OPEN`, `FUNDS_RELEASED`, `DISPUTED`).
* **OrderAuditLog**: Immutable order state transition history.

---

## 🚀 Getting Started

### Prerequisites

* **Node.js**: `v18.x` or higher
* **npm**: `v9.x` or higher
* **PostgreSQL**: PostgreSQL 14+ with PostGIS extension installed

### 1. Clone & Install Dependencies

```bash
cd "d:/My Applications/PCB"
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to create `.env`:

```bash
cp .env.example .env
```

Update the values in `.env` with your PostgreSQL database URL, Cloudflare R2 credentials, Cashfree credentials, and Firebase config.

### 3. Database Migration & Prisma Generation

Generate the Prisma client and sync the schema to your local PostgreSQL instance:

```bash
npx prisma generate
npx prisma db push
```

*(Optional) Launch Prisma Studio to visually inspect data:*
```bash
npx prisma studio
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available NPM Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server at `http://localhost:3000` |
| `npm run build` | Generates Prisma client and builds the production Next.js application |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs Next.js ESLint verification |
| `npm run typecheck` | Validates TypeScript types across the project without emitting files |
| `npm run pages:build` | Compiles Next.js app for Cloudflare Pages output (`@cloudflare/next-on-pages`) |
| `npm run pages:deploy` | Deploys static build output to Cloudflare Pages |
| `npm run deploy` | Deploys `.next` build output directly to Cloudflare Pages project `pcb` |

---

## ☁️ Cloudflare Pages & R2 Deployment

PCB is configured for deployment on Cloudflare Pages using `wrangler`:

```jsonc
{
  "name": "pcb",
  "pages_build_output_dir": ".vercel/output/static",
  "compatibility_date": "2026-09-09",
  "r2_buckets": [{ "binding": "PCB_VIDEO_BUCKET", "bucket_name": "pcb-data" }],
  "kv_namespaces": [{ "binding": "PCB_OTP_STORE", "id": "pcb_otp_kv_namespace_id" }]
}
```

To deploy to Cloudflare:
```bash
npm run pages:build
npm run pages:deploy
```

---

## 🤝 Contributing & License

Private repository. All rights reserved by **PCB Platform**.
