import type { Metadata } from 'next';
import './globals.css';
import { CookieConsentBanner } from '@/components/common/CookieConsentBanner';

export const metadata: Metadata = {
  title: 'PCB | Specialized PC Hardware & Component Marketplace India',
  description:
    'Peer-to-peer and merchant-to-consumer marketplace for pre-owned, refurbished, open-box, and new computer parts with technical spec filtering, local meetup, and escrow courier shipping.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-pcb-dark text-white antialiased min-h-screen flex flex-col justify-between">
        <header className="border-b border-pcb-border bg-pcb-card/80 backdrop-blur sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-pcb-accent text-slate-950 font-black rounded-lg flex items-center justify-center text-xl tracking-tighter shadow-md">
                PCB
              </div>
              <div>
                <span className="font-bold text-lg text-white tracking-wide">PCB</span>
                <span className="text-xs text-pcb-accent block -mt-1 font-mono uppercase">PC Hardware Marketplace</span>
              </div>
            </a>

            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <a href="/" className="text-gray-300 hover:text-pcb-accent transition-colors">Marketplace</a>
              <a href="/store/fixit-tech" className="text-gray-300 hover:text-pcb-accent transition-colors">Retailer Storefronts</a>
              <a href="/admin/safe-swap-points" className="text-gray-300 hover:text-pcb-accent transition-colors">Safe Swap Points</a>
              <a href="/admin/disputes" className="text-gray-300 hover:text-pcb-accent transition-colors">Disputes Console</a>
              <a href="/admin/analytics" className="text-gray-300 hover:text-pcb-accent transition-colors">Analytics</a>
              <a href="/admin/settings" className="text-gray-300 hover:text-pcb-accent transition-colors">API Settings</a>
              <a
                href="/sell"
                className="px-4 py-2 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors shadow"
              >
                Sell Hardware
              </a>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <CookieConsentBanner />

        <footer className="border-t border-pcb-border bg-pcb-card mt-20 py-10 text-center text-xs text-gray-400">
          <div className="max-w-7xl mx-auto px-4 space-y-4">
            <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-300 font-semibold">
              <a href="/terms" className="hover:text-pcb-accent transition-colors">Terms of Service</a>
              <a href="/privacy" className="hover:text-pcb-accent transition-colors">Privacy Policy</a>
              <a href="/escrow-policy" className="hover:text-pcb-accent transition-colors">Escrow & Refund Policy</a>
              <a href="/sell/bulk" className="hover:text-pcb-accent transition-colors">Retailer Bulk Upload</a>
            </div>

            <div className="space-y-1 text-gray-500 text-[11px]">
              <p>© 2026 PCB Marketplace India. All rights reserved.</p>
              <p>Compliant with IT Act 2000, DPDP Act 2023, & RBI Payment Aggregator Escrow Guidelines.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
