import React, { useState, useEffect, useRef } from 'react';
import heroPosterImg from './assets/images/astrais_hero_spacecraft_1787143073865.jpg';
import { FleetModal } from './components/FleetModal';
import { MissionLogModal } from './components/MissionLogModal';
import { LaunchPortalModal } from './components/LaunchPortalModal';
import { TechModal } from './components/TechModal';
import { SafetyModal } from './components/SafetyModal';
import { SPACECRAFT_FLEET } from './data/spacecraftData';
import { SpacecraftModel } from './types';
import { sound } from './utils/audio';
import { Volume2, VolumeX, Menu, X, Sparkles } from 'lucide-react';

export default function App() {
  const [currentVehicle, setCurrentVehicle] = useState<SpacecraftModel>(SPACECRAFT_FLEET[0]);
  const [isFleetOpen, setIsFleetOpen] = useState(false);
  const [isMissionLogOpen, setIsMissionLogOpen] = useState(false);
  const [isLaunchPortalOpen, setIsLaunchPortalOpen] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [isSafetyOpen, setIsSafetyOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Real-time ticking countdown timer (starts at 12 hours, 4 minutes, 00 seconds: 43440 sec)
  const [countdownSeconds, setCountdownSeconds] = useState(43440);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 43440));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.0;
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback
      });
    }
  }, []);

  const formatCountdown = (totalSec: number) => {
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleSound = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleOpenFleet = () => {
    sound.playClick();
    setIsFleetOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleOpenMissions = () => {
    sound.playClick();
    setIsMissionLogOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleOpenLaunchPortal = () => {
    sound.playClick();
    setIsLaunchPortalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleOpenTech = () => {
    sound.playClick();
    setIsTechOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleOpenSafety = () => {
    sound.playClick();
    setIsSafetyOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black relative overflow-x-hidden">
      <section className="hero relative overflow-hidden">
        {/* 4K Ultra-Crisp Background Video Container - 100% Unobstructed Pure Video */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-black">
          <video
            ref={videoRef}
            id="hero-bg-video"
            poster={heroPosterImg}
            className="w-full h-full object-cover object-center pointer-events-none select-none ultra-4k-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          >
            {/* Primary Source: Max-Quality Auto Codec Stream */}
            <source
              src="https://res.cloudinary.com/rcsz5lfu/video/upload/q_auto:best,vc_auto/v1787141351/Firefly__Animation_Sequence-__1._The_spaceship_slowly_advances_forward_toward_the_camera_creating_a.mp4"
              type="video/mp4"
            />
            {/* Fallback Direct High-Bitrate Native Source */}
            <source
              src="https://res.cloudinary.com/rcsz5lfu/video/upload/v1787141351/Firefly__Animation_Sequence-__1._The_spaceship_slowly_advances_forward_toward_the_camera_creating_a.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* Navigation Header */}
        <nav className="navbar relative z-30">
          <div
            id="brand-logo"
            className="logo"
            onClick={() => {
              sound.playBeep(980, 0.05);
            }}
          >
            <span className="tracking-[0.25em] font-extrabold text-white">ASTRAIS</span>
          </div>

          <ul className="nav-links hidden md:flex">
            <li>
              <a
                id="nav-link-vehicles"
                href="#vehicles"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenFleet();
                }}
              >
                Vehicles
              </a>
            </li>
            <li>
              <a
                id="nav-link-missions"
                href="#missions"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenMissions();
                }}
              >
                Missions
              </a>
            </li>
            <li>
              <a
                id="nav-link-technology"
                href="#technology"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenTech();
                }}
              >
                Technology
              </a>
            </li>
            <li>
              <a
                id="nav-link-safety"
                href="#safety"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenSafety();
                }}
              >
                Safety
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-3">
            {/* 4K Video Quality Indicator Pill */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/15 backdrop-blur-md text-[11px] font-mono text-emerald-400">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>4K UHD FEED</span>
            </div>

            {/* Audio Feedback Toggle */}
            <button
              id="btn-sound-toggle"
              type="button"
              onClick={toggleSound}
              title={isMuted ? 'Enable HUD Sound FX' : 'Mute Sound FX'}
              className="p-2 rounded-lg bg-white/[0.05] border border-white/10 backdrop-blur-md text-white/60 hover:text-white hover:bg-white/[0.12] transition-all"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Launch Portal CTA Button */}
            <button
              id="btn-launch-portal"
              className="btn-contact hidden sm:inline-flex items-center gap-2"
              onClick={handleOpenLaunchPortal}
            >
              <span>Launch Portal</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              id="btn-mobile-menu"
              type="button"
              className="md:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white/70"
              onClick={() => {
                sound.playClick();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden relative z-30 mb-8 p-4 rounded-xl bg-neutral-950/95 border border-white/15 backdrop-blur-xl space-y-3 animate-in fade-in">
            <button
              type="button"
              onClick={handleOpenFleet}
              className="w-full text-left py-2 px-3 rounded-lg text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              Vehicles
            </button>
            <button
              type="button"
              onClick={handleOpenMissions}
              className="w-full text-left py-2 px-3 rounded-lg text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              Missions
            </button>
            <button
              type="button"
              onClick={handleOpenTech}
              className="w-full text-left py-2 px-3 rounded-lg text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              Technology
            </button>
            <button
              type="button"
              onClick={handleOpenSafety}
              className="w-full text-left py-2 px-3 rounded-lg text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              Safety
            </button>
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={handleOpenLaunchPortal}
                className="w-full py-2.5 rounded-lg bg-white text-black font-semibold text-sm text-center"
              >
                Launch Portal
              </button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="hero-container relative z-10">
          <div className="content-left">
            {/* Status Badge */}
            <div
              id="hero-status-badge"
              className="status-badge group backdrop-blur-md"
              onClick={handleOpenLaunchPortal}
              title="Click to view live launch countdown manifest"
            >
              <span className="dot"></span>
              <span>Next Launch: T-Minus {formatCountdown(countdownSeconds)}</span>
            </div>

            <h1 className="tracking-tight text-white font-medium">
              Redefining the<br />
              limits of human<br />
              exploration.
            </h1>

            <p>
              Precision-engineered spacecraft designed for lunar logistics,
              orbital infrastructure, and deep-space scientific research.
            </p>

            <div className="cta-group">
              <button
                id="btn-explore-fleet"
                className="btn-primary"
                onClick={handleOpenFleet}
              >
                Explore Fleet
              </button>
              <button
                id="btn-mission-log"
                className="btn-secondary"
                onClick={handleOpenMissions}
              >
                Mission Log
              </button>
            </div>
          </div>

          {/* Empty Right side to maintain layout structure per exact specifications */}
          <div className="content-right" id="content-right">
            {/* Clear 4K view of the advancing deep-space vessel */}
          </div>
        </div>
      </section>

      {/* Interactive Modals */}
      <FleetModal
        isOpen={isFleetOpen}
        onClose={() => setIsFleetOpen(false)}
        selectedVehicleId={currentVehicle.id}
        onSelectVehicle={(vehicle) => {
          setCurrentVehicle(vehicle);
        }}
      />

      <MissionLogModal
        isOpen={isMissionLogOpen}
        onClose={() => setIsMissionLogOpen(false)}
      />

      <LaunchPortalModal
        isOpen={isLaunchPortalOpen}
        onClose={() => setIsLaunchPortalOpen(false)}
        countdownSeconds={countdownSeconds}
      />

      <TechModal
        isOpen={isTechOpen}
        onClose={() => setIsTechOpen(false)}
      />

      <SafetyModal
        isOpen={isSafetyOpen}
        onClose={() => setIsSafetyOpen(false)}
      />
    </div>
  );
}
