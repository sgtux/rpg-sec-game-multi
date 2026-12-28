import type { IconName } from '@/domain/entities/Card';
import type { ComicPanel } from '@/domain/entities/Comic';

/** Divide a narração entre os dois primeiros quadros, sem cortar frases nem falas entre aspas. */
export function splitStory(text: string): [string, string?] {
  const breaks = [...text.matchAll(/[.!?…”]\s+(?=[\p{Lu}“])/gu)]
    .map((match) => match.index + match[0].length)
    .filter((index) => {
      const before = text.slice(0, index);
      return before.split('“').length === before.split('”').length;
    });
  if (!breaks.length) return [text];
  const middle = text.length / 2;
  const cut = breaks.reduce((best, index) =>
    Math.abs(index - middle) < Math.abs(best - middle) ? index : best,
  );
  return [text.slice(0, cut).trim(), text.slice(cut).trim()];
}

/** Página genérica para cartas que ainda não têm roteiro próprio. */
export const fallbackPanels = (icon: IconName): ComicPanel[] => [
  { shot: 'object', object: icon, tone: 'gold', set: 'office' },
  { shot: 'back', tone: 'grey', set: 'city' },
  { shot: 'eyes', who: 'hero', mood: 'calm', tone: 'grey', thought: 'O que devo fazer?' },
];
