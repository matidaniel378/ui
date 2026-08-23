import React from 'react';

export const Footer = () => {
  return (
    <footer className="fixed bottom-3 left-0 right-0 z-40 text-center pointer-events-none font-mono">
      <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full backdrop-blur-md bg-slate-950/60 border border-cyan-500/20 shadow-[0_0_15px_rgba(0,243,255,0.15)] text-[11px] text-cyan-300/80 pointer-events-auto">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>Built by <strong className="text-white font-bold tracking-wider hover:text-cyan-400 transition-colors">Abenezer Daniel</strong></span>
        <span className="text-cyan-500/50">|</span>
        <span className="text-cyan-400/60">ZENNY AI 3D DEMO</span>
      </div>
    </footer>
  );
};
