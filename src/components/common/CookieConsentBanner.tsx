'use client';

import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export function CookieConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('pcb_cookie_consent');
    if (!consent) setShow(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('pcb_cookie_consent', 'accepted');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 z-50 max-w-md bg-pcb-card border border-pcb-border rounded-xl p-4 shadow-2xl space-y-3 text-white">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2 text-pcb-accent font-bold text-xs">
          <Cookie className="w-4 h-4" />
          <span>PCB Cookie & Privacy Consent</span>
        </div>
        <button onClick={() => setShow(false)} className="text-gray-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed">
        We use essential cookies to maintain secure sessions and rate-limit seller contact reveals under DPDP Act 2023 guidelines. Read our <a href="/privacy" className="text-pcb-accent underline">Privacy Policy</a>.
      </p>

      <div className="flex space-x-2 pt-1">
        <button
          onClick={handleAccept}
          className="w-full py-2 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded text-xs transition-colors"
        >
          Accept Essential Cookies
        </button>
      </div>
    </div>
  );
}
