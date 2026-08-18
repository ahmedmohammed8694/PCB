'use client';

import React, { useState } from 'react';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxCategoryRibbon } from '@/components/olx/OlxCategoryRibbon';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { OlxItemCard } from '@/components/olx/OlxItemCard';
import { INITIAL_USER, INITIAL_ITEMS, OlxItem } from '@/lib/olxData';

export default function OlxProfilePage() {
  const [user, setUser] = useState(INITIAL_USER);
  const [activeTab, setActiveTab] = useState<'ads' | 'favorites' | 'about'>('ads');
  const [isEditing, setIsEditing] = useState(false);

  const [editName, setEditName] = useState(user.name);
  const [editAbout, setEditAbout] = useState(user.about);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editLocation, setEditLocation] = useState(user.location);

  const [items, setItems] = useState<OlxItem[]>(INITIAL_ITEMS);

  const publishedAds = items.filter((item) => item.seller.name === 'Rohan Sharma' || item.id === 'item_1' || item.id === 'item_6');
  const favoriteAds = items.filter((item) => item.isFavorite);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      name: editName,
      about: editAbout,
      phone: editPhone,
      email: editEmail,
      location: editLocation,
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <div>
        <OlxHeader />
        <OlxCategoryRibbon />

        <main className="max-w-5xl mx-auto px-4 py-8">
          {/* Profile Header Box */}
          <div className="bg-white border border-olx-border rounded-lg p-6 shadow-sm mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center space-x-5">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover border-2 border-olx-teal shadow"
              />
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-black text-olx-teal">{user.name}</h1>
                  {user.verified && (
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full flex items-center space-x-1">
                      <span>✓ Verified</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  Member since {user.memberSince} • 📍 {user.location}
                </p>

                <div className="flex items-center space-x-4 text-xs font-bold text-gray-600 pt-1">
                  <span>{user.followers} Followers</span>
                  <span>•</span>
                  <span>{user.following} Following</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex-1 md:flex-none px-6 py-2.5 bg-olx-teal hover:bg-olx-tealDark text-white font-bold rounded text-xs transition-colors shadow-sm"
              >
                Edit Profile
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Profile URL copied to clipboard!');
                }}
                className="px-4 py-2.5 border-2 border-olx-teal text-olx-teal hover:bg-gray-100 font-bold rounded text-xs transition-colors"
              >
                Share Profile
              </button>
            </div>
          </div>

          {/* Edit Profile Modal Dialog */}
          {isEditing && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg max-w-lg w-full p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-black text-olx-teal">Edit Profile</h3>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="text-gray-400 hover:text-gray-600 font-bold text-xl"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-olx-teal mb-1">Display Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border border-olx-borderDark rounded px-3 py-2 text-sm text-olx-teal focus:outline-none focus:border-olx-teal"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-olx-teal mb-1">About Me (Bio)</label>
                    <textarea
                      rows={3}
                      value={editAbout}
                      onChange={(e) => setEditAbout(e.target.value)}
                      className="w-full border border-olx-borderDark rounded px-3 py-2 text-sm text-olx-teal focus:outline-none focus:border-olx-teal"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-olx-teal mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full border border-olx-borderDark rounded px-3 py-2 text-sm text-olx-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-olx-teal mb-1">Email Address</label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full border border-olx-borderDark rounded px-3 py-2 text-sm text-olx-teal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-olx-teal mb-1">Location</label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full border border-olx-borderDark rounded px-3 py-2 text-sm text-olx-teal focus:outline-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 border border-gray-300 rounded font-bold text-gray-600 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-olx-teal text-white rounded font-bold hover:bg-olx-tealDark shadow"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Profile Navigation Tabs */}
          <div className="border-b border-olx-borderDark mb-6 flex items-center space-x-8">
            <button
              type="button"
              onClick={() => setActiveTab('ads')}
              className={`pb-3 font-extrabold text-sm uppercase tracking-wider transition-colors border-b-4 ${
                activeTab === 'ads'
                  ? 'border-olx-teal text-olx-teal'
                  : 'border-transparent text-gray-400 hover:text-olx-teal'
              }`}
            >
              Published Ads ({publishedAds.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('favorites')}
              className={`pb-3 font-extrabold text-sm uppercase tracking-wider transition-colors border-b-4 ${
                activeTab === 'favorites'
                  ? 'border-olx-teal text-olx-teal'
                  : 'border-transparent text-gray-400 hover:text-olx-teal'
              }`}
            >
              Saved Favorites ({favoriteAds.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className={`pb-3 font-extrabold text-sm uppercase tracking-wider transition-colors border-b-4 ${
                activeTab === 'about'
                  ? 'border-olx-teal text-olx-teal'
                  : 'border-transparent text-gray-400 hover:text-olx-teal'
              }`}
            >
              About & Verifications
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'ads' && (
            <div>
              {publishedAds.length === 0 ? (
                <div className="bg-white border border-olx-border rounded-lg p-10 text-center">
                  <p className="text-sm font-bold text-gray-500">You haven't posted any ads yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {publishedAds.map((item) => (
                    <OlxItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              {favoriteAds.length === 0 ? (
                <div className="bg-white border border-olx-border rounded-lg p-10 text-center">
                  <p className="text-sm font-bold text-gray-500">No saved favorite items.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {favoriteAds.map((item) => (
                    <OlxItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="bg-white border border-olx-border rounded-lg p-6 space-y-6">
              <div>
                <h3 className="text-sm font-extrabold uppercase text-olx-teal tracking-wider mb-2">
                  About Me
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {user.about}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h3 className="text-sm font-extrabold uppercase text-olx-teal tracking-wider mb-3">
                  Verified Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-green-200 bg-green-50 p-4 rounded-lg flex items-center space-x-3">
                    <span className="text-xl">📱</span>
                    <div>
                      <h4 className="font-bold text-xs text-green-900">Phone Number</h4>
                      <span className="text-xs text-green-700">{user.phone} (Verified)</span>
                    </div>
                  </div>
                  <div className="border border-green-200 bg-green-50 p-4 rounded-lg flex items-center space-x-3">
                    <span className="text-xl">✉️</span>
                    <div>
                      <h4 className="font-bold text-xs text-green-900">Email Address</h4>
                      <span className="text-xs text-green-700">{user.email} (Verified)</span>
                    </div>
                  </div>
                  <div className="border border-blue-200 bg-blue-50 p-4 rounded-lg flex items-center space-x-3">
                    <span className="text-xl">🌐</span>
                    <div>
                      <h4 className="font-bold text-xs text-blue-900">Google Account</h4>
                      <span className="text-xs text-blue-700">Connected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <OlxFooter />
    </div>
  );
}
