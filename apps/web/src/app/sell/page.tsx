import React from 'react';
import { ListingWizard } from '@/components/sell/ListingWizard';

export const metadata = {
  title: 'Sell PC Component | Smart Listing Wizard — PCB',
  description: 'Post your pre-owned, open-box, or new PC hardware on PCB India with technical spec filtering and privacy controls.',
};

export default function SellPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <ListingWizard />
    </div>
  );
}
