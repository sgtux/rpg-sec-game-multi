import type { ComicPanel } from '@/domain/entities/Comic';
import type { ChoiceResult } from '@/domain/entities/GameState';

const valueOf = (result: ChoiceResult, kind: 'moral' | 'heat' | 'reputation') =>
  result.changes.reduce((sum, change) => (change.kind === kind ? sum + change.value : sum), 0);

/** Encenação da consequência, sempre em preto e branco: a cor não julga a decisão. */
export function reactionPanels(result: ChoiceResult): ComicPanel[] {
  const moral = valueOf(result, 'moral');
  const heat = valueOf(result, 'heat');
  const reputation = valueOf(result, 'reputation');

  if (!result.succeeded) {
    return [
      heat > 0
        ? { shot: 'object', object: 'siren', tone: 'grey', set: 'city', fx: 'rain' }
        : { shot: 'object', object: 'alarm', tone: 'grey', set: 'office', sfx: 'Erro!' },
      { shot: 'eyes', who: 'hero', mood: 'shock', tone: 'grey', fx: 'speed', thought: 'Não... não era para ser assim.' },
    ];
  }
  if (moral < 0) {
    return [
      { shot: 'object', object: 'enter', tone: 'grey', set: 'void', sfx: 'Tec!' },
      { shot: 'eyes', who: 'hero', mood: 'sinister', tone: 'grey', thought: heat > 0 ? 'Será que deixei rastros?' : 'Ninguém precisa saber.' },
    ];
  }
  if (reputation < 0) {
    return [
      { shot: 'bust', who: 'boss', mood: 'angry', tone: 'grey', set: 'office' },
      { shot: 'eyes', who: 'hero', mood: 'worried', tone: 'grey', thought: 'Isso vai ter um preço.' },
    ];
  }
  if (moral > 0) {
    return [
      { shot: 'back', tone: 'grey', set: 'city' },
      { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'grey', thought: 'Era a coisa certa a fazer.' },
    ];
  }
  if (result.roll || result.usedTerminal) {
    return [
      { shot: 'object', object: 'enter', tone: 'grey', set: 'void', sfx: 'Tec!' },
      { shot: 'eyes', who: 'hero', mood: 'smile', tone: 'grey', fx: 'speed', thought: 'Consegui.' },
    ];
  }
  return [
    { shot: 'back', tone: 'grey', set: 'corridor' },
    { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'grey', thought: 'E a semana segue.' },
  ];
}

export const promotionPanels = (): ComicPanel[] => [
  { shot: 'bust', who: 'boss', mood: 'smile', tone: 'gold', set: 'meeting', speech: 'O cargo é seu.' },
  { shot: 'back', tone: 'gold', set: 'city' },
  { shot: 'eyes', who: 'hero', mood: 'smile', tone: 'blue', thought: 'Isto é só o começo.' },
];
