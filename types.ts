
export type GameId = 'SNAKE' | 'MEMORY' | 'TIC_TAC_TOE' | 'NEON_RACER' | 'CYBER_STACK' | 'CYBER_CRAFT' | 'NEON_PET' | 'CYBER_DUEL';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPremium: boolean;
  credits: number;
  level: number;
}

export interface Game {
  id: GameId;
  title: string;
  description: string;
  thumbnail: string;
  color: string;
  category?: '2D' | '3D';
  isPremiumOnly?: boolean;
  tags?: string[];
}

export enum GameStatus {
  PLAYING = 'PLAYING',
  WON = 'WON',
  LOST = 'LOST',
  IDLE = 'IDLE'
}
