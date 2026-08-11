'use client';

import React, { useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, Video } from 'lucide-react';

interface VideoUploadBoxProps {
  orderId: string;
  type: 'seller_packing' | 'buyer_unboxing';
  onUploadSuccess: (videoUrl: string) => void;
}

export function VideoUploadBox({ orderId, type, onUploadSuccess }: VideoUploadBoxProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const labelTitle =
    type === 'seller_packing'
      ? 'Upload Mandatory Seller Packing Video'
      : 'Upload Mandatory Buyer Unboxing Video';

  const labelDescription =
    type === 'seller_packing'
      ? 'Upload an unedited video showing the component working, packed in box, and shipping label sealed.'
      : 'Upload an unedited video showing the sealed parcel box, label, and component unboxing inspection.';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    const selected = e.target.files?.[0];
    if (!selected) return;

    // Validate video size (< 100MB)
    if (selected.size > 100 * 1024 * 1024) {
      setError('Video size exceeds maximum limit of 100MB');
      return;
    }

    // Validate video MIME type
    if (!['video/mp4', 'video/webm', 'video/quicktime'].includes(selected.type)) {
      setError('Invalid format. Please upload MP4 or WebM video format.');
      return;
    }

    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('video', file);
      formData.append('type', type);

      const res = await fetch(`/api/orders/${orderId}/upload-video`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to upload video to Cloudflare R2');

      setUploadedUrl(data.videoUrl);
      onUploadSuccess(data.videoUrl);
    } catch (err: any) {
      setError(err?.message || 'Error uploading video file');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
      <div className="flex items-center space-x-2.5">
        <div className="p-2 bg-pcb-accent/10 text-pcb-accent rounded-lg">
          <Video className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-white">{labelTitle}</h4>
          <p className="text-xs text-gray-400">{labelDescription}</p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {uploadedUrl ? (
        <div className="p-3.5 bg-emerald-950/50 border border-emerald-500/40 rounded-lg text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <span className="font-bold block">Chain-of-Custody Video Uploaded & Verified</span>
            <span className="font-mono text-[11px] text-gray-400 truncate block">{uploadedUrl}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="border-2 border-dashed border-slate-700 hover:border-pcb-accent rounded-lg p-4 text-center cursor-pointer bg-slate-950 transition-colors">
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleFileChange}
              className="hidden"
              id={`video-input-${type}`}
            />
            <label htmlFor={`video-input-${type}`} className="cursor-pointer space-y-1 block">
              <UploadCloud className="w-8 h-8 text-gray-400 mx-auto" />
              <span className="text-xs font-semibold text-gray-300 block">
                {file ? file.name : 'Click to select video (MP4/WebM, max 100MB)'}
              </span>
            </label>
          </div>

          {file && (
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full py-2.5 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded text-xs transition-colors disabled:opacity-50"
            >
              {uploading ? 'Uploading to Cloudflare R2...' : 'Stream Upload to Cloudflare R2'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
