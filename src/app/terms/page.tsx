import React from 'react';
import { ShieldCheck, FileText } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service & User Agreement | PCB India',
  description: 'Terms of service, classifieds posting rules, intermediary liability disclaimers, and user conduct guidelines under IT Act 2000.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-200">
      <div className="border-b border-pcb-border pb-6 space-y-2">
        <div className="flex items-center space-x-2 text-pcb-accent font-mono text-xs font-bold uppercase">
          <FileText className="w-4 h-4" />
          <span>Legal & Regulatory Document Checklist — Category 1</span>
        </div>
        <h1 className="text-3xl font-black text-white">Terms of Service & User Agreement</h1>
        <p className="text-xs text-gray-400">Last updated: August 2026 | Compliant with Information Technology Act, 2000 & IT Intermediary Rules, 2021</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed bg-pcb-card border border-pcb-border rounded-xl p-6 sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Platform Scope & Intermediary Status</h2>
          <p className="text-gray-300">
            PCB ("Platform") acts as a specialized marketplace connecting peer-to-peer (C2C) computer hardware buyers and sellers and verified merchant-to-consumer (B2C) shopkeepers in India. PCB is an intermediary under Section 79 of the Information Technology Act, 2000 and does not own, manufacture, or directly inspect items listed under Track 1 (Local Meetup).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. User Accounts & Phone OTP Authentication</h2>
          <p className="text-gray-300">
            All users must verify their identity via mobile phone OTP. You agree that the phone number provided is registered in your name under Indian telecom regulations. Account sharing, automated scraping, or harvesting of phone numbers is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">3. Listing Conduct & Prohibited Items</h2>
          <p className="text-gray-300">
            Sellers warrant that all listed PC components are legally acquired, authentic, and accurately described. Counterfeit components, stolen hardware, mislabeled GPUs/CPUs, or defective parts passed off as functional are strictly prohibited and will result in immediate permanent blacklisting.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. Dual Fulfillment Tracks</h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-300">
            <li><strong>Track 1 (Local Self-Pickup):</strong> Buyers and sellers arrange direct in-person meetups. Spot payment via cash or UPI is settled directly between parties after on-site testing. PCB is not liable for advance payments sent outside the platform.</li>
            <li><strong>Track 2 (Courier Escrow):</strong> Buyer payments are held in Cashfree Nodal Escrow. Funds release only after courier delivery and closure of the 24-hour inspection window.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">5. Contact Reveal Rate Limiting</h2>
          <p className="text-gray-300">
            To prevent spam harvesting, logged-in users are restricted to a maximum of 10 seller phone number reveals per rolling 24 hours. Attempting to bypass rate limits will trigger account suspension.
          </p>
        </section>

        <section className="space-y-2 border-t border-pcb-border pt-4 text-xs text-gray-400">
          <p>For grievance redressal or legal inquiries, contact our Grievance Officer at <span className="text-pcb-accent font-mono">grievance@pcb.in</span> under the Information Technology (Intermediaries Guidelines) Rules, 2021.</p>
        </section>
      </div>
    </div>
  );
}
