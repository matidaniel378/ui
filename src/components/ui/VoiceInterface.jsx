import React, { useState } from 'react';
import { Send, Mic, Sparkles, Terminal, Volume2 } from 'lucide-react';
import { audioEngine } from '../../utils/audioSynthesizer';

export const VoiceInterface = ({ state, setState, triggerAIVoiceResponse }) => {
  const [inputVal, setInputVal] = useState('');
  const [chatLog, setChatLog] = useState([
    {
      sender: 'zenny',
      text: 'Greetings. I am Zenny AI. Quantum neural cores online. How may I assist your mission today?'
    }
  ]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const samplePrompts = [
    { label: 'Render Face Matrix', action: () => setState('voice') },
    { label: 'Quantum Core Scan', action: () => setState('thinking') },
    { label: 'Neural Data Stream', action: () => setState('processing') },
    { label: 'Overdrive Matrix', action: () => setState('overdrive') }
  ];

  const handleSend = (textToSend = null) => {
    const query = textToSend || inputVal;
    if (!query.trim()) return;

    setChatLog((prev) => [...prev, { sender: 'user', text: query }]);
    if (!textToSend) setInputVal('');
    audioEngine.playBeep(700, 0.06);

    // Simulate Zenny AI response & voice sound
    setIsSpeaking(true);
    triggerAIVoiceResponse(query, (responseText) => {
      setChatLog((prev) => [...prev, { sender: 'zenny', text: responseText }]);
      setIsSpeaking(false);
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-14 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[640px] z-30 p-4 rounded-2xl backdrop-blur-xl bg-slate-950/50 border border-cyan-500/30 shadow-[0_0_35px_rgba(0,243,255,0.2)] font-mono transition-all duration-300">
      {/* Recent Chat Log / AI Response Bubble */}
      <div className="max-h-24 overflow-y-auto mb-3 space-y-2 pr-1 custom-scrollbar">
        {chatLog.slice(-2).map((msg, idx) => (
          <div
            key={idx}
            className={`text-xs p-2.5 rounded-xl border flex items-start space-x-2 ${
              msg.sender === 'zenny'
                ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200 shadow-[0_0_10px_rgba(0,243,255,0.1)]'
                : 'bg-slate-900/60 border-slate-700 text-slate-300 ml-6'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
            <div className="leading-relaxed">
              <strong className="text-cyan-300 mr-1.5 uppercase font-bold">
                {msg.sender === 'zenny' ? 'ZENNY AI:' : 'USER:'}
              </strong>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Preset Quick Actions */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {samplePrompts.map((btn, i) => (
          <button
            key={i}
            onClick={() => {
              btn.action();
              handleSend(`Execute directive: ${btn.label}`);
            }}
            className="px-2.5 py-1 text-[10.5px] rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:text-white transition-all duration-200 flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            {btn.label}
          </button>
        ))}
      </div>

      {/* Interactive Prompt Input Bar */}
      <div className="relative flex items-center space-x-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Command Zenny AI (e.g., 'Initiate facial matrix mode')..."
            className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-900/80 border border-cyan-500/40 text-cyan-100 placeholder-cyan-500/50 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-all duration-200"
          />
          {isSpeaking && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1 text-cyan-400">
              <Volume2 className="w-4 h-4 animate-pulse" />
            </div>
          )}
        </div>

        <button
          onClick={() => handleSend()}
          className="p-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all duration-200 hover:scale-105 active:scale-95"
          title="Send Command"
        >
          <Send className="w-4 h-4" />
        </button>

        <button
          onClick={() => {
            setState('voice');
            handleSend('Voice synthesis input initiated.');
          }}
          className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:text-white shadow-[0_0_15px_rgba(0,243,255,0.2)] transition-all duration-200"
          title="Speak to Zenny AI"
        >
          <Mic className="w-4 h-4 text-cyan-400 animate-pulse" />
        </button>
      </div>
    </div>
  );
};
