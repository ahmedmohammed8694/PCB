'use client';

import React from 'react';
import { AlertTriangle, ShieldCheck, Cpu } from 'lucide-react';

interface SafetyBannerProps {
  variant?: 'chat' | 'meetup' | 'escrow';
  customMessage?: string;
}

export function SafetyBanner({ variant = 'chat', customMessage }: SafetyBannerProps) {
  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 shadow-lg space-y-2 text-amber-300">
      <div className="flex items-center space-x-2">
        <div className="p-1.5 bg-amber-500/20 rounded-lg text-amber-400">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
        </div>
        <h4 className="font-bold text-sm text-amber-400 tracking-wide uppercase">
          {variant === 'escrow' ? 'PCB Escrow Protection Guard' : 'Anti-Scam Safety Warning'}
        </h4>
      </div>

      <p className="text-xs leading-relaxed text-amber-200/90 pl-8">
        {customMessage ? (
          customMessage
        ) : (
          <>
            <span className="font-bold underline text-amber-300">Never send advance token money via UPI</span> before inspecting the hardware in person or using PCB Escrow Shipping. Always test CPU/GPU components on-site before paying spot cash or UPI.
          </>
        )}
      </p>

      <div className="pl-8 flex items-center space-x-4 text-[11px] text-amber-400 font-semibold pt-1 border-t border-amber-500/20">
        <span className="flex items-center space-x-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Zero Advance Payment Policy</span>
        </span>
        <span className="flex items-center space-x-1">
          <Cpu className="w-3.5 h-3.5" />
          <span>On-Site POST & Stress Test Mandatory</span>
        </span>
      </div>
    </div>
  );
}
