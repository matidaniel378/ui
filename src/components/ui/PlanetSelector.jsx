import React from 'react';
import { Sun, Brain, Code2, Atom, Sparkles, FolderGit2 } from 'lucide-react';
import { playClickSound } from '../../utils/audio';

const ICON_MAP = {
  Sun: Sun,
  Brain: Brain,
  Code2: Code2,
  Atom: Atom,
  Sparkles: Sparkles,
  FolderGit2: FolderGit2
};

export default function PlanetSelector({ data, selectedTarget, onSelectTarget }) {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-3xl pointer-events-auto">
      <div className="flex items-center justify-center gap-1.5 p-2 rounded-full bg-slate-950/50 border border-white/10 backdrop-blur-2xl shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
        {/* Core Sun Button */}
        <button
          onClick={() => {
            playClickSound();
            onSelectTarget('center', { x: 0, y: 0, z: 0 });
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
            selectedTarget === 'center'
              ? 'bg-amber-500/30 border border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.5)] scale-105'
              : 'text-amber-300/70 hover:text-amber-200 hover:bg-amber-500/10'
          }`}
        >
          <Sun className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Core</span>
        </button>

        <div className="w-[1px] h-4 bg-white/15 mx-1" />

        {/* Orbiting Planet Buttons */}
        {data.planets.map((planet) => {
          const IconComponent = ICON_MAP[planet.icon] || Brain;
          const isSelected = selectedTarget === planet.id;

          return (
            <button
              key={planet.id}
              onClick={() => {
                playClickSound();
                onSelectTarget(planet.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                isSelected
                  ? 'bg-cyan-500/30 border text-white shadow-[0_0_20px_rgba(0,243,255,0.4)] scale-105'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
              style={{
                borderColor: isSelected ? planet.color : 'transparent'
              }}
            >
              <IconComponent
                className="w-4 h-4"
                style={{ color: isSelected ? planet.color : '#94a3b8' }}
              />
              <span>{planet.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
