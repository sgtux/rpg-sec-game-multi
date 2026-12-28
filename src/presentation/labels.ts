import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { Change } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { alignmentOf, type Alignment } from '@/domain/services/career';
import type { ChoiceBlock } from '@/domain/services/choices';
import { formatMoney } from '@/domain/services/money';

export const SKILL_LABELS: Record<SkillId, string> = {
  programming: 'Programação',
  network: 'Redes',
  social: 'Eng. social',
  crypto: 'Criptografia',
  forensics: 'Forense',
};

const ALIGNMENT_LABELS: Record<Alignment, string> = {
  white: 'White hat',
  grey: 'Grey hat',
  black: 'Black hat',
};

export const alignmentLabel = (moral: number) => ALIGNMENT_LABELS[alignmentOf(moral)];

export const moralLabel = (moral: number) =>
  `${moral > 0 ? '+' : ''}${moral} · ${alignmentLabel(moral)}`;

const METER_LABELS = {
  moral: 'Moralidade',
  reputation: 'Reputação',
  heat: 'Procurado',
  xp: 'experiência',
};

export function changeLabel(change: Change, catalog: GameCatalog): string {
  if (change.kind === 'item') return `Novo: ${catalog.items[change.item].name}`;
  const sign = change.value > 0 ? '+' : '\u2212';
  const amount = Math.abs(change.value);
  if (change.kind === 'credits') return `${sign}${formatMoney(amount)}`;
  const label = change.kind === 'skill' ? SKILL_LABELS[change.skill] : METER_LABELS[change.kind];
  return `${sign}${amount} ${label}`;
}

export function choiceBlockLabel(block: ChoiceBlock, catalog: GameCatalog): string {
  switch (block.reason) {
    case 'item':
      return `Precisa de: ${catalog.items[block.item].name}`;
    case 'reputation':
      return `Reputação ${block.required} ou mais`;
    case 'credits':
      return `Faltam ${formatMoney(block.missing)}`;
  }
}
