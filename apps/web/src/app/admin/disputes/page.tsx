'use client';

import React, { useState } from 'react';
import { OrderDto, OrderStatus, DisputeResolution } from '@pcb/shared-types';
import { ShieldAlert, Video, CheckCircle2, RefreshCw, Lock, ArrowLeftRight } from 'lucide-react';

const MOCK_DISPUTED_ORDERS: OrderDto[] = [
  {
    id: 'ORD-PCB-889102',
    listingId: 'IND-PC-99104',
    buyerId: 'buyer_usr_123',
    sellerId: 'seller_usr_456',
    status: OrderStatus.DISPUTED,
    amount: 19500,
    escrowFee: 390,
    escrowPaymentId: 'cf_pay_sb_99201',
    escrowStatus: 'FUNDS_FROZEN_FOR_DISPUTE',
    courierShipmentId: 'sr_ship_991',
    trackingNumber: 'SR_TRACK_88192019',
    sellerPackingVideoUrl: 'https://b5f6e8d94736047d7cc5368e52b4eadc.r2.cloudflarestorage.com/pcb/ORD-PCB-889102_seller_packing.mp4',
    buyerUnboxingVideoUrl: 'https://b5f6e8d94736047d7cc5368e52b4eadc.r2.cloudflarestorage.com/pcb/ORD-PCB-889102_buyer_unboxing.mp4',
    disputeReason: 'Buyer claims CPU IHS has bent pins; seller claims packing video proves mint socket condition before dispatch.',
    disputeResolution: DisputeResolution.PENDING,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function AdminDisputesPage() {
  const [orders, setOrders] = useState<OrderDto[]>(MOCK_DISPUTED_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<OrderDto>(MOCK_DISPUTED_ORDERS[0]);
  const [loading, setLoading] = useState(false);
  const [resolutionMsg, setResolutionMsg] = useState('');

  const handleResolve = async (orderId: string, resolution: 'RELEASE_TO_SELLER' | 'REFUND_TO_BUYER') => {
    setLoading(true);
    setResolutionMsg('');

    try {
      // API call to resolve dispute
      setResolutionMsg(
        resolution === 'RELEASE_TO_SELLER'
          ? 'Dispute Resolved: Escrow funds released to seller account.'
          : 'Dispute Resolved: Escrow funds refunded to buyer account.'
      );

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: resolution === 'RELEASE_TO_SELLER' ? OrderStatus.FUNDS_RELEASED : OrderStatus.RESOLVED_REFUNDED,
                disputeResolution: resolution === 'RELEASE_TO_SELLER' ? DisputeResolution.RELEASE_TO_SELLER : DisputeResolution.REFUND_TO_BUYER,
              }
            : o
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-white">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Console: Escrow Dispute Resolution</h1>
          <p className="text-xs text-gray-400">Inspect chain-of-custody videos & execute escrow payouts or refunds</p>
        </div>
        <span className="flex items-center space-x-1.5 text-xs text-red-400 font-bold bg-red-500/10 px-3 py-1.5 rounded-lg border border-red-500/30">
          <ShieldAlert className="w-4 h-4" />
          <span>Dispute Oversight Mode</span>
        </span>
      </div>

      {resolutionMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4" />
          <span className="font-bold">{resolutionMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Disputed Orders List */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm">Disputed Orders ({orders.length})</h3>
          <div className="space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                onClick={() => setSelectedOrder(ord)}
                className={`p-4 rounded-xl border cursor-pointer transition-colors space-y-2 ${
                  selectedOrder.id === ord.id
                    ? 'bg-slate-900 border-pcb-accent'
                    : 'bg-pcb-card border-pcb-border hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-pcb-accent">{ord.id}</span>
                  <span className="font-bold text-white">₹{ord.amount.toLocaleString('en-IN')}</span>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2">{ord.disputeReason}</p>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 inline-block">
                  STATUS: {ord.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Order Side-by-Side Video & Transcript Review Panel */}
        <div className="lg:col-span-2 bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-6">
          <div className="border-b border-pcb-border pb-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-white">Dispute Case #{selectedOrder.id}</h3>
              <p className="text-xs text-gray-400">Listing: {selectedOrder.listingId} | Escrow Amount: ₹{selectedOrder.amount.toLocaleString('en-IN')}</p>
            </div>
            <div className="text-right text-xs">
              <span className="text-gray-400 block">Cashfree Escrow Ref</span>
              <span className="font-mono text-cyan-400">{selectedOrder.escrowPaymentId}</span>
            </div>
          </div>

          {/* Dispute Claim Reason */}
          <div className="p-3.5 bg-red-950/40 border border-red-500/30 rounded-lg text-xs space-y-1 text-red-200">
            <span className="font-bold text-red-400 block">Buyer Dispute Claim:</span>
            <p>{selectedOrder.disputeReason}</p>
          </div>

          {/* Chain-of-Custody Videos Review */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase text-gray-300 flex items-center space-x-1.5">
              <Video className="w-4 h-4 text-pcb-accent" />
              <span>Chain-of-Custody Video Review (Cloudflare R2 Storage)</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Seller Packing Video */}
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-2">
                <span className="text-xs font-bold text-cyan-400 block">1. Seller Packing Video</span>
                <div className="w-full h-36 bg-slate-950 rounded flex items-center justify-center border border-slate-800 text-xs text-gray-500 font-mono">
                  [Cloudflare R2 Video Player]
                </div>
                <a
                  href={selectedOrder.sellerPackingVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-pcb-accent hover:underline block font-mono truncate"
                >
                  Stream R2 Video Payload
                </a>
              </div>

              {/* Buyer Unboxing Video */}
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-2">
                <span className="text-xs font-bold text-cyan-400 block">2. Buyer Unboxing Video</span>
                <div className="w-full h-36 bg-slate-950 rounded flex items-center justify-center border border-slate-800 text-xs text-gray-500 font-mono">
                  [Cloudflare R2 Video Player]
                </div>
                <a
                  href={selectedOrder.buyerUnboxingVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-pcb-accent hover:underline block font-mono truncate"
                >
                  Stream R2 Video Payload
                </a>
              </div>
            </div>
          </div>

          {/* Admin Resolution Action Buttons */}
          {selectedOrder.status === OrderStatus.DISPUTED && (
            <div className="pt-4 border-t border-pcb-border space-y-3">
              <span className="text-xs font-bold text-white block">Execute Admin Resolution Decision</span>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleResolve(selectedOrder.id, 'RELEASE_TO_SELLER')}
                  disabled={loading}
                  className="py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors text-xs flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Release Escrow to Seller</span>
                </button>
                <button
                  onClick={() => handleResolve(selectedOrder.id, 'REFUND_TO_BUYER')}
                  disabled={loading}
                  className="py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-colors text-xs flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                  <span>Refund Escrow to Buyer</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
