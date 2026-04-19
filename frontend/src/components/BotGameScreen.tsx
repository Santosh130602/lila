import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';

// ── Constants ──────────────────────────────────────────────────────────────
const MarkEmpty = 0;
const MarkX = 1;
const MarkO = 2;
const MARK_DISPLAY: Record<number, string> = { 0: '', 1: '✕', 2: '◯' };

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

// ── Shared UI Components ─────────────────────────────────────────────────────

function PlayerTag({ name, mark, active, side }: any) {
  return (
    <div className={`flex flex-col ${side === 'right' ? 'items-end' : 'items-start'}`}>
      <motion.div 
        animate={{ scale: active ? 1.05 : 0.95, opacity: active ? 1 : 0.3 }}
        className={`relative px-4 py-2 rounded-lg border-2 ${active ? 'border-accent bg-accent/5 shadow-[0_0_15px_rgba(var(--accent-rgb),0.2)]' : 'border-white/10 bg-white/5'}`}
      >
        <span className="text-sm font-black italic uppercase tracking-tight">{name}</span>
        <div className={`absolute -top-3 ${side === 'left' ? 'left-0' : 'right-0'} text-lg font-black ${active ? 'text-accent' : 'text-white/20'}`}>
          {MARK_DISPLAY[mark]}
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
      disabled={disabled}
      className={`relative aspect-square flex items-center justify-center rounded-2xl text-5xl font-black transition-all border-2
        ${value === 0 ? 'bg-white/5 border-white/5 shadow-inner' : 'bg-white/10 border-white/20 shadow-2xl'}
        ${value === 1 ? 'text-accent border-accent/40 shadow-[0_0_20px_rgba(var(--accent-rgb),0.2)]' : 'text-white'}
        ${!disabled && isMyTurn && value === 0 ? 'hover:border-accent/50 cursor-pointer' : 'cursor-default'}
      `}
    >
      <AnimatePresence>
        {value !== 0 && (
          <motion.span
            initial={{ scale: 0, rotate: -90, filter: 'blur(10px)' }}
            animate={{ scale: 1, rotate: 0, filter: 'blur(0px)' }}
            className="relative z-10"
          >
            {MARK_DISPLAY[value]}
          </motion.span>
        )}
      </AnimatePresence>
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

// ── End Overlay (Consistent with EndScreen) ──────────────────────────────────
// function BotEndOverlay({ result, scores, onRematch, onExit }: any) {
//   const isWin  = result === 'win';
//   const isDraw = result === 'draw';

//   const config = {
//     heading: isDraw ? 'DRAW' : isWin ? 'VICTORY' : 'DEFEAT',
//     color: isDraw ? 'text-gray-400' : isWin ? 'text-accent' : 'text-red-500',
//     bgColor: isDraw ? 'bg-gray-900/80' : isWin ? 'bg-accent/10' : 'bg-red-950/20',
//     reasonText: isDraw ? 'Strategic Stalemate' : isWin ? 'Ghost Protocol Cleared' : 'Neural Override Active',
//   };

//   return (
//     <motion.div 
//       initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//       className={`absolute inset-0 z-50 flex flex-col items-center justify-center px-6 backdrop-blur-md ${config.bgColor}`}
//     >
//       <div className="w-full max-w-[400px] flex flex-col gap-10">
//         <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
//           <h2 className={`text-7xl font-black italic tracking-tighter ${config.color}`}>{config.heading}</h2>
//           <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/60 mt-2">{config.reasonText}</p>
//         </motion.div>

//         <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-4">
//           <div className="flex gap-3 w-full">
//             <button onClick={onRematch} className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs bg-accent text-black">Rematch</button>
//             <button onClick={onExit} className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs bg-white/10 border border-white/10">Quit</button>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

function BotEndOverlay({ result, scores, onRematch, onExit }: any) {
  const isWin  = result === 'win';
  const isDraw = result === 'draw';

  const config = {
    heading: isDraw ? 'DRAW' : isWin ? 'VICTORY' : 'DEFEAT',
    color: isDraw ? 'text-gray-400' : isWin ? 'text-accent' : 'text-red-500',
    bgColor: isDraw ? 'bg-gray-900/80' : isWin ? 'bg-accent/10' : 'bg-red-950/20',
    reasonText: isDraw ? 'Strategic Stalemate' : isWin ? 'Ghost Protocol Cleared' : 'Neural Override Active',
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center px-6 backdrop-blur-md ${config.bgColor}`}
    >
      <div className="w-full max-w-[400px] flex flex-col gap-10">
        {/* ADD THIS SCORE SECTION */}
        <div className="text-center hidden">
          <p className="text-sm text-white/50">Score</p>
          <div className="flex justify-center gap-8 text-3xl font-bold">
            <span>You: {scores.player}</span>
            <span>Bot: {scores.bot}</span>
          </div>
        </div>

        <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <h2 className={`text-7xl font-black italic tracking-tighter ${config.color}`}>{config.heading}</h2>
          <p className="text-[10px] uppercase font-black tracking-[0.3em] text-white/60 mt-2">{config.reasonText}</p>
        </motion.div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col gap-4">
          <div className="flex gap-3 w-full">
            <button onClick={onRematch} className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs bg-accent text-black">Rematch</button>
            <button onClick={onExit} className="flex-1 py-4 rounded-xl font-black uppercase tracking-widest text-xs bg-white/10 border border-white/10">Quit</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Screen ──────────────────────────────────────────────────────────────
export function BotGameScreen() {
  const { leaveMatch, currentUserName } = useNakama();
  const [board, setBoard] = useState<number[]>(Array(9).fill(MarkEmpty));
  const [currentTurn, setCurrentTurn] = useState(MarkX);
  const [result, setResult] = useState<'win' | 'loss' | 'draw' | null>(null);
  const [botThinking, setBotThinking] = useState(false);
  const [scores, setScores] = useState({ wins: 0, losses: 0, draws: 0 });

  const isMyTurn = currentTurn === MarkX && !result;

  const endGame = useCallback((b: number[]) => {
    let winner = MarkEmpty;
    for (const [a, b_idx, c] of WIN_LINES) {
      if (b[a] !== MarkEmpty && b[a] === b[b_idx] && b[b_idx] === b[c]) winner = b[a];
    }

    if (winner !== MarkEmpty) {
      if (winner === MarkX) {
        setResult('win');
        setScores(s => ({ ...s, wins: s.wins + 1 }));
      } else {
        setResult('loss');
        setScores(s => ({ ...s, losses: s.losses + 1 }));
      }
      return true;
    }
    if (b.every(cell => cell !== MarkEmpty)) {
      setResult('draw');
      setScores(s => ({ ...s, draws: s.draws + 1 }));
      return true;
    }
    return false;
  }, []);

  useEffect(() => {
    if (currentTurn !== MarkO || result !== null) return;
    setBotThinking(true);
    const timer = setTimeout(() => {
      setBoard(prev => {
        const empty = prev.map((v, i) => v === MarkEmpty ? i : -1).filter(i => i !== -1);
        const pos = empty[Math.floor(Math.random() * empty.length)];
        const next = [...prev];
        if (pos !== undefined) next[pos] = MarkO;
        if (!endGame(next)) setCurrentTurn(MarkX);
        setBotThinking(false);
        return next;
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [currentTurn, result, endGame]);

  const handleCellClick = (idx: number) => {
    if (board[idx] !== MarkEmpty || !isMyTurn || botThinking) return;
    const next = [...board];
    next[idx] = MarkX;
    setBoard(next);
    if (!endGame(next)) setCurrentTurn(MarkO);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050506] text-white overflow-hidden font-display">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_2px,3px_100%]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50" />
      </div>

      <div className="relative z-10 w-full max-w-[450px] px-6">
        
        {/* HUD */}
        <div className="flex justify-between items-end mb-12 relative">
          <PlayerTag name={currentUserName} mark={MarkX} active={isMyTurn} side="left" />
          <div className="absolute left-1/2 -translate-x-1/2 -top-4 flex flex-col items-center">
             <div className="text-[10px] font-black tracking-[0.4em] text-white/20 mb-1">STABILITY</div>
             <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`w-3 h-1 ${isMyTurn ? 'bg-accent' : 'bg-white/10'}`} />
                ))}
             </div>
          </div>
          <div className="flex flex-col items-center px-4">
             <span className="text-4xl font-black italic text-white/80">{botThinking ? '??' : '∞'}</span>
             <span className="text-[8px] font-bold tracking-widest text-white/20 uppercase mt-1">Ghost Logic</span>
          </div>
          <PlayerTag name="GHOST_BOT" mark={MarkO} active={botThinking} side="right" />
        </div>

        {/* 3D Board */}
        <motion.div style={{ perspective: "1000px" }} className="relative">
          <motion.div initial={{ rotateX: 15, rotateY: -10, opacity: 0 }} animate={{ rotateX: 0, rotateY: 0, opacity: 1 }} className="grid grid-cols-3 gap-4 p-4 bg-white/[0.02] border border-white/10 rounded-3xl backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            {board.map((cell, i) => (
              <Cell key={i} value={cell} onClick={() => handleCellClick(i)} disabled={!isMyTurn || botThinking || !!result} isMyTurn={isMyTurn} />
            ))}
          </motion.div>
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-accent/40 rounded-tl-xl" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-white/20 rounded-br-xl" />
        </motion.div>

        {/* Footer Stats */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-center gap-8">
            <StatusIndicator label="WINS" value={scores.wins} color="text-accent" />
            <StatusIndicator label="LOSSES" value={scores.losses} color="text-red-500" />
            <StatusIndicator label="MODE" value="BOT_OFFLINE" />
          </div>
          <button onClick={leaveMatch} className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/20 hover:text-red-500 transition-all">
            <span className="w-4 h-[1px] bg-current transition-all group-hover:w-8" /> 
            Abort Mission
          </button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <BotEndOverlay result={result} scores={scores} onRematch={() => { setBoard(Array(9).fill(MarkEmpty)); setResult(null); setCurrentTurn(MarkX); }} onExit={leaveMatch} />
        )}
      </AnimatePresence>
    </div>
  );
}