import type { Card, Choice } from '@/domain/entities/Card';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { Change, GameState, Roll } from '@/domain/entities/GameState';
import { findChoiceBlock, rollCheck } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import { applyEffects } from '@/domain/services/effects';
import { addLog } from '@/domain/services/log';
import { learn } from '@/domain/services/notebook';
import type { RandomSource } from '@/domain/services/random';
import { openSession, terminalActions } from '@/domain/services/terminal/session';

/**
 * Resolve uma escolha da carta atual, ou abre o terminal quando ela pede um.
 * Escolhas inválidas ou bloqueadas não alteram o estado.
 */
export function chooseOption(
  state: GameState,
  choiceIndex: number,
  catalog: GameCatalog,
  random: RandomSource,
): GameState {
  if (state.scene.type !== 'card') return state;
  const { cardId, prepared = false } = state.scene;
  const card = findCard(catalog, cardId);
  const choice = card.choices[choiceIndex];
  if (!choice || findChoiceBlock(state, choice)) return state;

  if (choice.terminal) {
    const session = openSession(terminalActions(state, choice.terminal, catalog, prepared));
    return { ...state, scene: { type: 'terminal', cardId: card.id, choiceIndex, session } };
  }
  if (choice.exercise) {
    return { ...state, scene: { type: 'exercise', cardId: card.id, choiceIndex, report: null } };
  }
  const roll = choice.check ? rollCheck(state, choice.check, catalog, random, prepared) : null;
  return resolveChoice(roll ? { ...state, focus: 0 } : state, catalog, card, choice, !roll || roll.total >= roll.difficulty, roll);
}

/** Aplica a consequência de uma escolha cujo sucesso já foi decidido. */
export function resolveChoice(
  state: GameState,
  catalog: GameCatalog,
  card: Card,
  choice: Choice,
  succeeded: boolean,
  roll: Roll | null,
): GameState {
  const outcome = succeeded ? choice.success : (choice.failure ?? choice.success);

  const cost = choice.cost ?? 0;
  const costChange: Change[] = cost ? [{ kind: 'credits', value: -cost }] : [];
  const paid = { ...state, credits: state.credits - cost };
  const { state: affected, changes } = applyEffects(paid, outcome.effects);

  const wasTask = choice.terminal !== undefined || choice.exercise !== undefined;
  const wasTested = roll !== null || wasTask;
  const suffix = wasTested ? (succeeded ? ' (sucesso)' : ' (falha)') : '';
  return addLog(
    {
      ...learn(affected, card.id, catalog),
      moralHistory: [...affected.moralHistory, affected.moral],
      scene: {
        type: 'result',
        result: {
          cardId: card.id,
          choiceText: choice.text,
          roll,
          ...(wasTask && { usedTerminal: true }),
          succeeded,
          text: outcome.text,
          changes: [...costChange, ...changes],
        },
      },
    },
    choice.text + suffix,
  );
}
