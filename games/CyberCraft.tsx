
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GRID_SIZE = 8;
const COLORS = ['#06b6d4', '#d946ef', '#10b981', '#f59e0b', '#3b82f6'];

interface CyberCraftProps {
  onBack: () => void;
}

const CyberCraft: React.FC<CyberCraftProps> = ({ onBack }) => {
  const [rotation, setRotation] = useState({ x: -30, y: 45 });
  const [blocks, setBlocks] = useState<{x:number, y:number, z:number, color:string}[]>([]);
  const [activeColor, setActiveColor] = useState(COLORS[0]);

  const addBlock = (x: number, y: number, z: number) => {
    if (blocks.some(b => b.x === x && b.y === y && b.z === z)) return;
    setBlocks([...blocks, { x, y, z, color: activeColor }]);
  };

  const removeBlock = (x: number, y: number, z: number) => {
    setBlocks(blocks.filter(b => !(b.x === x && b.y === y && b.z === z)));
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 overflow-hidden select-none">
      {/* HUD */}
      <div className="absolute top-8 left-8 right-8 z-50 flex justify-between items-center pointer-events-none">
        <button onClick={onBack} className="pointer-events-auto text-slate-400 hover:text-cyan-400 font-orbitron font-black tracking-widest text-xs flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md transition-all">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7"/></svg>
          CLOSE_VOXEL_ENGINE
        </button>
        <div className="pointer-events-auto flex gap-2">
          {COLORS.map(c => (
            <div 
              key={c} 
              onClick={() => setActiveColor(c)}
              className={`w-8 h-8 rounded-lg cursor-pointer transition-all border-2 ${activeColor === c ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-50'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      {/* Control Area */}
      <div className="absolute bottom-12 z-50 flex flex-col items-center gap-2 pointer-events-none">
         <span className="text-cyan-400/50 font-orbitron text-[8px] tracking-[0.5em] mb-4">DRAG_TO_ROTATE // CLICK_GRID_TO_BUILD</span>
         <div className="pointer-events-auto flex gap-4">
            <button onClick={() => setRotation(r => ({...r, y: r.y - 15}))} className="bg-white/5 p-3 rounded-full border border-white/10 hover:bg-cyan-500/20 text-white">L</button>
            <button onClick={() => setRotation(r => ({...r, x: r.x + 15}))} className="bg-white/5 p-3 rounded-full border border-white/10 hover:bg-cyan-500/20 text-white">U</button>
            <button onClick={() => setRotation(r => ({...r, x: r.x - 15}))} className="bg-white/5 p-3 rounded-full border border-white/10 hover:bg-cyan-500/20 text-white">D</button>
            <button onClick={() => setRotation(r => ({...r, y: r.y + 15}))} className="bg-white/5 p-3 rounded-full border border-white/10 hover:bg-cyan-500/20 text-white">R</button>
         </div>
      </div>

      {/* 3D Scene */}
      <div className="relative w-full h-[600px] flex items-center justify-center perspective-[1200px]">
        <motion.div 
          className="relative w-0 h-0 preserve-3d"
          animate={{ rotateX: rotation.x, rotateY: rotation.y }}
          transition={{ type: 'spring', damping: 20 }}
        >
          {/* Floor Grid */}
          <div className="absolute w-[400px] h-[400px] bg-slate-900/40 border border-cyan-500/30 -translate-x-1/2 -translate-y-1/2 rotate-x-90 translate-z-[-25px] grid grid-cols-8 grid-rows-8 opacity-50">
            {Array.from({ length: 64 }).map((_, i) => (
              <div 
                key={i} 
                onClick={() => addBlock(i % 8 - 4, 0, Math.floor(i / 8) - 4)}
                className="border-[0.5px] border-cyan-500/10 hover:bg-cyan-500/20 cursor-pointer" 
              />
            ))}
          </div>

          {/* Blocks */}
          {blocks.map((block, i) => (
            <Voxel key={i} x={block.x} y={block.y} z={block.z} color={block.color} onRemove={() => removeBlock(block.x, block.y, block.z)} onAdd={() => addBlock(block.x, block.y + 1, block.z)} />
          ))}
        </motion.div>
      </div>

      <style>{`
        .preserve-3d { transform-style: preserve-3d; }
        .rotate-x-90 { transform: translateX(-50%) translateY(-50%) rotateX(90deg); }
      `}</style>
    </div>
  );
};

const Voxel = ({ x, y, z, color, onRemove, onAdd }: any) => {
  const size = 50;
  return (
    <div 
      className="absolute preserve-3d transition-transform duration-500" 
      style={{ transform: `translateX(${x * size}px) translateY(${-y * size - 25}px) translateZ(${z * size}px)` }}
    >
      <div className="absolute w-[50px] h-[50px] preserve-3d" onClick={onAdd} onContextMenu={(e) => { e.preventDefault(); onRemove(); }}>
        {/* Cube Faces */}
        <div className="absolute inset-0 bg-current border border-white/20 translate-z-[25px]" style={{ color }} />
        <div className="absolute inset-0 bg-current border border-white/20 translate-z-[-25px] brightness-50" style={{ color }} />
        <div className="absolute inset-0 bg-current border border-white/20 rotate-y-90 translate-x-[25px] brightness-75" style={{ color }} />
        <div className="absolute inset-0 bg-current border border-white/20 rotate-y-[-90deg] translate-x-[-25px] brightness-75" style={{ color }} />
        <div className="absolute inset-0 bg-current border border-white/20 rotate-x-90 translate-y-[-25px] brightness-125" style={{ color }} />
        <div className="absolute inset-0 bg-current border border-white/20 rotate-x-[-90deg] translate-y-[25px] brightness-25" style={{ color }} />
      </div>
    </div>
  );
};

export default CyberCraft;
