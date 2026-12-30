import type { NewGameInput } from '@/application/usecases/startGame';
import type { OriginId } from '@/domain/entities/Career';
import { CRISIS_ROLES, type CrisisRole } from '@/domain/entities/Crisis';
import { OUTFIT_IDS } from '@/domain/entities/World';
import { GAME_DURATIONS } from '@/domain/rules';
import type { ClientMessages, EnterOptions } from '../network/protocol';

// Nada do que chega pela rede é confiável: cada leitura devolve null se o formato não servir.

type Loose = Record<string, unknown>;
const isObject = (value: unknown): value is Loose => typeof value === 'object' && value !== null;
const oneOf = <T>(options: readonly T[], value: unknown): value is T => options.includes(value as T);
const isUint32 = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 0xffffffff;

const ORIGIN_IDS: OriginId[] = ['auto', 'fac', 'cur'];

export const isToken = (value: unknown): value is string =>
  typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);

function readNewGame(value: unknown): NewGameInput | null {
  if (!isObject(value)) return null;
  const { playerName, originId, maxWeeks, outfit } = value;
  if (typeof playerName !== 'string' || playerName.length > 100) return null;
  if (!oneOf(ORIGIN_IDS, originId) || !oneOf(GAME_DURATIONS, maxWeeks) || !oneOf(OUTFIT_IDS, outfit)) return null;
  return { playerName, originId, maxWeeks, outfit };
}

export function readEnterOptions(value: unknown): EnterOptions | null {
  if (!isObject(value) || !isToken(value.token)) return null;
  if (value.newGame === undefined) return { token: value.token };
  const newGame = readNewGame(value.newGame);
  return newGame && { token: value.token, newGame };
}

export function readMove(value: unknown): ClientMessages['move'] | null {
  if (!isObject(value)) return null;
  const { x, y, heading, sequence, at } = value;
  // Number.isFinite também recusa o que não for número.
  if (![x, y, heading].every(Number.isFinite) || Math.abs(heading as number) > 10) return null;
  if (!isUint32(sequence) || !isUint32(at)) return null;
  return { x: x as number, y: y as number, heading: heading as number, sequence, at };
}

export const readString = (value: unknown, key: string): string | null =>
  isObject(value) && typeof value[key] === 'string' ? value[key] : null;

export const readIndex = (value: unknown): number | null =>
  isObject(value) && Number.isInteger(value.index) ? (value.index as number) : null;

export const readRole = (value: unknown): CrisisRole | null =>
  isObject(value) && oneOf(CRISIS_ROLES, value.role) ? value.role : null;

const MAX_ANSWERS = 60;
export function readAnswers(value: unknown): number[] | null {
  if (!isObject(value) || !Array.isArray(value.answers) || value.answers.length > MAX_ANSWERS) return null;
  const answers: unknown[] = value.answers;
  return answers.every((answer): answer is number => Number.isInteger(answer) && (answer as number) >= 0) ? answers : null;
}
