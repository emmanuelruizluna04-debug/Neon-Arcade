
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface NeonPetProps {
  onBack: () => void;
}

const NeonPet: React.FC<NeonPetProps> = ({ onBack }) => {
  const [hunger, setHunger] = useState(80);
  const [happiness, setHappiness] = useState(100);
  const [energy, setEnergy] = useState(100);
  const [status, setStatus] = useState<'IDLE' | 'HAPPY' | 'HUNGRY' | 'SLEEPING'>('IDLE');

  useEffect(() => {
    const timer = setInterval(() => {
      setHunger(h => Math.max(0, h - 1));
      setEnergy(e => Math.max(0, e - 0.5));
      if (hunger < 30) setStatus('HUNGRY');
      else if (energy < 20) setStatus('SLEEPING');
      else setStatus('IDLE');
    }, 2000);
    return () => clearInterval(timer);
  }, [hunger, energy]);

  const feed = () => {
    setHunger(h => Math.min(100, h + 20));
    setHappiness(h => Math.min(100, h + 5));
    setStatus('HAPPY');
    setTimeout(() => setStatus('IDLE'), 2000);
  };

  const play = () => {
    setHappiness(h => Math.min(100, h + 15));
    setEnergy(e => Math.max(0, e - 10));
    setStatus('HAPPY');
    setTimeout(() => setStatus('IDLE'), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 p-8">
      <div className="max-w-md w-full bg-slate-900/50 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-fuchsia-500/20 blur-[100px] rounded-full" />

        <div className="flex justify-between items-center mb-12">
          <button onClick={onBack} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          </button>
          <span className="font-orbitron font-black text-xs text-fuchsia-400 tracking-widest">NEON_PET_SYSTEM v1.0</span>
        </div>

        {/* Status Bars */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <StatBar label="FUEL" value={hunger} color="bg-cyan-500" />
          <StatBar label="MOOD" value={happiness} color="bg-fuchsia-500" />
          <StatBar label="CORE" value={energy} color="bg-amber-500" />
        </div>

        {/* The Pet */}
        <div className="h-64 flex items-center justify-center mb-12">
          <motion.div 
            drag
            dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
            whileHover={{ scale: 1.1 }}
            className={`w-40 h-40 rounded-[3rem] bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-[0_0_50px_rgba(192,38,211,0.5)] flex flex-col items-center justify-center relative cursor-grab active:cursor-grabbing border-4 border-white/20`}
          >
             {/* Eyes */}
             <div className="flex gap-6 mb-4">
                <motion.div 
                  animate={status === 'SLEEPING' ? { height: 2 } : { height: 12 }} 
                  className="w-4 bg-slate-950 rounded-full" 
                />
                <motion.div 
                  animate={status === 'SLEEPING' ? { height: 2 } : { height: 12 }} 
                  className="w-4 bg-slate-950 rounded-full" 
                />
             </div>
             {/* Mouth */}
             <motion.div 
               animate={status === 'HAPPY' ? { borderRadius: '50%', width: 20, height: 10 } : { width: 12, height: 2 }}
               className="bg-slate-950 rounded-sm" 
             />
             
             {/* Status Label */}
             <div className="absolute -bottom-8 font-orbitron text-[10px] font-bold text-white/40 tracking-widest uppercase">
               {status}
             </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-4">
          <button onClick={feed} className="py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-cyan-500 hover:text-slate-950 font-bold tracking-widest transition-all">FEED_CORE</button>
          <button onClick={play} className="py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-fuchsia-500 hover:text-slate-950 font-bold tracking-widest transition-all">INIT_PLAY</button>
        </div>
      </div>
    </div>
  );
};

const StatBar = ({ label, value, color }: any) => (
  <div>
    <div className="flex justify-between text-[8px] font-black text-slate-500 mb-1 tracking-widest uppercase">
      <span>{label}</span>
      <span>{Math.floor(value)}%</span>
    </div>
    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} className={`h-full ${color}`} />
    </div>
  </div>
);

export default NeonPet;
