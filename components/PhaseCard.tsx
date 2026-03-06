import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, Clock, Flame } from 'lucide-react';
import { Phase } from '../types';
import { cn } from '../lib/utils';
import { BeakerIcon } from './BeakerIcon';

interface PhaseCardProps {
  phase: Phase;
  subjectIcon: string;
  isLocked: boolean;
  onSelect: (phaseId: string) => void;
  completedCount: number;
  totalCount: number;
  unlockTime?: number; // Timestamp when it unlocks
}

export const PhaseCard: React.FC<PhaseCardProps> = ({ phase, isLocked, onSelect, completedCount, totalCount, unlockTime }) => {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const isHard = phase.type === 'hard';
  
  // Determine color based on subject or status
  const liquidColor = isLocked ? "#52525b" : (isHard ? "#ef4444" : "#10b981"); // zinc-600 vs red-500 (hard) vs emerald-500

  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    if (isLocked && unlockTime && unlockTime > Date.now()) {
      const interval = setInterval(() => {
        const now = Date.now();
        const diff = unlockTime - now;
        
        if (diff <= 0) {
          setTimeLeft("");
          clearInterval(interval);
          // Ideally trigger a refresh here, but for now just stop showing time
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isLocked, unlockTime]);

  return (
    <motion.button
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      onClick={() => !isLocked && onSelect(phase.id)}
      className={cn(
        "relative w-full text-left p-6 rounded-2xl border transition-all duration-300 overflow-hidden group flex items-center gap-6",
        isLocked 
          ? "bg-zinc-900/50 border-zinc-800 opacity-70 cursor-not-allowed" 
          : isHard 
            ? "bg-zinc-900 border-red-900/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/10 cursor-pointer"
            : "bg-zinc-900 border-zinc-700 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10 cursor-pointer"
      )}
    >
      {/* Visual Indicator (Beaker) */}
      <div className="shrink-0 relative">
        <BeakerIcon progress={progress} color={liquidColor} size={80} />
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
            <Lock className="text-zinc-400 drop-shadow-md" size={24} />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={cn(
            "text-xs font-mono uppercase tracking-wider flex items-center gap-1",
            isLocked ? "text-zinc-600" : (isHard ? "text-red-500/80" : "text-emerald-500/80")
          )}>
            {isHard && <Flame size={12} />}
            {phase.title.split(':')[0]}
          </span>
          {!isLocked && progress === 100 && (
             <CheckCircle2 className={cn("w-4 h-4", isHard ? "text-red-500" : "text-emerald-500")} />
          )}
        </div>
        
        <h3 className={cn(
          "text-lg font-bold mb-1 truncate",
          isLocked ? "text-zinc-500" : (isHard ? "text-white group-hover:text-red-400 transition-colors" : "text-white group-hover:text-emerald-400 transition-colors")
        )}>
          {phase.title.split(':')[1] || phase.title}
        </h3>
        
        <p className="text-sm text-zinc-400 line-clamp-2 mb-3">
          {phase.description}
        </p>

        {isLocked && timeLeft && (
          <div className="flex items-center gap-2 text-yellow-500/80 text-xs font-mono bg-yellow-500/10 px-2 py-1 rounded-md w-fit">
            <Clock size={12} />
            <span>Libera em: {timeLeft}</span>
          </div>
        )}

        {!isLocked && (
          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                className={cn("h-full", isHard ? "bg-red-500" : "bg-emerald-500")}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-mono text-zinc-500">
              {completedCount}/{totalCount}
            </span>
          </div>
        )}
      </div>
    </motion.button>
  );
};
