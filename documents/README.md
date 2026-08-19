# PCB Project Specifications & Business Model Documents 📄

This directory contains the original business model requirements and technical implementation plans for the **PCB (PC Bazaar)** platform.

---

## 📁 Document Inventory

| Document | Format | Description |
| :--- | :--- | :--- |
| `PCB_Business_Model_and_Requirements.pdf` / `.docx` | PDF / Word | Comprehensive business strategy, fee structure, dual fulfillment tracks (Local Pickup vs Courier Escrow), trust & safety rules, and video verification specifications. |
| `PCB_Website_Implementation_Plan.pdf` / `.docx` | PDF / Word | Technical architecture document detailing Next.js 14 setup, Prisma schema design, Cashfree Escrow API, Shiprocket logistics, Cloudflare R2 bucket integration, and UI component roadmap. |
| `google PCB` | Text | Domain mapping & search engine branding reference file. |

---

## 📌 Key Architectural Principles Summarized

1. **Dual Track Fulfillment**:
   * *Track A (P2P Local Classifieds)*: Direct buyer-seller contact via phone, WhatsApp, or masked call with zero platform fees.
   * *Track B (Courier Escrow)*: Nationwide escrow protection with Cashfree nodal account holding funds until buyer confirms inspection (or 48-hour auto-release window expires).

2. **Fraud Prevention**:
   * Compulsory **Seller Packing Video** uploaded to Cloudflare R2 prior to generating shipping labels.
   * Compulsory **Buyer Unboxing Video** requirement for submitting any dispute or return claim.

3. **Hardware Categorization**:
   * Detailed technical taxonomy tailored for PC building enthusiasts (socket compatibility, form factors, power specs, memory generations).
