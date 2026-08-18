'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAuth = localStorage.getItem('pcb_admin_session') === 'true';
      setIsAdminAuthenticated(isAuth);
    }
  }, [pathname]);

  // If viewing the admin login page, bypass layout protection
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Loading state during SSR / Initial hydration
  if (isAdminAuthenticated === null) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 font-mono text-xs">
        <span>Authenticating Admin Security Credentials...</span>
      </div>
    );
  }

  // Access Denied Screen for Unauthenticated Public Users
  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center p-4 font-sans">
        <div className="max-w-md w-full bg-slate-900 border border-red-500/40 rounded-xl p-8 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-red-600/20 text-red-500 rounded-full flex items-center justify-center mx-auto text-3xl font-black border border-red-500/50">
            🔒
          </div>

          <div className="space-y-2">
            <h1 className="text-xl font-black text-red-400 uppercase tracking-wide">
              Access Denied - Restricted Admin Area
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed">
              Public users cannot access system administration, dispute resolution consoles, analytics, or API settings.
            </p>
          </div>

          <div className="pt-2 flex flex-col space-y-3">
            <Link
              href="/admin/login"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-lg shadow transition-colors"
            >
              Sign In as Administrator
            </Link>

            <Link
              href="/"
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-lg transition-colors"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard Layout
  const handleAdminLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pcb_admin_session');
    }
    setIsAdminAuthenticated(false);
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Isolated Admin Top Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded tracking-wider uppercase">
              ADMIN CONSOLE
            </span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Session: Authenticated (admin@pcb.in)
            </span>
          </div>

          {/* Admin Navigation Tabs */}
          <nav className="flex items-center space-x-4 text-xs font-bold">
            <Link
              href="/admin/analytics"
              className={`hover:text-red-400 transition-colors ${
                pathname === '/admin/analytics' ? 'text-red-400 underline font-extrabold' : 'text-slate-300'
              }`}
            >
              Analytics
            </Link>
            <Link
              href="/admin/disputes"
              className={`hover:text-red-400 transition-colors ${
                pathname === '/admin/disputes' ? 'text-red-400 underline font-extrabold' : 'text-slate-300'
              }`}
            >
              Disputes Console
            </Link>
            <Link
              href="/admin/safe-swap-points"
              className={`hover:text-red-400 transition-colors ${
                pathname === '/admin/safe-swap-points' ? 'text-red-400 underline font-extrabold' : 'text-slate-300'
              }`}
            >
              Safe Swap Points
            </Link>
            <Link
              href="/admin/settings"
              className={`hover:text-red-400 transition-colors ${
                pathname === '/admin/settings' ? 'text-red-400 underline font-extrabold' : 'text-slate-300'
              }`}
            >
              API Settings
            </Link>
          </nav>

          {/* Logout & Return to Public Site */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleAdminLogout}
              className="px-3 py-1.5 bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white rounded text-xs font-bold transition-colors"
            >
              Admin Logout
            </button>
            <Link
              href="/"
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded"
            >
              Public Site →
            </Link>
          </div>
        </div>
      </header>

      {/* Main Admin Body Content */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
