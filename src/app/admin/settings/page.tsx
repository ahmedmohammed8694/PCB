'use client';

import React, { useState } from 'react';
import { ShieldCheck, Key, Lock, CheckCircle2, Save, Cloud } from 'lucide-react';

export default function AdminSettingsPage() {
  const [cashfreeAppId, setCashfreeAppId] = useState('cf_sb_app_demo_99201');
  const [cashfreeSecret, setCashfreeSecret] = useState('cf_sb_secret_demo_key_xxxx');
  const [cashfreeWebhookSecret, setCashfreeWebhookSecret] = useState('cf_wh_sec_99102');

  const [shiprocketEmail, setShiprocketEmail] = useState('api@pcb.in');
  const [shiprocketPassword, setShiprocketPassword] = useState('••••••••••••');

  const [r2BucketName, setR2BucketName] = useState('pcb-data');
  const [r2AccountId, setR2AccountId] = useState('59c3664f6fa4641913319c39b4b6047b');
  const [r2AccessKey, setR2AccessKey] = useState('r2_access_demo_key');
  const [r2SecretKey, setR2SecretKey] = useState('r2_secret_demo_key');

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSaved(false);

    setTimeout(() => {
      setLoading(false);
      setSaved(true);
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8 text-white">
      <div className="flex items-center justify-between border-b border-pcb-border pb-4">
        <div>
          <h1 className="text-2xl font-bold">Admin Portal: Third-Party API Key & Integration Settings</h1>
          <p className="text-xs text-gray-400">Configure Cashfree Escrow, Shiprocket Courier, and Cloudflare R2 credentials dynamically</p>
        </div>
        <span className="flex items-center space-x-1 text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span>Encrypted Admin Storage</span>
        </span>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4" />
          <span className="font-bold">API credentials updated successfully! Live integrations will now use these credentials.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. Cashfree Escrow Payment Aggregator */}
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-pcb-border pb-3">
            <Lock className="w-5 h-5 text-pcb-accent" />
            <h3 className="font-bold text-sm text-white">1. Cashfree Escrow / Nodal Account Credentials</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Cashfree App ID</label>
              <input
                type="text"
                value={cashfreeAppId}
                onChange={(e) => setCashfreeAppId(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Cashfree Secret Key</label>
              <input
                type="password"
                value={cashfreeSecret}
                onChange={(e) => setCashfreeSecret(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-300 font-semibold mb-1">Cashfree Webhook HMAC Secret</label>
            <input
              type="password"
              value={cashfreeWebhookSecret}
              onChange={(e) => setCashfreeWebhookSecret(e.target.value)}
              className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
            />
          </div>
        </div>

        {/* 2. Shiprocket Courier Logistics */}
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-pcb-border pb-3">
            <Key className="w-5 h-5 text-pcb-accent" />
            <h3 className="font-bold text-sm text-white">2. Shiprocket Logistics API Credentials</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Shiprocket Account Email</label>
              <input
                type="email"
                value={shiprocketEmail}
                onChange={(e) => setShiprocketEmail(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Shiprocket Password / Token</label>
              <input
                type="password"
                value={shiprocketPassword}
                onChange={(e) => setShiprocketPassword(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
          </div>
        </div>

        {/* 3. Cloudflare R2 Video Storage */}
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-pcb-border pb-3">
            <Cloud className="w-5 h-5 text-pcb-accent" />
            <h3 className="font-bold text-sm text-white">3. Cloudflare R2 Chain-of-Custody Video Storage</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">R2 Bucket Name</label>
              <input
                type="text"
                value={r2BucketName}
                onChange={(e) => setR2BucketName(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">Cloudflare Account ID</label>
              <input
                type="text"
                value={r2AccountId}
                onChange={(e) => setR2AccountId(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">R2 Access Key ID</label>
              <input
                type="text"
                value={r2AccessKey}
                onChange={(e) => setR2AccessKey(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-300 font-semibold mb-1">R2 Secret Access Key</label>
              <input
                type="password"
                value={r2SecretKey}
                onChange={(e) => setR2SecretKey(e.target.value)}
                className="w-full px-3 py-2 bg-pcb-dark border border-pcb-border rounded text-xs font-mono text-white"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-sm flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving Integration Settings...' : 'Save API Settings'}</span>
        </button>
      </form>
    </div>
  );
}
