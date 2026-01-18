
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GameId, User, Game } from './types';
import SnakeGame from './games/SnakeGame';
import MemoryGame from './games/MemoryGame';
import TicTacToeGame from './games/TicTacToeGame';
import NeonRacer from './games/NeonRacer';
import CyberStack from './games/CyberStack';
import GameCard from './components/GameCard';
import AuthModal from './components/AuthModal';
import PremiumModal from './components/PremiumModal';
import UserPanel from './components/UserPanel';
import RankingPanel from './components/RankingPanel';

const GAMES: Game[] = [
  {
    id: 'SNAKE',
    title: 'Neon Snake',
    description: 'Navega el vacío y consume núcleos de energía.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400',
    color: 'cyan',
    category: '2D'
  },
  {
    id: 'MEMORY',
    title: 'Memory Matrix',
    description: 'Patrones de luz secuenciales de alta frecuencia.',
    thumbnail: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=400',
    color: 'fuchsia',
    category: '2D'
  },
  {
    id: 'NEON_RACER',
    title: 'Neon Racer 3D',
    description: 'Autopista infinita. Solo para usuarios Premium.',
    thumbnail: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400',
    color: 'amber',
    category: '3D',
    isPremiumOnly: true
  },
  {
    id: 'CYBER_STACK',
    title: 'Cyber Stack 3D',
    description: 'Apilado isométrico. Solo para usuarios Premium.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=400',
    color: 'emerald',
    category: '3D',
    isPremiumOnly: true
  },
  {
    id: 'TIC_TAC_TOE',
    title: 'Cyber Tic Tac Toe',
    description: 'Estrategia clásica en entorno digital.',
    thumbnail: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&q=80&w=400',
    color: 'lime',
    category: '2D'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [view, setView] = useState<'HOME' | 'RANKING'>('HOME');

  // Earn credits when finishing a game (logic integrated here)
  const handleGameEnd = (score: number) => {
    if (user) {
      const earned = Math.floor(score / 5);
      setUser({ ...user, credits: user.credits + earned });
    }
  };

  const handleGameSelect = (game: Game) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    if (game.isPremiumOnly && !user.isPremium) {
      setShowPremiumModal(true);
      return;
    }
    setSelectedGame(game.id);
  };

  const upgradeToPremium = () => {
    if (user) {
      setUser({ ...user, isPremium: true });
      setShowPremiumModal(false);
    }
  };

  const renderGame = () => {
    switch (selectedGame) {
      case 'SNAKE': return <SnakeGame onBack={() => setSelectedGame(null)} />;
      case 'MEMORY': return <MemoryGame onBack={() => setSelectedGame(null)} />;
      case 'TIC_TAC_TOE': return <TicTacToeGame onBack={() => setSelectedGame(null)} />;
      case 'NEON_RACER': return <NeonRacer onBack={() => setSelectedGame(null)} />;
      case 'CYBER_STACK': return <CyberStack onBack={() => setSelectedGame(null)} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-500 rounded-full blur-[150px]" />
      </div>

      {/* Persistent User Panel (Sidebar) */}
      <UserPanel 
        user={user} 
        onLogin={() => setShowAuthModal(true)} 
        onUpgrade={() => setShowPremiumModal(true)}
      />

      <div className="flex-1 flex flex-col relative h-screen overflow-hidden">
        {/* Header */}
        <header className="px-8 py-6 border-b border-white/5 backdrop-blur-xl bg-slate-950/40 flex justify-between items-center z-30">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setSelectedGame(null); setView('HOME'); }}>
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <span className="font-orbitron font-black text-2xl text-white">N</span>
            </div>
            <div>
              <h1 className="font-orbitron text-2xl font-black tracking-tighter neon-text-cyan leading-none">
                NEON ARCADE
              </h1>
              <span className="text-[10px] text-slate-500 tracking-[0.4em] uppercase font-bold">donalstudios engine</span>
            </div>
          </div>

          <nav>
            <ul className="flex gap-8 text-xs font-black tracking-[0.2em] text-slate-400">
              <li 
                className={`cursor-pointer transition-all hover:text-cyan-400 ${view === 'RANKING' ? 'text-cyan-400 underline underline-offset-8' : ''}`}
                onClick={() => setView('RANKING')}
              >
                WORLD_RANKING
              </li>
              <li 
                className="cursor-pointer transition-all hover:text-amber-400 text-amber-500/80"
                onClick={() => setShowPremiumModal(true)}
              >
                CYBER_PASS
              </li>
              <li 
                className={`cursor-pointer transition-all hover:text-cyan-400 ${view === 'HOME' && !selectedGame ? 'text-cyan-400 underline underline-offset-8' : ''}`}
                onClick={() => { setView('HOME'); setSelectedGame(null); }}
              >
                INDEX
              </li>
            </ul>
          </nav>
        </header>

        {/* Content Area */}
        <main className="flex-1 relative overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            {selectedGame ? (
              <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
                {renderGame()}
              </motion.div>
            ) : view === 'RANKING' ? (
              <RankingPanel key="ranking" />
            ) : (
              <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-8 max-w-7xl mx-auto">
                <div className="mb-12">
                   <h2 className="text-4xl font-orbitron font-black mb-4">MÓDULOS_DISPONIBLES</h2>
                   <div className="h-1 w-24 bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
                  {GAMES.map((game) => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      isLocked={game.isPremiumOnly && (!user || !user.isPremium)}
                      onClick={() => handleGameSelect(game)} 
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="py-4 px-8 border-t border-white/5 bg-slate-950/80 backdrop-blur-md text-[10px] text-slate-600 flex justify-between items-center z-30">
          <div className="font-orbitron tracking-widest uppercase">
            © 2024 <span className="text-cyan-500/50">DONALSTUDIOS</span>
          </div>
          <div className="flex gap-6 uppercase tracking-widest font-bold">
            <span>Latency: 0.04ms</span>
            <span className="text-green-500">Secure Protocol v4.0</span>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
        onSuccess={(newUser) => { setUser(newUser); setShowAuthModal(false); }}
      />
      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
        onPurchase={upgradeToPremium}
      />
    </div>
  );
};

export default App;
