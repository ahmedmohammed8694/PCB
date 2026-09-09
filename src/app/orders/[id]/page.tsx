'use client';

export const runtime = 'edge';

import React, { useState } from 'react';
import { OrderTimeline } from '@/components/escrow/OrderTimeline';
import { VideoUploadBox } from '@/components/escrow/VideoUploadBox';
import { OrderDto, OrderStatus, DisputeResolution } from '@/types';
import { Truck, Video, ArrowLeft } from 'lucide-react';

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<OrderDto>({
    id: params.id || 'ORD-PCB-889102',
    listingId: 'IND-PC-99104',
    buyerId: 'buyer_usr_123',
    sellerId: 'seller_usr_456',
    status: OrderStatus.PAYMENT_HELD_IN_ESCROW,
    amount: 19500,
    escrowFee: 390,
    escrowPaymentId: 'cf_pay_sb_99201',
    escrowStatus: 'HELD_IN_NODAL_ESCROW',
    courierShipmentId: 'sr_ship_991',
    trackingNumber: 'SR_TRACK_88192019',
    disputeResolution: DisputeResolution.PENDING,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const handleStatusUpdate = (newStatus: OrderStatus) => {
    setOrder((prev) => ({ ...prev, status: newStatus }));
  };

  const handleVideoUploadSuccess = (videoUrl: string, type: 'seller_packing' | 'buyer_unboxing') => {
    if (type === 'seller_packing') {
      setOrder((prev) => ({
        ...prev,
        sellerPackingVideoUrl: videoUrl,
        status: OrderStatus.SELLER_PACKING_VIDEO_UPLOADED,
      }));
    } else {
      setOrder((prev) => ({
        ...prev,
        buyerUnboxingVideoUrl: videoUrl,
        status: OrderStatus.BUYER_INSPECTION_WINDOW_OPEN,
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 text-white">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div className="flex items-center space-x-3">
          <a href="/" className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </a>
          <div>
            <h1 className="text-xl font-bold">Order #{order.id}</h1>
            <p className="text-xs text-gray-400">Track 2 — Courier Shipping & Digital Escrow</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400 block">Total Escrow Amount</span>
          <span className="text-xl font-black text-pcb-accent">₹{(order.amount + order.escrowFee).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Timeline & Actions */}
        <div className="md:col-span-2 space-y-6">
          <OrderTimeline order={order} onStatusUpdate={handleStatusUpdate} />

          {/* Chain-of-Custody Video Upload Actions */}
          <div className="space-y-4 pt-4 border-t border-pcb-border">
            <h3 className="font-bold text-sm text-white flex items-center space-x-2">
              <Video className="w-4 h-4 text-pcb-accent" />
              <span>Chain-of-Custody Video Uploads (Cloudflare R2 Storage)</span>
            </h3>

            {/* Seller Packing Video Upload */}
            {order.status === OrderStatus.PAYMENT_HELD_IN_ESCROW && (
              <VideoUploadBox
                orderId={order.id}
                type="seller_packing"
                onUploadSuccess={(url) => handleVideoUploadSuccess(url, 'seller_packing')}
              />
            )}

            {/* Buyer Unboxing Video Upload */}
            {(order.status === OrderStatus.SHIPPED || order.status === OrderStatus.DELIVERED) && (
              <VideoUploadBox
                orderId={order.id}
                type="buyer_unboxing"
                onUploadSuccess={(url) => handleVideoUploadSuccess(url, 'buyer_unboxing')}
              />
            )}
          </div>
        </div>

        {/* Courier & Escrow Summary Sidebar */}
        <div className="space-y-4">
          <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-3">
            <h4 className="font-bold text-xs uppercase text-gray-300 flex items-center space-x-1.5">
              <Truck className="w-4 h-4 text-pcb-accent" />
              <span>Courier Shipment Info</span>
            </h4>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-gray-400 block">Shiprocket Tracking Number</span>
                <span className="font-mono text-white font-bold">{order.trackingNumber || 'Pending Label Generation'}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Escrow Reference ID</span>
                <span className="font-mono text-cyan-400">{order.escrowPaymentId}</span>
              </div>
              <div>
                <span className="text-gray-400 block">Cloudflare R2 Video Bucket</span>
                <span className="font-mono text-gray-300">pcb (Asia-Pacific APAC)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
