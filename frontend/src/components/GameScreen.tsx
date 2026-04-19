import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';
import { useGameState } from '../hooks/useGameState';
import { EndScreen } from './EndScreen';
import type { Mark } from '../types';

const MARK_DISPLAY: Record<Mark, string> = { 0: '', 1: '✕', 2: '◯' };

export function GameScreen() {
  const { sendMove, leaveMatch, endState, currentUserName } = useNakama();
  const { localMark, isMyTurn, secondsLeft, board, gameMode, opponentName } = useGameState();
  const [moveSent, setMoveSent] = useState(false);

  useEffect(() => { setMoveSent(false); }, [board]);

  const handleCellClick = (p: number) => {
    if (!isMyTurn || moveSent || board[p] !== 0 || endState) return;
    sendMove(p);
    setMoveSent(true);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050506] text-white overflow-hidden font-display">
      
      {/* 1. CYBER DECORATIONS */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_2px,3px_100%]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50" />
      </div>

      <div className="relative z-10 w-full max-w-[450px] px-6">
        
        {/* 2. THE HOLOGRAPHIC HUD */}
        <div className="flex justify-between items-end mb-12 relative">
          <PlayerTag name={currentUserName} mark={localMark} active={isMyTurn} side="left" />
          
          <div className="absolute left-1/2 -translate-x-1/2 -top-4 flex flex-col items-center">
             <div className="text-[10px] font-black tracking-[0.4em] text-white/20 mb-1">STABILITY</div>
             <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-3 h-1 ${isMyTurn ? 'bg-accent' : 'bg-white/10'}`} />
                ))}
             </div>
          </div>

          <div className="flex flex-col items-center px-4">
             <span className={`text-4xl font-black italic tabular-nums leading-none ${secondsLeft < 5 ? 'text-red-500 animate-pulse' : 'text-white/80'}`}>
                {String(secondsLeft).padStart(2, '0')}
             </span>
             <span className="text-[8px] font-bold tracking-widest text-white/20 uppercase mt-1">Sync Time</span>
          </div>

          <PlayerTag name={opponentName || 'SEARCHING...'} mark={localMark === 1 ? 2 : 1} active={!isMyTurn} side="right" />
        </div>

        {/* 3. THE BATTLE CORE (3D Perspective) */}
        <motion.div 
          style={{ perspective: "1000px" }}
          className="relative"
        >
          <motion.div 
            initial={{ rotateX: 15, rotateY: -10, opacity: 0 }}
            animate={{ rotateX: 0, rotateY: 0, opacity: 1 }}
            className="grid grid-cols-3 gap-4 p-4 bg-white/[0.02] border border-white/10 rounded-3xl backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            {board.map((cell, i) => (
              <Cell 
                key={i} 
                value={cell} 
                onClick={() => handleCellClick(i)} 
                disabled={!isMyTurn || moveSent || !!endState}
                isMyTurn={isMyTurn}
              />
            ))}
          </motion.div>
          
          {/* Decorative Corner Brackets */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-accent/40 rounded-tl-xl" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-xl" />
        </motion.div>

        {/* 4. SYSTEM STATUS */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-center gap-8">
            <StatusIndicator label="MODE" value={gameMode.toUpperCase()} />
            <StatusIndicator label="LATENCY" value="24MS" color="text-green-500" />
            <StatusIndicator label="VERSION" value="v2.0.4" />
          </div>
          <button
            onClick={leaveMatch}
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-red-500 transition-all"
          >
            <span className="w-4 h-[1px] bg-current transition-all group-hover:w-8" /> 
            Abort Mission
          </button>
        </div>
      </div>

      <AnimatePresence>
        {endState && <EndScreen localMark={localMark} />}
      </AnimatePresence>
    </div>
  );
}

function PlayerTag({ name, mark, active, side }: any) {
  return (
    <div className={`flex flex-col ${side === 'right' ? 'items-end' : 'items-start'}`}>
      <motion.div 
        animate={{ scale: active ? 1.05 : 0.95, opacity: active ? 1 : 0.3 }}
        className={`relative px-4 py-2 rounded-lg border-2 ${active ? 'border-accent bg-accent/5 shadow-[0_0_15px_rgba(var(--accent-rgb),0.2)]' : 'border-white/10 bg-white/5'}`}
      >
        <span className="text-sm font-black italic uppercase tracking-tight">{name}</span>
        <div className={`absolute -top-3 ${side === 'left' ? 'left-0' : 'right-0'} text-lg font-black ${active ? 'text-accent' : 'text-white/20'}`}>
          {MARK_DISPLAY[mark as Mark]}
        </div>
      </motion.div>
    </div>
  );
}

function Cell({ value, onClick, disabled, isMyTurn }: any) {
  return (
    <motion.button
      whileHover={!disabled && value === 0 ? { scale: 1.02, y: -4, backgroundColor: "rgba(255,255,255,0.05)" } : {}}
      whileTap={!disabled ? { scale: 0.9 } : {}}
      onClick={onClick}
      disabled={disabled || value !== 0}
      className={`relative aspect-square flex items-center justify-center rounded-2xl text-5xl font-black transition-all border-2
        ${value === 0 ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-white/10 border-white/20 shadow-2xl'}
        ${value === 1 ? 'text-accent border-accent/40 shadow-[0_0_20px_rgba(var(--accent-rgb),0.2)]' : 'text-white'}
        ${!disabled && isMyTurn && value === 0 ? 'hover:border-accent/50 cursor-pointer' : 'cursor-default'}
      `}
    >
      {value !== 0 && (
        <motion.span
          initial={{ scale: 0, rotate: -90, filter: 'blur(10px)' }}
          animate={{ scale: 1, rotate: 0, filter: 'blur(0px)' }}
          className="relative z-10"
        >
          {MARK_DISPLAY[value as Mark]}
        </motion.span>
      )}
      {/* Internal Cell Grid Decoration */}
      <div className="absolute inset-2 border border-white/[0.02] rounded-xl pointer-events-none" />
    </motion.button>
  );
}

function StatusIndicator({ label, value, color = "text-white/40" }: any) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[8px] font-bold text-white/20 tracking-tighter">{label}</span>
      <span className={`text-[10px] font-black tracking-widest ${color}`}>{value}</span>
    </div>
  );
}