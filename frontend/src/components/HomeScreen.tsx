import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';

const DEVICE_ID_KEY = 'lila_device_id';

function getOrCreateDeviceId(): string {
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

export function HomeScreen() {
  const { authenticate, joinMatchmaker, logout, showLeaderboard, showCustomRoom, currentUserId, currentUserName, showBotGame } = useNakama();
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const isAuthenticated = currentUserId !== '';

  const handleAuth = async () => {
    if (!nickname.trim()) return;
    setLoading(true);
    setAuthError(null);
    try {
      await authenticate(getOrCreateDeviceId(), nickname.trim());
    } catch (err) {
      setAuthError('Connection failed. Name may be taken.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050506] text-white overflow-x-hidden font-display selection:bg-accent selection:text-black">

      {/* 1. AMBIENT BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[400px] bg-accent/10 rounded-full blur-[100px] md:blur-[160px] opacity-50" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] z-10" />
      </div>

      {/* 2. TOP HUD (Responsive Padding) */}
      <AnimatePresence>
        {isAuthenticated && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 p-4 md:p-8 flex justify-between items-center z-50 px-6 md:px-12"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center font-black italic text-xs md:text-base">
                {currentUserName[0]}
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] md:text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Operator</span>
                <span className="text-xs md:text-sm font-black italic uppercase tracking-tighter truncate max-w-[100px] md:max-w-none">
                  {currentUserName}
                </span>
              </div>
            </div>
            <button
              onClick={logout}
              className="px-3 py-1 md:px-4 md:py-1.5 border border-white/10 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-red-500/20 hover:border-red-500/40 transition-all"
            >
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 w-full max-w-5xl px-6 pt-20 pb-32">

        {/* 3. CENTER BRANDING (Updated with Tic Tac Toe) */}
        <div className="text-center mb-12 md:mb-16">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h1 className="text-7xl sm:text-8xl md:text-9xl font-black italic tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 drop-shadow-2xl">
              LILA
            </h1>
            <p className="text-[10px] md:text-xs font-bold tracking-[0.6em] text-white/30 uppercase mt-2">
              Tic Tac Toe
            </p>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 60 }}
            className="h-1 bg-accent mx-auto mt-6 rounded-full shadow-[0_0_20px_rgba(var(--accent-rgb),0.5)]"
          />
        </div>

        {!isAuthenticated ? (
          /* AUTHENTICATION VIEW */
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-sm mx-auto flex flex-col gap-4 md:gap-6"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Callsign..."
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full bg-white/5 border border-white/10 px-6 py-4 md:py-5 rounded-2xl text-lg md:text-xl font-black placeholder:text-white/10 outline-none focus:border-accent/50 focus:bg-white/[0.08] transition-all text-center"
              />
            </div>
            {authError && <p className="text-center text-[10px] text-red-500 font-bold uppercase tracking-widest">{authError}</p>}
            <button
              onClick={handleAuth}
              disabled={loading || !nickname.trim()}
              className="w-full py-4 md:py-5 bg-accent text-black font-black uppercase tracking-[0.3em] text-xs md:text-sm rounded-2xl active:scale-95 transition-all shadow-lg shadow-accent/10"
            >
              {loading ? 'Initializing...' : 'Initialize Uplink'}
            </button>
          </motion.div>
        ) : (
          /* RESPONSIVE MENU GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <MenuCard
              title="Online"
              desc="Standard 3x3 Match"
              onClick={() => joinMatchmaker('classic')}
              delay={0.1}
              accent
            />
            <MenuCard
              title="Ghost"
              desc="Fast 10s Protocol"
              onClick={showBotGame}
              delay={0.2}
            />
            <MenuCard
              title="Private"
              desc="Secure Key Access"
              onClick={showCustomRoom}
              delay={0.3}
            />
          </div>
        )}
      </div>



      {isAuthenticated && (
        <motion.footer
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          // "fixed bottom-0" ensures it never moves. 
          // "pointer-events-none" allows clicks to pass through the empty areas.
          className="fixed bottom-0 left-0 right-0 z-[100] p-6 md:p-10 pointer-events-none flex justify-center"
        >
          {/* The actual Dock container */}
          <div className="
      pointer-events-auto
      flex items-center justify-center 
      gap-8 md:gap-12 
      px-10 py-4 
      bg-white/[0.03] 
      backdrop-blur-xl 
      border border-white/10 
      rounded-full 
      shadow-[0_20px_50px_rgba(0,0,0,0.5)]
    ">
            {/* 1. HALL OF FAME */}
            <button
              onClick={showLeaderboard}
              className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/40 hover:text-accent transition-all duration-300 active:scale-90"
            >
              Hall of Fame
            </button>

            {/* 2. SERVER STATUS (Divider style) */}
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-[1px] h-4 bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                  Active
                </span>
              </div>
              <div className="w-[1px] h-4 bg-white/10" />
            </div>

            {/* 3. SETTINGS */}
            <button className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] text-white/40 hover:text-accent transition-all duration-300 active:scale-90">
              Settings
            </button>
          </div>
        </motion.footer>
      )}
    </div>
  );
}

function MenuCard({ title, desc, onClick, delay, accent }: any) {
  return (
    <motion.button
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay }}
      whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,0.08)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`relative flex flex-col items-start p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border transition-all text-left overflow-hidden group min-h-[180px] md:min-h-[220px]
        ${accent ? 'bg-accent/5 border-accent/20 shadow-lg shadow-accent/5' : 'bg-white/5 border-white/10'}`}
    >
      {/* 1. THE "PLAY WITH" TEXT (Small, Dim, Wide) */}
      <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-white/20 mb-1 italic">
        Play With
      </div>

      {/* 2. THE MAIN TITLE (Large, Bold, Italic) */}
      <div className={`text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none mb-2 ${accent ? 'text-accent' : 'text-white'}`}>
        {title}
      </div>

      {/* 3. THE DESCRIPTION */}
      <div className="text-[8px] md:text-[10px] font-bold text-white/30 uppercase tracking-[0.15em] leading-tight max-w-[150px]">
        {desc}
      </div>

      {/* 4. THE ACTION BUTTON */}
      <div className="mt-auto w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
        <span className={`text-base md:text-xl transition-colors ${accent ? 'text-accent group-hover:text-black' : 'text-white group-hover:text-black'}`}>→</span>
      </div>

      {/* 5. AESTHETIC DECOR (The Background Text) */}
      <div className="absolute top-4 right-6 text-[8px] font-mono text-white/5 pointer-events-none uppercase tracking-widest">
        {title}_PROTOCOL
      </div>
    </motion.button>
  );
}