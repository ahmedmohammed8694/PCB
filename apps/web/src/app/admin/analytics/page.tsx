'use client';

import React from 'react';
import { BarChart3, TrendingUp, Users, ShoppingBag, ShieldAlert, DollarSign } from 'lucide-react';

export default function AnalyticsPage() {
  const metrics = {
    totalSignups: 1420,
    activeRetailers: 28,
    totalListingsCreated: 3890,
    gmvTrack1Local: 4850000, // ₹48.5 Lakhs local cash/UPI
    gmvTrack2Escrow: 8420000, // ₹84.2 Lakhs escrow shipping
    totalOrdersCompleted: 342,
    totalDisputes: 4,
    disputeRatePercentage: 1.17, // 1.17%
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-white">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Portal: Launch Analytics Dashboard</h1>
          <p className="text-xs text-gray-400">Real-time tracking for user signups, listings created, GMV by track, and escrow dispute rates</p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono text-pcb-accent bg-pcb-accent/10 px-3 py-1.5 rounded-lg border border-pcb-accent/30">
          <BarChart3 className="w-4 h-4" />
          <span>Launch Metrics Active</span>
        </div>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold">Total Verified Signups</span>
            <Users className="w-4 h-4 text-pcb-accent" />
          </div>
          <span className="text-3xl font-black text-white">{metrics.totalSignups.toLocaleString('en-IN')}</span>
          <span className="text-[11px] text-emerald-400 font-mono block">Includes {metrics.activeRetailers} Verified IT Shops</span>
        </div>

        <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold">Active Hardware Listings</span>
            <ShoppingBag className="w-4 h-4 text-pcb-accent" />
          </div>
          <span className="text-3xl font-black text-white">{metrics.totalListingsCreated.toLocaleString('en-IN')}</span>
          <span className="text-[11px] text-gray-400 font-mono block">CPUs, GPUs, RAM & Complete Builds</span>
        </div>

        <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold">Total Platform GMV</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-3xl font-black text-emerald-400">
            ₹{((metrics.gmvTrack1Local + metrics.gmvTrack2Escrow) / 100000).toFixed(1)} Lakhs
          </span>
          <span className="text-[11px] text-gray-400 font-mono block">Local Meetup + Escrow Shipping</span>
        </div>

        <div className="bg-pcb-card border border-pcb-border rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-semibold">Escrow Dispute Rate</span>
            <ShieldAlert className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-3xl font-black text-amber-400">{metrics.disputeRatePercentage}%</span>
          <span className="text-[11px] text-gray-400 font-mono block">{metrics.totalDisputes} Disputes / {metrics.totalOrdersCompleted} Orders</span>
        </div>
      </div>

      {/* GMV Breakdown by Fulfillment Track */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-sm text-white flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-pcb-accent" />
            <span>Fulfillment Track Breakdown</span>
          </h3>

          <div className="space-y-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">Track 1: Local Meetup & Cash/UPI</span>
                <span className="font-mono font-bold text-pcb-accent">₹{(metrics.gmvTrack1Local / 100000).toFixed(1)} Lakhs</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div className="bg-pcb-accent h-full" style={{ width: '36.5%' }}></div>
              </div>
              <span className="text-[11px] text-gray-400 block">36.5% of overall hardware volume</span>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">Track 2: Pan-India Escrow Shipping</span>
                <span className="font-mono font-bold text-emerald-400">₹{(metrics.gmvTrack2Escrow / 100000).toFixed(1)} Lakhs</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full" style={{ width: '63.5%' }}></div>
              </div>
              <span className="text-[11px] text-gray-400 block">63.5% of overall hardware volume</span>
            </div>
          </div>
        </div>

        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <h3 className="font-bold text-sm text-white">Key Performance Indicators</h3>
          <div className="space-y-3 text-xs">
            <div className="flex justify-between p-3 bg-slate-900 rounded border border-slate-800">
              <span className="text-gray-400">Average Hardware Order Value (AOV)</span>
              <span className="font-mono font-bold text-white">₹24,600</span>
            </div>
            <div className="flex justify-between p-3 bg-slate-900 rounded border border-slate-800">
              <span className="text-gray-400">Average Inspection Window Time</span>
              <span className="font-mono font-bold text-emerald-400">14.2 Hours</span>
            </div>
            <div className="flex justify-between p-3 bg-slate-900 rounded border border-slate-800">
              <span className="text-gray-400">Average Contact Reveals Per User</span>
              <span className="font-mono font-bold text-cyan-400">3.4 / 10 daily limit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
