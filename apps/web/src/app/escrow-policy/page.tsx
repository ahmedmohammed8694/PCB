import React from 'react';
import { ShieldCheck, Truck, Lock, Video } from 'lucide-react';

export const metadata = {
  title: 'Escrow, Refund & Return Policy | PCB India',
  description: 'Escrow protection guidelines, 24-hour inspection window rules, and chain-of-custody packing/unboxing video mandates for Track 2 shipping.',
};

export default function EscrowPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-200">
      <div className="border-b border-pcb-border pb-6 space-y-2">
        <div className="flex items-center space-x-2 text-pcb-accent font-mono text-xs font-bold uppercase">
          <ShieldCheck className="w-4 h-4" />
          <span>Track 2 — Courier Shipping & Digital Escrow Rules</span>
        </div>
        <h1 className="text-3xl font-black text-white">Escrow, Refund & Return Policy</h1>
        <p className="text-xs text-gray-400">Last updated: August 2026 | Compliant with RBI Payment Aggregator Guidelines & Cashfree Nodal Escrow</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed bg-pcb-card border border-pcb-border rounded-xl p-6 sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Digital Escrow Account Structure</h2>
          <p className="text-gray-300">
            For Track 2 nationwide courier transactions, buyer payments are locked into a Cashfree Nodal Escrow Account compliant with RBI Payment Aggregator guidelines. Funds remain frozen in escrow until delivery is verified and the 24-hour inspection window closes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. Mandatory Chain-of-Custody Videos</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>
              <strong>Seller Packing Video Mandate:</strong> Before an order can be dispatched, the seller must upload an unedited video to Cloudflare R2 showing the component working, packed into the box, and sealed with the Shiprocket label visible.
            </li>
            <li>
              <strong>Buyer Unboxing Video Mandate:</strong> Upon courier delivery, the buyer must record an unedited unboxing video showing the sealed parcel label, package opening, and initial hardware inspection.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">3. 24-Hour Inspection Window & Payout</h2>
          <p className="text-gray-300">
            Once delivered, a 24-hour inspection window opens for the buyer to test CPU/GPU benchmarks, BIOS POST boot, or SSD health. If no dispute is raised within 24 hours (or if the buyer confirms early), funds auto-release to the seller account.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. Dispute Resolution Process</h2>
          <p className="text-gray-300">
            If the buyer submits a dispute within 24 hours, escrow funds are frozen. PCB Admin Console reviews both packing and unboxing video evidence. If the item is verified defective or mismatched, funds are refunded to the buyer. If the item matches seller packing proof, funds release to the seller.
          </p>
        </section>
      </div>
    </div>
  );
}
