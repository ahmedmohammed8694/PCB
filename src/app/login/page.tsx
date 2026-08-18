'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxFooter } from '@/components/olx/OlxFooter';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Save session in localStorage
      localStorage.setItem('pcb_user_logged_in', 'true');
      localStorage.setItem('pcb_user_email', email);
      router.push('/');
    }, 800);
  };

  const handleGoogleLogin = (accountEmail: string, accountName: string) => {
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
                <span className="font-bold text-sm text-gray-800">Sign in with Google</span>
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
              Choose a Google Account to sign in to <strong className="text-olx-teal">PCB Hardware Marketplace</strong>:
            </p>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleGoogleLogin('mohammed.ahmed@gmail.com', 'Mohammed Ahmed')}
                className="w-full flex items-center space-x-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-left transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-teal-700 text-white font-black text-sm flex items-center justify-center">
                  MA
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-gray-900 group-hover:text-olx-teal">Mohammed Ahmed</div>
                  <div className="text-[11px] text-gray-500 truncate">mohammed.ahmed@gmail.com</div>
                </div>
                <span className="text-xs text-teal-600 font-bold">Select →</span>
              </button>

              <button
                type="button"
                onClick={() => handleGoogleLogin('pc.enthusiast.in@gmail.com', 'Hardware Buyer')}
                className="w-full flex items-center space-x-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-left transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-purple-700 text-white font-black text-sm flex items-center justify-center">
                  HB
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-gray-900 group-hover:text-purple-700">Hardware Buyer India</div>
                  <div className="text-[11px] text-gray-500 truncate">pc.enthusiast.in@gmail.com</div>
                </div>
                <span className="text-xs text-purple-600 font-bold">Select →</span>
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

      {/* ── MAIN SIGN IN FORM CARD ────────────────────────────────────────── */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-emerald-900 text-white p-6 text-center relative">
            <div className="w-12 h-12 bg-white text-teal-900 rounded-xl font-black text-2xl flex items-center justify-center mx-auto mb-3 shadow-lg border-2 border-olx-cyan">
              PCB
            </div>
            <h1 className="text-xl font-black tracking-wide">Sign In to PCB Hardware</h1>
            <p className="text-teal-200 text-xs mt-1">India's Verified PC Hardware Marketplace</p>
          </div>

          <div className="p-6 space-y-6">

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
              <span>Continue with Google</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-gray-200 w-full" />
              <span className="bg-white px-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider relative">OR WITH EMAIL</span>
            </div>

            {/* Error banner */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-bold p-3 rounded-lg flex items-center space-x-2">
                <span>⚠️</span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Email / Password Form */}
            <form onSubmit={handleEmailLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">EMAIL ADDRESS</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-gray-700">PASSWORD</label>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to your email.'); }} className="text-teal-600 font-bold hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 pr-10 text-xs font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 font-bold text-xs"
                  >
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-teal-600 rounded"
                  />
                  <span className="font-semibold text-gray-600">Remember this device</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-black rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-xs"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin text-sm">🔄</span>
                    <span>Signing in securely...</span>
                  </>
                ) : (
                  <span>Sign In to Account →</span>
                )}
              </button>
            </form>

            {/* Privacy & Security Footnote */}
            <div className="bg-teal-50/60 border border-teal-100 rounded-xl p-3 text-[11px] text-teal-800 space-y-1">
              <div className="font-bold flex items-center space-x-1.5">
                <span>🛡️</span>
                <span>Security &amp; Privacy Guarantee</span>
              </div>
              <p className="text-gray-600 leading-snug">
                Your data is protected with 256-bit SSL encryption. We never share your personal information with third parties.
              </p>
            </div>

            {/* Sign Up Link */}
            <div className="text-center pt-2 border-t border-gray-100">
              <span className="text-gray-500 text-xs">Don't have an account yet? </span>
              <Link href="/signup" className="font-bold text-xs text-teal-700 hover:underline">
                Create Free Account →
              </Link>
            </div>

          </div>
        </div>
      </main>

      <OlxFooter />
    </div>
  );
}
