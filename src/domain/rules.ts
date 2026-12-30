/** Durações de partida, em semanas, oferecidas ao jogador. */
export const GAME_DURATIONS = [10, 20, 30, 40, 60] as const;
export type GameDuration = (typeof GAME_DURATIONS)[number];
export const DEFAULT_DURATION: GameDuration = 60;
export const CAREER_END_XP = 170;
export const STARTING_CREDITS = 1000;
export const MAX_METER = 10;
export const MAX_SKILL = 6;
export const STARTING_ENERGY = 8;
/** Com esta energia ou menos, os testes ficam mais difíceis. */
export const TIRED_ENERGY = 2;
export const MAX_FOCUS = 2;
export const PREPARE_COST = 2;
export const PREPARE_BONUS = 2;
/** Semanas até uma lição poder ser cobrada, e intervalo entre as cobranças. */
export const REVIEW_DELAY = 3;
export const REVIEW_INTERVAL = 4;
/** Semanas entre duas recompensas de simulação de crise. */
export const CRISIS_REWARD_INTERVAL = 6;
export const MAX_LOG_ENTRIES = 40;
/** Ações de quem tem habilidade zero numa tarefa de terminal; cada ponto de habilidade soma uma. */
export const TERMINAL_BASE_ACTIONS = 4;
export const MAX_COMMAND_LENGTH = 160;
export const MAX_TERMINAL_ENTRIES = 120;
