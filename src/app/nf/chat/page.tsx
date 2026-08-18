'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { OlxHeader } from '@/components/olx/OlxHeader';
import { OlxFooter } from '@/components/olx/OlxFooter';
import { INITIAL_CHAT_THREADS, ChatThread } from '@/lib/olxData';

export default function OlxChatPage() {
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>(INITIAL_CHAT_THREADS[0].id);
  const [chatFilter, setChatFilter] = useState<'all' | 'unread' | 'buying' | 'selling'>('all');
  const [inputMessage, setInputMessage] = useState('');
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [customOfferPrice, setCustomOfferPrice] = useState<number>(170000);

  const activeThread = threads.find((t) => t.id === activeThreadId) || threads[0];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const newMessage = {
      id: `msg_${Date.now()}`,
      senderId: 'user_101',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastMessage: text.trim(),
              lastMessageTime: newMessage.timestamp,
              messages: [...t.messages, newMessage],
            }
          : t
      )
    );

    if (!textToSend) {
      setInputMessage('');
    }
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customOfferPrice || customOfferPrice <= 0) return;

    const offerMsg = {
      id: `msg_${Date.now()}`,
      senderId: 'user_101',
      text: `Made an offer of ₹ ${customOfferPrice.toLocaleString('en-IN')}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOffer: true,
      offerAmount: customOfferPrice,
      offerStatus: 'pending' as const,
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              lastMessage: `Offer Sent: ₹ ${customOfferPrice.toLocaleString('en-IN')}`,
              lastMessageTime: offerMsg.timestamp,
              messages: [...t.messages, offerMsg],
            }
          : t
      )
    );

    setShowOfferModal(false);
  };

  return (
    <div className="min-h-screen bg-olx-bg text-olx-teal flex flex-col justify-between font-sans">
      <OlxHeader />

      <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1">
        <div className="bg-white border border-olx-border rounded-lg shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[680px]">
          {/* Left Column: Chat Thread List */}
          <div className="md:col-span-4 border-r border-olx-border flex flex-col h-full bg-gray-50/50">
            {/* Filter Header */}
            <div className="p-4 border-b border-gray-200 space-y-3">
              <h2 className="text-xl font-black text-olx-teal tracking-tight uppercase">INBOX / CHATS</h2>

              {/* Filter Tabs */}
              <div className="flex items-center space-x-1 text-xs font-bold bg-gray-200/70 p-1 rounded">
                <button
                  type="button"
                  onClick={() => setChatFilter('all')}
                  className={`flex-1 py-1.5 rounded transition-colors ${
                    chatFilter === 'all' ? 'bg-white text-olx-teal shadow-xs' : 'text-gray-600 hover:text-olx-teal'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setChatFilter('unread')}
                  className={`flex-1 py-1.5 rounded transition-colors ${
                    chatFilter === 'unread' ? 'bg-white text-olx-teal shadow-xs' : 'text-gray-600 hover:text-olx-teal'
                  }`}
                >
                  Unread
                </button>
                <button
                  type="button"
                  onClick={() => setChatFilter('buying')}
                  className={`flex-1 py-1.5 rounded transition-colors ${
                    chatFilter === 'buying' ? 'bg-white text-olx-teal shadow-xs' : 'text-gray-600 hover:text-olx-teal'
                  }`}
                >
                  Buying
                </button>
              </div>
            </div>

            {/* Thread Cards List */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {threads.map((thread) => {
                const isActive = thread.id === activeThread.id;
                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => setActiveThreadId(thread.id)}
                    className={`w-full text-left p-4 flex items-start space-x-3 transition-colors ${
                      isActive ? 'bg-olx-cyanLight/20 border-l-4 border-olx-teal' : 'hover:bg-gray-100/80'
                    }`}
                  >
                    <img
                      src={thread.otherUser.avatar}
                      alt={thread.otherUser.name}
                      className="w-12 h-12 rounded-full object-cover border flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs text-olx-teal truncate">{thread.otherUser.name}</h4>
                        <span className="text-[10px] text-gray-400 font-medium">{thread.lastMessageTime}</span>
                      </div>

                      <p className="text-xs font-semibold text-gray-800 truncate mt-0.5">{thread.itemTitle}</p>
                      <p className="text-xs text-gray-500 truncate mt-1">{thread.lastMessage}</p>
                    </div>

                    <img
                      src={thread.itemImage}
                      alt={thread.itemTitle}
                      className="w-10 h-10 rounded object-cover border flex-shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Chat Thread Window */}
          <div className="md:col-span-8 flex flex-col h-full bg-white">
            {/* Active Thread Item Banner Header */}
            <div className="p-4 border-b border-olx-border flex items-center justify-between bg-olx-bg/50">
              <div className="flex items-center space-x-3">
                <img
                  src={activeThread.itemImage}
                  alt={activeThread.itemTitle}
                  className="w-12 h-12 rounded object-cover border"
                />
                <div>
                  <Link href={`/item/${activeThread.itemId}`} className="font-bold text-sm text-olx-teal hover:underline line-clamp-1">
                    {activeThread.itemTitle}
                  </Link>
                  <span className="text-sm font-black text-olx-teal">
                    ₹ {activeThread.itemPrice.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(true)}
                  className="px-4 py-2 bg-olx-yellow text-olx-teal hover:bg-yellow-400 font-black rounded text-xs transition-colors shadow-xs"
                >
                  Make an Offer
                </button>
                <Link
                  href={`/item/${activeThread.itemId}`}
                  className="px-3 py-2 border border-olx-teal text-olx-teal font-bold rounded text-xs hover:bg-gray-100"
                >
                  View Ad
                </Link>
              </div>
            </div>

            {/* Seller/Buyer Status Bar */}
            <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-2">
                <span className={`w-2 h-2 rounded-full ${activeThread.otherUser.isOnline ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                <span className="font-bold text-olx-teal">{activeThread.otherUser.name}</span>
                <span>({activeThread.otherUser.role})</span>
              </div>
              <span>Safety Tip: Do not share OTPs or pay advance without inspecting hardware.</span>
            </div>

            {/* Conversation Messages Thread */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/30">
              {activeThread.messages.map((msg) => {
                const isMe = msg.senderId === 'user_101';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    {msg.isOffer ? (
                      <div className="bg-amber-50 border-2 border-olx-yellow p-4 rounded-xl max-w-sm shadow-sm space-y-2 text-olx-teal">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs uppercase tracking-wider text-amber-800">OFFER PROPOSAL</span>
                          <span className="text-[10px] text-gray-500">{msg.timestamp}</span>
                        </div>
                        <div className="text-xl font-black">
                          ₹ {msg.offerAmount?.toLocaleString('en-IN')}
                        </div>
                        <p className="text-xs text-gray-600">{msg.text}</p>
                      </div>
                    ) : (
                      <div
                        className={`max-w-md px-4 py-2.5 rounded-2xl text-xs font-medium shadow-xs space-y-1 ${
                          isMe
                            ? 'bg-olx-teal text-white rounded-br-none'
                            : 'bg-white border border-gray-200 text-olx-teal rounded-bl-none'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                        <span className={`block text-[10px] text-right ${isMe ? 'text-gray-300' : 'text-gray-400'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Reply Chips */}
            <div className="px-4 py-2 bg-white border-t border-gray-100 flex items-center space-x-2 overflow-x-auto">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Quick Replies:</span>
              <button
                type="button"
                onClick={() => handleSendMessage('Is this item still available?')}
                className="px-3 py-1 bg-gray-100 hover:bg-olx-cyanLight/30 text-olx-teal rounded-full text-xs font-semibold whitespace-nowrap"
              >
                Is this item still available?
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('What is your best final price?')}
                className="px-3 py-1 bg-gray-100 hover:bg-olx-cyanLight/30 text-olx-teal rounded-full text-xs font-semibold whitespace-nowrap"
              >
                What is your best final price?
              </button>
              <button
                type="button"
                onClick={() => handleSendMessage('Can we meet today for inspection?')}
                className="px-3 py-1 bg-gray-100 hover:bg-olx-cyanLight/30 text-olx-teal rounded-full text-xs font-semibold whitespace-nowrap"
              >
                Can we meet today?
              </button>
            </div>

            {/* Message Input Bar */}
            <div className="p-3 bg-white border-t border-olx-border flex items-center space-x-2">
              <button
                type="button"
                onClick={() => alert('Photo attachment window opened')}
                className="p-2 text-gray-400 hover:text-olx-teal rounded-full hover:bg-gray-100"
                title="Attach photo"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>

              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Type a message..."
                className="flex-1 border border-olx-borderDark rounded-full px-4 py-2 text-xs text-olx-teal focus:outline-none focus:border-olx-teal"
              />

              <button
                type="button"
                onClick={() => handleSendMessage()}
                className="px-5 py-2 bg-olx-teal hover:bg-olx-tealDark text-white font-bold rounded-full text-xs transition-colors shadow"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Make Offer Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-black text-olx-teal border-b pb-2">Make an Offer</h3>
            <p className="text-xs text-gray-500">Listed Price: ₹ {activeThread.itemPrice.toLocaleString('en-IN')}</p>

            <form onSubmit={handleSendOffer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-olx-teal mb-1">Your Offer Amount (₹)</label>
                <input
                  type="number"
                  value={customOfferPrice}
                  onChange={(e) => setCustomOfferPrice(Number(e.target.value))}
                  className="w-full border-2 border-olx-teal rounded px-3 py-2 text-lg font-bold text-olx-teal"
                  required
                />
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="flex-1 py-2 border border-gray-300 rounded text-xs font-bold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-olx-yellow text-olx-teal rounded text-xs font-black hover:bg-yellow-400"
                >
                  Send Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <OlxFooter />
    </div>
  );
}
