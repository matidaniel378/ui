import React, { useState } from 'react';
import { X, ExternalLink, Code2, Sparkles, CheckCircle2, Cpu, Rocket, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClickSound, playResetSound } from '../../utils/audio';

export default function PlanetDetailModal({ planet, onClose }) {
  const [activeTab, setActiveTab] = useState('projects');

  if (!planet) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 }
    });
  };

  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full sm:w-[540px] md:w-[620px] p-4 sm:p-6 pointer-events-auto flex flex-col justify-end sm:justify-center">
      {/* Glass Panel */}
      <div className="w-full max-h-[88vh] overflow-y-auto rounded-3xl bg-slate-950/80 border border-white/15 backdrop-blur-2xl text-white shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col relative custom-scrollbar animate-slide-in">
        
        {/* Glow Ambient Accent */}
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] pointer-events-none opacity-20"
          style={{ backgroundColor: planet.color }}
        />

        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-3 h-3 rounded-full shadow-lg animate-pulse"
                style={{ backgroundColor: planet.color }}
              />
              <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
                PLANET SECTOR // {planet.id.toUpperCase()}
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight font-sans text-white flex items-center gap-3">
              {planet.name}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {planet.subtitle}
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

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-white/10">
          <button
            onClick={() => {
              playClickSound();
              setActiveTab('projects');
            }}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 ${
              activeTab === 'projects'
                ? 'border-cyan-400 text-cyan-300 bg-white/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Featured Work & Demos
          </button>
          <button
            onClick={() => {
              playClickSound();
              setActiveTab('skills');
            }}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 ${
              activeTab === 'skills'
                ? 'border-cyan-400 text-cyan-300 bg-white/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Tech Stack & Capabilities
          </button>
          <button
            onClick={() => {
              playClickSound();
              setActiveTab('telemetry');
            }}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 ${
              activeTab === 'telemetry'
                ? 'border-cyan-400 text-cyan-300 bg-white/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Orbital Telemetry
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1 relative z-10">

          {/* Description Box */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm leading-relaxed text-slate-200">
            {planet.description}
          </div>

          {/* TAB 1: PROJECTS & WORK */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Rocket className="w-3.5 h-3.5" />
                Key Projects & Case Studies
              </h3>

              {planet.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                        {proj.title}
                      </h4>
                      <p className="text-xs text-slate-300 mt-1.5 leading-normal">
                        {proj.description}
                      </p>
                    </div>
                    {proj.metrics && (
                      <span className="shrink-0 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {proj.metrics}
                      </span>
                    )}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-4">
                    {proj.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/10">
                    <button
                      onClick={() => {
                        playClickSound();
                        triggerConfetti();
                      }}
                      className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Launch Interactive Demo</span>
                    </button>
                    <button
                      onClick={() => playClickSound()}
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors ml-auto"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 2: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5" />
                Core Technologies & Tools
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {planet.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TELEMETRY */}
          {activeTab === 'telemetry' && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Sector Telemetry Specs
              </h3>

              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">ORBITAL RADIUS</span>
                  <span className="text-cyan-300 font-bold text-base">{planet.distance} AU</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">ORBIT VELOCITY</span>
                  <span className="text-amber-300 font-bold text-base">{(planet.speed * 1000).toFixed(1)} km/s</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">PLANETARY MASS</span>
                  <span className="text-purple-300 font-bold text-base">{planet.size * 2.5} M⊕</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[10px]">RINGS SYSTEM</span>
                  <span className="text-emerald-300 font-bold text-base">{planet.hasRings ? 'Active Ring Field' : 'None'}</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Press ESC or click button to return
          </span>
          <button
            onClick={() => {
              playResetSound();
              onClose();
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/80 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 transition-all"
          >
            <span>Return to Orbit</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </aside>
  );
}
