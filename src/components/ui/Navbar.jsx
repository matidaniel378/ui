import React from 'react';
import { Volume2, VolumeX, Zap, RotateCcw, Compass, Sparkles } from 'lucide-react';
import { playClickSound, playResetSound } from '../../utils/audio';

export default function Navbar({
  selectedTarget,
  onResetView,
  audioEnabled,
  onToggleAudio,
  warpSpeed,
  onToggleWarp
}) {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-6xl pointer-events-auto">
      <div className="flex items-center justify-between px-6 py-3.5 rounded-full bg-slate-950/40 border border-white/10 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {/* Left Branding */}
        <div
          onClick={() => {
            playClickSound();
            onResetView();
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-500 to-amber-500 p-[1.5px] shadow-[0_0_15px_rgba(56,189,248,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
              <Compass className="w-4 h-4 text-cyan-400 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest font-sans uppercase flex items-center gap-2">
              Abenezer Tegenu
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h1>
            <p className="text-[10px] text-cyan-400/80 tracking-wider font-mono">
              SOLAR SYSTEM PORTFOLIO v2.0
            </p>
          </div>
        </div>

        {/* Center Target Status */}
        <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/80">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>CURRENT VECTOR:</span>
          <span className="font-mono text-cyan-300 font-bold uppercase">
            {selectedTarget ? (selectedTarget === 'center' ? 'SOLAR CORE' : selectedTarget) : 'ORBITAL OVERVIEW'}
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Warp View Mode Toggle */}
          <button
            onClick={() => {
              playClickSound();
              onToggleWarp();
            }}
            title="Toggle Warp Acceleration"
            className={`p-2.5 rounded-full border transition-all duration-300 ${
              warpSpeed
                ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
          </button>

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={() => {
              onToggleAudio();
              playClickSound();
            }}
            title="Toggle Spatial Audio"
            className={`p-2.5 rounded-full border transition-all duration-300 ${
              audioEnabled
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,243,255,0.5)]'
                : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Reset Camera Button */}
          {selectedTarget && (
            <button
              onClick={() => {
                playResetSound();
                onResetView();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/80 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/30 shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all animate-fade-in"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RETURN TO ORBIT</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
