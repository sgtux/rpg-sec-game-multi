import type { IconName } from './Card';

export type ComicTone = 'blue' | 'red' | 'green' | 'gold' | 'grey';

export type ComicSet =
  | 'office' | 'servers' | 'city' | 'cafe' | 'room' | 'meeting'
  | 'classroom' | 'stage' | 'corridor' | 'code' | 'void';

export type ComicCharacter =
  | 'hero' | 'colleague' | 'boss' | 'mentor' | 'coworker' | 'youth'
  | 'technician' | 'detective' | 'client' | 'stranger'
  | 'receptionist' | 'attendant' | 'guard' | 'watchman';

export type ComicMood = 'calm' | 'smile' | 'sinister' | 'shock' | 'angry' | 'worried';

export type ComicObject =
  | IconName | 'postit' | 'phone' | 'monitor' | 'alarm' | 'laptop' | 'newspaper' | 'traffic' | 'enter';

export type ComicShot =
  /** Rosto e ombros. */
  | { shot: 'bust'; who: ComicCharacter; mood: ComicMood }
  /** Close dramático no olhar. */
  | { shot: 'eyes'; who: ComicCharacter; mood: ComicMood }
  /** Protagonista de costas, encarando o cenário. */
  | { shot: 'back' }
  /** Dois perfis frente a frente. */
  | { shot: 'duel' }
  | { shot: 'object'; object: ComicObject };

export type ComicPanel = ComicShot & {
  tone: ComicTone;
  set?: ComicSet;
  /** Linhas de velocidade ou chuva sobre o quadro. */
  fx?: 'speed' | 'rain';
  /** Onomatopeia desenhada no quadro. */
  sfx?: string;
  /** Narração, fala ou pensamento. Use textos curtos: cabem cerca de 60 caracteres. */
  caption?: string;
  speech?: string;
  thought?: string;
};
