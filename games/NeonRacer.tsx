
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const OBSTACLE_SPAWN_RATE = 1500;
const INITIAL_SPEED = 5;

interface Obstacle {
  id: number;
  x: number; // -1 (left), 0 (center), 1 (right)
  z: number; // distance 0 to 100
}

interface NeonRacerProps {
  onBack: () => void;
}

const NeonRacer: React.FC<NeonRacerProps> = ({ onBack }) => {
  const [score, setScore] = useState(0);
  const [playerX, setPlayerX] = useState(0); // -1, 0, 1
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const requestRef = useRef<number>(null);
  const speedRef = useRef(INITIAL_SPEED);
  const lastSpawnTime = useRef(0);

  const spawnObstacle = useCallback(() => {
    const lane = Math.floor(Math.random() * 3) - 1;
    setObstacles(prev => [...prev, { id: Date.now(), x: lane, z: 100 }]);
  }, []);

  const updateGame = useCallback((time: number) => {
    if (isGameOver || !gameActive) return;

    if (time - lastSpawnTime.current > OBSTACLE_SPAWN_RATE / (speedRef.current / 5)) {
      spawnObstacle();
      lastSpawnTime.current = time;
    }

    setObstacles(prev => {
      const updated = prev.map(obs => ({ ...obs, z: obs.z - speedRef.current / 5 }));
      
      // Check collision
      const colliding = updated.find(obs => obs.z < 5 && obs.z > -5 && obs.x === playerX);
      if (colliding) {
        setIsGameOver(true);
        return updated;
      }

      // Filter passed obstacles
      const filtered = updated.filter(obs => obs.z > -10);
      if (filtered.length < updated.length) {
        setScore(s => s + 1);
        speedRef.current += 0.05;
      }
      return filtered;
    });

    requestRef.current = requestAnimationFrame(updateGame);
  }, [gameActive, isGameOver, playerX, spawnObstacle]);

  useEffect(() => {
    if (gameActive && !isGameOver) {
      requestRef.current = requestAnimationFrame(updateGame);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameActive, isGameOver, updateGame]);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setPlayerX(prev => Math.max(-1, prev - 1));
      if (e.key === 'ArrowRight') setPlayerX(prev => Math.min(1, prev + 1));
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, []);

  const startGame = () => {
    setScore(0);
    setObstacles([]);
    setIsGameOver(false);
    setGameActive(true);
    speedRef.current = INITIAL_SPEED;
    lastSpawnTime.current = performance.now();
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* HUD */}
      <div className="absolute top-8 left-8 right-8 z-50 flex justify-between items-start pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors font-orbitron font-bold uppercase tracking-widest text-xs"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          EXIT_SYSTEM
        </button>
        <div className="text-right">
          <div className="text-slate-500 text-xs font-bold font-orbitron">DISTANCE</div>
          <div className="text-4xl font-orbitron font-black text-amber-500 neon-text-amber">{score}m</div>
        </div>
      </div>

      {/* 3D Container */}
      <div className="relative w-full h-[600px] perspective-[800px] overflow-hidden">
        {/* Horizon / Sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-amber-900/20" />
        
        {/* Ground Rejilla */}
        <div 
          className="absolute top-1/2 left-[-50%] w-[200%] h-[200%] bg-slate-950 origin-top rotate-x-[75deg]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(245, 158, 11, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(245, 158, 11, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            animation: gameActive && !isGameOver ? 'grid-move 2s linear infinite' : 'none'
          }}
        />

        {/* Road Lanes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[1000px] origin-top rotate-x-[75deg] flex justify-between px-4">
            <div className="w-1 h-full bg-amber-500/20" />
            <div className="w-1 h-full bg-amber-500/20" />
            <div className="w-1 h-full bg-amber-500/20" />
            <div className="w-1 h-full bg-amber-500/20" />
        </div>

        {/* Obstacles */}
        <div className="absolute inset-0 pointer-events-none">
          {obstacles.map(obs => (
            <div
              key={obs.id}
              className="absolute bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.8)] border-2 border-red-400 rounded-sm"
              style={{
                left: `${50 + obs.x * 15 * (obs.z / 100 + 0.1)}%`,
                top: `${50 + (100 - obs.z) * 0.5}%`,
                width: `${100 * (obs.z / 100 + 0.2)}px`,
                height: `${40 * (obs.z / 100 + 0.2)}px`,
                transform: 'translate(-50%, -100%)',
                opacity: obs.z / 100 + 0.2,
                zIndex: Math.floor(100 - obs.z)
              }}
            />
          ))}
        </div>

        {/* Player Car */}
        <div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-[101] transition-all duration-200"
          style={{ transform: `translateX(calc(-50% + ${playerX * 120}px))` }}
        >
          <div className="w-24 h-12 bg-amber-500 rounded-lg shadow-[0_10px_40px_rgba(245,158,11,0.6)] relative border-2 border-white/20">
            <div className="absolute -top-1 left-4 right-4 h-2 bg-slate-900 rounded-t-lg" /> {/* Cabina */}
            <div className="absolute top-2 left-2 w-4 h-2 bg-blue-300 rounded-full blur-[2px]" /> {/* Focos */}
            <div className="absolute top-2 right-2 w-4 h-2 bg-blue-300 rounded-full blur-[2px]" />
          </div>
        </div>
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {!gameActive && !isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md"
          >
            <div className="text-center">
              <h2 className="font-orbitron text-6xl font-black text-amber-500 mb-8 tracking-tighter italic">NEON_RACER</h2>
              <button
                onClick={startGame}
                className="px-12 py-4 bg-amber-500 text-slate-950 font-orbitron font-black text-xl rounded-sm hover:scale-110 transition-transform shadow-[0_0_30px_rgba(245,158,11,0.5)]"
              >
                INITIALIZE_ENGINE
              </button>
            </div>
          </motion.div>
        )}

        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-red-950/90 backdrop-blur-xl"
          >
            <div className="text-center">
              <h2 className="font-orbitron text-6xl font-black text-white mb-2 tracking-tighter">CRASH_DETECTED</h2>
              <p className="text-red-400 font-orbitron tracking-[0.5em] mb-12">SYSTEM_TOTAL_FAILURE</p>
              <div className="text-2xl font-orbitron text-white mb-8">FINAL DISTANCE: {score}M</div>
              <button
                onClick={startGame}
                className="px-12 py-4 border-2 border-white text-white font-orbitron font-black text-xl rounded-sm hover:bg-white hover:text-red-950 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
              >
                REBOOT_SYSTEM
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes grid-move {
          from { background-position: 0 0; }
          to { background-position: 0 80px; }
        }
        .rotate-x-[75deg] {
          transform: perspective(800px) rotateX(75deg);
        }
      `}</style>
    </div>
  );
};

export default NeonRacer;
