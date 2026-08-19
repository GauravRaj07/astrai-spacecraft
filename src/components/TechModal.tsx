import React from 'react';
import { TECH_SPECS } from '../data/spacecraftData';
import { sound } from '../utils/audio';
import { X, Cpu, ShieldAlert, Flame, Radio, Zap, Layers } from 'lucide-react';

interface TechModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TechModal: React.FC<TechModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="tech-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="tech-modal-content"
        className="relative w-full max-w-3xl bg-neutral-950 border border-white/15 rounded-2xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pb-5 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-2">
              <Cpu className="w-3.5 h-3.5" />
              PROPULSION & AVIONICS R&D
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Core Aerospace Technology</h2>
            <p className="text-white/60 text-sm mt-1">Propulsion systems, aerothermal shielding, and radiation-hardened computing.</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <Flame className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{TECH_SPECS.propulsion.title}</h3>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{TECH_SPECS.propulsion.description}</p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-sky-400">
                <ShieldAlert className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{TECH_SPECS.aerothermal.title}</h3>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{TECH_SPECS.aerothermal.description}</p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-purple-400">
                <Cpu className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{TECH_SPECS.avionics.title}</h3>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{TECH_SPECS.avionics.description}</p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-amber-400">
                <Radio className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{TECH_SPECS.telemetry.title}</h3>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{TECH_SPECS.telemetry.description}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-white/70 flex items-center justify-between">
            <span>Patent Protected Interstellar Drive Architecture</span>
            <span className="text-emerald-400">TRL-9 Flight Proven</span>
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
            Close Tech Matrix
          </button>
        </div>
      </div>
    </div>
  );
};
