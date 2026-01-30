
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Terminal, ShieldCheck, Zap, Lightbulb, AlertCircle, Cpu, Layers } from 'lucide-react';
import { UserState } from '../types';

interface SyntaxDojoProps {
  // Added user and onPsychUpdate props to match App.tsx requirements
  user: UserState;
  onSuccess: (xpReward: number, psychUpdates?: Partial<UserState['psych']>) => void;
  onPsychUpdate: (updates: Partial<UserState['psych']>) => void;
}

type Difficulty = 'Easy' | 'Medium' | 'Hard';

interface Mission {
  target: string;
  label: string;
  difficulty: Difficulty;
}

const MISSIONS = [
  // Easy
  { target: "ls -la", label: "List all files in current directory with details", difficulty: 'Easy' },
  { target: "whoami", label: "Identify the current logged-in user", difficulty: 'Easy' },
  { target: "pwd", label: "Print the current working directory", difficulty: 'Easy' },
  // Medium
  { target: "nmap -sV 10.10.10.5", label: "Scan IP 10.10.10.5 for services & versions", difficulty: 'Medium' },
  { target: "ssh admin@192.168.1.1", label: "Establish secure shell to administrative panel", difficulty: 'Medium' },
  { target: "grep 'failed' /var/log/auth.log", label: "Search for failed login attempts in logs", difficulty: 'Medium' },
  // Hard
  { target: "find / -perm -4000 2>/dev/null", label: "Find all SUID binaries on the system", difficulty: 'Hard' },
  { target: "cat /etc/shadow | grep 'root'", label: "Examine the root password hash", difficulty: 'Hard' },
  { target: "nc -lvnp 4444", label: "Setup a netcat listener on port 4444", difficulty: 'Hard' },
] satisfies Mission[];

const DIFFICULTY_CONFIG = {
  Easy: { color: 'text-green-400', border: 'border-green-500/30', bg: 'bg-green-500/10', baseXP: 10 },
  Medium: { color: 'text-cyan-400', border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', baseXP: 25 },
  Hard: { color: 'text-purple-400', border: 'border-purple-500/30', bg: 'bg-purple-500/10', baseXP: 50 },
};

// Destructured the new props in the component definition
export const SyntaxDojo: React.FC<SyntaxDojoProps> = ({ user, onSuccess, onPsychUpdate }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('Medium');
  const [currentMissionIdx, setCurrentMissionIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [showHintPulse, setShowHintPulse] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredMissions = useMemo(() => 
    MISSIONS.filter(m => m.difficulty === selectedDifficulty), 
    [selectedDifficulty]
  );

  const mission = filteredMissions[currentMissionIdx % filteredMissions.length];

  useEffect(() => {
    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
    return () => clearTimeout(focusTimer);
  }, [currentMissionIdx, selectedDifficulty]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUserInput(val);

    if (val === mission.target) {
      handleComplete();
    } else if (val.length > 0 && !mission.target.startsWith(val)) {
      triggerError();
    }
  };

  const triggerError = () => {
    setShake(true);
    setTimeout(() => setShake(false), 300);
  };

  const handleComplete = () => {
    setIsSuccess(true);
    const baseReward = DIFFICULTY_CONFIG[selectedDifficulty].baseXP;
    const xpReward = Math.max(2, baseReward - (hintLevel * 5));
    
    setTimeout(() => {
      onSuccess(xpReward);
      setUserInput("");
      setIsSuccess(false);
      setHintLevel(0);
      setCurrentMissionIdx((prev) => (prev + 1) % filteredMissions.length);
    }, 1500);
  };

  const provideHint = () => {
    setHintLevel(prev => prev + 1);
    setShowHintPulse(true);
    setTimeout(() => setShowHintPulse(false), 1000);
    
    const nextSpaceIdx = mission.target.indexOf(' ', userInput.length + 1);
    const hintLength = nextSpaceIdx === -1 ? mission.target.length : nextSpaceIdx;
    const partialHint = mission.target.substring(0, hintLength);
    
    if (userInput.length < partialHint.length) {
      setUserInput(partialHint);
    }
    
    inputRef.current?.focus();
  };

  const getGhostText = () => {
    if (mission.target.startsWith(userInput)) {
      return mission.target.substring(userInput.length);
    }
    return "";
  };

  return (
    <div className={`flex flex-col gap-6 w-full max-w-4xl mx-auto p-4 transition-transform duration-300 ${shake ? 'translate-x-2' : ''}`}>
      <div className="flex justify-center gap-4 mb-2">
        {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map((diff) => (
          <button
            key={diff}
            onClick={() => {
              setSelectedDifficulty(diff);
              setCurrentMissionIdx(0);
              setUserInput("");
            }}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 flex items-center gap-2 ${
              selectedDifficulty === diff 
                ? `${DIFFICULTY_CONFIG[diff].border} ${DIFFICULTY_CONFIG[diff].bg} ${DIFFICULTY_CONFIG[diff].color} scale-105 shadow-lg`
                : 'border-slate-800 bg-slate-900/50 text-slate-500 opacity-60 hover:opacity-100'
            }`}
          >
            <Layers className="w-3 h-3" />
            {diff}
          </button>
        ))}
      </div>

      <div className={`cockpit-border p-8 rounded-[2rem] glow-cyan flex items-center justify-between border-l-8 ${DIFFICULTY_CONFIG[selectedDifficulty].border.replace('border-', 'border-l-')}`}>
        <div className="flex-1">
          <h3 className={`${DIFFICULTY_CONFIG[selectedDifficulty].color} text-sm font-bold uppercase tracking-widest mb-1 flex items-center gap-2`}>
            <Zap className={`w-4 h-4 fill-current`} /> Active Mission: {selectedDifficulty}
          </h3>
          <p className="text-white text-2xl font-black tracking-tight italic uppercase">{mission.label}</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={provideHint}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
              showHintPulse ? 'bg-yellow-500 text-black scale-110 shadow-lg shadow-yellow-500/20' : 'bg-slate-800 text-yellow-500 border border-yellow-500/30 hover:bg-yellow-500/10'
            }`}
          >
            <Lightbulb className={`w-4 h-4 ${showHintPulse ? 'animate-bounce' : ''}`} />
            Hint
          </button>
        </div>
      </div>

      <div 
        className={`relative cockpit-border rounded-[2.5rem] overflow-hidden bg-black p-12 h-80 shadow-2xl transition-all duration-500 cursor-text ${
          isSuccess ? 'bg-green-950/40 border-green-400 scale-[1.02]' : 'border-cyan-500/30'
        }`}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] [background-size:100%_2px,3px_100%]" />
        
        <div className="mono text-2xl flex items-start gap-4 h-full relative z-10">
          <span className="text-green-500 font-bold mt-1">root@cyber:~$</span>
          <div className="flex flex-wrap relative w-full pt-1">
            <span className="text-green-400 whitespace-pre">{userInput}</span>
            <span className="text-slate-800 whitespace-pre">{getGhostText()}</span>
            <span className="w-3 h-8 bg-green-500 animate-pulse ml-1 inline-block align-middle" />
            <input
              ref={inputRef}
              type="text"
              autoFocus
              value={userInput}
              onChange={handleInputChange}
              className="absolute inset-0 opacity-0 cursor-default w-full"
              spellCheck={false}
              autoComplete="off"
            />
          </div>
        </div>

        {isSuccess && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 backdrop-blur-sm z-50">
            <div className="flex flex-col items-center gap-4 animate-in zoom-in duration-300">
               <ShieldCheck className="w-16 h-16 text-green-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
               <h2 className="text-6xl font-black text-green-400 tracking-tighter uppercase italic">Access Granted</h2>
            </div>
          </div>
        )}

        <div className="absolute bottom-8 left-10 flex gap-8 items-center">
          <div className="flex items-center gap-2 text-[10px] text-cyan-500/40 uppercase tracking-[4px] font-mono font-black">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            ENCRYPTED.SESSION
          </div>
          <div className="text-[10px] text-slate-600 uppercase tracking-[4px] font-mono flex items-center gap-2 font-black">
            <Cpu className="w-3 h-3" /> CORE_LOAD: 12%
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between px-4">
         <p className="text-slate-500 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
           <AlertCircle className="w-3 h-3 text-cyan-500" /> System: All strings must match target syntax exactly.
         </p>
         <div className="flex gap-2 items-center">
           <span className="text-[10px] text-slate-500 uppercase font-black mr-2">Mission Log</span>
           {filteredMissions.map((_, i) => (
             <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentMissionIdx ? 'w-10 bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : i < currentMissionIdx ? 'w-3 bg-green-500' : 'w-3 bg-slate-800'}`} />
           ))}
         </div>
      </div>
    </div>
  );
};
