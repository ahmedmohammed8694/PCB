'use client';

import React, { useState, useEffect } from 'react';
import { SafetyBanner } from '../common/SafetyBanner';
import { MeetupProposerModal } from '../meetup/MeetupProposerModal';
import { TestingChecklistModal } from '../meetup/TestingChecklistModal';
import { Send, Calendar, CheckCircle2, MapPin, X, ShieldCheck } from 'lucide-react';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  listingId: string;
  listingTitle: string;
  category: string;
}

export function ChatDrawer({
  isOpen,
  onClose,
  listingId,
  listingTitle,
  category,
}: ChatDrawerProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [showProposer, setShowProposer] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [confirmedMeetup, setConfirmedMeetup] = useState<any | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Seed initial conversation messages
      setMessages([
        {
          id: 'msg_1',
          sender: 'seller',
          content: 'Hi! Yes, the AMD Ryzen 7 5800X3D is available with original GST invoice.',
          type: 'TEXT',
          createdAt: '10:15 AM',
        },
      ]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: `msg_${Date.now()}`,
      sender: 'buyer',
      content: inputText,
      type: 'TEXT',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  const handleProposeMeetup = (details: any) => {
    const proposalMsg = {
      id: `msg_${Date.now()}`,
      sender: 'buyer',
      content: `Proposed Meetup: ${details.locationName} on ${details.date} at ${details.time}`,
      type: 'MEETUP_PROPOSAL',
      meetupDetails: { ...details, status: 'PROPOSED' },
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, proposalMsg]);
  };

  const handleConfirmMeetup = (msgId: string, details: any) => {
    const confirmed = {
      ...details,
      status: 'CONFIRMED',
      exactAddress: '#42, FixIT Lab, 2nd Floor, SP Road, Bengaluru 560002',
    };

    setConfirmedMeetup(confirmed);

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === msgId
          ? {
              ...msg,
              type: 'MEETUP_CONFIRMED',
              meetupDetails: confirmed,
            }
          : msg
      )
    );
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-pcb-card border-l border-pcb-border shadow-2xl flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-pcb-border flex items-center justify-between bg-pcb-dark">
        <div>
          <h3 className="font-bold text-white text-sm line-clamp-1">{listingTitle}</h3>
          <span className="text-[11px] text-pcb-accent font-mono">In-App Secure Chat</span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Safety Warning Banner (Reusable Component) */}
      <div className="p-3 border-b border-pcb-border bg-slate-950">
        <SafetyBanner variant="chat" />
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isBuyer = msg.sender === 'buyer';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isBuyer ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed space-y-2 ${
                  isBuyer
                    ? 'bg-pcb-accent text-slate-950 font-medium rounded-br-none'
                    : 'bg-slate-900 border border-slate-800 text-gray-200 rounded-bl-none'
                }`}
              >
                {msg.type === 'MEETUP_PROPOSAL' ? (
                  <div className="space-y-2 bg-slate-950/80 p-3 rounded-lg border border-cyan-500/30 text-white">
                    <div className="flex items-center space-x-1.5 text-pcb-accent font-bold">
                      <Calendar className="w-4 h-4" />
                      <span>Local Meetup Proposal</span>
                    </div>
                    <p className="text-xs">{msg.content}</p>
                    <button
                      onClick={() => handleConfirmMeetup(msg.id, msg.meetupDetails)}
                      className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded text-xs transition-colors"
                    >
                      Accept & Confirm Meetup
                    </button>
                  </div>
                ) : msg.type === 'MEETUP_CONFIRMED' ? (
                  <div className="space-y-2.5 bg-emerald-950/80 p-3 rounded-lg border border-emerald-500/40 text-emerald-100">
                    <div className="flex items-center space-x-1.5 text-emerald-400 font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>MEETUP CONFIRMED</span>
                    </div>
                    <div className="text-xs space-y-1">
                      <p><span className="font-semibold text-emerald-300">Spot:</span> {msg.meetupDetails.locationName}</p>
                      <p className="flex items-start space-x-1 text-emerald-200 font-mono">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                        <span>{msg.meetupDetails.exactAddress}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => setShowChecklist(true)}
                      className="w-full py-1.5 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold rounded text-xs transition-colors flex items-center justify-center space-x-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Open Category Testing Guide</span>
                    </button>
                  </div>
                ) : (
                  <p>{msg.content}</p>
                )}

                <span className="text-[10px] opacity-70 block text-right font-mono">{msg.createdAt}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Action Footer */}
      <div className="p-3 border-t border-pcb-border bg-pcb-dark space-y-2">
        <button
          onClick={() => setShowProposer(true)}
          className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-pcb-accent border border-pcb-accent/30 font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Propose Local Meetup & Inspection</span>
        </button>

        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Type a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:border-pcb-accent"
          />
          <button
            type="submit"
            className="p-2 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Modals */}
      <MeetupProposerModal
        isOpen={showProposer}
        onClose={() => setShowProposer(false)}
        onPropose={handleProposeMeetup}
      />

      <TestingChecklistModal
        isOpen={showChecklist}
        onClose={() => setShowChecklist(false)}
        category={category}
        listingTitle={listingTitle}
      />
    </div>
  );
}
