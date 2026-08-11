'use client';

import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, FileSpreadsheet, AlertCircle } from 'lucide-react';

export default function BulkUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [successCount, setSuccessCount] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleBulkUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError('');

    setTimeout(() => {
      setUploading(false);
      setSuccessCount(18); // Simulated 18 items imported successfully
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-6 text-white">
      <div className="border-b border-pcb-border pb-4 space-y-1">
        <h1 className="text-2xl font-bold">Verified Retailer CSV / JSON Bulk Inventory Upload</h1>
        <p className="text-xs text-gray-400">Bulk upload 50+ CPUs, GPUs, RAM, and motherboard components directly to your PCB storefront</p>
      </div>

      {successCount !== null ? (
        <div className="bg-pcb-card border border-pcb-border rounded-xl p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">Bulk Upload Complete!</h3>
          <p className="text-xs text-gray-300">
            Successfully imported <span className="font-bold text-emerald-400">{successCount} computer components</span> with technical spec tags and GST invoice verification.
          </p>
          <a
            href="/store/fixit-tech"
            className="inline-block px-6 py-2.5 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-xs"
          >
            View Retailer Storefront
          </a>
        </div>
      ) : (
        <form onSubmit={handleBulkUpload} className="bg-pcb-card border border-pcb-border rounded-xl p-6 space-y-5">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="border-2 border-dashed border-slate-700 hover:border-pcb-accent rounded-xl p-8 text-center cursor-pointer bg-slate-950 transition-colors">
            <input
              type="file"
              accept=".csv,.json"
              onChange={handleFileChange}
              className="hidden"
              id="bulk-csv-input"
            />
            <label htmlFor="bulk-csv-input" className="cursor-pointer space-y-2 block">
              <FileSpreadsheet className="w-10 h-10 text-pcb-accent mx-auto" />
              <span className="text-sm font-semibold text-gray-200 block">
                {file ? file.name : 'Click to select Inventory CSV / JSON File'}
              </span>
              <span className="text-xs text-gray-500 block">
                Supports standard PCB Inventory Format (Title, Category, Price, Socket, VRAM, Invoice Tag)
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={!file || uploading}
            className="w-full py-3 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-xs flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <UploadCloud className="w-4 h-4" />
            <span>{uploading ? 'Processing & Validating CSV...' : 'Process Bulk Import'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
