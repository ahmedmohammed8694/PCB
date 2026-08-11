'use client';

import React, { useState } from 'react';
import { CATEGORY_TESTING_CHECKLISTS, ChecklistItem } from '@pcb/shared-types';
import { CheckSquare, Square, ShieldCheck, Cpu, X, FileCheck } from 'lucide-react';

interface TestingChecklistModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
  listingTitle: string;
}

export function TestingChecklistModal({
  isOpen,
  onClose,
  category,
  listingTitle,
}: TestingChecklistModalProps) {
  const checklistItems: ChecklistItem[] =
    CATEGORY_TESTING_CHECKLISTS[category] || CATEGORY_TESTING_CHECKLISTS.DEFAULT;

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedIds).filter(Boolean).length;
  const isFullyPassed = completedCount === checklistItems.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg bg-pcb-card border border-pcb-border rounded-xl p-6 shadow-2xl text-white space-y-5">
        <div className="flex items-center justify-between border-b border-pcb-border pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-pcb-accent/10 text-pcb-accent rounded-lg">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">On-Site Testing Guide</h3>
              <p className="text-xs text-gray-400 font-mono">Category: {category} Hardware Verification</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-gray-300">
          <span className="font-bold text-white block">Item: {listingTitle}</span>
          <span>Complete all verification steps on-site before releasing payment to seller.</span>
        </div>

        {/* Data-driven checklist items */}
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {checklistItems.map((item) => {
            const isChecked = !!checkedIds[item.id];
            return (
              <div
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className={`p-3.5 rounded-lg border cursor-pointer transition-colors flex items-start space-x-3 ${
                  isChecked
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-pcb-dark border-pcb-border text-gray-300 hover:border-gray-600'
                }`}
              >
                <button type="button" className="mt-0.5 text-pcb-accent">
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Square className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm text-white">{item.title}</span>
                    {item.isMandatory && (
                      <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
                        MANDATORY
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress & Verification Pass Status */}
        <div className="pt-3 border-t border-pcb-border flex items-center justify-between">
          <div className="text-xs text-gray-400">
            Progress: <span className="font-bold text-pcb-accent">{completedCount}/{checklistItems.length} Checked</span>
          </div>

          {isFullyPassed ? (
            <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
              <span>PASSED ON-SITE TEST</span>
            </div>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 bg-pcb-accent hover:bg-pcb-accentHover text-slate-950 font-bold rounded-lg transition-colors text-xs"
            >
              Done Testing
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
