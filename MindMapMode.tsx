
import React from 'react';
import { Map, Zap, Link as LinkIcon, Activity } from 'lucide-react';

export const MindMapMode: React.FC = () => {
  const nodes = [
    { id: 1, label: 'SMB Protocol', x: 100, y: 100, color: 'stroke-cyan-500' },
    { id: 2, label: 'EternalBlue Exploit', x: 300, y: 150, color: 'stroke-purple-500' },
    { id: 3, label: 'DoublePulsar Backdoor', x: 500, y: 100, color: 'stroke-red-500' },
    { id: 4, label: 'WannaCry Ransomware', x: 700, y: 150, color: 'stroke-yellow-500' },
    { id: 5, label: 'Kill Switch Domain', x: 500, y: 300, color: 'stroke-green-500' }
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 4 },
    { from: 4, to: 5 }
  ];

  return (
    <div className="max-w-6xl mx-auto w-full space-y-10 animate-in fade-in zoom-in">
      <div className="flex justify-between items-end border-b border-cyan-500/10 pb-8">
        <div>
           <h2 className="text-5xl font-black italic tracking-tighter text-white uppercase">Visual.Mind.Map</h2>
           <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] mt-2 font-mono">Dynamic Attack-Path Visualization</p>
        </div>
        <div className="flex gap-4">
           <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2 text-[10px] font-black uppercase text-cyan-400">
              <Activity className="w-3 h-3" /> Live Pattern Detection
           </div>
        </div>
      </div>

      <div className="cockpit-border rounded-[3rem] bg-slate-950/40 p-12 overflow-hidden relative min-h-[500px]">
        <svg className="w-full h-full" viewBox="0 0 800 400">
           {/* Connections */}
           {connections.map((conn, i) => {
             const from = nodes.find(n => n.id === conn.from)!;
             const to = nodes.find(n => n.id === conn.to)!;
             return (
               <line 
                 key={i} 
                 x1={from.x} y1={from.y} x2={to.x} y2={to.y} 
                 stroke="rgba(34, 211, 238, 0.1)" 
                 strokeWidth="2"
                 strokeDasharray="5,5"
                 className="animate-[dash_20s_linear_infinite]"
               />
             );
           })}

           {/* Nodes */}
           {nodes.map((node) => (
             <g key={node.id} className="group cursor-pointer">
               <circle 
                 cx={node.x} cy={node.y} r="25" 
                 className={`${node.color} fill-slate-900 stroke-2 group-hover:r-30 transition-all duration-300`} 
               />
               <text 
                 x={node.x} y={node.y + 45} 
                 className="fill-white text-[10px] font-black uppercase tracking-widest" 
                 textAnchor="middle"
               >
                 {node.label}
               </text>
               <circle 
                 cx={node.x} cy={node.y} r="4" 
                 className={`${node.color.replace('stroke', 'fill')} animate-ping opacity-30`} 
               />
             </g>
           ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="cockpit-border p-8 rounded-[2rem] space-y-4">
            <h4 className="text-cyan-400 text-xs font-black uppercase tracking-widest flex items-center gap-2"><Zap className="w-4 h-4" /> Dependency Logic</h4>
            <p className="text-slate-400 text-xs leading-relaxed">WannaCry relies on the DoublePulsar backdoor to maintain persistence on infected systems. Without the backdoor, the payload fails to execute properly.</p>
         </div>
         <div className="cockpit-border p-8 rounded-[2rem] space-y-4">
            <h4 className="text-purple-400 text-xs font-black uppercase tracking-widest flex items-center gap-2"><LinkIcon className="w-4 h-4" /> Attack Vector</h4>
            <p className="text-slate-400 text-xs leading-relaxed">The EternalBlue exploit targets the SMBv1 protocol. Disabling SMBv1 or patching the OS effectively breaks this entire mind-map path.</p>
         </div>
         <div className="cockpit-border p-8 rounded-[2rem] space-y-4 bg-cyan-500/5">
            <h4 className="text-white text-xs font-black uppercase tracking-widest">Active Analysis</h4>
            <p className="text-slate-500 text-[10px] italic">"The kill-switch domain discovered by Marcus Hutchins was the eventual undoing of this global campaign."</p>
         </div>
      </div>

      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
      `}</style>
    </div>
  );
};
