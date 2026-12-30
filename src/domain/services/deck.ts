import type { Card, Condition } from '../entities/Card';
import type { GameCatalog } from '../entities/GameCatalog';
import type { Character, GameState } from '../entities/GameState';
import type { RandomSource } from './random';

export function findCard(catalog: GameCatalog, id: string): Card {
  const card = catalog.cards.find((c) => c.id === id);
  if (!card) throw new Error(`Carta desconhecida: ${id}`);
  return card;
}

export function meetsCondition(state: Character, condition: Condition): boolean {
  const { minMoral, maxMoral, minHeat, minReputation } = condition;
  return (
    (minMoral === undefined || state.moral >= minMoral) &&
    (maxMoral === undefined || state.moral <= maxMoral) &&
    (minHeat === undefined || state.heat >= minHeat) &&
    (minReputation === undefined || state.reputation >= minReputation)
  );
}

/** Quantos níveis separam o jogador da faixa da carta; 0 quando está dentro dela. */
function levelDistance(card: Card, level: number): number {
  const [min, max] = card.levels;
  if (level < min) return min - level;
  if (level > max) return level - max;
  return 0;
}

function weightOf(card: Card, state: Character): number {
  if (!card.weight) return 1;
  const { normal, boosted, boostedWhen } = card.weight;
  return meetsCondition(state, boostedWhen) ? boosted : normal;
}

function pickWeighted(cards: Card[], state: Character, random: RandomSource): Card {
  const total = cards.reduce((sum, card) => sum + weightOf(card, state), 0);
  let remaining = random() * total;
  for (const card of cards) {
    remaining -= weightOf(card, state);
    if (remaining <= 0) return card;
  }
  return cards[0];
}

const showCard = (state: Character, card: Card): GameState => ({
  ...state,
  seenCardIds: [...state.seenCardIds, card.id],
  lastCardId: card.id,
  scene: { type: 'card', cardId: card.id },
});

/** Consequência agendada que já venceu, já aberta; null se não houver. */
export function drawScheduled(state: Character, catalog: GameCatalog): GameState | null {
  const due = state.scheduled.find(({ week }) => week <= state.week);
  if (!due) return null;
  const scheduled = state.scheduled.filter((entry) => entry !== due);
  return showCard({ ...state, scheduled }, findCard(catalog, due.cardId));
}

/** Evento especial cuja condição acabou de ser atendida, já aberto; null se não houver. */
export function drawEvent(state: Character, catalog: GameCatalog): GameState | null {
  const event = catalog.cards.find(
    (card) =>
      card.triggeredWhen &&
      !state.seenCardIds.includes(card.id) &&
      levelDistance(card, state.level) === 0 &&
      meetsCondition(state, card.triggeredWhen),
  );
  return event ? showCard(state, event) : null;
}

/** Sorteia uma carta entre as que um NPC oferece. */
export function drawCard(
  state: Character,
  cardIds: string[],
  catalog: GameCatalog,
  random: RandomSource,
): GameState {
  const offered = cardIds.map((id) => findCard(catalog, id));
  let seenCardIds = state.seenCardIds;
  let available = offered.filter((card) => !seenCardIds.includes(card.id));
  if (!available.length) {
    // Este NPC já contou tudo: só o baralho dele recomeça.
    seenCardIds = seenCardIds.filter((id) => !cardIds.includes(id));
    available = offered;
  }
  // Sem carta inédita no nível atual, usa as inéditas do nível mais próximo.
  const closest = Math.min(...available.map((c) => levelDistance(c, state.level)));
  const pool = available.filter((c) => levelDistance(c, state.level) === closest);
  const withoutLast = pool.filter((c) => c.id !== state.lastCardId);
  const card = pickWeighted(withoutLast.length ? withoutLast : pool, state, random);
  return showCard({ ...state, seenCardIds }, card);
}
