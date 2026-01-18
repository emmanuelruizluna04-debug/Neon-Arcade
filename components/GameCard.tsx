
import React from 'react';
import { motion } from 'framer-motion';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  onClick: () => void;
  isLocked?: boolean;
}

const GameCard: React.FC<GameCardProps> = ({ game, onClick, isLocked }) => {
  const getGlowColor = () => {
    if (isLocked) return 'group-hover:shadow-[0_0_40px_rgba(100,100,100,0.2)]';
    switch (game.color) {
      case 'cyan': return 'group-hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]';
      case 'fuchsia': return 'group-hover:shadow-[0_0_40px_rgba(192,38,211,0.4)]';
      case 'lime': return 'group-hover:shadow-[0_0_40px_rgba(132,204,22,0.4)]';
      case 'amber': return 'group-hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]';
      case 'emerald': return 'group-hover:shadow-[0_0_40px_rgba(16,185,129,0.4)]';
      default: return '';
    }
  };

  const getTextColor = () => {
    if (isLocked) return 'text-slate-500';
    switch (game.color) {
      case 'cyan': return 'text-cyan-400';
      case 'fuchsia': return 'text-fuchsia-400';
      case 'lime': return 'text-lime-400';
      case 'amber': return 'text-amber-400';
      case 'emerald': return 'text-emerald-400';
      default: return 'text-white';
    }
  };

  const getBgColor = () => {
    if (isLocked) return 'bg-slate-700';
    switch (game.color) {
      case 'cyan': return 'bg-cyan-500';
      case 'fuchsia': return 'bg-fuchsia-500';
      case 'lime': return 'bg-lime-500';
      case 'amber': return 'bg-amber-500';
      case 'emerald': return 'bg-emerald-500';
      default: return 'bg-white';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -12 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`group cursor-pointer relative bg-slate-900/40 border ${isLocked ? 'border-white/5 grayscale' : 'border-slate-800'} rounded-2xl overflow-hidden transition-all duration-500 backdrop-blur-sm ${getGlowColor()}`}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className={`w-full h-full object-cover transition-transform duration-1000 opacity-50 group-hover:opacity-100 filter group-hover:contrast-125 ${!isLocked && 'group-hover:scale-110'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 flex gap-2">
          {game.isPremiumOnly && (
             <div className="bg-amber-500 text-black text-[8px] font-black px-2 py-1 rounded shadow-lg">PREMIUM</div>
          )}
          <div className={`${getBgColor()} text-slate-950 text-[10px] font-black px-3 py-1 rounded-full`}>
            {game.category}
          </div>
        </div>

        {/* Lock Overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
             <svg className="w-12 h-12 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
             </svg>
          </div>
        )}
      </div>
      
      <div className="p-6 relative">
        <h3 className={`font-orbitron text-2xl font-black mb-2 transition-colors duration-300 tracking-tight ${getTextColor()}`}>
          {game.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light h-10 line-clamp-2">
          {isLocked ? 'Acceso restringido. Requiere Cyber-Pass activo.' : game.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-slate-600">Secure Module</span>
          <div className="flex items-center gap-2 group-hover:translate-x-2 transition-transform">
            <span className={`text-sm font-black ${isLocked ? 'text-slate-500' : getTextColor()} tracking-widest`}>
              {isLocked ? 'LOCKED' : 'INICIAR'}
            </span>
          </div>
        </div>
      </div>

      {!isLocked && <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 ${getBgColor()}`} />}
    </motion.div>
  );
};

export default GameCard;
