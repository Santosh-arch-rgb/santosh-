
import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Cpu, Globe, Zap, AlertTriangle } from 'lucide-react';
import { UserState } from '../types';
import { generateScenario } from '../services/geminiService';

export const ScenarioLabs: React.FC<{ user: UserState }> = ({ user }) => {
  const [scenario, setScenario] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [log, setLog] = useState<string[]>(["[SYSTEM] Initializing virtual network..."]);

  useEffect(() => {
    loadNewScenario();
  }, []);

  const loadNewScenario = async () => {
    setLoading(true);
    try {
      const data = await generateScenario(user.level, user.careerPath);
      setScenario(data);
      setLog(prev => [...prev, `[UPLINK] Loaded scenario: ${data.title}`, `[TARGET] ${data.target}`]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="h-[600px] flex items-center justify-center flex-col gap-6">
      <div className="w-24 h-24 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
      <p className="text-cyan-400 font-black uppercase tracking-[0.5em] animate-pulse">Building Virtual Architecture...</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in">
      <div className="lg:col-span-2 space-y-8">
        <div className="cockpit-border p-10 rounded-[3rem] bg-slate-900/60">
          <div className="flex items-center gap-4 mb-6">
            <Zap className="text-yellow-400 animate-pulse" />
            <h2 className="text-3xl font-black italic tracking-tighter text-white uppercase">{scenario.title}</h2>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">{scenario.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scenario.steps.map((step: string, i: number) => (
              <div key={i} className="flex gap-4 p-6 bg-slate-800/40 rounded-2xl border border-slate-700">
                <span className="text-cyan-500 font-black text-xl">0{i+1}</span>
                <p className="text-sm text-slate-300 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="cockpit-border rounded-[2.5rem] overflow-hidden bg-black p-8 h-80 shadow-2xl relative font-mono">
           <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2">
              <Terminal className="w-4 h-4 text-green-500" />
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Simulation Terminal</span>
           </div>
           <div className="space-y-1 text-sm overflow-y-auto h-full pb-10">
              {log.map((entry, i) => (
                <div key={i} className={`flex gap-2 ${entry.includes('[SYSTEM]') ? 'text-cyan-500' : 'text-green-400'}`}>
                  <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span>
                  <span>{entry}</span>
                </div>
              ))}
              <div className="flex gap-2 items-center">
                 <span className="text-green-500">guest@lab:~$</span>
                 <input className="bg-transparent border-none outline-none text-green-400 w-full" autoFocus />
              </div>
           </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="cockpit-border p-8 rounded-[3rem] bg-slate-900/40">
           <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-6 text-center">Network Entities</h3>
           <div className="space-y-4">
              <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700 flex items-center gap-4">
                 <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500"><Cpu /></div>
                 <div>
                    <p className="text-xs font-black text-white">{scenario.target}</p>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Linux Web Server</p>
                 </div>
              </div>
              <div className="p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50 flex items-center gap-4 opacity-50">
                 <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500"><Globe /></div>
                 <div>
                    <p className="text-xs font-black text-white">10.0.0.12</p>
                    <p className="text-[9px] text-slate-500 uppercase font-bold">Internal DB</p>
                 </div>
              </div>
           </div>
        </div>
        
        <button onClick={loadNewScenario} className="w-full py-6 bg-cyan-500 text-slate-950 font-black rounded-[2rem] shadow-xl shadow-cyan-500/20 active:scale-95 transition-all uppercase tracking-widest text-xs">Generate New Lab</button>
      </div>
    </div>
  );
};
