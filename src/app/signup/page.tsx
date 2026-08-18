'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxFooter } from '@/components/olx/OlxFooter';

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: '', color: '' };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (score <= 3) return { score: 3, label: 'Medium', color: 'bg-orange-500' };
    return { score: 4, label: 'Strong (Secure)', color: 'bg-green-500' };
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('You must agree to the Terms of Service & Privacy Policy.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('pcb_user_logged_in', 'true');
      localStorage.setItem('pcb_user_name', fullName);
      localStorage.setItem('pcb_user_email', email);
      router.push('/');
    }, 800);
  };

  const handleGoogleSignup = (accountEmail: string, accountName: string) => {
    setIsLoading(true);
    setShowGoogleModal(false);
    setTimeout(() => {
      setIsLoading(false);
      localStorage.setItem('pcb_user_logged_in', 'true');
      localStorage.setItem('pcb_user_email', accountEmail);
      localStorage.setItem('pcb_user_name', accountName);
      router.push('/');
    }, 600);
  };

  const pwdStrength = getPasswordStrength();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-olx-teal font-sans">
      <OlxHeader />

      {/* ── GOOGLE AUTH SIMULATION MODAL ────────────────────────────────────── */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-gray-200 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span className="font-bold text-sm text-gray-800">Sign up with Google</span>
              </div>
              <button
                type="button"
                onClick={() => setShowGoogleModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Create your verified account on <strong className="text-olx-teal">PCB Hardware Marketplace</strong> using Google:
            </p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleGoogleSignup('mohammed.ahmed@gmail.com', 'Mohammed Ahmed')}
                className="w-full flex items-center space-x-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-left transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-black text-sm flex items-center justify-center">
                  MA
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-gray-900 group-hover:text-olx-teal">Mohammed Ahmed</div>
                  <div className="text-[11px] text-gray-500 truncate">mohammed.ahmed@gmail.com</div>
                </div>
                <span className="text-xs text-teal-600 font-bold">Sign Up →</span>
              </button>
            </div>

            <div className="border-t border-gray-100 pt-3 text-center">
              <span className="text-[11px] text-gray-400">
                🔒 Protected by Google OAuth 2.0 SSL Encryption
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ── MAIN SIGN UP FORM CARD ────────────────────────────────────────── */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 text-white p-6 text-center relative">
            <div className="w-12 h-12 bg-white text-purple-900 rounded-xl font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg border-2 border-purple-300">
              PCB
            </div>
            <h1 className="text-xl font-black tracking-wide">Create PCB Account</h1>
            <p className="text-purple-200 text-xs mt-1">Buy &amp; Sell Hardware with Buyer Protection</p>
          </div>

          <div className="p-6 space-y-5">

            {/* Google OAuth Button */}
            <button
              type="button"
              onClick={() => setShowGoogleModal(true)}
              className="w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 text-gray-800 font-bold text-xs shadow-sm hover:shadow transition-all group"
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Sign Up with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-gray-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider relative">OR WITH DETAILS</span>
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-bold p-3 rounded-lg flex items-center space-x-2">
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Full Registration Form */}
            <form onSubmit={handleSignupSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">FULL NAME</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Mohammed Ahmed"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">EMAIL ADDRESS</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">MOBILE NUMBER (FOR OTP VERIFICATION)</label>
                <div className="flex items-center space-x-2">
                  <span className="bg-gray-100 border border-gray-300 rounded-lg px-2.5 py-2 font-bold text-gray-600 text-xs">🇮🇳 +91</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    maxLength={10}
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">CREATE PASSWORD</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2 text-gray-400 hover:text-gray-600 font-bold text-xs"
                  >
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </div>
                {/* Password strength meter */}
                {password && (
                  <div className="mt-1.5 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-gray-400 font-semibold">Password Strength:</span>
                      <span className="font-bold text-gray-700">{pwdStrength.label}</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
                      <div className={`h-full ${pwdStrength.color} transition-all`} style={{ width: `${(pwdStrength.score / 4) * 100}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-1">
                <label className="flex items-start space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="accent-purple-600 rounded mt-0.5"
                  />
                  <span className="font-medium text-gray-600 text-[11px] leading-snug">
                    I agree to the <a href="#" className="text-purple-700 font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-purple-700 font-bold hover:underline">Privacy Policy</a>.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-purple-700 hover:bg-purple-800 text-white font-black rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-xs"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin text-sm">🔄</span>
                    <span>Creating account...</span>
                  </>
                ) : (
                  <span>Create Account →</span>
                )}
              </button>
            </form>

            {/* Privacy Guarantee */}
            <div className="bg-purple-50/60 border border-purple-100 rounded-xl p-3 text-[11px] text-purple-900 space-y-1">
              <div className="font-bold flex items-center space-x-1.5">
                <span>🔒</span>
                <span>User Privacy Commitment</span>
              </div>
              <p className="text-gray-600 leading-snug">
                Your mobile number and email address are strictly protected. We never sell user data or expose contact details without authorization.
              </p>
            </div>

            {/* Sign In Link */}
            <div className="text-center pt-2 border-t border-gray-100">
              <span className="text-gray-500 text-xs">Already have a PCB account? </span>
              <Link href="/login" className="font-bold text-xs text-purple-700 hover:underline">
                Sign In Here →
              </Link>
            </div>

          </div>
        </div>
      </main>

      <OlxFooter />
    </div>
  );
}
