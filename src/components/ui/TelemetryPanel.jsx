import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Database, Network, Server } from 'lucide-react';

export const TelemetryPanel = ({ state, audioLevel }) => {
  const [fps, setFps] = useState(60);
  const [neuralSync, setNeuralSync] = useState(98.4);
  const [memoryUsed, setMemoryUsed] = useState(4.2);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId;

    const loop = () => {
      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        setFps(Math.min(60, Math.max(54, Math.round((frameCount * 1000) / (now - lastTime)))));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(loop);
    };

    loop();
    return () => cancelAnimationFrame(animId);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setNeuralSync(+(96.5 + Math.random() * 3.4).toFixed(1));
      setMemoryUsed(+(4.1 + Math.random() * 0.4).toFixed(2));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const cpuLoad = Math.min(99, Math.round(25 + audioLevel * 120 + (state === 'overdrive' ? 45 : 0)));

  return (
    <div className="fixed top-24 left-6 z-30 w-72 p-4 rounded-2xl backdrop-blur-xl bg-slate-950/40 border border-cyan-500/20 shadow-[0_0_25px_rgba(0,243,255,0.1)] font-mono text-xs hidden lg:block transition-all duration-300">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyan-500/20">
        <div className="flex items-center space-x-2 text-cyan-300 font-bold">
          <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="tracking-wider">SYSTEM DIAGNOSTICS</span>
        </div>
        <span className="text-[10px] text-cyan-400/60">LIVE TELEMETRY</span>
      </div>

      {/* Stats Grid */}
      <div className="space-y-3.5 text-cyan-100/90">
        {/* FPS & Performance */}
        <div className="flex items-center justify-between">
          <span className="text-cyan-400/70 flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-cyan-400" /> FRAME RATE
          </span>
          <span className={`font-bold ${fps >= 55 ? 'text-emerald-400' : 'text-amber-400'}`}>
            {fps} FPS
          </span>
        </div>

        {/* Neural Sync Bar */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-cyan-400/70 flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-cyan-400" /> NEURAL SYNC
            </span>
            <span className="text-cyan-300 font-bold">{neuralSync}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-pink-500 transition-all duration-500"
              style={{ width: `${neuralSync}%` }}
            />
          </div>
        </div>

        {/* Quantum CPU Load */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-cyan-400/70 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" /> CORE PROCESSING
            </span>
            <span className={`font-bold ${cpuLoad > 80 ? 'text-pink-400' : 'text-cyan-300'}`}>
              {cpuLoad}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                cpuLoad > 80 ? 'bg-gradient-to-r from-pink-500 to-rose-600' : 'bg-cyan-400'
              }`}
              style={{ width: `${cpuLoad}%` }}
            />
          </div>
        </div>

        {/* Memory Allocation */}
        <div className="flex items-center justify-between pt-1 border-t border-cyan-500/10">
          <span className="text-cyan-400/70 flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-cyan-400" /> VRAM ALLOC
          </span>
          <span className="text-cyan-200 font-mono">{memoryUsed} / 16 GB</span>
        </div>
      </div>
    </div>
  );
};
