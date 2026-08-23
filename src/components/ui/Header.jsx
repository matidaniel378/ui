import React, { useState, useEffect } from 'react';
import { Cpu, Volume2, VolumeX, Mic, MicOff, Zap, ShieldCheck } from 'lucide-react';
import { audioEngine } from '../../utils/audioSynthesizer';

export const Header = ({ state, isMuted, setIsMuted, isMicActive, setIsMicActive, triggerGlitch }) => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(d.toTimeString().split(' ')[0] + '.' + Math.floor(d.getMilliseconds() / 100));
    };
    updateTime();
    const interval = setInterval(updateTime, 100);
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    audioEngine.isMuted = !isMuted;
    setIsMuted(!isMuted);
    audioEngine.playBeep(600, 0.05);
  };

  const toggleMic = async () => {
    const active = await audioEngine.toggleMicInput();
    setIsMicActive(active);
  };

  return (
    <header className="fixed top-4 left-4 right-4 z-40 flex items-center justify-between px-6 py-3.5 rounded-2xl backdrop-blur-xl bg-slate-950/40 border border-cyan-500/20 shadow-[0_0_30px_rgba(0,243,255,0.15)] transition-all duration-300">
      {/* Brand & Logo */}
      <div className="flex items-center space-x-4">
        <div className="relative group cursor-pointer" onClick={triggerGlitch}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.5)] group-hover:scale-105 transition-transform duration-300">
            <Cpu className="w-5 h-5 text-black animate-pulse" />
          </div>
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
        </div>

        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-pink-500 font-mono drop-shadow-[0_0_12px_rgba(0,243,255,0.8)]">
              ZENNY<span className="text-cyan-400 font-light ml-1">AI</span>
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase rounded-full bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 flex items-center gap-1 shadow-[0_0_10px_rgba(0,243,255,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              ONLINE // v4.0.9
            </span>
          </div>
          <p className="text-[11px] font-mono text-cyan-400/70 tracking-widest hidden sm:block">
            NEURAL QUANTUM ASSISTANT CORE
          </p>
        </div>
      </div>

      {/* System Status & Time */}
      <div className="hidden md:flex items-center space-x-6 font-mono text-xs text-cyan-300/80">
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyan-950/30 border border-cyan-500/20">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>STATUS: <strong className="text-white uppercase">{state}</strong></span>
        </div>
        <div className="text-cyan-400/90 font-mono tracking-widest bg-cyan-950/40 px-3 py-1.5 rounded-lg border border-cyan-500/20">
          SYS.TIME: {timeStr || '14:26:00.0'}
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={triggerGlitch}
          className="p-2.5 rounded-xl backdrop-blur-md bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all duration-200"
          title="Trigger Glitch Matrix"
        >
          <Zap className="w-4 h-4 text-cyan-400 animate-bounce" />
        </button>

        <button
          onClick={toggleMic}
          className={`p-2.5 rounded-xl backdrop-blur-md border transition-all duration-200 ${
            isMicActive
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
              : 'bg-slate-900/60 border-cyan-500/30 text-slate-400 hover:bg-cyan-950/40 hover:text-cyan-300'
          }`}
          title={isMicActive ? 'Microphone Active' : 'Enable Microphone Input'}
        >
          {isMicActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
        </button>

        <button
          onClick={toggleAudio}
          className={`p-2.5 rounded-xl backdrop-blur-md border transition-all duration-200 ${
            !isMuted
              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,243,255,0.4)]'
              : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:bg-cyan-950/40'
          }`}
          title={isMuted ? 'Unmute Audio FX' : 'Mute Audio FX'}
        >
          {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
