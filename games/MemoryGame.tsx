
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = [
  '#22d3ee', // cyan-400
  '#c026d3', // fuchsia-600
  '#84cc16', // lime-500
  '#f59e0b', // amber-500
];

interface MemoryGameProps {
  onBack: () => void;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ onBack }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [isPlayingSequence, setIsPlayingSequence] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FAILED'>('IDLE');

  const startNextRound = () => {
    const nextColor = Math.floor(Math.random() * 4);
    setSequence(prev => [...prev, nextColor]);
    setUserSequence([]);
    setGameState('PLAYING');
  };

  useEffect(() => {
    if (sequence.length > 0) {
      playSequence();
    }
  }, [sequence]);

  const playSequence = async () => {
    setIsPlayingSequence(true);
    for (let i = 0; i < sequence.length; i++) {
      await new Promise(r => setTimeout(r, 600));
      setActiveButton(sequence[i]);
      await new Promise(r => setTimeout(r, 400));
      setActiveButton(null);
    }
    setIsPlayingSequence(false);
  };

  const handleButtonClick = (index: number) => {
    if (isPlayingSequence || gameState !== 'PLAYING') return;

    setActiveButton(index);
    setTimeout(() => setActiveButton(null), 200);

    const newUserSequence = [...userSequence, index];
    setUserSequence(newUserSequence);

    // Check if the current choice matches
    if (index !== sequence[userSequence.length]) {
      setGameState('FAILED');
      setIsGameOver(true);
      return;
    }

    // Check if round is finished
    if (newUserSequence.length === sequence.length) {
      setTimeout(startNextRound, 1000);
    }
  };

  const resetGame = () => {
    setSequence([]);
    setUserSequence([]);
    setGameState('IDLE');
    setIsGameOver(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-4xl mx-auto">
      <div className="w-full flex justify-between items-center mb-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-fuchsia-400 transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          SALIR
        </button>
        <div className="flex flex-col items-end">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Nivel</span>
          <span className="text-3xl font-orbitron font-bold text-fuchsia-500 neon-text-fuchsia">
            {sequence.length || 0}
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="grid grid-cols-2 gap-4 w-[320px] h-[320px]">
          {[0, 1, 2, 3].map((i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleButtonClick(i)}
              disabled={isPlayingSequence || gameState !== 'PLAYING'}
              className={`
                relative w-full h-full rounded-2xl border-4 transition-all duration-300
                ${activeButton === i ? 'scale-105' : 'scale-100'}
              `}
              style={{
                borderColor: COLORS[i],
                backgroundColor: activeButton === i ? COLORS[i] : 'rgba(15, 23, 42, 0.5)',
                boxShadow: activeButton === i ? `0 0 40px ${COLORS[i]}cc` : 'none',
              }}
            >
              <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                <span className="font-orbitron text-4xl">{i + 1}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {gameState === 'IDLE' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center p-4"
            >
              <h3 className="font-orbitron text-2xl font-bold text-white mb-6">¿LISTO PARA SINCRONIZAR?</h3>
              <button
                onClick={startNextRound}
                className="px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(192,38,211,0.5)] transition-all transform hover:scale-105"
              >
                INICIAR SECUENCIA
              </button>
            </motion.div>
          )}

          {gameState === 'FAILED' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-red-950/80 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center text-center p-4 border border-red-500"
            >
              <h3 className="font-orbitron text-2xl font-bold text-red-500 mb-2">ERROR DE MEMORIA</h3>
              <p className="text-slate-300 text-sm mb-6">Secuencia interrumpida en el nivel {sequence.length}</p>
              <button
                onClick={resetGame}
                className="px-8 py-3 bg-slate-100 hover:bg-white text-slate-950 font-bold rounded-xl transition-all"
              >
                REINTENTAR
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 text-center text-slate-500 max-w-sm">
        {isPlayingSequence ? (
          <p className="animate-pulse text-fuchsia-400 font-bold">OBSERVA LA SECUENCIA...</p>
        ) : gameState === 'PLAYING' ? (
          <p className="text-cyan-400 font-bold">REPITELA AHORA ({userSequence.length}/{sequence.length})</p>
        ) : (
          <p>Memoriza el patrón de luces y sonidos para avanzar.</p>
        )}
      </div>
    </div>
  );
};

export default MemoryGame;
