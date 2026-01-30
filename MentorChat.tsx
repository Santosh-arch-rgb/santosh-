
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Mic, Volume2, Wifi, Clock, Radio, Share2, MoreHorizontal, MicOff, Brain, Sparkles, AlertCircle, Terminal } from 'lucide-react';
import { getMentorResponse } from '../services/geminiService';
import { ChatMessage, InteractionMode, UserState } from '../types';
import { GoogleGenAI, Modality } from '@google/genai';
import { decode, decodeAudioData, createBlob } from '../services/audioUtils';

interface MentorChatProps {
  user: UserState;
  setUser: React.Dispatch<React.SetStateAction<UserState>>;
  mode: InteractionMode;
}

export const MentorChat: React.FC<MentorChatProps> = ({ user, setUser, mode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: `Welcome to the neural link, ${user.name}. I've been monitoring your session. You seem ${user.psych.curiosity > 70 ? 'hungry for data' : 'focused'}. What's the mission?` }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [micVolume, setMicVolume] = useState(0);
  const [interimUserText, setInterimUserText] = useState("");
  const [isModelThinking, setIsModelThinking] = useState(false);
  const [internalReasoning, setInternalReasoning] = useState<string | null>(null);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const liveSessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, interimUserText, internalReasoning]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: ChatMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));
    history.push({ role: 'user', parts: [{ text }] });

    const result = await getMentorResponse(history, user);
    
    if (result.psychUpdates) {
      setUser(prev => ({
        ...prev,
        psych: { ...prev.psych, ...result.psychUpdates }
      }));
    }

    // Fix: result.internalAnalysis is the property name defined in geminiService.ts
    setInternalReasoning(result.internalAnalysis);
    setMessages(prev => [...prev, { role: 'model', text: result.reply }]);
    setIsTyping(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto h-[750px] flex flex-col cockpit-border rounded-[3rem] overflow-hidden bg-slate-950/80 shadow-2xl relative backdrop-blur-3xl">
      {/* Mentor HUD Header */}
      <div className="p-6 border-b border-cyan-500/10 bg-slate-900/90 flex items-center justify-between z-20">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-700 ${isLiveActive ? 'bg-cyan-500/20 border-cyan-400 rotate-3' : 'bg-slate-800 border-slate-700'}`}>
              <Bot className={`w-8 h-8 ${isLiveActive ? 'text-cyan-400 animate-pulse' : 'text-slate-600'}`} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-white font-black tracking-tight text-xl uppercase">CYBERBYTE.V3</h4>
              <span className="bg-purple-500/10 text-purple-400 text-[9px] px-2 py-0.5 rounded font-black border border-purple-500/20 uppercase tracking-widest">Psychometric.Enabled</span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono font-black uppercase tracking-widest mt-0.5 flex items-center gap-2">
              <Brain className="w-3 h-3 text-purple-400" /> Current Mode: {user.psych.fatigue > 60 ? 'Storyteller' : 'Advanced Mentor'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end mr-4">
            <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Sync.Stability</span>
            <span className="text-xs font-black text-cyan-400 italic">94.2%</span>
          </div>
          <button className="p-2.5 bg-slate-800/50 rounded-xl text-slate-400 hover:text-white transition-all"><Share2 className="w-5 h-5" /></button>
          <button className="p-2.5 bg-slate-800/50 rounded-xl text-slate-400 hover:text-white transition-all"><MoreHorizontal className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-[#050811] relative">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4`}>
                <div className={`flex flex-col gap-2 max-w-[85%]`}>
                  <div className={`flex items-center gap-3 px-2 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                     <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black border ${m.role === 'user' ? 'bg-purple-600 border-purple-400' : 'bg-cyan-600 border-cyan-400'}`}>
                        {m.role === 'user' ? <Terminal className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                     </div>
                     <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-600">{m.role === 'user' ? 'OPERATOR' : 'MENTOR'}</span>
                  </div>
                  <div className={`px-8 py-5 rounded-[2.5rem] text-sm leading-relaxed shadow-xl relative ${
                    m.role === 'user' 
                      ? 'bg-slate-800/40 text-white rounded-tr-none border border-slate-700/50 backdrop-blur-md' 
                      : 'bg-cyan-950/20 text-cyan-50 rounded-tl-none border border-cyan-500/10'
                  }`}>
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-slate-900 px-6 py-3 rounded-full border border-slate-800 flex gap-2 items-center">
                  <span className="text-[10px] text-cyan-400 font-black uppercase tracking-widest">Synthesizing Logic...</span>
                </div>
              </div>
            )}
            
            {internalReasoning && (
              <div className="mt-12 p-8 bg-purple-500/5 rounded-[2rem] border border-purple-500/10 animate-in fade-in zoom-in">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-4 h-4 text-purple-400" />
                  <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.4em]">Internal.Mentorship.Reasoning</span>
                </div>
                <p className="text-xs text-purple-300/60 leading-relaxed italic font-medium">
                  "{internalReasoning}"
                </p>
              </div>
            )}
          </div>
          
          <div className="p-8 bg-slate-950/60 border-t border-cyan-500/5">
            <form 
              className="flex gap-4 max-w-4xl mx-auto" 
              onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
            >
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask 'Why' or type your thought..."
                  className="w-full bg-slate-900 border border-slate-700/50 rounded-2xl px-6 py-5 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-all placeholder:text-slate-600 shadow-inner"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-3">
                   <button type="button" className="text-slate-600 hover:text-cyan-400 transition-colors"><Sparkles className="w-5 h-5" /></button>
                </div>
              </div>
              <button 
                type="submit" 
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-12 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-lg active:scale-95 flex items-center gap-3 border-b-4 border-cyan-700 active:border-b-0 translate-y-0 active:translate-y-1"
              >
                UPLINK <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Mini-HUD */}
        <div className="w-20 border-l border-cyan-500/5 bg-slate-900/20 flex flex-col items-center py-12 gap-10">
           <div className="flex flex-col items-center gap-4">
             <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-cyan-400 border border-slate-700" title="Network Ping">
                <Wifi className="w-6 h-6" />
             </div>
             <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-purple-400 border border-slate-700" title="Neural Stability">
                <Radio className="w-6 h-6 animate-pulse" />
             </div>
           </div>
           
           <div className="mt-auto h-40 w-1 bg-slate-800 rounded-full relative overflow-hidden">
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-500 to-purple-500 rounded-full h-[70%]" />
           </div>
        </div>
      </div>
    </div>
  );
};
