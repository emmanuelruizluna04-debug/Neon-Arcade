
import React from 'react';
import { User } from '../types';

interface UserPanelProps {
  user: User | null;
  onLogin: () => void;
  onUpgrade: () => void;
}

const UserPanel: React.FC<UserPanelProps> = ({ user, onLogin, onUpgrade }) => {
  return (
    <aside className="w-20 lg:w-72 bg-slate-950 border-r border-white/5 flex flex-col items-center py-8 z-40 transition-all duration-500 overflow-hidden group">
      {/* Profile Section */}
      <div className="mb-12 flex flex-col items-center">
        <div className={`w-12 h-12 lg:w-20 lg:h-20 rounded-2xl overflow-hidden border-2 transition-all p-1 ${user?.isPremium ? 'border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]' : 'border-cyan-500/30'}`}>
          <img 
            src={user?.avatar || 'https://api.dicebear.com/7.x/shapes/svg?seed=placeholder'} 
            className="w-full h-full rounded-xl"
            alt="User"
          />
        </div>
        <div className="hidden lg:block mt-4 text-center">
          <h3 className="font-orbitron font-bold text-sm tracking-tight">{user ? user.name : 'GUEST_01'}</h3>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{user?.isPremium ? 'Cyber Premium' : 'Free Core'}</span>
        </div>
      </div>

      {/* Stats Section */}
      <div className="flex-1 w-full px-6 space-y-8">
        <div className="hidden lg:block space-y-4">
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 group-hover:border-cyan-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Neon Credits</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="font-orbitron font-bold text-cyan-400">{user?.credits || 0} NC</span>
            </div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 group-hover:border-fuchsia-500/20 transition-all">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">System Level</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></div>
              <span className="font-orbitron font-bold text-fuchsia-500">LVL {user?.level || 1}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full px-4 lg:px-6 space-y-3">
        {!user ? (
          <button 
            onClick={onLogin}
            className="w-full py-3 bg-cyan-500 rounded-xl flex items-center justify-center text-slate-950 hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 group"
          >
            <svg className="w-5 h-5 lg:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            <span className="hidden lg:inline font-bold text-xs">LOGIN</span>
          </button>
        ) : !user.isPremium ? (
          <button 
            onClick={onUpgrade}
            className="w-full py-3 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
          >
            <svg className="w-5 h-5 lg:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="hidden lg:inline font-bold text-xs">UPGRADE</span>
          </button>
        ) : (
          <div className="w-full py-3 bg-slate-900 rounded-xl flex items-center justify-center text-amber-500 border border-amber-500/50">
             <span className="hidden lg:inline font-bold text-xs tracking-widest uppercase">Premium Hub</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default UserPanel;
