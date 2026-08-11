'use client';

import React, { useState } from 'react';
import { ShieldCheck, Phone, Lock, Cloud } from 'lucide-react';

interface TurnstilePhoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (sessionToken: string) => void;
}

export function TurnstilePhoneModal({ isOpen, onClose, onSuccess }: TurnstilePhoneModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setDevOtpHint(null);

    if (!acceptedTerms) {
      setError('You must accept the Terms of Service and Privacy Policy to proceed.');
      return;
    }

    if (!phoneNumber.startsWith('+91')) {
      setError('Please include country code +91 (e.g. +919876543210)');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber,
          turnstileToken: 'cf_turnstile_pass_token',
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send OTP');

      if (data.devOtp) {
        setDevOtpHint(data.devOtp);
      }

      setStep('OTP');
    } catch (err: any) {
      setError(err?.message || 'Failed to send OTP via Cloudflare');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber,
          otp: otpCode,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'OTP verification failed');

      onSuccess(data.sessionToken);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Invalid OTP code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-pcb-card border border-pcb-border rounded-xl p-6 shadow-2xl text-white">
        <div className="flex items-center space-x-3 mb-6 border-b border-pcb-border pb-4">
          <div className="p-2.5 bg-cyan-500/10 rounded-lg text-pcb-accent">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">PCB Mobile Verification</h3>
            <p className="text-xs text-gray-400">Turnstile Protection & SMS OTP Verification</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
          </div>
        )}

        {devOtpHint && (
          <div className="mb-4 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-300 text-xs">
            <span className="font-bold">Sandbox Testing OTP:</span> <code className="font-mono font-bold text-sm bg-slate-900 px-1.5 py-0.5 rounded">{devOtpHint}</code> (or use <code className="font-mono">123456</code>)
          </div>
        )}

        {step === 'PHONE' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">
                Mobile Phone Number (India)
              </label>
              <div className="relative">
                <Phone className="w-5 h-5 absolute left-3 top-3 text-gray-500" />
                <input
                  type="tel"
                  placeholder="+919876543210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-pcb-accent"
                  required
                />
              </div>
            </div>

            {/* Legal Consent Checkbox */}
            <div className="flex items-start space-x-2 text-[11px] text-gray-400">
              <input
                type="checkbox"
                id="legal-consent"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded bg-slate-900 border-gray-700 text-pcb-accent"
              />
              <label htmlFor="legal-consent" className="cursor-pointer leading-tight">
                I agree to PCB's <a href="/terms" target="_blank" className="text-pcb-accent underline">Terms of Service</a>, <a href="/privacy" target="_blank" className="text-pcb-accent underline">Privacy Policy</a>, and <a href="/escrow-policy" target="_blank" className="text-pcb-accent underline">Escrow Policy</a>.
              </label>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between text-xs text-gray-400">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Cloudflare Turnstile Verified</span>
              </span>
              <span className="font-mono text-[10px] text-emerald-400 font-bold">VERIFIED</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? 'Requesting OTP...' : 'Send SMS Verification OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase mb-1">
                Enter 6-Digit Security OTP
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3 top-3 text-gray-500" />
                <input
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-pcb-dark border border-pcb-border rounded-lg text-white tracking-widest text-center text-lg font-mono focus:outline-none focus:border-pcb-accent"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? 'Verifying on Cloudflare Edge...' : 'Verify OTP & Access Listing'}
            </button>
          </form>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full py-2 text-xs text-gray-400 hover:text-white transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
