
import React from 'react';

interface XPProgressProps {
  xp: number;
  level: number;
}

export const XPProgress: React.FC<XPProgressProps> = ({ xp, level }) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (xp / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="rgba(34, 211, 238, 0.1)"
          strokeWidth="8"
          fill="transparent"
        />
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-white leading-none">{xp}%</span>
        <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-semibold">LVL {level}</span>
      </div>
    </div>
  );
};
