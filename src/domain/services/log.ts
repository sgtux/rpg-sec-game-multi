import type { Character } from '../entities/GameState';
import { MAX_LOG_ENTRIES } from '../rules';

/** Registra no diário, com a entrada mais recente primeiro. */
export const addLog = <T extends Character>(state: T, text: string): T => ({
  ...state,
  log: [{ week: state.week, text }, ...state.log].slice(0, MAX_LOG_ENTRIES),
});
