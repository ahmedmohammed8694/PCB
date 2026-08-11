'use client';

import React, { useState } from 'react';
import { OrderStatus, OrderDto } from '@pcb/shared-types';
import { CheckCircle2, Clock, AlertTriangle, ShieldCheck, Truck, Video, FileText } from 'lucide-react';

interface OrderTimelineProps {
  order: OrderDto;
  onStatusUpdate: (newStatus: OrderStatus) => void;
}

const STAGES: { status: OrderStatus; label: string; icon: any }[] = [
  { status: OrderStatus.CREATED, label: 'Order Created', icon: FileText },
  { status: OrderStatus.PAYMENT_HELD_IN_ESCROW, label: 'Payment Held in Escrow', icon: ShieldCheck },
  { status: OrderStatus.SELLER_PACKING_VIDEO_UPLOADED, label: 'Packing Video Uploaded', icon: Video },
  { status: OrderStatus.SHIPPED, label: 'Shipped via Courier', icon: Truck },
  { status: OrderStatus.DELIVERED, label: 'Delivered', icon: CheckCircle2 },
  { status: OrderStatus.BUYER_INSPECTION_WINDOW_OPEN, label: '24h Inspection Window', icon: Clock },
  { status: OrderStatus.FUNDS_RELEASED, label: 'Funds Released', icon: CheckCircle2 },
];

export function OrderTimeline({ order, onStatusUpdate }: OrderTimelineProps) {
  const [loading, setLoading] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  const [showDisputeInput, setShowDisputeInput] = useState(false);

  const currentStageIndex = STAGES.findIndex((s) => s.status === order.status);

  const handleConfirmRelease = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${order.id}/confirm-release`, { method: 'POST' });
      if (res.ok) {
        onStatusUpdate(OrderStatus.FUNDS_RELEASED);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRaiseDispute = async () => {
    if (!disputeReason.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/orders/${order.id}/dispute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: disputeReason }),
      });

      if (res.ok) {
        onStatusUpdate(OrderStatus.DISPUTED);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div>
          <h3 className="font-bold text-base text-white">Order Track 2 — Digital Escrow Timeline</h3>
          <p className="text-xs text-gray-400 font-mono">Order ID: {order.id}</p>
        </div>
        <span className="px-3 py-1 bg-pcb-accent/10 border border-pcb-accent/30 text-pcb-accent font-bold text-xs rounded-full uppercase">
          {order.status.replace(/_/g, ' ')}
        </span>
      </div>

      {/* Visual State Machine Steps */}
      <div className="relative border-l-2 border-slate-800 ml-4 space-y-6 pl-6">
        {STAGES.map((stage, idx) => {
          const isCompleted = currentStageIndex >= idx || order.status === OrderStatus.FUNDS_RELEASED;
          const isCurrent = order.status === stage.status;
          const Icon = stage.icon;

          return (
            <div key={stage.status} className="relative">
              <div
                className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  isCompleted
                    ? 'bg-emerald-500 text-slate-950 shadow-[0_0_10px_#10B981]'
                    : isCurrent
                    ? 'bg-pcb-accent text-slate-950 shadow-[0_0_10px_#06B6D4]'
                    : 'bg-slate-900 text-gray-600 border border-slate-700'
                }`}
              >
                {idx + 1}
              </div>

              <div className="space-y-0.5">
                <span className={`font-bold text-xs block ${isCompleted ? 'text-emerald-400' : 'text-gray-400'}`}>
                  {stage.label}
                </span>
                {isCurrent && (
                  <span className="text-[11px] text-pcb-accent font-mono block">
                    Active State — Actions pending for this phase
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 24-Hour Inspection Window Banner */}
      {order.status === OrderStatus.BUYER_INSPECTION_WINDOW_OPEN && (
        <div className="p-4 bg-cyan-950/60 border border-cyan-500/40 rounded-xl space-y-3">
          <div className="flex items-center space-x-2 text-cyan-300 font-bold text-xs">
            <Clock className="w-4 h-4 text-pcb-accent" />
            <span>24-Hour Inspection Window Countdown Active</span>
          </div>

          <p className="text-xs text-gray-300">
            Inspect hardware on-site or on your test bench. Funds will automatically release to the seller in 24 hours unless a dispute is submitted below.
          </p>

          <div className="flex space-x-3 pt-2">
            <button
              onClick={handleConfirmRelease}
              disabled={loading}
              className="w-1/2 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded text-xs transition-colors"
            >
              Confirm & Release Funds Early
            </button>
            <button
              onClick={() => setShowDisputeInput(true)}
              className="w-1/2 py-2.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold rounded text-xs transition-colors"
            >
              Raise Dispute / Hold Funds
            </button>
          </div>

          {showDisputeInput && (
            <div className="space-y-2 pt-2 border-t border-cyan-800/40">
              <textarea
                rows={2}
                placeholder="Describe hardware issue, benchmark failure, or defect..."
                value={disputeReason}
                onChange={(e) => setDisputeReason(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded text-xs text-white"
              />
              <button
                onClick={handleRaiseDispute}
                disabled={loading}
                className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded text-xs transition-colors"
              >
                Submit Dispute to Admin Console
              </button>
            </div>
          )}
        </div>
      )}

      {/* Disputed State Notice */}
      {order.status === OrderStatus.DISPUTED && (
        <div className="p-4 bg-red-950/60 border border-red-500/40 rounded-xl text-red-200 text-xs space-y-1">
          <div className="flex items-center space-x-2 font-bold text-red-400">
            <AlertTriangle className="w-4 h-4" />
            <span>Order Disputed — Escrow Funds Frozen</span>
          </div>
          <p>Dispute submitted to Admin Console. Packing and unboxing inspection videos are under review.</p>
        </div>
      )}
    </div>
  );
}
