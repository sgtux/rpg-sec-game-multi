import { useEffect, useRef } from 'react';
import type { Scene } from '@/domain/entities/GameState';
import { useCatalog } from '../CatalogContext';
import { useSceneFocus } from '../hooks/useSceneFocus';

interface Props {
  scene: Extract<Scene, { type: 'review' }>;
  onAnswer: (index: number) => void;
  onNext: () => void;
}

/** Pergunta sobre algo visto semanas antes: lembrar depois de um tempo fixa melhor do que reler. */
export function ReviewScene({ scene: { cardId, order, answer }, onAnswer, onNext }: Props) {
  const { concept, text, review } = useCatalog().lessons[cardId];
  const titleRef = useSceneFocus<HTMLHeadingElement>();
  const nextRef = useRef<HTMLButtonElement>(null);
  const isAnswered = answer !== null;

  useEffect(() => {
    if (isAnswered) nextRef.current?.focus();
  }, [isAnswered]);

  return (
    <article className="page sheet">
      <header className="page-head">
        <div className="page-meta"><span>Hora de lembrar</span><span>{concept}</span></div>
        <h2 ref={titleRef} tabIndex={-1}>{review.question}</h2>
      </header>
      <div className="choices">
        {order.map((option, i) => (
          <button
            key={option}
            className={`choice ${isAnswered && option === 0 ? 'right' : ''} ${answer === i && option !== 0 ? 'wrong' : ''}`}
            type="button"
            disabled={isAnswered}
            onClick={() => onAnswer(i)}
          >
            <span className="n">{i + 1}</span>
            <span className="t">{review.options[option]}</span>
          </button>
        ))}
      </div>
      {isAnswered && (
        <div role="status">
          <p>
            <b>{order[answer] === 0 ? 'Isso mesmo. +1 experiência.' : 'Não é essa. A pergunta volta mais tarde.'}</b> {text}
          </p>
          <button ref={nextRef} className="btn" type="button" onClick={onNext}>Voltar para a cidade</button>
        </div>
      )}
    </article>
  );
}
