
import React, { useMemo } from 'react';
import { Trophy, Medal, Star, ArrowUp, Zap, Radio, Wifi, LayoutGrid } from 'lucide-react';
import { LeaderboardEntry, UserState } from '../types';

interface LeaderboardProps {
  user: UserState;
}

const BASE_LEADERBOARD_DATA: LeaderboardEntry[] = [
  { name: "0xGhost", points: 12450, level: 42, avatar: "👻", status: 'online' },
  { name: "NeoMatrix", points: 10200, level: 38, avatar: "🕶️", status: 'online' },
  { name: "Santosh", points: 8900, level: 32, avatar: "🚀", status: 'online' },
  { name: "ByteCommander", points: 8750, level: 31, avatar: "👾", status: 'offline' },
  { name: "NullPointer", points: 7200, level: 28, avatar: "💻", status: 'online' },
  { name: "FirewallEx", points: 6800, level: 25, avatar: "🔥", status: 'offline' },
  { name: "Z3roDay", points: 5900, level: 22, avatar: "🛡️", status: 'online' },
];

export const Leaderboard: React.FC<LeaderboardProps> = ({ user }) => {
  // Synchronize the current user's data from the app state into the leaderboard list
  const data = useMemo(() => {
    return BASE_LEADERBOARD_DATA.map(entry => {
      if (entry.name === user.name) {
        return {
          ...entry,
          points: user.totalPoints,
          level: user.level
        };
      }
      return entry;
    }).sort((a, b) => b.points - a.points);
  }, [user]);

  const currentUserRank = data.findIndex(e => e.name === user.name) + 1;

  return (
    <div className="max-w-5xl mx-auto w-full animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Tactical Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 border-b border-cyan-500/20 pb-8">
        <div className="relative">
          <div className="absolute -left-4 top-0 w-1 h-full bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white mb-2 uppercase">Global.Rankings</h2>
          <div className="flex items-center gap-4">
            <p className="text-cyan-500/60 uppercase tracking-[0.4em] text-[10px] font-mono">The Elite Operatives of Cyber Academy</p>
            <div className="flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
               <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[9px] font-black text-green-500 font-mono">LIVE_STREAM_ACTIVE</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-10">
          <div className="text-right">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Network Stability</p>
            <div className="flex items-center justify-end gap-2 text-cyan-400">
              <span className="text-xs font-mono font-bold">99.2%</span>
              <Wifi className="w-4 h-4" />
            </div>
          </div>
          <div className="text-right">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Grid Sync</p>
            <div className="flex items-center justify-end gap-2 text-purple-400">
              <span className="text-xs font-mono font-bold">12ms</span>
              <Radio className="w-4 h-4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <div className="cockpit-border rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative group">
        {/* Scanning Line Animation */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/40 shadow-[0_0_20px_rgba(34,211,238,1)] z-10 animate-[scan_4s_linear_infinite] pointer-events-none" />
        
        {/* Table Header */}
        <div className="grid grid-cols-12 p-8 border-b border-cyan-500/10 bg-slate-900/80 text-[10px] font-black uppercase tracking-[0.4em] text-cyan-400">
          <div className="col-span-1 text-center">Rnk</div>
          <div className="col-span-6 ml-4">Operative.Identity</div>
          <div className="col-span-2 text-center">Neural.Lvl</div>
          <div className="col-span-3 text-right">Accumulated.XP</div>
        </div>

        {/* Entries */}
        <div className="divide-y divide-cyan-500/5 relative">
          {data.map((entry, idx) => {
            const isSelf = entry.name === user.name;
            const rank = idx + 1;
            
            return (
              <div 
                key={entry.name}
                style={{ animationDelay: `${idx * 100}ms` }}
                className={`grid grid-cols-12 items-center p-8 transition-all duration-500 group animate-in slide-in-from-left-4 ${
                  isSelf 
                    ? 'bg-gradient-to-r from-cyan-500/15 via-cyan-500/5 to-transparent border-l-4 border-l-cyan-500 shadow-[inset_10px_0_30px_rgba(34,211,238,0.1)]' 
                    : 'hover:bg-slate-800/40'
                }`}
              >
                <div className="col-span-1 flex justify-center">
                  {rank === 1 ? <Trophy className="text-yellow-400 w-8 h-8 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" /> : 
                   rank === 2 ? <Medal className="text-slate-300 w-8 h-8 opacity-80" /> :
                   rank === 3 ? <Medal className="text-orange-400 w-8 h-8 opacity-80" /> :
                   <span className="text-slate-600 font-mono text-xl font-black">{rank.toString().padStart(2, '0')}</span>}
                </div>
                
                <div className="col-span-6 flex items-center gap-6 ml-6">
                  <div className="relative group-hover:scale-110 transition-transform duration-500">
                    <div className={`w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-3xl border border-slate-700 shadow-xl overflow-hidden relative ${isSelf ? 'border-cyan-500/50' : ''}`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
                      {entry.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-950 shadow-lg ${
                      entry.status === 'online' ? 'bg-green-500 shadow-green-500/20 animate-pulse' : 'bg-slate-700'
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h4 className={`font-black text-xl tracking-tighter uppercase italic ${isSelf ? 'text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.3)]' : 'text-slate-100'}`}>
                        {entry.name}
                      </h4>
                      {isSelf && (
                        <span className="bg-cyan-500/20 text-cyan-400 text-[8px] px-2 py-0.5 rounded font-black border border-cyan-400/30 uppercase tracking-widest">Player.01</span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-1 flex items-center gap-2">
                       <Zap className="w-3 h-3 text-yellow-500" /> ACTIVE_UPLINK_STABLE
                    </p>
                  </div>
                </div>

                <div className="col-span-2 text-center">
                  <div className={`inline-flex items-center gap-2 bg-slate-900/60 px-4 py-2 rounded-xl border border-slate-800 transition-all duration-300 ${isSelf ? 'border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]' : ''}`}>
                     <Star className={`w-3.5 h-3.5 ${isSelf ? 'text-yellow-400 animate-pulse' : 'text-slate-500'}`} />
                     <span className={`text-sm font-black italic ${isSelf ? 'text-white' : 'text-slate-400'}`}>{entry.level}</span>
                  </div>
                </div>

                <div className="col-span-3 text-right flex flex-col items-end">
                   <span className="text-2xl font-black text-white font-mono tracking-tighter">{entry.points.toLocaleString()}</span>
                   <div className="w-32 h-1 bg-slate-800 rounded-full mt-2 overflow-hidden border border-slate-700/50">
                      <div 
                        className={`h-full transition-all duration-1000 ${isSelf ? 'bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-slate-600'}`} 
                        style={{ width: isSelf ? `${user.xp}%` : '45%' }} 
                      />
                   </div>
                   <div className="flex items-center gap-1 text-[9px] font-black text-green-500 mt-2 uppercase tracking-widest">
                      <ArrowUp className="w-3 h-3" />
                      <span>{isSelf ? '+250_CYCLE' : '+150_SESSION'}</span>
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Your Rank Summary Footer */}
      <div className="mt-10 p-10 bg-slate-900/40 border border-cyan-500/10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="flex items-center gap-8 relative z-10">
           <div className="w-20 h-20 bg-cyan-500 text-slate-950 rounded-[1.5rem] flex flex-col items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)] transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
              <span className="text-[10px] font-black uppercase leading-none mb-1">Grid</span>
              <span className="text-4xl font-black italic">#{currentUserRank}</span>
           </div>
           <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">Tactical Report: Santosh</h3>
              <p className="text-cyan-400/70 text-sm mt-1 max-w-sm">Neural signals indicate high performance. Only <span className="text-white font-black underline decoration-purple-500">850 XP</span> until Grid Level Alpha.</p>
           </div>
        </div>
        
        <div className="flex items-center gap-4 relative z-10">
           <div className="flex flex-col items-end mr-4">
              <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Efficiency</span>
              <span className="text-xl font-black text-cyan-400 italic">94.8%</span>
           </div>
           <button className="px-10 py-4 bg-cyan-500 text-slate-950 font-black rounded-xl hover:bg-cyan-400 transition-all shadow-[0_10px_30px_rgba(34,211,238,0.2)] active:scale-95 border-b-4 border-cyan-700 active:border-0 translate-y-0 active:translate-y-1 uppercase tracking-widest text-xs flex items-center gap-3">
             <LayoutGrid className="w-4 h-4" /> Share.Uplink
           </button>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0.2; }
          50% { opacity: 0.8; }
          100% { transform: translateY(600px); opacity: 0.2; }
        }
      `}</style>
    </div>
  );
};
