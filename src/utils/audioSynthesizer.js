// Web Audio API Synthesizer & Audio Analyzer for Zenny AI

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.micStream = null;
    this.dataArray = null;
    this.isMuted = false;
    this.isMicActive = false;
    this.simulatedAudioVal = 0.1;
    this.simulatedWaveform = new Float32Array(64);
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
    } catch (e) {
      console.warn('Web Audio API not supported', e);
    }
  }

  ensureContext() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play sci-fi UI hover / trigger click tone
  playBeep(freq = 880, duration = 0.08, type = 'sine') {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  // Play mode transition sound
  playModeSwitchSound(mode) {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const baseFreq = mode === 'overdrive' ? 300 : mode === 'voice' ? 600 : 440;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.2, this.ctx.currentTime + 0.25);

    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  // Trigger simulated AI voice response speech pulse
  simulateAIVoiceSpeech(durationSec = 2.5, onUpdate = null) {
    this.ensureContext();
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      if (elapsed >= durationSec) {
        clearInterval(interval);
        this.simulatedAudioVal = 0.05;
        if (onUpdate) onUpdate(0.05);
        return;
      }
      // Generate vocal formant-like rhythm
      const speechEnvelope = Math.abs(Math.sin(elapsed * 12.0) * Math.cos(elapsed * 6.0));
      const burst = Math.random() > 0.3 ? speechEnvelope * 0.75 + 0.15 : 0.05;
      this.simulatedAudioVal = burst;

      // Play soft robotic voice bleeps occasionally
      if (Math.random() < 0.25 && !this.isMuted) {
        this.playBeep(400 + Math.random() * 800, 0.04, 'triangle');
      }

      if (onUpdate) onUpdate(this.simulatedAudioVal);
    }, 50);
  }

  // Enable live microphone input
  async toggleMicInput() {
    this.ensureContext();
    if (!this.ctx) return false;

    if (this.isMicActive) {
      if (this.micStream) {
        this.micStream.getTracks().forEach((track) => track.stop());
        this.micStream = null;
      }
      this.isMicActive = false;
      return false;
    }

    try {
      this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const source = this.ctx.createMediaStreamSource(this.micStream);
      source.connect(this.analyser);
      this.isMicActive = true;
      return true;
    } catch (err) {
      console.warn('Microphone permission denied or unavailable:', err);
      this.isMicActive = false;
      return false;
    }
  }

  // Get current audio level (0.0 to 1.0) and spectrum array
  getAudioData() {
    if (this.isMicActive && this.analyser && this.dataArray) {
      this.analyser.getByteFrequencyData(this.dataArray);
      let sum = 0;
      for (let i = 0; i < this.dataArray.length; i++) {
        sum += this.dataArray[i];
      }
      const avg = sum / (this.dataArray.length * 255);
      return { level: avg, data: this.dataArray };
    }

    // Otherwise return simulated ambient level
    const time = Date.now() * 0.003;
    const level = Math.max(0.05, this.simulatedAudioVal + Math.sin(time) * 0.08);

    // Populate simulated spectrum array
    const fakeData = new Uint8Array(64);
    for (let i = 0; i < 64; i++) {
      fakeData[i] = Math.max(10, Math.floor((Math.sin(time + i * 0.2) * 0.5 + 0.5) * level * 255));
    }

    return { level, data: fakeData };
  }
}

export const audioEngine = new AudioEngine();
