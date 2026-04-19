import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';
import type { LeaderboardRecord } from '../types';

export function LeaderboardScreen() {
  const { fetchLeaderboard, leaveMatch, currentUserName } = useNakama();
  const [records, setRecords] = useState<LeaderboardRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard().then((r) => {
      setRecords(r);
      setLoading(false);
    });
  }, [fetchLeaderboard]);

  const topThree = records.slice(0, 3);
  const theRest = records.slice(3);

  return (
    <div className="relative min-h-screen bg-[#050506] text-white font-display overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-12 pb-24">
        {/* Navigation */}
        <motion.button
          whileHover={{ x: -5 }}
          onClick={leaveMatch}
          className="mb-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-accent transition-colors"
        >
          <span>←</span> Back to Arena
        </motion.button>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
            LILA <span className="text-accent">RANKS</span>
          </h1>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] mt-2 italic">Hall of Fame // Season 01</p>
        </div>

        {loading ? (
          <div className="space-y-4">
            <div className="h-64 bg-white/5 rounded-[2rem] animate-pulse" />
            <div className="h-16 bg-white/5 rounded-xl animate-pulse" />
          </div>
        ) : (
          <>
            {/* 1. THE ASYMMETRIC PODIUM (Order: 2 - 1 - 3) */}
            <div className="flex items-end justify-center gap-2 md:gap-4 mb-12 h-80 px-2">

              {/* Silver - Rank 2 (Left) */}
              <PodiumPillar
                record={topThree[1]}
                rank={2}
                height="h-[400px]"
                color="text-slate-300"
                isUser={topThree[1]?.username === currentUserName}
                delay={0.2}
              />

              {/* Gold - Rank 1 (Center - Highest) */}
              <PodiumPillar
                record={topThree[0]}
                rank={1}
                height="h-[500px]"
                color="text-accent"
                isUser={topThree[0]?.username === currentUserName}
                delay={0}
                glow
              />

              {/* Bronze - Rank 3 (Right - Lowest) */}
              <PodiumPillar
                record={topThree[2]}
                rank={3}
                height="h-[60%]"
                color="text-orange-600"
                isUser={topThree[2]?.username === currentUserName}
                delay={0.3}
              />
            </div>

            {/* 2. THE RANKED LIST (4+) */}
            <div className="flex flex-col gap-2">
              <div className="flex px-6 mb-2 text-[8px] font-black text-white/20 uppercase tracking-widest">
                <span className="w-10">Rank</span>
                <span className="flex-1">Player</span>
                <span className="text-right">Stats</span>
              </div>
              {theRest.map((r) => (
                <RankRow
                  key={r.rank}
                  record={r}
                  isUser={r.username === currentUserName}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// COMPONENT: THE PODIUM PILLARS
function PodiumPillar({ record, rank, height, color, isUser, delay, glow }: any) {
  if (!record) return <div className="flex-1" />; // Safety for empty leaderboard

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className={`relative flex-1 ${height} flex flex-col justify-end group`}
    >
      <div className={`relative w-full bg-white/[0.03] border-t border-x border-white/10 rounded-t-[1.5rem] md:rounded-t-[2.5rem] p-4 flex flex-col items-center justify-center text-center transition-all 
        ${glow ? 'bg-accent/10 border-accent/20 shadow-[0_0_50px_rgba(var(--accent-rgb),0.1)]' : 'hover:bg-white/5'}`}>

        {/* Crown / Badge for Rank 1 */}
        {/* {rank === 1 && (
          <div className="absolute -top-6 text-2xl animate-bounce">👑</div>
        )} */}

        {rank <= 3 && (
          <div className="absolute -top-6 text-2xl animate-bounce">
            {rank === 1 && "👑"}
            {rank === 2 && ""}
            {rank === 3 && ""}
          </div>
        )}

        <div className={`text-4xl md:text-6xl font-black italic mb-2 ${color}`}>
          {rank}
        </div>

        <div className={`text-[10px] md:text-xs font-black uppercase truncate w-full tracking-tighter ${isUser ? 'text-accent' : 'text-white/80'}`}>
          {record.username}
        </div>

        <div className="text-[10px] font-mono font-bold text-white/30 mt-1">
          {record.score} Wins
        </div>

        {isUser && (
          <div className="absolute -bottom-2 px-3 py-1 bg-accent text-black text-[8px] font-black rounded-full uppercase tracking-widest shadow-xl">
            You
          </div>
        )}
      </div>
    </motion.div>
  );
}

// COMPONENT: THE LIST ROWS
function RankRow({ record, isUser }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${isUser ? 'bg-accent/10 border-accent/40 shadow-lg' : 'bg-white/[0.02] border-white/5 hover:bg-white/10'
        }`}
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-white/20 w-6 italic">#{record.rank}</span>
        <span className={`font-black uppercase text-sm tracking-tight ${isUser ? 'text-accent' : 'text-white'}`}>
          {record.username}
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <span className="text-[8px] font-black text-white/20 uppercase block leading-none">Wins</span>
          <span className="font-mono text-sm font-bold">{record.score}</span>
        </div>
        <div className="text-right min-w-[45px]">
          <span className="text-[8px] font-black text-white/20 uppercase block leading-none">Streak</span>
          <span className="font-mono text-sm text-white/40">{record.subscore}</span>
        </div>
      </div>
    </motion.div>
  );
}