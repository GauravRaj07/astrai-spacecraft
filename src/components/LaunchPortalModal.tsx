import React, { useState, useEffect } from 'react';
import { sound } from '../utils/audio';
import { X, Play, RefreshCw, Radio, CheckCircle, Flame, Wind, Clock } from 'lucide-react';

interface LaunchPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  countdownSeconds: number;
}

export const LaunchPortalModal: React.FC<LaunchPortalModalProps> = ({
  isOpen,
  onClose,
  countdownSeconds: initialSeconds,
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isSimulating, setIsSimulating] = useState(false);
  const [systemChecks, setSystemChecks] = useState({
    propellant: true,
    avionics: true,
    lifeSupport: true,
    groundRange: true,
    opticsLink: true,
    abortSystem: true,
  });

  useEffect(() => {
    setSeconds(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 43440));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatCountdown = (totalSec: number) => {
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSimulateAbort = () => {
    sound.playThrusterBurst();
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <div
      id="launch-portal-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="launch-portal-modal-content"
        className="relative w-full max-w-3xl bg-neutral-950 border border-white/15 rounded-2xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-2">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              ASTRAIS AUTONOMOUS LAUNCH SEQUENCER
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Mission Control & Launch Portal</h2>
            <p className="text-white/60 text-sm mt-1">Real-time countdown telemetry and terminal countdown polling.</p>
          </div>
          <button
            id="btn-close-portal-modal"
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

        {/* Content */}
        <div className="overflow-y-auto space-y-5 my-4 pr-1 flex-1">
          {/* Giant Countdown Clock Banner */}
          <div className="p-6 rounded-2xl bg-black border border-emerald-500/30 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1 flex items-center justify-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              T-MINUS TERMINAL COUNTDOWN
            </div>
            <div className="text-4xl sm:text-6xl font-mono font-bold tracking-tight text-white my-2">
              {formatCountdown(seconds)}
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-white/60 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Target: Selene Resupply Alpha • Pad 39-B Polar Launch Complex</span>
            </div>
          </div>

          {/* Subsystem Go / No-Go Readiness Matrix */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3">Subsystem Go / No-Go Status</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { name: 'CH4/LOX Propellant Flow', status: 'GO', desc: 'Chilldown 98%' },
                { name: 'Optical Laser Avionics', status: 'GO', desc: '100 Gbps Link' },
                { name: 'ECLSS Redundancy', status: 'GO', desc: 'Nominal 1.0 ATM' },
                { name: 'Range Space Weather', status: 'GO', desc: 'Solar Flux 0.2' },
                { name: 'High-Gain Guidance', status: 'GO', desc: 'Inertial Locked' },
                { name: 'Autonomous Abort Line', status: 'ARMED', desc: 'Active Ready' },
              ].map((sub, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-mono text-white/70">{sub.name}</span>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {sub.status}
                    </span>
                  </div>
                  <span className="text-[10px] text-white/40 font-mono">{sub.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Environmental Conditions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white/70">
                <Wind className="w-4 h-4 text-sky-400" />
                <span>Surface Wind at 100m</span>
              </div>
              <span className="text-white font-medium">8.4 knots NE</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white/70">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Pad Deluge Water Press</span>
              </div>
              <span className="text-white font-medium">350 PSI (Armed)</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSimulateAbort}
            disabled={isSimulating}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-white/70 hover:bg-white/10 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'Validating Telemetry...' : 'Poll Real-Time Subsystems'}</span>
          </button>

          <button
            id="btn-confirm-portal-launch"
            type="button"
            onClick={() => {
              sound.playThrusterBurst();
              onClose();
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-400 text-black font-semibold text-sm hover:bg-emerald-300 transition-colors"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Authorize Orbital Trajectory</span>
          </button>
        </div>
      </div>
    </div>
  );
};
