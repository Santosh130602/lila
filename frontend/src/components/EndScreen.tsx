import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';
import type { Mark, LeaderboardRecord } from '../types';

interface EndScreenProps {
  localMark: Mark;
}

export function EndScreen({ localMark }: EndScreenProps) {
  const { endState, rematchState, sendRematchVote, leaveMatch, fetchLeaderboard, isCustomRoom, currentUserName } = useNakama();
  const [leaderboard, setLeaderboard] = useState<LeaderboardRecord[]>([]);
  const [lbLoading, setLbLoading] = useState(!isCustomRoom);

  useEffect(() => {
    if (!isCustomRoom) {
      fetchLeaderboard().then((r) => {
        setLeaderboard(r);
        setLbLoading(false);
      });
    }
  }, [fetchLeaderboard, isCustomRoom]);

  if (!endState) return null;

  const { winner_mark, reason } = endState;

  // Result Styles Configuration
  const isWin = winner_mark === localMark;
  const isDraw = winner_mark === 0;

  const config = {
    heading: isDraw ? 'DRAW' : isWin ? 'VICTORY' : 'DEFEAT',
    color: isDraw ? 'text-gray-400' : isWin ? 'text-accent' : 'text-red-500',
    bgColor: isDraw ? 'bg-gray-900/80' : isWin ? 'bg-accent/10' : 'bg-red-950/20',
    reasonText: {
      win: isWin ? 'Absolute Dominance' : 'Better Luck Next Time',
      draw: 'A Perfect Matchup',
      timeout: 'Time is a Harsh Mistress',
      opponent_disconnected: 'Opponent Fled the Field',
    }[reason] || 'Match Concluded'
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center px-6 backdrop-blur-md transition-colors duration-1000 ${config.bgColor}`}
    >
      <div className="w-full max-w-[400px] flex flex-col gap-10">
        
        {/* 1. IMPACTFUL RESULT HEADER */}
        <motion.div 
          initial={{ scale: 2, opacity: 0, filter: 'blur(10px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          className="flex flex-col items-center text-center"
        >
          <h2 className={`text-7xl font-black italic tracking-tighter ${config.color} drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
            {config.heading}
          </h2>
          <div className="flex items-center gap-3 mt-1">
            <div className="h-[1px] w-8 bg-current opacity-30" />
            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/60">
              {config.reasonText}
            </p>
            <div className="h-[1px] w-8 bg-current opacity-30" />
          </div>
        </motion.div>

        {/* 2. REMATCH CARD */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-6"
        >
          <div className="flex flex-col items-center gap-2">
            <AnimatePresence mode="wait">
              {rematchState.opponentVoted && !rematchState.localVoted && (
                <motion.span 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-xs font-black text-accent animate-pulse uppercase tracking-widest"
                >
                  Opponent wants a Round 2!
                </motion.span>
              )}
            </AnimatePresence>
            
            <div className="flex gap-3 w-full">
              <button
                disabled={rematchState.localVoted || rematchState.opponentLeft}
                onClick={sendRematchVote}
                className={`group relative flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all
                  ${rematchState.opponentLeft 
                    ? 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed' 
                    : 'bg-accent text-black hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-accent/20'}
                `}
              >
                {rematchState.opponentLeft ? 'Opponent Left' : rematchState.localVoted ? 'Ready Up' : 'Rematch'}
              </button>
              
              <button
                onClick={leaveMatch}
                className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs bg-white/10 border border-white/10 hover:bg-white/20 transition-all"
              >
                Quit
              </button>
            </div>
          </div>
        </motion.div>

        {/* 3. MINI RANKINGS OR MATCH NOTE */}
        {isCustomRoom ? (
          <p className="text-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
            Unranked Training Session
          </p>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">
              <span>Top Players</span>
              <span>Hall of Fame</span>
            </div>
            
            <div className="grid grid-cols-1 gap-1">
              {lbLoading ? (
                <div className="h-20 bg-white/5 animate-pulse rounded-xl" />
              ) : (
                leaderboard.slice(0, 3).map((r, i) => (
                  <div 
                    key={r.rank}
                    className={`flex items-center justify-between px-4 py-2 rounded-lg text-sm ${
                      r.username === currentUserName ? 'bg-accent/20 border border-accent/30' : 'bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-white/40">0{i + 1}</span>
                      <span className="font-bold tracking-tight">{r.username}</span>
                    </div>
                    <span className="font-mono font-bold text-xs">{r.score}W</span>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Background Subtle Elements */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
    </motion.div>
  );
}