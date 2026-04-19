import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNakama } from '../context/NakamaContext';
import type { GameMode } from '../types';

export function CustomRoomScreen() {
  const {
    customRoomState,
    createCustomRoom,
    joinCustomRoom,
    // clearCustomRoomJoinError,
    leaveMatch,
  } = useNakama();

  const [activeTab, setActiveTab] = useState<'create' | 'join'>('create');
  const [createMode, setCreateMode] = useState<GameMode>('classic');
  const [slugInput, setSlugInput] = useState('');
  // const [localJoinError, setLocalJoinError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!customRoomState.createdSlug) return;
    await navigator.clipboard.writeText(customRoomState.createdSlug);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-[#050506] text-white overflow-hidden p-6 font-display">

      {/* 1. SECURE BACKGROUND LAYER */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] z-50 bg-[length:100%_4px]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      {/* Back Control */}
      <motion.button
        whileHover={{ x: -5 }}
        onClick={leaveMatch}
        className="fixed top-8 left-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/30 hover:text-accent transition-colors"
      >
        <span>←</span> Terminal Exit
      </motion.button>

      <div className="relative z-10 w-full max-w-[400px]">

        {/* HEADER */}
        <header className="flex flex-col items-center mb-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl font-black italic tracking-tighter uppercase"
          >
            Private <span className="text-accent">Uplink</span>
          </motion.h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-[1px] w-4 bg-accent/40" />
            <span className="text-[8px] font-bold text-white/20 uppercase tracking-[0.5em]">Secure P2P Protocol</span>
            <div className="h-[1px] w-4 bg-accent/40" />
          </div>
        </header>

        {/* 2. TAB CONTROLLER */}
        <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl mb-8">
          {(['create', 'join'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all ${activeTab === tab ? 'bg-accent text-black shadow-lg shadow-accent/20' : 'text-white/40 hover:text-white'
                }`}
            >
              {tab === 'create' ? 'Host Match' : 'Join Match'}
            </button>
          ))}
        </div>

        {/* 3. CONTENT AREA */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-8 backdrop-blur-xl"
          >
            {activeTab === 'create' ? (
              <div className="flex flex-col gap-6">
                {customRoomState.createdSlug ? (
                  /* Code Generated View */
                  <div className="flex flex-col items-center text-center gap-6">
                    <span className="text-[10px] font-black text-accent uppercase tracking-widest">Access Key Generated</span>
                    <div className="w-full py-6 bg-black/40 border border-dashed border-accent/40 rounded-2xl flex flex-col items-center gap-4 group">
                      <span className="text-3xl font-mono font-black tracking-tighter text-white">
                        {customRoomState.createdSlug}
                      </span>
                      <button onClick={handleCopy} className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-accent transition-colors">
                        {copied ? 'Copied to Clipboard' : '[ Copy Key ]'}
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
                      <span className="text-xs font-bold text-white/40 italic uppercase tracking-tight">Waiting for peer connection...</span>
                    </div>
                  </div>
                ) : (
                  /* Create Settings View */
                  <>
                    <div className="flex flex-col gap-4">
                      <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Select Discipline</label>
                      <div className="grid grid-cols-2 gap-3">
                        <ModeButton active={createMode === 'classic'} label="Classic" onClick={() => setCreateMode('classic')} />
                        <ModeButton active={createMode === 'timed'} label="Blitz" onClick={() => setCreateMode('timed')} />
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => createCustomRoom(createMode)}
                      className="w-full py-4 bg-white text-black font-black uppercase tracking-[0.2em] text-xs rounded-xl hover:bg-accent transition-colors mt-4"
                    >
                      Initialize Link
                    </motion.button>
                  </>
                )}
              </div>
            ) : (
              /* Join Form View */
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <label className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Input Access Key</label>
                  <input
                    type="text"
                    placeholder="ALPHA-X-99"
                    value={slugInput}
                    onChange={(e) => setSlugInput(e.target.value)}
                    className="w-full px-6 py-4 bg-black/40 border border-white/10 rounded-xl text-white font-mono placeholder-white/10 focus:border-accent/50 outline-none transition-all text-center tracking-widest"
                  />
                  {/* {localJoinError && <p className="text-[10px] text-red-500 font-bold italic">{localJoinError}</p>} */}
                  {customRoomState.joinError && (
                    <p className="text-[10px] text-red-500 font-bold italic">
                      {customRoomState.joinError}
                    </p>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => joinCustomRoom(slugInput)}
                  className="w-full py-4 bg-accent text-black font-black uppercase tracking-[0.2em] text-xs rounded-xl shadow-lg shadow-accent/20"
                >
                  Join Uplink
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}

function ModeButton({ active, label, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`py-4 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all ${active ? 'border-accent text-accent bg-accent/5' : 'border-white/5 text-white/20 hover:border-white/20'
        }`}
    >
      {label}
    </button>
  );
}