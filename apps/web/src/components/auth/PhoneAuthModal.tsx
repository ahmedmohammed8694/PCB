'use client';

import React, { useState } from 'react';
import { setupRecaptcha, sendPhoneOtp } from '@/lib/firebase';
import { ConfirmationResult } from 'firebase/auth';
import { ShieldCheck, Phone, Lock } from 'lucide-react';

interface PhoneAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (token: string) => void;
}

export function PhoneAuthModal({ isOpen, onClose, onSuccess }: PhoneAuthModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phoneNumber.startsWith('+91')) {
      setError('Please include country code +91 (e.g. +919876543210)');
      return;
    }

    setLoading(true);
    try {
      const verifier = setupRecaptcha('recaptcha-container');
      const confirmation = await sendPhoneOtp(phoneNumber, verifier);
      setConfirmationResult(confirmation);
      setStep('OTP');
    } catch (err: any) {
      setError(err?.message || 'Failed to send OTP. Try test number or check configuration.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (confirmationResult) {
        const userCredential = await confirmationResult.confirm(otpCode);
        const token = await userCredential.user.getIdToken();
        onSuccess(token);
        onClose();
      } else {
        // Fallback for mock test mode
        onSuccess('mock-firebase-id-token');
        onClose();
      }
    } catch (err: any) {
      setError('Invalid OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-pcb-card border border-pcb-border rounded-xl p-6 shadow-2xl text-white">
        <div id="recaptcha-container"></div>

        <div className="flex items-center space-x-3 mb-6 border-b border-pcb-border pb-4">
          <div className="p-2.5 bg-pcb-accent/10 rounded-lg text-pcb-accent">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold">PCB Phone Verification</h3>
            <p className="text-xs text-gray-400">OTP Wall to protect sellers against spam & scammers</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
            {error}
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

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? 'Sending OTP...' : 'Send Verification OTP'}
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
              {loading ? 'Verifying...' : 'Verify OTP & Access Listing'}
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
