
import React from 'react';
import { Shield, Zap, Terminal, Search, Lock, Cpu, Globe, Key } from 'lucide-react';
import { Badge } from '../types';

const MASTERED_TOOLS: Badge[] = [
  { id: '1', name: 'Nmap Mastery', icon: 'Terminal', dateEarned: '2023-10-12', description: 'Mastered network reconnaissance and service scanning.' },
  { id: '2', name: 'Firewall Breach', icon: 'Shield', dateEarned: '2023-11-05', description: 'Learned how to identify and bypass legacy firewall rules.' },
  { id: '3', name: 'SQL Injection', icon: 'Lock', dateEarned: '2023-12-01', description: 'Understood database vulnerabilities and secure coding.' },
];

const LOCKED_TOOLS = [
  { name: 'Reverse Engineering', icon: 'Cpu', levelRequired: 10 },
  { name: 'Cloud Security', icon: 'Globe', levelRequired: 15 },
  { name: 'Quantum Cryptography', icon: 'Key', levelRequired: 25 },
];

export const Toolbox: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-8 h-8" />;
      case 'Shield': return <Shield className="w-8 h-8" />;
      case 'Lock': return <Lock className="w-8 h-8" />;
      case 'Cpu': return <Cpu className="w-8 h-8" />;
      case 'Globe': return <Globe className="w-8 h-8" />;
      case 'Key': return <Key className="w-8 h-8" />;
      default: return <Zap className="w-8 h-8" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto w-full p-4 animate-in fade-in zoom-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase">MISSION.TOOLBOX</h2>
          <p className="text-cyan-500/60 uppercase tracking-[0.4em] text-xs font-mono mt-2">Hardware & Software Assets Mastered</p>
        </div>
        <div className="flex gap-4">
           <div className="text-right">
              <p className="text-slate-500 text-[10px] font-black uppercase">Mastery Level</p>
              <p className="text-2xl font-black text-white italic">Tier 2</p>
           </div>
           <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
              <Zap className="text-cyan-400" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MASTERED_TOOLS.map((tool) => (
          <div key={tool.id} className="cockpit-border p-8 rounded-[2rem] border-t-4 border-t-cyan-500 hover:scale-[1.03] transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              {getIcon(tool.icon)}
            </div>
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 border border-cyan-500/20 mb-6 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
              {getIcon(tool.icon)}
            </div>
            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight italic">{tool.name}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{tool.description}</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-800">
               <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">Mastered: {tool.dateEarned}</span>
               <div className="flex gap-1">
                 {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(34,211,238,0.5)]" />)}
               </div>
            </div>
          </div>
        ))}

        {LOCKED_TOOLS.map((tool) => (
          <div key={tool.name} className="cockpit-border p-8 rounded-[2rem] bg-slate-900/20 border-slate-800 grayscale opacity-40 relative group">
            <div className="absolute inset-0 flex items-center justify-center z-10">
               <div className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400">
                 Requires LVL {tool.levelRequired}
               </div>
            </div>
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 border border-slate-700 mb-6">
              {getIcon(tool.icon)}
            </div>
            <h3 className="text-2xl font-black text-slate-600 mb-2 uppercase tracking-tight italic">{tool.name}</h3>
            <p className="text-slate-700 text-sm leading-relaxed">Encrypted data module. Level up to decrypt this mission tool.</p>
          </div>
        ))}
      </div>
    </div>
  );
};
