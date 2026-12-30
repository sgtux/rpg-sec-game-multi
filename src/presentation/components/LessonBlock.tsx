import type { Lesson } from '@/domain/entities/Lesson';
import { findCard } from '@/domain/services/deck';
import { useCatalog } from '../CatalogContext';

interface Props {
  cardId: string;
  lesson: Lesson;
  /** Opção escolhida, quando se acabou de decidir. */
  chosen?: string;
}

/** A explicação de uma situação: conceito, o que se recomenda, por que o resto é pior e a fonte. */
export function LessonBlock({ cardId, lesson, chosen }: Props) {
  const catalog = useCatalog();
  const source = catalog.sources[lesson.source];
  const best = lesson.best.map((index) => findCard(catalog, cardId).choices[index].text);

  return (
    <div className="lesson">
      <p>{lesson.text}</p>
      <dl>
        <dt>{chosen && best.includes(chosen) ? 'Você seguiu a prática recomendada' : 'Prática recomendada'}</dt>
        <dd>{best.join(' · ')}</dd>
        <dt>E as outras opções?</dt>
        <dd>{lesson.others}</dd>
        <dt>Fonte</dt>
        <dd><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a></dd>
      </dl>
    </div>
  );
}
