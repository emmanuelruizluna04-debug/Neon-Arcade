
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

interface SnakeGameProps {
  onBack: () => void;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onBack }) => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(150);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is not on snake
      const onSnake = snake.some(part => part.x === newFood?.x && part.y === newFood?.y);
      if (!onSnake) break;
    }
    setFood(newFood);
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    setSnake(prev => {
      const head = prev[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prev.some(part => part.x === newHead.x && part.y === newHead.y)) {
        setIsGameOver(true);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      // Check if ate food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setSpeed(s => Math.max(80, s - 2));
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const loop = setInterval(moveSnake, speed);
    return () => clearInterval(loop);
  }, [moveSnake, speed]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setSpeed(150);
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 max-w-4xl mx-auto">
      <div className="w-full flex justify-between items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          SALIR
        </button>
        <div className="flex flex-col items-end">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Puntaje</span>
          <span className="text-3xl font-orbitron font-bold text-cyan-400 neon-text-cyan">{score}</span>
        </div>
      </div>

      <div 
        className="relative bg-slate-900 border-2 border-slate-800 rounded-xl overflow-hidden shadow-2xl"
        style={{
          width: 'min(80vw, 500px)',
          height: 'min(80vw, 500px)',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {/* Render Food */}
        <div
          className="absolute bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(192,38,211,0.8)] z-10"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            width: '80%',
            height: '80%',
            margin: '10%',
          }}
        />

        {/* Render Snake */}
        {snake.map((part, i) => (
          <div
            key={i}
            className={`${i === 0 ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)]' : 'bg-cyan-600/60'} rounded-sm z-20`}
            style={{
              gridColumnStart: part.x + 1,
              gridRowStart: part.y + 1,
              width: '100%',
              height: '100%',
              opacity: 1 - (i / (snake.length + 5)),
            }}
          />
        ))}

        {/* Background Grid Pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-5 grid grid-cols-20 grid-rows-20">
          {Array.from({ length: 400 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-slate-100" />
          ))}
        </div>

        {/* Game Over Overlay */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center text-center p-6"
            >
              <h2 className="font-orbitron text-4xl font-bold text-fuchsia-500 mb-2">SYSTEM FAILURE</h2>
              <p className="text-slate-400 mb-8">Tu núcleo ha colapsado. Reintenta la secuencia.</p>
              <button
                onClick={resetGame}
                className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all transform hover:scale-105"
              >
                REINICIAR SISTEMA
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 text-center text-slate-500 text-sm">
        Usa las <span className="text-cyan-400 font-bold">flechas del teclado</span> para maniobrar.
      </div>
    </div>
  );
};

export default SnakeGame;
