import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CanvasContainer } from './components/3d/CanvasContainer';
import { Header } from './components/ui/Header';
import { TelemetryPanel } from './components/ui/TelemetryPanel';
import { PersonaControls } from './components/ui/PersonaControls';
import { VoiceInterface } from './components/ui/VoiceInterface';
import { Footer } from './components/ui/Footer';
import { audioEngine } from './utils/audioSynthesizer';

export function App() {
  const [state, setState] = useState('idle'); // 'idle' | 'processing' | 'voice' | 'thinking' | 'overdrive'
  const [isGlitching, setIsGlitching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [audioData, setAudioData] = useState({ level: 0.1, data: null });

  const mousePos = useRef({ x: 0, y: 0 });
  const appContainerRef = useRef();

  // Mouse Parallax Listener
  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      };
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Keyboard Shortcuts (Space for voice, G for glitch, 1-5 for modes)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.code === 'KeyG') {
        triggerGlitch();
      } else if (e.code === 'Digit1') {
        setState('idle');
        audioEngine.playModeSwitchSound('idle');
      } else if (e.code === 'Digit2') {
        setState('processing');
        audioEngine.playModeSwitchSound('processing');
      } else if (e.code === 'Digit3') {
        setState('voice');
        audioEngine.playModeSwitchSound('voice');
      } else if (e.code === 'Digit4') {
        setState('thinking');
        audioEngine.playModeSwitchSound('thinking');
      } else if (e.code === 'Digit5') {
        setState('overdrive');
        audioEngine.playModeSwitchSound('overdrive');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Audio level loop update
  useEffect(() => {
    let animId;
    const updateAudio = () => {
      setAudioData(audioEngine.getAudioData());
      animId = requestAnimationFrame(updateAudio);
    };
    updateAudio();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Glitch trigger utility
  const triggerGlitch = () => {
    setIsGlitching(true);
    audioEngine.playBeep(250, 0.2, 'sawtooth');
    setTimeout(() => setIsGlitching(false), 800);
  };

  // Simulated AI voice response speech trigger
  const triggerAIVoiceResponse = (userPrompt, onComplete) => {
    const promptLower = userPrompt.toLowerCase();

    let reply = "Processing neural query... Quantum sub-routines engaged.";
    if (promptLower.includes('face') || promptLower.includes('facial') || promptLower.includes('matrix')) {
      setState('voice');
      reply = "Facial point-cloud matrix generated. Visualizing digital consciousness contour.";
    } else if (promptLower.includes('scan') || promptLower.includes('core') || promptLower.includes('quantum')) {
      setState('thinking');
      reply = "Quantum double helix scan active. Core frequency operating at 99.8% efficiency.";
    } else if (promptLower.includes('data') || promptLower.includes('stream') || promptLower.includes('neural')) {
      setState('processing');
      reply = "Neural cluster engaged. Processing 12,000 parallel node data streams.";
    } else if (promptLower.includes('overdrive') || promptLower.includes('glitch') || promptLower.includes('max')) {
      setState('overdrive');
      triggerGlitch();
      reply = "OVERDRIVE MODE ENGAGED. Core frequency overdriven to 4.8 GHz.";
    }

    audioEngine.simulateAIVoiceSpeech(2.5);
    setTimeout(() => {
      if (onComplete) onComplete(reply);
    }, 1200);
  };

  // GSAP Intro Sequence
  useEffect(() => {
    gsap.fromTo(
      appContainerRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }
    );
  }, []);

  return (
    <div
      ref={appContainerRef}
      className={`relative w-screen h-screen overflow-hidden select-none bg-[#030712] ${
        isGlitching ? 'animate-glitch' : ''
      }`}
    >
      {/* Sci-Fi CRT Scanline Overlay */}
      <div className="absolute inset-0 scanline-overlay z-20 pointer-events-none" />

      {/* 3D R3F Canvas Container */}
      <CanvasContainer
        state={state}
        audioData={audioData}
        isGlitching={isGlitching}
        mousePos={mousePos}
      />

      {/* Glassmorphic UI Overlays */}
      <Header
        state={state}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        isMicActive={isMicActive}
        setIsMicActive={setIsMicActive}
        triggerGlitch={triggerGlitch}
      />

      <TelemetryPanel state={state} audioLevel={audioData.level} />
      <PersonaControls state={state} setState={setState} />
      <VoiceInterface
        state={state}
        setState={setState}
        triggerAIVoiceResponse={triggerAIVoiceResponse}
      />

      <Footer />
    </div>
  );
}

export default App;
