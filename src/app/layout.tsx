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
      <body className="bg-olx-bg text-olx-teal antialiased min-h-screen flex flex-col justify-between font-sans">
        <main className="flex-1">{children}</main>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
