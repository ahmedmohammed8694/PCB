# PCB Source Code Directory (`src/`) 📂

This directory contains the core source code for the **PCB (PC Bazaar)** web application built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and **Tailwind CSS**.

---

## 🏗️ Folder Structure

```
src/
├── app/                  # Next.js 14 App Router pages, layouts, and API routes
│   ├── admin/            # Admin dashboard for user roles, disputes, and settings
│   ├── api/              # Backend API handlers
│   │   ├── auth/         # Phone OTP & authentication endpoints
│   │   ├── health/       # Healthcheck API
│   │   ├── listings/     # Listing creation, detail, update & search API
│   │   ├── orders/       # Order management, checkout & escrow state changes
│   │   ├── safe-swap/    # Safe-swap meetup points API
│   │   └── webhooks/     # Webhook listeners (Cashfree & Shiprocket callbacks)
│   ├── computer-accessories/ # Accessories category page
│   ├── computer-parts/   # PC components (CPU, GPU, RAM, Motherboard, etc.) page
│   ├── computers-laptops_c1505/ # Laptops & Pre-built PCs category page
│   ├── escrow-policy/    # Escrow policy, inspection rules & dispute guidelines
│   ├── item/[id]/        # Individual hardware listing detail page
│   ├── login/            # Login / Authentication page
│   ├── orders/           # Order tracking, video upload & dispute management
│   ├── peripherals/      # Keyboards, mice, monitors & peripherals page
│   ├── post/             # Sell item listing creation wizard
│   ├── privacy/          # Privacy policy page
│   ├── profile/          # User profile & my listings management
│   ├── sell/             # Sell CTA & overview landing page
│   ├── signup/           # User onboarding / signup page
│   ├── store/            # Verified retailer storefront page
│   ├── terms/            # Terms of service page
│   ├── wishlist/         # Saved / favorited listings
│   ├── globals.css       # Tailwind CSS directives & global styling rules
│   ├── layout.tsx        # Root layout wrapper (Header, Footer, Providers)
│   └── page.tsx          # Homepage with search, hero banner & listing cards
│
├── components/           # UI Component Library
│   ├── auth/             # OTP input modal & auth forms
│   ├── chat/             # Real-time buyer/seller chat interface
│   ├── common/           # Generic buttons, badges, modals & card skeletons
│   ├── escrow/           # Escrow timeline progress bar, video uploader & dispute portal
│   ├── listings/         # Hardware card grids, filter sidebars & search bars
│   ├── map/              # PostGIS radius distance selector & location pickers
│   ├── meetup/           # Safe-swap verified location badges & map markers
│   ├── olx/              # OLX-inspired navigation bar, header & category ribbons
│   └── sell/             # Post listing form fields & tech spec selectors
│
├── lib/                  # Services, Database Client & Utilities
│   ├── api.ts            # Client-side API fetch functions (`fetchListings`, `createOrder`)
│   ├── db.ts             # PrismaClient singleton instance
│   ├── firebase.ts       # Firebase app initialization & auth configuration
│   ├── r2.ts             # Cloudflare R2 S3 SDK wrapper for uploading videos/images
│   ├── mdComputersTaxonomy.ts # Hardware categories, spec attributes & brand options
│   └── olxData.ts        # Mock listing data, city lists & search taxonomy fallback
│
└── types/                # Shared TypeScript Type Definitions
    └── index.ts          # Interfaces for User, Listing, Order, TechSpecs & Filters
```

---

## 🔑 Key Modules & Architecture

### 1. App Router & Server Components
Next.js 14 Server Components are used by default for performance and SEO. Client components are explicitly annotated with `'use client'` when handling state, interactive forms, or video upload interfaces.

### 2. Hardware Taxonomy (`mdComputersTaxonomy.ts`)
Standardized PC component fields modeled after MD Computers catalog structure:
* **CPU**: Socket, Cores, Threads, Base Clock, Boost Clock, TDP, Integrated Graphics.
* **GPU**: VRAM Size, VRAM Type, Chipset, Power Connectors, Card Length.
* **Motherboard**: Chipset, Form Factor, Socket, RAM Slots, PCIe Version.
* **RAM**: Capacity, Speed (MHz), Generation (DDR4/DDR5), Latency (CL).
* **Storage**: Form Factor (M.2 NVMe / 2.5" SATA), Capacity, Read/Write Speeds.

### 3. Escrow State Machine (`src/app/orders/`)
Interactive order lifecycle tracking supporting both Local Pickup and Courier Escrow tracks. R2 video uploads allow sellers to submit packing videos and buyers to submit unboxing videos directly to Cloudflare R2 storage.

---

## 🧪 Development Guidelines

* **Adding New Components**: Place reusable UI components in `src/components/common` or specialized component sub-folders. Ensure all props have explicit TypeScript interfaces.
* **Utility Methods**: Add database queries to `src/lib/` or dedicated server actions/API endpoints. Keep `db.ts` as the sole instance of `PrismaClient`.
