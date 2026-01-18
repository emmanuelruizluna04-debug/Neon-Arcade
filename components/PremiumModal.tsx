
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ isOpen, onClose, onPurchase }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#020617]/95">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="w-full max-w-2xl bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-amber-500/30 rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.2)]"
          >
            <div className="relative p-10">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <span className="font-orbitron text-9xl font-black">PRO</span>
              </div>
              
              <div className="mb-8">
                <span className="bg-amber-500 text-black text-[10px] font-black px-4 py-1 rounded-full tracking-widest uppercase mb-4 inline-block shadow-lg shadow-amber-500/50">
                  Recommended Upgrade
                </span>
                <h2 className="font-orbitron text-5xl font-black text-white italic tracking-tighter">CYBER_PASS v1.0</h2>
                <p className="text-amber-500/80 font-bold tracking-[0.2em] mt-2">EVOLUCIONA TU EXPERIENCIA DIGITAL</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="space-y-4">
                  {[
                    'Acceso a Módulos 3D (Racer/Stack)',
                    'Multiplicador x2 de Neon Credits',
                    'Dificultad "Overclock" desbloqueada',
                    'Perfil con Aura de Neón Dorada',
                    'Cero Latencia Publicitaria'
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-300">
                      <div className="w-5 h-5 bg-amber-500/10 rounded flex items-center justify-center border border-amber-500/40">
                         <svg className="w-3 h-3 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                         </svg>
                      </div>
                      <span className="text-sm font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-center text-center">
                   <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Un pago único</div>
                   <div className="text-5xl font-orbitron font-black text-white mb-2">$9.99</div>
                   <div className="text-[10px] text-slate-500 italic">Precios en Credits: 5000 NC</div>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={onPurchase}
                  className="flex-1 py-5 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-orbitron font-black text-lg rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all transform hover:scale-[1.02] hover:brightness-110 active:scale-95"
                >
                  UPGRADE_NOW
                </button>
                <button
                  onClick={onClose}
                  className="px-8 border border-white/10 text-slate-400 font-bold rounded-2xl hover:bg-white/5 transition-all"
                >
                  SKIP
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PremiumModal;
