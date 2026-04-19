import { motion } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';

export function MatchmakingScreen() {
  const { cancelMatchmaking } = useNakama();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050506] text-white overflow-hidden p-6">
      
      {/* 1. BACKGROUND GRID & AMBIENCE */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--accent-rgb),0.15)_0%,transparent_70%)]" />
        <div className="absolute h-full w-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 mix-blend-overlay" />
      </div>

      <div className="relative z-10 w-full max-w-[400px] flex flex-col items-center">
        
        {/* 2. THE RADAR SCANNER */}
        <div className="relative w-64 h-64 mb-16 flex items-center justify-center">
          {/* Rotating Outer Ring */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full"
          />
          
          {/* Middle Pulse Ring */}
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-8 border border-accent/40 rounded-full shadow-[0_0_30px_rgba(var(--accent-rgb),0.2)]"
          />

          {/* Core Avatar/Search Point */}
          <div className="relative z-20 w-16 h-16 bg-accent/10 border-2 border-accent rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]">
            <motion.div 
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-accent text-2xl font-black italic"
            >
              X
            </motion.div>
          </div>

          {/* Scanning Sweep Line */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-tr from-accent/40 via-transparent to-transparent rounded-full z-10 origin-center"
            style={{ clipPath: 'polygon(50% 50%, 100% 0, 100% 50%)' }}
          />
        </div>

        {/* 3. DYNAMIC TEXT SECTION */}
        <div className="text-center flex flex-col gap-2">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-black italic uppercase tracking-tighter"
          >
            Searching<span className="text-accent animate-pulse">...</span>
          </motion.h2>
          
          <div className="flex flex-col items-center gap-1">
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mb-4">
              Establishing Uplink
            </p>
            
            {/* Status Messages - Dynamic feel */}
            <div className="flex gap-4 mb-8">
              <StatusBox label="REGION" value="EU-WEST" />
              <StatusBox label="ELITE" value="PROTO-X" />
              <StatusBox label="PING" value="18MS" />
            </div>
          </div>
        </div>

        {/* 4. ABORT BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={cancelMatchmaking}
          className="group flex flex-col items-center gap-2"
        >
          <div className="px-10 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-red-500/10 hover:border-red-500/50 transition-all">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-red-500">
              Abort Search
            </span>
          </div>
          <div className="w-1 h-1 bg-white/20 rounded-full group-hover:bg-red-500 transition-colors" />
        </motion.button>

      </div>
    </div>
  );
}

function StatusBox({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col items-center min-w-[60px]">
      <span className="text-[7px] font-black text-white/20 tracking-widest">{label}</span>
      <span className="text-[9px] font-bold text-white/60 font-mono italic">{value}</span>
    </div>
  );
}