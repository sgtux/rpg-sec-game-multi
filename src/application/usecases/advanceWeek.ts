import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import { currentLevel, endingFor, findEndReason, levelForXp } from '@/domain/services/career';
import { drawEvent } from '@/domain/services/deck';
import { addLog } from '@/domain/services/log';
import { formatMoney } from '@/domain/services/money';

/** Fecha a semana: paga o salário e segue para o fim, uma promoção, um evento ou a cidade. */
export function advanceWeek(state: GameState, catalog: GameCatalog): GameState {
  if (state.scene.type !== 'result') return state;

  const { salary } = currentLevel(state, catalog);
  const paid = addLog(
    { ...state, credits: state.credits + salary, week: state.week + 1 },
    `Salário da semana: +${formatMoney(salary)}`,
  );
  const next = { ...paid, level: levelForXp(paid.level, paid.xp, catalog) };

  const reason = findEndReason(next, catalog);
  if (reason) {
    return addLog(
      {
        ...next,
        moralHistory: [...next.moralHistory, next.moral],
        scene: { type: 'end', reason },
      },
      `Fim da carreira: ${endingFor(reason, next.moral, catalog).title}`,
    );
  }
  if (next.level > state.level) {
    return addLog(
      { ...next, scene: { type: 'promotion' } },
      `Promoção: ${currentLevel(next, catalog).name}`,
    );
  }
  return drawEvent(next, catalog) ?? { ...next, scene: { type: 'city' } };
}
