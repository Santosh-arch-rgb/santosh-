
import React, { useState } from 'react';
import { Sword, Shield, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

export const HackerSim: React.FC = () => {
  const [role, setRole] = useState<'red' | 'blue'>('red');

  const scenario = {
    red: {
      goal: "Inject a malicious script into the search bar to capture admin cookies.",
      action: "Craft a <script> tag that sends document.cookie to an external listener.",
      pattern: "Reflected Cross-Site Scripting (XSS)",
      color: "text-red-400",
      bg: "bg-red-500/5",
      border: "border-red-500/30"
    },
    blue: {
      goal: "Identify the XSS attempt and implement input sanitization.",
      action: "Deploy a Content Security Policy (CSP) and escape special characters.",
      pattern: "Input Validation & Output Encoding",
      color: "text-blue-400",
      bg: "bg-blue-500/5",
      border: "border-blue-500/30"
    }
  };

  return (
    <div className="max-w-5xl mx-auto w-full space-y-10 animate-in fade-in slide-in-from-bottom-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2">
           <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase">Hacker.Simulation</h2>
           <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-mono">Perspective Duality Training</p>
        </div>
        
        <div className="flex p-2 bg-slate-900 border border-slate-800 rounded-3xl gap-2">
           <button 
             onClick={() => setRole('red')}
             className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all ${role === 'red' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-500 hover:text-red-400'}`}
           >
             <Sword className="w-4 h-4" /> Red Team
           </button>
           <button 
             onClick={() => setRole('blue')}
             className={`px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-all ${role === 'blue' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-500 hover:text-blue-400'}`}
           >
             <Shield className="w-4 h-4" /> Blue Team
           </button>
        </div>
      </div>

      <div className={`cockpit-border p-12 rounded-[3.5rem] transition-all duration-700 relative overflow-hidden ${scenario[role].bg} ${scenario[role].border}`}>
         <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12">
            {role === 'red' ? <Sword className="w-64 h-64" /> : <Shield className="w-64 h-64" />}
         </div>
         
         <div className="relative z-10 space-y-12">
            <div className="flex items-center gap-6">
               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${scenario[role].border} ${scenario[role].color}`}>
                  <Zap className="w-8 h-8" />
               </div>
               <div>
                  <h3 className={`text-3xl font-black italic tracking-tight uppercase ${scenario[role].color}`}>
                    {role === 'red' ? 'Offensive Strategy' : 'Defensive Hardening'}
                  </h3>
                  <p className="text-slate-400 font-medium">Mission: {scenario[role].goal}</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="p-8 bg-slate-900/60 rounded-[2.5rem] border border-white/5 space-y-4">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 text-yellow-500" /> Tactical Action
                  </h4>
                  <p className="text-white text-lg font-medium leading-relaxed">{scenario[role].action}</p>
               </div>
               <div className="p-8 bg-slate-900/60 rounded-[2.5rem] border border-white/5 space-y-4">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle className="w-3 h-3 text-green-500" /> Security Pattern
                  </h4>
                  <p className="text-white text-lg font-medium leading-relaxed">{scenario[role].pattern}</p>
               </div>
            </div>

            <div className="p-10 bg-black/40 rounded-[2.5rem] border border-white/5">
               <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-6">Simulation Interface</h4>
               <div className="h-20 bg-slate-900 rounded-xl border border-slate-800 flex items-center px-8 text-slate-400 italic">
                  [SYSTEM] Simulation active. Role: {role.toUpperCase()}. Awaiting tactical input...
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
