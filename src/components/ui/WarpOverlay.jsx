import React from 'react';

export default function WarpOverlay({ active }) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden animate-fade-in">
      {/* Sci-fi Speed Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,243,255,0.08)_70%,rgba(3,5,12,0.8)_100%)]" />
      <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,243,255,0.15)_3px,transparent_6px)] animate-pulse" />
      
      {/* Telemetry HUD overlay */}
      <div className="absolute top-24 left-10 font-mono text-[10px] text-cyan-400/80 space-y-1">
        <div>WARP VECTOR :: ACCELERATING</div>
        <div>ORBITAL DRIFT :: STABILIZED</div>
        <div>FPS :: 60 / REFRESH RATE OK</div>
      </div>
    </div>
  );
}
