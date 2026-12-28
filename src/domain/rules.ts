/** Durações de partida, em semanas, oferecidas ao jogador. */
export const GAME_DURATIONS = [10, 20, 30, 40] as const;
export type GameDuration = (typeof GAME_DURATIONS)[number];
export const DEFAULT_DURATION: GameDuration = 40;
export const CAREER_END_XP = 60;
export const STARTING_CREDITS = 1000;
export const MAX_METER = 10;
export const MAX_SKILL = 6;
export const MAX_LOG_ENTRIES = 40;
/** Ações de quem tem habilidade zero numa tarefa de terminal; cada ponto de habilidade soma uma. */
export const TERMINAL_BASE_ACTIONS = 4;
export const MAX_COMMAND_LENGTH = 160;
export const MAX_TERMINAL_ENTRIES = 120;
