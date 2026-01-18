
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BLOCK_HEIGHT = 20;
const INITIAL_WIDTH = 120;
const INITIAL_SPEED = 2.5;

interface Block {
  id: number;
  width: number;
  x: number;
  y: number; // stack level
  color: string;
}

interface CyberStackProps {
  onBack: () => void;
}

const CyberStack: React.FC<CyberStackProps> = ({ onBack }) => {
  const [stack, setStack] = useState<Block[]>([
    { id: 0, width: INITIAL_WIDTH, x: 0, y: 0, color: '#10b981' }
  ]);
  const [currentBlock, setCurrentBlock] = useState({ x: -150, width: INITIAL_WIDTH });
  const [direction, setDirection] = useState(1);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const [score, setScore] = useState(0);
  
  const speedRef = useRef(INITIAL_SPEED);
  const requestRef = useRef<number>(null);

  const moveBlock = useCallback(() => {
    if (isGameOver || !gameActive) return;

    setCurrentBlock(prev => {
      let newX = prev.x + direction * speedRef.current;
      if (newX > 150) {
        setDirection(-1);
        newX = 150;
      } else if (newX < -150) {
        setDirection(1);
        newX = -150;
      }
      return { ...prev, x: newX };
    });

    requestRef.current = requestAnimationFrame(moveBlock);
  }, [direction, gameActive, isGameOver]);

  useEffect(() => {
    if (gameActive && !isGameOver) {
      requestRef.current = requestAnimationFrame(moveBlock);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameActive, isGameOver, moveBlock]);

  const placeBlock = () => {
    if (isGameOver || !gameActive) return;

    const topBlock = stack[stack.length - 1];
    const diff = currentBlock.x - topBlock.x;
    
    if (Math.abs(diff) >= topBlock.width) {
      setIsGameOver(true);
      return;
    }

    const newWidth = topBlock.width - Math.abs(diff);
    const newX = topBlock.x + (diff / 2);
    
    const newBlock: Block = {
      id: Date.now(),
      width: newWidth,
      x: newX,
      y: stack.length,
      color: `hsl(${150 + stack.length * 5}, 70%, 50%)`
    };

    setStack(prev => [...prev, newBlock]);
    setScore(s => s + 1);
    setCurrentBlock({ x: -150, width: newWidth });
    setDirection(1);
    speedRef.current = Math.min(8, INITIAL_SPEED + (stack.length * 0.15));
  };

  const startGame = () => {
    setStack([{ id: 0, width: INITIAL_WIDTH, x: 0, y: 0, color: '#10b981' }]);
    setCurrentBlock({ x: -150, width: INITIAL_WIDTH });
    setDirection(1);
    setIsGameOver(false);
    setGameActive(true);
    setScore(0);
    speedRef.current = INITIAL_SPEED;
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-950 overflow-hidden" onClick={placeBlock}>
      {/* HUD */}
      <div className="absolute top-8 left-8 right-8 z-50 flex justify-between items-start pointer-events-none">
        <button
          onClick={(e) => { e.stopPropagation(); onBack(); }}
          className="pointer-events-auto flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors font-orbitron font-bold uppercase tracking-widest text-xs"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          TERMINATE_PROC
        </button>
        <div className="text-right">
          <div className="text-slate-500 text-xs font-bold font-orbitron">CORE_STACK</div>
          <div className="text-4xl font-orbitron font-black text-emerald-500 neon-text-emerald">{score}</div>
        </div>
      </div>

      {/* Isometric Scene */}
      <div className="relative w-full h-[600px] flex items-end justify-center pb-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute bottom-0 w-full h-1 bg-emerald-500 blur-md" />
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-emerald-500/20 rotate-45" />
          <div className="absolute top-1/2 right-1/4 w-64 h-64 border border-emerald-500/10 -rotate-12" />
        </div>

        <div className="relative w-[400px] transition-transform duration-500" style={{ transform: `translateY(${Math.max(0, (stack.length - 10) * BLOCK_HEIGHT)}px)` }}>
           {/* Static Stack */}
           {stack.map((block) => (
             <div
               key={block.id}
               className="absolute left-1/2 transition-all duration-300"
               style={{
                 width: block.width,
                 height: BLOCK_HEIGHT,
                 backgroundColor: block.color,
                 bottom: block.y * BLOCK_HEIGHT,
                 transform: `translateX(calc(-50% + ${block.x}px)) rotateX(45deg) rotateZ(45deg)`,
                 boxShadow: `10px 10px 30px rgba(0,0,0,0.5), 0 0 10px ${block.color}44`,
                 zIndex: block.y,
                 border: '1px solid rgba(255,255,255,0.1)'
               }}
             />
           ))}

           {/* Moving Block */}
           {!isGameOver && gameActive && (
             <div
               className="absolute left-1/2"
               style={{
                 width: currentBlock.width,
                 height: BLOCK_HEIGHT,
                 backgroundColor: '#fff',
                 bottom: stack.length * BLOCK_HEIGHT,
                 transform: `translateX(calc(-50% + ${currentBlock.x}px)) rotateX(45deg) rotateZ(45deg)`,
                 boxShadow: '0 0 20px #fff',
                 zIndex: stack.length,
                 opacity: 0.9
               }}
             />
           )}
        </div>
      </div>

      <AnimatePresence>
        {!gameActive && !isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md"
          >
            <div className="text-center p-8 border border-emerald-500/30 rounded-3xl bg-emerald-500/5">
              <h2 className="font-orbitron text-5xl font-black text-emerald-500 mb-4 tracking-tighter">CYBER_STACK</h2>
              <p className="text-slate-400 mb-12 max-w-xs mx-auto">Sincroniza el núcleo. Haz clic para soltar cada fragmento del sistema.</p>
              <button
                onClick={(e) => { e.stopPropagation(); startGame(); }}
                className="px-12 py-4 bg-emerald-500 text-slate-950 font-orbitron font-black text-xl rounded-full hover:scale-110 transition-transform shadow-[0_0_30px_rgba(16,185,129,0.5)]"
              >
                CONNECT_CORE
              </button>
            </div>
          </motion.div>
        )}

        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/95"
          >
            <div className="text-center">
              <h2 className="font-orbitron text-7xl font-black text-white mb-2 italic">STABILITY_LOST</h2>
              <p className="text-emerald-500 font-bold tracking-[0.3em] mb-12">MAX_STACK_HEIGHT: {score}</p>
              <button
                onClick={(e) => { e.stopPropagation(); startGame(); }}
                className="px-12 py-4 border-2 border-emerald-500 text-emerald-500 font-orbitron font-black text-xl rounded-full hover:bg-emerald-500 hover:text-slate-950 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)]"
              >
                RESTORE_DATABASE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-10 text-slate-600 font-orbitron text-[10px] tracking-[0.4em] pointer-events-none">
        CLICK_OR_TAP_TO_STACK
      </div>
      
      <style>{`
        .rotateX-45 { transform: rotateX(45deg); }
      `}</style>
    </div>
  );
};

export default CyberStack;
