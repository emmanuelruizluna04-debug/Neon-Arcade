
import React from 'react';
import { motion } from 'framer-motion';

const RANKING_DATA = [
  { pos: '01', user: 'Z3RO_COUL', score: '99,405', country: 'JP' },
  { pos: '02', user: 'NEON_SOUL', score: '88,120', country: 'US' },
  { pos: '03', user: 'CYBER_PUNK', score: '76,500', country: 'DE' },
  { pos: '04', user: 'GHOST_01', score: '65,220', country: 'BR' },
  { pos: '05', user: 'DONAL_DEV', score: '59,400', country: 'ES' },
  { pos: '06', user: 'X_PLAYER', score: '44,100', country: 'FR' },
];

const RankingPanel: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="p-8 max-w-4xl mx-auto h-full flex flex-col"
    >
      <div className="mb-8">
        <h2 className="font-orbitron text-3xl font-black italic tracking-tighter text-white mb-2 underline decoration-cyan-500/50 underline-offset-8">GLOBAL_RANKING_DATABASE</h2>
        <p className="text-slate-500 font-mono text-xs">SECURE CONNECTION: ESTABLISHED // REFRESH RATE: 60HZ</p>
      </div>

      <div className="flex-1 bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-md">
        <div className="grid grid-cols-4 p-6 bg-white/5 text-[10px] font-black tracking-[0.3em] text-cyan-400 uppercase">
          <span>Position</span>
          <span>Core Identity</span>
          <span className="text-right">Distance/Score</span>
          <span className="text-right">Region</span>
        </div>

        <div className="divide-y divide-white/5">
          {RANKING_DATA.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="grid grid-cols-4 p-6 items-center hover:bg-white/5 transition-all group"
            >
              <span className={`font-orbitron font-black text-xl ${idx < 3 ? 'text-amber-500' : 'text-slate-500'}`}>#{item.pos}</span>
              <span className="font-mono text-sm text-slate-300 font-bold group-hover:text-white">{item.user}</span>
              <span className="text-right font-orbitron font-bold text-cyan-400">{item.score}</span>
              <span className="text-right font-mono text-xs text-slate-600 font-black">{item.country}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="mt-8 bg-cyan-500/5 p-4 rounded-xl border border-cyan-500/20 text-center">
        <p className="text-xs text-cyan-400 font-mono italic">"Tu posición actual: #--- // Juega más para entrar en la base de datos central"</p>
      </div>
    </motion.div>
  );
};

export default RankingPanel;
