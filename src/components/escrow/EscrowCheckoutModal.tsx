'use client';

import React, { useState } from 'react';
import { calculateEscrowFee } from '@/types';
import { SafetyBanner } from '../common/SafetyBanner';
import { ShieldCheck, Truck, CreditCard, Lock, X } from 'lucide-react';

interface EscrowCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId: string;
  title: string;
  price: number;
  onCheckoutSuccess: (orderId: string) => void;
}

export function EscrowCheckoutModal({
  isOpen,
  onClose,
  listingId,
  title,
  price,
  onCheckoutSuccess,
}: EscrowCheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const fee = calculateEscrowFee(price);
  const total = price + fee;

  const handleProceedToPayment = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId,
          amount: price,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to initiate escrow checkout');

      onCheckoutSuccess(data.order.id);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Error processing Cashfree Escrow payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-pcb-card border border-pcb-border rounded-xl p-6 shadow-2xl text-white space-y-5">
        <div className="flex items-center justify-between border-b border-pcb-border pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-cyan-500/10 text-pcb-accent rounded-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">PCB Digital Escrow Checkout</h3>
              <p className="text-xs text-gray-400">Pan-India Courier Shipping & Funds Lock Protection</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Safety Warning Banner (Reused Component) */}
        <SafetyBanner variant="escrow" />

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs">
            {error}
          </div>
        )}

        {/* Item & Price Breakdown */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-3">
          <h4 className="font-bold text-sm text-white line-clamp-1">{title}</h4>

          <div className="space-y-1.5 text-xs border-t border-slate-800 pt-3">
            <div className="flex justify-between text-gray-300">
              <span>Hardware Item Price</span>
              <span>₹{price.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span className="flex items-center space-x-1">
                <span>PCB Escrow Service Fee (2.0%)</span>
                <Lock className="w-3 h-3 text-pcb-accent" />
              </span>
              <span>₹{fee.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span className="flex items-center space-x-1">
                <Truck className="w-3.5 h-3.5 text-gray-400" />
                <span>Pan-India Courier Shipping</span>
              </span>
              <span className="text-emerald-400 font-bold">INCLUDED</span>
            </div>
            <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-800">
              <span>Total Payable</span>
              <span className="text-pcb-accent">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Escrow Guarantee Statement */}
        <div className="p-3 bg-cyan-950/40 border border-cyan-800/40 rounded-lg text-xs text-cyan-200 space-y-1">
          <span className="font-bold block text-white">How Cashfree Escrow Protects You:</span>
          <span>Your payment remains locked in Cashfree Nodal Escrow and will NOT be released to the seller until after you inspect the hardware during the 24-hour window.</span>
        </div>

        {/* Payment Action Button */}
        <button
          onClick={handleProceedToPayment}
          disabled={loading}
          className="w-full py-3.5 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <CreditCard className="w-4 h-4" />
          <span>{loading ? 'Initiating Sandbox Escrow...' : 'Pay via Cashfree Sandbox Escrow'}</span>
        </button>
      </div>
    </div>
  );
}
