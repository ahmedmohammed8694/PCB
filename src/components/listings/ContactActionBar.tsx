'use client';

import React, { useState } from 'react';
import { ContactPreferences } from '@pcb/shared-types';
import { MessageSquare, Phone, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';
import { TurnstilePhoneModal } from '../auth/TurnstilePhoneModal';

interface ContactActionBarProps {
  listingId: string;
  title: string;
  price: number;
  sellerPhone?: string;
  preferences: ContactPreferences;
}

export function ContactActionBar({
  listingId,
  title,
  price,
  sellerPhone = '+919876543210',
  preferences,
}: ContactActionBarProps) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [revealedPhone, setRevealedPhone] = useState<string | null>(null);
  const [revealsRemaining, setRevealsRemaining] = useState<number | null>(null);
  const [rateLimitError, setRateLimitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Preferred call hours check (e.g. 10:00 - 20:00)
  const checkWithinCallHours = (): boolean => {
    if (!preferences.call_available_hours) return true;
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [startH, startM] = preferences.call_available_hours.start.split(':').map(Number);
    const [endH, endM] = preferences.call_available_hours.end.split(':').map(Number);

    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
  };

  const isCallAvailableNow = checkWithinCallHours();

  // WhatsApp Deep Link URL generation
  const generateWhatsAppUrl = () => {
    const message = encodeURIComponent(
      `Hi, I saw your listing on PCB:\n"${title}" (ID: ${listingId}) priced at ₹${price.toLocaleString('en-IN')}.\nIs it still available?`
    );
    return `https://wa.me/${sellerPhone.replace(/[^0-9]/g, '')}?text=${message}`;
  };

  const handleCallClick = () => {
    if (!revealedPhone) {
      setShowAuthModal(true);
    } else {
      window.location.href = `tel:${revealedPhone.replace(/[^0-9+]/g, '')}`;
    }
  };

  const handleAuthSuccess = async (sessionToken: string) => {
    setLoading(true);
    setRateLimitError(null);

    try {
      // Call backend contact reveal endpoint with bearer token
      const res = await fetch(`/api/listings/${listingId}/reveal-contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sessionToken}`,
        },
      });

      const data = await res.json();

      if (res.status === 429) {
        setRateLimitError(data.error || 'Daily reveal limit reached (10 per 24 hours)');
        setRevealsRemaining(0);
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to reveal contact information');
      }

      setRevealedPhone(data.phoneNumber);
      setRevealsRemaining(data.revealsRemaining);
    } catch (err: any) {
      setRateLimitError(err?.message || 'Error fetching seller contact information');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-pcb-card border border-pcb-border rounded-xl p-4 space-y-4">
      {/* Anti-Scam Guard Warning Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3 flex items-start space-x-2.5 text-amber-400 text-xs">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Anti-Scam Guard:</span> Never pay advance "token money" via UPI before inspecting hardware in-person or using PCB Escrow Protection.
        </div>
      </div>

      {/* Rate Limit Error Banner */}
      {rateLimitError && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 flex items-start space-x-2.5 text-red-400 text-xs">
          <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Contact Reveal Limit:</span> {rateLimitError}
          </div>
        </div>
      )}

      {/* 3-Button Action Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* 1. In-App Chat */}
        {preferences.in_app_chat_enabled && (
          <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-pcb-border hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors text-sm">
            <MessageSquare className="w-4 h-4 text-pcb-accent" />
            <span>In-App Chat</span>
          </button>
        )}

        {/* 2. WhatsApp Direct */}
        {preferences.whatsapp_enabled && (
          <a
            href={generateWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors text-sm"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.226-1.127z" />
            </svg>
            <span>WhatsApp</span>
          </a>
        )}

        {/* 3. Call Seller (Behind OTP Wall & Available Hours) */}
        {preferences.phone_call_enabled && (
          <button
            onClick={handleCallClick}
            disabled={!isCallAvailableNow || loading}
            className={`flex items-center justify-center space-x-2 px-4 py-3 font-semibold rounded-lg transition-colors text-sm ${
              isCallAvailableNow
                ? 'bg-pcb-accent hover:bg-pcb-accentHover text-slate-950'
                : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>
              {loading
                ? 'Revealing...'
                : revealedPhone
                ? revealedPhone
                : isCallAvailableNow
                ? 'Call Seller'
                : 'Call Window Closed'}
            </span>
          </button>
        )}
      </div>

      {/* Call Window Notice if outside hours */}
      {!isCallAvailableNow && preferences.call_available_hours && (
        <div className="flex items-center space-x-2 text-xs text-amber-400/90 pt-1">
          <Clock className="w-3.5 h-3.5" />
          <span>
            Seller is available for calls between {preferences.call_available_hours.start} – {preferences.call_available_hours.end}. Send an in-app message instead.
          </span>
        </div>
      )}

      {/* Rate limit status display */}
      {revealsRemaining !== null && (
        <div className="text-right text-[11px] text-gray-400">
          Daily contact reveals remaining: <span className="font-bold text-pcb-accent">{revealsRemaining}/10</span>
        </div>
      )}

      {/* Cloudflare Turnstile & OTP Modal */}
      <TurnstilePhoneModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
