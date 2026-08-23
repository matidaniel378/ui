import React from 'react';
import { X, Mail, Sparkles, Globe, Code2, Share2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClickSound, playResetSound } from '../../utils/audio';

export default function CenterDetailModal({ centerData, onClose, onSelectPlanet }) {
  if (!centerData) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 }
    });
  };

  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full sm:w-[540px] md:w-[620px] p-4 sm:p-6 pointer-events-auto flex flex-col justify-end sm:justify-center">
      <div className="w-full max-h-[88vh] overflow-y-auto rounded-3xl bg-slate-950/85 border border-amber-500/30 backdrop-blur-2xl text-white shadow-[0_20px_60px_rgba(245,158,11,0.25)] flex flex-col relative custom-scrollbar animate-slide-in">
        
        {/* Glow Accent */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-500/20 blur-[100px] pointer-events-none" />

        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
                SOLAR SYSTEM CORE ARCHITECT
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight font-sans text-white flex items-center gap-3">
              {centerData.name}
            </h2>
            <p className="text-sm font-semibold text-amber-300 mt-1">
              {centerData.title}
            </p>
          </div>

          <button
            onClick={() => {
              playResetSound();
              onClose();
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white/80 hover:text-white transition-all"
            title="Return to Orbit"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 relative z-10">

          {/* Tagline & Bio */}
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-sm leading-relaxed text-amber-100/90">
            <p className="font-semibold text-amber-200 text-base mb-2">
              "{centerData.tagline}"
            </p>
            <p className="text-slate-300 text-xs leading-relaxed">
              {centerData.bio}
            </p>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {centerData.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center"
              >
                <span className="text-xl font-bold font-mono text-cyan-300 block">
                  {stat.value}
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Orbiting Sectors Quick Jump */}
          <div>
            <h3 className="text-xs font-mono text-amber-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Explore Orbiting Sectors
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'ai', label: 'AI & Neural Systems', color: '#00f3ff' },
                { id: 'python', label: 'Python Systems & Cloud', color: '#f59e0b' },
                { id: 'react', label: 'React & Spatial Web UI', color: '#38bdf8' },
                { id: 'zenny', label: 'Zenny Financial AI Venture', color: '#a855f7' },
                { id: 'projects', label: 'Projects & Lab Showcase', color: '#ec4899' }
              ].map((sector) => (
                <button
                  key={sector.id}
                  onClick={() => {
                    playClickSound();
                    onSelectPlanet(sector.id);
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/60 hover:bg-white/10 text-xs text-white font-medium transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: sector.color }}
                    />
                    <span>{sector.label}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          {/* Socials & Connect */}
          <div>
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3">
              Direct Channels & Connect
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={centerData.socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClickSound()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 text-xs text-white transition-all"
              >
                <Code2 className="w-4 h-4 text-cyan-400" />
                <span>GitHub Repos</span>
              </a>
              <a
                href={centerData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => playClickSound()}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 text-xs text-white transition-all"
              >
                <Globe className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <button
                onClick={() => {
                  playClickSound();
                  triggerConfetti();
                }}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold hover:bg-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all ml-auto"
              >
                <Mail className="w-4 h-4" />
                <span>Get In Touch</span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Abenezer Tegenu Solar System
          </span>
          <button
            onClick={() => {
              playResetSound();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-all"
          >
            Close Panel
          </button>
        </div>

      </div>
    </aside>
  );
}
