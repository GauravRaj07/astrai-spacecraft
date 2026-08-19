import React from 'react';
import { MISSION_LOGS } from '../data/spacecraftData';
import { sound } from '../utils/audio';
import { X, Calendar, MapPin, Radio, ShieldCheck, CheckCircle2, Rocket } from 'lucide-react';

interface MissionLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MissionLogModal: React.FC<MissionLogModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="mission-log-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="mission-log-modal-content"
        className="relative w-full max-w-4xl bg-neutral-950 border border-white/15 rounded-2xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono mb-2">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              ASTRAIS FLIGHT TELEMETRY & MISSION MANIFEST
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Mission Operations Log</h2>
            <p className="text-white/60 text-sm mt-1">Real-time status of orbital transfers, lunar landings, and deep-space deployments.</p>
          </div>
          <button
            id="btn-close-mission-modal"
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

        {/* Mission List */}
        <div className="overflow-y-auto space-y-4 my-4 pr-1 flex-1">
          {MISSION_LOGS.map((mission) => {
            const isScheduled = mission.status === 'Scheduled';
            const isTransit = mission.status === 'In Transit';
            const isCompleted = mission.status === 'Completed';

            return (
              <div
                key={mission.id}
                className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono text-white/40 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                      {mission.id}
                    </span>
                    <h3 className="text-lg font-medium text-white">{mission.missionName}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border ${
                        isScheduled
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : isTransit
                          ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                          : 'bg-white/10 text-white/80 border-white/20'
                      }`}
                    >
                      {isScheduled && <Rocket className="w-3 h-3 animate-bounce" />}
                      {isTransit && <Radio className="w-3 h-3 animate-spin" />}
                      {isCompleted && <CheckCircle2 className="w-3 h-3" />}
                      {mission.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-white/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-white/40" />
                    <span>{mission.launchDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-white/40" />
                    <span className="truncate">{mission.target}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-white/40" />
                    <span className="truncate">{mission.vehicle}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono">
                  <div>
                    <span className="text-white/40">APOGEE: </span>
                    <span className="text-white">{mission.apogee}</span>
                  </div>
                  <div>
                    <span className="text-white/40">PERIGEE: </span>
                    <span className="text-white">{mission.perigee}</span>
                  </div>
                  <div>
                    <span className="text-white/40">INCLINATION: </span>
                    <span className="text-white">{mission.inclination}</span>
                  </div>
                </div>

                <p className="text-xs text-white/80 leading-relaxed font-sans">{mission.highlights}</p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-white/40 font-mono">All telemetry synced with Deep Space Network Ground Relays</span>
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-mono hover:bg-white/20 transition-colors"
          >
            Close Manifest
          </button>
        </div>
      </div>
    </div>
  );
};
