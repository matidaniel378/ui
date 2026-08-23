import React from 'react';
import { Cpu, Eye, Radio, Sparkles, Flame } from 'lucide-react';
import { audioEngine } from '../../utils/audioSynthesizer';

export const PersonaControls = ({ state, setState }) => {
  const modes = [
    { id: 'idle', label: 'STANDBY', icon: Cpu, desc: 'Holographic Core' },
    { id: 'processing', label: 'NEURAL CLUSTER', icon: Sparkles, desc: 'Data Pipeline' },
    { id: 'voice', label: 'FACIAL MATRIX', icon: Eye, desc: 'Humanoid Form' },
    { id: 'thinking', label: 'QUANTUM HELIX', icon: Radio, desc: 'Deep Analysis' },
    { id: 'overdrive', label: 'OVERDRIVE', icon: Flame, desc: 'Max Frequency' }
  ];

  const handleSelect = (modeId) => {
    setState(modeId);
    audioEngine.playModeSwitchSound(modeId);
  };

  return (
    <div className="fixed top-24 right-6 z-30 w-72 p-4 rounded-2xl backdrop-blur-xl bg-slate-950/40 border border-cyan-500/20 shadow-[0_0_25px_rgba(0,243,255,0.1)] font-mono text-xs hidden lg:block transition-all duration-300">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyan-500/20">
        <span className="text-cyan-300 font-bold tracking-wider">AI OPERATIONAL MODES</span>
        <span className="text-[10px] text-cyan-400/60">5 CORE SCHEMAS</span>
      </div>

      <div className="space-y-2">
        {modes.map((mode) => {
          const Icon = mode.icon;
          const isActive = state === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => handleSelect(mode.id)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-left transition-all duration-200 group ${
                isActive
                  ? mode.id === 'overdrive'
                    ? 'bg-rose-500/20 border-rose-500/60 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                    : 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(0,243,255,0.25)]'
                  : 'bg-slate-900/40 border-cyan-500/10 text-cyan-400/70 hover:bg-cyan-950/40 hover:border-cyan-500/30 hover:text-cyan-300'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <div
                  className={`p-1.5 rounded-lg border ${
                    isActive
                      ? mode.id === 'overdrive'
                        ? 'bg-rose-500/30 border-rose-400 text-rose-200'
                        : 'bg-cyan-400/30 border-cyan-300 text-cyan-100'
                      : 'bg-cyan-950/40 border-cyan-500/20 text-cyan-400 group-hover:border-cyan-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="font-bold tracking-wider text-[11px]">{mode.label}</div>
                  <div className="text-[9.5px] text-cyan-400/50">{mode.desc}</div>
                </div>
              </div>

              {isActive && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
