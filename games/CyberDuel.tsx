
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CyberDuelProps {
  onBack: () => void;
}

const CyberDuel: React.FC<CyberDuelProps> = ({ onBack }) => {
  const [p1Health, setP1Health] = useState(100);
  const [p2Health, setP2Health] = useState(100);
  const [p1State, setP1State] = useState<'IDLE' | 'ATTACK' | 'HIT'>('IDLE');
  const [p2State, setP2State] = useState<'IDLE' | 'ATTACK' | 'HIT'>('IDLE');
  const [message, setMessage] = useState('READY_FOR_ENGAGEMENT');

  const p1Attack = () => {
    if (p1State !== 'IDLE' || p2Health <= 0) return;
    setP1State('ATTACK');
    setTimeout(() => {
      setP2State('HIT');
      setP2Health(h => Math.max(0, h - 15));
      setTimeout(() => {
        setP1State('IDLE');
        setP2State('IDLE');
      }, 300);
    }, 200);
  };

  const p2Attack = () => {
    if (p2State !== 'IDLE' || p1Health <= 0) return;
    setP2State('ATTACK');
    setTimeout(() => {
      setP1State('HIT');
      setP1Health(h => Math.max(0, h - 15));
      setTimeout(() => {
        setP2State('IDLE');
        setP1State('IDLE');
      }, 300);
    }, 200);
  };

  useEffect(() => {
    if (p1Health <= 0) setMessage('PLAYER_2_VICTORY');
    if (p2Health <= 0) setMessage('PLAYER_1_VICTORY');
  }, [p1Health, p2Health]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 p-8">
      <div className="w-full max-w-5xl h-[500px] bg-slate-900/40 border-4 border-slate-800 rounded-[3rem] relative overflow-hidden backdrop-blur-md">
        
        {/* Arena Grid */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        {/* HUD */}
        <div className="absolute top-10 inset-x-10 flex justify-between items-start z-20">
           <HealthBar label="CYBER_UNIT_01" health={p1Health} align="left" color="from-cyan-500 to-blue-600" />
           <div className="flex flex-col items-center">
              <span className="font-orbitron font-black text-amber-500 neon-text-amber text-2xl">VS</span>
              <span className="text-[10px] text-slate-500 font-bold tracking-[0.4em] uppercase mt-2">{message}</span>
           </div>
           <HealthBar label="CYBER_UNIT_02" health={p2Health} align="right" color="from-fuchsia-500 to-purple-600" />
        </div>

        {/* Characters */}
        <div className="absolute bottom-20 inset-x-20 flex justify-between items-end">
           {/* P1 */}
           <motion.div 
            animate={p1State === 'ATTACK' ? { x: 100 } : p1State === 'HIT' ? { x: -20, opacity: 0.7 } : { x: 0 }}
            className={`w-32 h-64 bg-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.5)] border-4 border-white/20 rounded-t-full relative`}
           >
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-950 rounded-full" />
              {p1State === 'ATTACK' && <div className="absolute right-[-40px] top-1/2 w-20 h-2 bg-cyan-300 shadow-lg blur-[1px]" />}
           </motion.div>

           {/* P2 */}
           <motion.div 
            animate={p2State === 'ATTACK' ? { x: -100 } : p2State === 'HIT' ? { x: 20, opacity: 0.7 } : { x: 0 }}
            className={`w-32 h-64 bg-fuchsia-500 shadow-[0_0_40px_rgba(192,38,211,0.5)] border-4 border-white/20 rounded-t-full relative`}
           >
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-950 rounded-full" />
              {p2State === 'ATTACK' && <div className="absolute left-[-40px] top-1/2 w-20 h-2 bg-fuchsia-300 shadow-lg blur-[1px]" />}
           </motion.div>
        </div>

        {/* Controls Overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8">
           <button onClick={p1Attack} className="px-8 py-3 bg-cyan-500 text-slate-950 font-black rounded-xl hover:scale-105 active:scale-95 transition-all">UNIT_01_ATTACK</button>
           <button onClick={p2Attack} className="px-8 py-3 bg-fuchsia-500 text-slate-950 font-black rounded-xl hover:scale-105 active:scale-95 transition-all">UNIT_02_ATTACK</button>
        </div>

        {/* Exit Button */}
        <button onClick={onBack} className="absolute top-4 left-4 p-2 text-slate-600 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
        </button>
      </div>
    </div>
  );
};

const HealthBar = ({ label, health, align, color }: any) => (
  <div className={`w-64 ${align === 'right' ? 'text-right' : 'text-left'}`}>
    <div className="font-orbitron font-black text-xs text-white mb-2 tracking-widest">{label}</div>
    <div className="h-4 bg-slate-950 border border-white/10 rounded-full overflow-hidden">
       <motion.div 
        initial={{ width: '100%' }} 
        animate={{ width: `${health}%` }} 
        className={`h-full bg-gradient-to-r ${color}`} 
       />
    </div>
  </div>
);

export default CyberDuel;
