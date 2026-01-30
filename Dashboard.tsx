
import React from 'react';
import { 
  Terminal, Trophy, Brain, ShieldCheck, Zap, 
  Map, Activity, Eye, Sword, Repeat, BookOpen 
} from 'lucide-react';
import { UserState, AppSection } from '../types';
import { XPProgress } from './XPProgress';

interface DashboardProps {
  user: UserState;
  onSectionChange: (section: AppSection) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onSectionChange }) => {
  const modules = [
    { id: 'mentor', icon: Brain, title: 'Mentor Mode', desc: 'Dynamic AI coaching that adjusts to your mindset.', color: 'text-purple-400', border: 'border-purple-500/30' },
    { id: 'scenario', icon: Terminal, title: 'Scenario Labs', desc: 'Live simulated networks with dynamic targets.', color: 'text-cyan-400', border: 'border-cyan-500/30' },
    { id: 'simulation', icon: Sword, title: 'Hacker Sim', desc: 'Play both Attacker and Defender roles.', color: 'text-red-400', border: 'border-red-500/30' },
    { id: 'mindmap', icon: Map, title: 'Mind Maps', desc: 'Visual concepts and attack path patterns.', color: 'text-green-400', border: 'border-green-500/30' },
    { id: 'breach', icon: Eye, title: 'Daily Breach', desc: 'Story-based forensic investigation cases.', color: 'text-yellow-400', border: 'border-yellow-500/30' },
    { id: 'leaderboard', icon: Trophy, title: 'Global Grid', desc: 'See where you rank in the collective.', color: 'text-blue-400', border: 'border-blue-500/30' },
    { id: 'dojo', icon: Activity, title: 'Syntax Dojo', desc: 'Master the commands that power the net.', color: 'text-orange-400', border: 'border-orange-500/30' }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <header className="relative flex flex-col lg:flex-row justify-between items-center gap-12 border-b border-cyan-500/10 pb-16">
        <div className="space-y-6 flex-1">
          <div className="flex items-center gap-4">
             <div className="px-4 py-1.5 bg-cyan-500/10 rounded-full border border-cyan-500/20 text-[10px] font-black text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" /> Uplink: Stable
             </div>
             <div className="px-4 py-1.5 bg-purple-500/10 rounded-full border border-purple-500/20 text-[10px] font-black text-purple-400 uppercase tracking-widest">
                Mindset: {user.mindset.toUpperCase()}
             </div>
          </div>
          <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white">
            WELCOME, {user.name.toUpperCase()}
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
            Targeting path: <span className="text-white font-black underline decoration-cyan-500">{user.careerPath === 'undecided' ? 'GENERALIST' : user.careerPath.replace('_', ' ').toUpperCase()}</span>. 
            The grid is ready for your next deployment.
          </p>
        </div>
        <div className="relative group shrink-0">
          <div className="absolute inset-0 bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
          <XPProgress xp={user.xp} level={user.level} />
        </div>
      </header>

      {/* Career Path Tracking */}
      <div className="cockpit-border p-10 rounded-[3rem] bg-gradient-to-r from-slate-900/80 to-slate-900/40 border-l-4 border-l-cyan-500 relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-12 opacity-5">
            <Map className="w-64 h-64" />
         </div>
         <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2">
               <h3 className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.5em]">Adaptive Learning Path</h3>
               <p className="text-2xl font-black italic text-white uppercase tracking-tight">Active Milestone: Information Gathering V1</p>
            </div>
            <div className="flex gap-4">
               <button onClick={() => onSectionChange('mindmap')} className="px-8 py-3 bg-slate-800 rounded-2xl border border-slate-700 text-[10px] font-black uppercase tracking-widest hover:border-cyan-500 transition-all">View Roadmap</button>
               <button onClick={() => onSectionChange('mentor')} className="px-8 py-3 bg-cyan-500 text-slate-950 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-cyan-500/20">Ask Mentor</button>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
        {modules.map((mod) => (
          <div 
            key={mod.id}
            onClick={() => onSectionChange(mod.id as AppSection)}
            className={`cockpit-border p-10 rounded-[3rem] group cursor-pointer hover:bg-white/5 transition-all duration-500 relative overflow-hidden border-t-2 ${mod.border}`}
          >
            <div className={`w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center ${mod.color} mb-8 border border-white/5 group-hover:scale-110 transition-transform`}>
              <mod.icon className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-black italic tracking-tighter text-white mb-3 uppercase group-hover:text-cyan-400 transition-colors">{mod.title}</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{mod.desc}</p>
            <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase tracking-widest">
              <Activity className="w-3 h-3" /> System Ready
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
