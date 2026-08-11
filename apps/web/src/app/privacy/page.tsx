import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy & Data Consent | PCB India',
  description: 'Privacy Policy and DPDP Act 2023 compliance documentation for mobile OTP data, GPS location usage, and data retention rights.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-200">
      <div className="border-b border-pcb-border pb-6 space-y-2">
        <div className="flex items-center space-x-2 text-pcb-accent font-mono text-xs font-bold uppercase">
          <Lock className="w-4 h-4" />
          <span>DPDP Act, 2023 & IT Act, 2000 Compliance</span>
        </div>
        <h1 className="text-3xl font-black text-white">Privacy Policy & Data Consent</h1>
        <p className="text-xs text-gray-400">Last updated: August 2026 | Digital Personal Data Protection (DPDP) Act, 2023 Aligned</p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed bg-pcb-card border border-pcb-border rounded-xl p-6 sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Data Fiduciary Obligations & Personal Data Collected</h2>
          <p className="text-gray-300">
            PCB collects personal data strictly necessary to operate a secure hardware marketplace:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-gray-300">
            <li><strong>Mobile Phone Number:</strong> Verified via SMS OTP for anti-scam authentication.</li>
            <li><strong>Geographic Location (City & Pincode):</strong> Used for spatial radius geosearch and fuzzy-location mapping.</li>
            <li><strong>Chain-of-Custody Video Records:</strong> Packing and unboxing inspection videos stored in Cloudflare R2 for escrow dispute resolution.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. 500-Meter Location Privacy Protection</h2>
          <p className="text-gray-300">
            Public listing maps display a 500-meter randomized fuzzy radius around the seller's location. Exact home or shop addresses are strictly hidden and only shared inside in-app chat after a meetup proposal is confirmed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">3. Phone Number Masking & OTP Wall</h2>
          <p className="text-gray-300">
            Seller phone numbers are masked in all public API responses. Phone numbers can only be unmasked by authenticated buyers who pass Turnstile verification, subject to the 10-reveals/24h rate limit rule.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. User Rights Under DPDP Act 2023</h2>
          <p className="text-gray-300">
            Users possess the right to access, correct, or request deletion of their personal data. To initiate an account or data deletion request, contact <span className="text-pcb-accent font-mono">privacy@pcb.in</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
