# Prisma Database Schema & Configuration (`prisma/`) 🗄️

This directory contains the database schema definition (`schema.prisma`) for **PCB (PC Bazaar)** using **Prisma ORM** with **PostgreSQL** and the **PostGIS** spatial extension.

---

## 📐 Data Schema Overview

The database model is configured to use PostgreSQL with `postgis` spatial extensions for location-aware radius queries (searching listings by distance/city/pincode).

### Enums

| Enum | Options | Description |
| :--- | :--- | :--- |
| `UserRole` | `BUYER`, `SELLER`, `VERIFIED_RETAILER`, `ADMIN` | User privilege levels |
| `ListingCategory` | `CPU`, `GPU`, `RAM`, `MOTHERBOARD`, `STORAGE`, `PSU`, `CABINET`, `COOLER`, `ACCESSORY`, `COMPLETE_BUILD` | Hardware categories |
| `ListingCondition` | `NEW`, `OPEN_BOX`, `REFURBISHED`, `PRE_OWNED`, `FOR_PARTS` | Item physical & functional condition |
| `FulfillmentTrack`| `LOCAL_PICKUP`, `COURIER_ESCROW` | Available transaction methods |
| `OrderStatus` | `CREATED`, `PAYMENT_HELD_IN_ESCROW`, `SELLER_PACKING_VIDEO_UPLOADED`, `SHIPPED`, `DELIVERED`, `BUYER_INSPECTION_WINDOW_OPEN`, `FUNDS_RELEASED`, `DISPUTED`, `RESOLVED_REFUNDED` | Order lifecycle states |
| `DisputeResolution`| `PENDING`, `RELEASE_TO_SELLER`, `REFUND_TO_BUYER` | Dispute arbitration options |

---

## 🗃️ Key Models

### 1. `User`
Stores user profile, phone OTP verification status, store name (for verified retailers), role, and relationships to listings, reveals, and orders (as buyer or seller).

### 2. `Listing`
Holds item title, price, category, condition, JSON technical specifications (`technicalSpecs`), geo-coordinates (`latitude`, `longitude`), city, state, pincode, contact reveal settings (`phoneCallEnabled`, `whatsappEnabled`, `inAppChatEnabled`), and fulfillment options.

### 3. `ContactReveal`
Tracks when a buyer views a seller's phone number or contact info for direct local transactions. Indexed on `[buyerId, revealedAt]` for daily rate-limiting and analytics.

### 4. `Order`
Central entity for Courier Escrow transactions. Stores payment IDs (`escrowPaymentId`), shipping tracking numbers (`trackingNumber`), packing video URLs (`sellerPackingVideoUrl`), unboxing video URLs (`buyerUnboxingVideoUrl`), inspection deadline (`inspectionEndsAt`), and dispute status.

### 5. `OrderAuditLog`
Logs every status change in an order for fraud prevention and audit trailing (`fromStatus`, `toStatus`, `actorId`, `notes`).

---

## 🛠️ Common Prisma Commands

### 1. Generate Prisma Client
Generates the JavaScript/TypeScript client after changing `schema.prisma`:
```bash
npx prisma generate
```

### 2. Push Schema Changes to Database
Directly updates your target PostgreSQL schema without creating migration files (recommended for rapid prototyping):
```bash
npx prisma db push
```

### 3. Create & Apply Migration Files
Creates a SQL migration script for version control:
```bash
npx prisma migrate dev --name init_pcb_schema
```

### 4. Open Prisma Studio
Launches an interactive web dashboard at `http://localhost:5555` to view and edit database rows:
```bash
npx prisma studio
```

---

## ⚙️ PostGIS Setup Requirement

Ensure your PostgreSQL instance has the PostGIS extension enabled:

```sql
CREATE EXTENSION IF NOT EXISTS postgis;
```
