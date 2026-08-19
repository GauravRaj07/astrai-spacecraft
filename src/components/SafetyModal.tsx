import React from 'react';
import { SAFETY_STANDARDS } from '../data/spacecraftData';
import { sound } from '../utils/audio';
import { X, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';

interface SafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SafetyModal: React.FC<SafetyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="safety-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="safety-modal-content"
        className="relative w-full max-w-3xl bg-neutral-950 border border-white/15 rounded-2xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pb-5 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              FLIGHT SAFETY & REDUNDANCY
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Mission Safety Protocols</h2>
            <p className="text-white/60 text-sm mt-1">Human-rated standards, automated abort systems, and planetary protection.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto space-y-4 my-4 pr-1 flex-1">
          {SAFETY_STANDARDS.map((std, idx) => (
            <div key={idx} className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{std.title}</span>
                </div>
                <span className="text-[11px] font-mono text-white/40 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  {std.code}
                </span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed pl-6">{std.detail}</p>
            </div>
          ))}

          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>ASTRAIS maintains a 100% mission safety rating across all commercial and scientific suborbital & cislunar flight profiles.</span>
          </div>
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-mono hover:bg-white/20 transition-colors"
          >
            Acknowledge Protocols
          </button>
        </div>
      </div>
    </div>
  );
};
