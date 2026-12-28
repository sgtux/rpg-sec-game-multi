import type { Card, Choice } from '@/domain/entities/Card';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { Change, GameState, Roll } from '@/domain/entities/GameState';
import { findChoiceBlock, rollCheck } from '@/domain/services/choices';
import { findCard } from '@/domain/services/deck';
import { applyEffects } from '@/domain/services/effects';
import { addLog } from '@/domain/services/log';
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
  const card = findCard(catalog, state.scene.cardId);
  const choice = card.choices[choiceIndex];
  if (!choice || findChoiceBlock(state, choice)) return state;

  if (choice.terminal) {
    const session = openSession(terminalActions(state, choice.terminal, catalog));
    return { ...state, scene: { type: 'terminal', cardId: card.id, choiceIndex, session } };
  }
  const roll = choice.check ? rollCheck(state, choice.check, catalog, random) : null;
  return resolveChoice(state, card, choice, !roll || roll.total >= roll.difficulty, roll);
}

/** Aplica a consequência de uma escolha cujo sucesso já foi decidido. */
export function resolveChoice(
  state: GameState,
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

  const wasTested = roll !== null || choice.terminal !== undefined;
  const suffix = wasTested ? (succeeded ? ' (sucesso)' : ' (falha)') : '';
  return addLog(
    {
      ...affected,
      moralHistory: [...affected.moralHistory, affected.moral],
      scene: {
        type: 'result',
        result: {
          cardId: card.id,
          choiceText: choice.text,
          roll,
          ...(choice.terminal && { usedTerminal: true }),
          succeeded,
          text: outcome.text,
          changes: [...costChange, ...changes],
        },
      },
    },
    choice.text + suffix,
  );
}
