'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { INDIAN_LOCATIONS, INITIAL_USER } from '@/lib/olxData';

interface OlxHeaderProps {
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  selectedLocation?: string;
  setSelectedLocation?: (loc: string) => void;
}

export const OlxHeader: React.FC<OlxHeaderProps> = ({
  searchQuery = '',
  setSearchQuery,
  selectedLocation = 'India',
  setSelectedLocation,
}) => {
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  React.useEffect(() => {
    const session = localStorage.getItem('pcb_user_logged_in');
    if (session === 'false') {
      setIsLoggedIn(false);
    } else if (session === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowProfileMenu(false);
    localStorage.setItem('pcb_user_logged_in', 'false');
  };
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [currentLang, setCurrentLang] = useState<'ENGLISH' | 'HINDI'>('ENGLISH');

  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (setSearchQuery) {
      setSearchQuery(localSearch);
    }
  };

  return (
    <header className="bg-olx-bg border-b border-olx-borderDark sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
        {/* PCB Hardware Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-olx-teal text-white rounded-lg flex items-center justify-center font-black text-xl tracking-tighter shadow-md group-hover:scale-105 transition-transform border border-olx-cyan">
            PCB
          </div>
          <div className="hidden sm:block">
            <span className="font-black text-lg text-olx-teal tracking-wide block leading-none">PCB</span>
            <span className="text-[10px] text-olx-cyan font-bold uppercase tracking-wider block">PC HARDWARE</span>
          </div>
        </Link>

        {/* Location Dropdown Selector */}
        <div className="relative min-w-[210px]">
          <button
            type="button"
            onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            className="w-full bg-white border-2 border-olx-teal rounded px-3 py-2 flex items-center justify-between text-sm font-semibold text-olx-teal focus:outline-none shadow-sm"
          >
            <div className="flex items-center space-x-2 truncate">
              <svg className="w-5 h-5 flex-shrink-0 text-olx-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="truncate">{selectedLocation}</span>
            </div>
            <svg className={`w-5 h-5 transform transition-transform ${showLocationDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showLocationDropdown && (
            <div className="absolute top-full left-0 mt-1 w-full bg-white border border-olx-borderDark rounded-md shadow-xl z-50 max-h-72 overflow-y-auto">
              <div className="p-2 border-b border-gray-100 bg-gray-50">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">POPULAR LOCATIONS</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedLocation?.('India');
                  setShowLocationDropdown(false);
                }}
                className="w-full text-left px-4 py-2 text-sm font-semibold text-olx-teal hover:bg-olx-cyanLight/20 flex items-center space-x-2"
              >
                <span>🇮🇳 India (All)</span>
              </button>
              {INDIAN_LOCATIONS.filter(l => l.cities).map((loc) => (
                <div key={loc.name} className="py-1 border-t border-gray-100">
                  <div className="px-4 py-1 text-xs font-bold text-gray-400">{loc.name}</div>
                  {loc.cities?.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setSelectedLocation?.(`${city}, ${loc.name}`);
                        setShowLocationDropdown(false);
                      }}
                      className="w-full text-left px-6 py-1.5 text-sm text-olx-teal hover:bg-olx-cyanLight/20 block truncate"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Hardware Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center min-w-[280px]">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search CPUs, GPUs, Motherboards, RAM, Laptops..."
            className="w-full bg-white border-2 border-olx-teal border-r-0 rounded-l px-4 py-2 text-sm text-olx-teal focus:outline-none shadow-sm"
          />
          <button
            type="submit"
            className="bg-olx-teal hover:bg-olx-tealDark text-white px-5 py-2.5 rounded-r font-bold flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>

        {/* Language Switcher */}
        <div className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="flex items-center space-x-1 font-bold text-xs text-olx-teal hover:opacity-80 px-2 py-1 uppercase"
          >
            <span>{currentLang === 'ENGLISH' ? 'ENGLISH' : 'हिंदी'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showLangDropdown && (
            <div className="absolute right-0 mt-1 w-28 bg-white border border-olx-borderDark rounded shadow-lg z-50">
              <button
                type="button"
                onClick={() => {
                  setCurrentLang('ENGLISH');
                  setShowLangDropdown(false);
                }}
                className="w-full text-left px-3 py-2 text-xs font-bold text-olx-teal hover:bg-gray-100"
              >
                ENGLISH
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentLang('HINDI');
                  setShowLangDropdown(false);
                }}
                className="w-full text-left px-3 py-2 text-xs font-bold text-olx-teal hover:bg-gray-100"
              >
                हिंदी
              </button>
            </div>
          )}
        </div>

        {/* Messaging Icon */}
        <Link href="/nf/chat" className="p-2 text-olx-teal hover:bg-gray-200/50 rounded-full transition-colors relative" title="Chat / Messages">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-olx-cyan rounded-full animate-ping" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-olx-cyan rounded-full" />
        </Link>

        {/* Favorites / Wishlist */}
        <Link href="/wishlist" className="p-2 text-olx-teal hover:bg-gray-200/50 rounded-full transition-colors" title="Favorites">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </Link>

        {/* User Account Avatar Menu / Login */}
        {isLoggedIn ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-1 p-1 hover:bg-gray-200/50 rounded-full transition-colors focus:outline-none"
            >
              <img
                src={INITIAL_USER.avatar}
                alt={INITIAL_USER.name}
                className="w-8 h-8 rounded-full object-cover border border-olx-teal"
              />
              <svg className="w-4 h-4 text-olx-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-olx-borderDark rounded-lg shadow-xl z-50 py-2">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center space-x-3">
                  <img
                    src={INITIAL_USER.avatar}
                    alt={INITIAL_USER.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-olx-teal truncate">{INITIAL_USER.name}</h4>
                    <Link href="/profile" onClick={() => setShowProfileMenu(false)} className="text-xs text-olx-cyan font-semibold hover:underline">
                      View and edit profile
                    </Link>
                  </div>
                </div>

                <div className="py-1 text-sm text-olx-teal font-semibold">
                  <Link
                    href="/profile"
                    onClick={() => setShowProfileMenu(false)}
                    className="px-4 py-2.5 hover:bg-olx-cyanLight/20 flex items-center space-x-3"
                  >
                    <svg className="w-5 h-5 text-olx-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1.172 1.172 0 01.828.293l5.414 5.414a1.172 1.172 0 01.293.828V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>My Ads</span>
                  </Link>

                  <Link
                    href="/wishlist"
                    onClick={() => setShowProfileMenu(false)}
                    className="px-4 py-2.5 hover:bg-olx-cyanLight/20 flex items-center space-x-3"
                  >
                    <svg className="w-5 h-5 text-olx-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>Favorites & Saved Ads</span>
                  </Link>

                  <Link
                    href="/nf/chat"
                    onClick={() => setShowProfileMenu(false)}
                    className="px-4 py-2.5 hover:bg-olx-cyanLight/20 flex items-center space-x-3"
                  >
                    <svg className="w-5 h-5 text-olx-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>Chat & Offers</span>
                  </Link>
                </div>

                <div className="border-t border-gray-100 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <span>🚪</span>
                    <span>Logout Session</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="font-bold text-sm text-olx-teal underline hover:text-olx-cyan px-2 py-1"
          >
            Login / Sign Up
          </Link>
        )}

        {/* Rainbow + SELL HARDWARE Button */}
        <Link href="/post" className="olx-sell-btn flex items-center space-x-1">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          <span>SELL HARDWARE</span>
        </Link>
      </div>
    </header>
  );
};
