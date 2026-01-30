
import React, { useState, useEffect } from 'react';
import { FileText, Search, Info } from 'lucide-react';
import { BreachStory, UserState } from '../types';

const STORY: BreachStory = {
  id: 'wannacry',
  title: 'CASE FILE: WANNACRY',
  content: "In 2017, a worldwide cyberattack occurred. It was a massive **Ransomware** infection that targeted computers running Microsoft Windows by encrypting data and demanding payment in Bitcoin. It spread via the **EternalBlue** exploit. Organizations like the NHS were paralyzed.",
  choices: [
    // Added pathAlignment to satisfy StoryChoice interface
    { text: "🛡️ Patch the Server", outcome: "Smart move! You closed the vulnerability before it could spread.", isCorrect: true, pathAlignment: 'soc_analyst' },
    // Added pathAlignment to satisfy StoryChoice interface
    { text: "🔌 Unplug the Network", outcome: "Effective, but business operations have halted globally. Not the best fix.", isCorrect: false, pathAlignment: 'undecided' }
  ],
  keywords: {
    "Ransomware": "Malicious software designed to block access to a computer system until a sum of money is paid.",
    "EternalBlue": "An exploit developed by the NSA that targets a vulnerability in Microsoft's implementation of the SMB protocol."
  }
};

// Updated DailyBreach to accept user prop and match the expected onReward signature from App.tsx
export const DailyBreach: React.FC<{ 
  onReward: (xp: number, psychUpdates?: Partial<UserState['psych']>) => void;
  user: UserState;
}> = ({ onReward, user }) => {
  const [revealedChars, setRevealedChars] = useState(0);
  const [showOutcome, setShowOutcome] = useState<string | null>(null);
  const [hoveredWord, setHoveredWord] = useState<{ word: string, def: string } | null>(null);

  useEffect(() => {
    if (revealedChars < STORY.content.length) {
      const timer = setTimeout(() => setRevealedChars(prev => prev + 1), 12);
      return () => clearTimeout(timer);
    }
  }, [revealedChars]);

  const renderContent = () => {
    const text = STORY.content.substring(0, revealedChars);
    const parts = text.split(/(\*\*.*?\*\*)/);

    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const word = part.replace(/\*\*/g, '');
        const def = STORY.keywords[word];
        return (
          <span 
            key={i} 
            className="relative inline-block cursor-help border-b-4 border-yellow-500 text-yellow-500 font-black italic group mx-1"
            onMouseEnter={() => setHoveredWord({ word, def })}
            onMouseLeave={() => setHoveredWord(null)}
          >
            {word}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto w-full p-4 flex flex-col items-center">
      <div className="relative bg-[#0f172a]/90 border-2 border-slate-700/50 rounded-[2rem] p-16 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl transform -rotate-1 hover:rotate-0 transition-transform duration-700">
        <div className="absolute top-6 right-8 bg-red-600 text-white px-4 py-1 text-[10px] font-black uppercase tracking-[0.4em] rounded-full shadow-lg">
          Top Secret
        </div>
        
        <h2 className="text-slate-500 font-black uppercase tracking-[0.3em] mb-10 border-b border-slate-700/50 pb-4 flex items-center gap-3">
          <FileText className="w-5 h-5" /> {STORY.title}
        </h2>

        <div className="text-2xl text-slate-100 leading-relaxed font-serif min-h-[250px]">
          {renderContent()}
          {revealedChars < STORY.content.length && (
            <span className="inline-block w-2.5 h-7 bg-cyan-400 animate-pulse ml-1" />
          )}
        </div>

        {hoveredWord && (
          <div className="absolute top-0 left-0 -translate-y-[110%] mb-4 bg-slate-900 border-2 border-yellow-500/50 p-6 rounded-2xl shadow-3xl z-50 max-w-xs animate-in fade-in slide-in-from-bottom-4 backdrop-blur-2xl">
            <p className="text-yellow-400 font-black text-sm mb-2 uppercase tracking-widest">{hoveredWord.word}</p>
            <p className="text-white text-xs leading-relaxed font-medium">{hoveredWord.def}</p>
          </div>
        )}

        {revealedChars >= STORY.content.length && !showOutcome && (
          <div className="mt-16 flex flex-col md:flex-row gap-6 justify-center">
            {STORY.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setShowOutcome(choice.outcome);
                  if (choice.isCorrect) onReward(40);
                }}
                className="bg-slate-800 hover:bg-slate-700 border-b-4 border-slate-950 active:border-b-0 active:translate-y-1 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 shadow-2xl group"
              >
                {choice.text}
              </button>
            ))}
          </div>
        )}

        {showOutcome && (
          <div className="mt-16 p-8 bg-cyan-500/10 rounded-3xl border-2 border-cyan-500/30 text-center animate-in zoom-in-95">
            <p className="text-cyan-400 text-xl font-black italic mb-6 tracking-tight">{showOutcome}</p>
            <button 
              onClick={() => {
                setShowOutcome(null);
                setRevealedChars(0);
              }}
              className="text-slate-500 font-black uppercase tracking-widest text-[10px] hover:text-white transition-colors"
            >
              Relaunch Decryption Sequence
            </button>
          </div>
        )}
      </div>

      <div className="mt-12 flex gap-8 opacity-20">
         <div className="w-14 h-14 rounded-full border-2 border-slate-700 flex items-center justify-center"><Search className="text-slate-500" /></div>
         <div className="w-14 h-14 rounded-full border-2 border-slate-700 flex items-center justify-center"><Info className="text-slate-500" /></div>
      </div>
    </div>
  );
};
