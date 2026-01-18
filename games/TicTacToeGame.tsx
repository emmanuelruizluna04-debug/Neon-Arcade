import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Player = 'X' | 'O' | null;

interface TicTacToeGameProps {
  onBack: () => void;
}

const TicTacToeGame: React.FC<TicTacToeGameProps> = ({ onBack }) => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player | 'DRAW'>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);

  const calculateWinner = useCallback((squares: Player[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
      [0, 4, 8], [2, 4, 6],             // Diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    if (squares.every(s => s !== null)) return { winner: 'DRAW' as const, line: null };
    return null;
  }, []);

  const handleClick = (i: number) => {
    if (winner || board[i]) return;

    const newBoard = [...board];
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const result = calculateWinner(newBoard);
    if (result) {
      setWinner(result.winner);
      setWinningLine(result.line);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
  };

  // Fixed: Added React.FC type to handle the 'key' prop when used in JSX.
  const Square: React.FC<{ index: number }> = ({ index }) => {
    const isWinningSquare = winningLine?.includes(index);
    const value = board[index];

    return (
      <motion.button
        whileHover={!value && !winner ? { backgroundColor: 'rgba(34, 211, 238, 0.05)' } : {}}
        whileTap={!value && !winner ? { scale: 0.95 } : {}}
        onClick={() => handleClick(index)}
        className={`
          relative h-24 sm:h-32 border border-slate-800 flex items-center justify-center text-5xl font-orbitron
          ${isWinningSquare ? 'bg-lime-500/20' : ''}
          transition-colors duration-300
        `}
      >
        <AnimatePresence>
          {value === 'X' && (
            <motion.span
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-cyan-400 neon-text-cyan"
            >
              X
            </motion.span>
          )}
          {value === 'O' && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-fuchsia-500 neon-text-fuchsia"
            >
              O
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-4xl mx-auto">
      <div className="w-full flex justify-between items-center mb-12">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-lime-400 transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          SALIR
        </button>
        <div className="flex flex-col items-end">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Turno De</span>
          <span className={`text-3xl font-orbitron font-bold ${isXNext ? 'text-cyan-400' : 'text-fuchsia-500'}`}>
            {isXNext ? 'USER X' : 'GUEST O'}
          </span>
        </div>
      </div>

      <div className="relative bg-slate-900 border-4 border-slate-800 rounded-3xl p-4 shadow-2xl">
        <div className="grid grid-cols-3 w-[300px] sm:w-[400px] gap-0 overflow-hidden rounded-xl">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <Square key={i} index={i} />
          ))}
        </div>

        <AnimatePresence>
          {winner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-6 border-2 border-slate-700"
            >
              <h2 className="font-orbitron text-4xl font-bold mb-2">
                {winner === 'DRAW' ? (
                  <span className="text-slate-400">PUNTO MUERTO</span>
                ) : (
                  <span className={winner === 'X' ? 'text-cyan-400 neon-text-cyan' : 'text-fuchsia-500 neon-text-fuchsia'}>
                    VENCEDOR: {winner}
                  </span>
                )}
              </h2>
              <p className="text-slate-500 text-sm mb-8">Protocolo de victoria establecido.</p>
              <button
                onClick={resetGame}
                className="px-10 py-4 bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold rounded-xl shadow-[0_0_20px_rgba(132,204,22,0.4)] transition-all transform hover:scale-105"
              >
                NUEVA PARTIDA
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex gap-8">
        <div className="flex flex-col items-center">
          <div className="w-12 h-1 bg-cyan-500 mb-2 opacity-30"></div>
          <span className="text-xs text-slate-500 font-bold uppercase">Jugador Local</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-1 bg-fuchsia-500 mb-2 opacity-30"></div>
          <span className="text-xs text-slate-500 font-bold uppercase">IA Central</span>
        </div>
      </div>
    </div>
  );
};

export default TicTacToeGame;