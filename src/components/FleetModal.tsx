import React from 'react';
import { SpacecraftModel } from '../types';
import { SPACECRAFT_FLEET } from '../data/spacecraftData';
import { sound } from '../utils/audio';
import { X, CheckCircle2, Shield, Activity, ArrowRight, Gauge, Cpu, Layers } from 'lucide-react';

interface FleetModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVehicleId: string;
  onSelectVehicle: (vehicle: SpacecraftModel) => void;
}

export const FleetModal: React.FC<FleetModalProps> = ({
  isOpen,
  onClose,
  selectedVehicleId,
  onSelectVehicle,
}) => {
  if (!isOpen) return null;

  const currentCraft = SPACECRAFT_FLEET.find((v) => v.id === selectedVehicleId) || SPACECRAFT_FLEET[0];

  return (
    <div
      id="fleet-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="fleet-modal-content"
        className="relative w-full max-w-4xl bg-neutral-950 border border-white/15 rounded-2xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ASTRAIS AEROSPACE FLEET SCHEMATICS
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Active Vehicle Classifications</h2>
            <p className="text-white/60 text-sm mt-1">Deep-space transport, orbital haulers, and planetary landers.</p>
          </div>
          <button
            id="btn-close-fleet-modal"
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

        {/* Vehicle Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 my-5">
          {SPACECRAFT_FLEET.map((v) => {
            const isSelected = v.id === currentCraft.id;
            return (
              <button
                key={v.id}
                id={`fleet-tab-${v.id}`}
                type="button"
                onClick={() => {
                  sound.playBeep(840, 0.05);
                  onSelectVehicle(v);
                }}
                className={`p-3 sm:p-4 rounded-xl text-left border transition-all ${
                  isSelected
                    ? 'bg-white/10 border-white/30 text-white shadow-lg'
                    : 'bg-white/[0.02] border-white/10 text-white/50 hover:bg-white/5 hover:text-white/80'
                }`}
              >
                <div className="text-[11px] font-mono text-emerald-400 mb-0.5">{v.codename}</div>
                <div className="text-sm sm:text-base font-medium truncate">{v.name}</div>
                <div className="text-[11px] text-white/40 hidden sm:block mt-1">{v.status}</div>
              </button>
            );
          })}
        </div>

        {/* Detailed Specs Display */}
        <div className="overflow-y-auto pr-1 space-y-6 flex-1">
          {/* Overview */}
          <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono text-sky-400">{currentCraft.classification}</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                <Activity className="w-3.5 h-3.5" />
                {currentCraft.status}
              </span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">{currentCraft.description}</p>
          </div>

          {/* Key Engineering Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                <Gauge className="w-3 h-3 text-emerald-400" /> DELTA-V
              </div>
              <div className="text-lg font-semibold mt-1 text-white">{currentCraft.specs.deltaV}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                <Layers className="w-3 h-3 text-sky-400" /> PAYLOAD CAP
              </div>
              <div className="text-lg font-semibold mt-1 text-white">{currentCraft.specs.payloadLEO}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                <Cpu className="w-3 h-3 text-emerald-400" /> MAX THRUST
              </div>
              <div className="text-lg font-semibold mt-1 text-white">{currentCraft.specs.maxThrust}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="text-[11px] font-mono text-white/40 flex items-center gap-1">
                <Shield className="w-3 h-3 text-sky-400" /> CREW SEATS
              </div>
              <div className="text-lg font-semibold mt-1 text-white">
                {currentCraft.specs.crewCapacity > 0 ? `${currentCraft.specs.crewCapacity} Astronauts` : 'Autonomous Drone'}
              </div>
            </div>
          </div>

          {/* Propulsion and Dimensions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-white/40 text-[10px] uppercase tracking-wider">Propulsion Architecture</div>
              <div className="text-white text-sm font-sans">{currentCraft.specs.propulsion}</div>
              <div className="text-white/50 text-[11px]">Orbital Reach: {currentCraft.specs.orbitalReach}</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
              <div className="text-white/40 text-[10px] uppercase tracking-wider">Physical Dimensions</div>
              <div className="text-white text-sm font-sans">Length: {currentCraft.specs.length} | Span: {currentCraft.specs.wingspan}</div>
              <div className="text-white/50 text-[11px]">Dry Mass: {currentCraft.specs.dryMass}</div>
            </div>
          </div>

          {/* Key Features List */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3">Key Subsystem Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentCraft.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-white/80 p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-white/40 font-mono hidden sm:inline">ASTRAIS Mk-IV Architectural Specification v2.4</span>
          <button
            id="btn-select-and-view-3d"
            type="button"
            onClick={() => {
              sound.playThrusterBurst();
              onClose();
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors ml-auto"
          >
            <span>Inspect in 3D Viewport</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
