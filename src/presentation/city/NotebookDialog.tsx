import type { Character } from '@/domain/entities/GameState';
import { PILLARS } from '@/domain/entities/Lesson';
import { useCatalog } from '../CatalogContext';
import { LessonBlock } from '../components/LessonBlock';
import { PanelDialog } from '../components/PanelDialog';
import { PILLAR_LABELS } from '../labels';

/** Tudo o que o personagem já aprendeu, pelas seis funções do NIST CSF 2.0. */
export function NotebookDialog({ character, onClose }: { character: Character; onClose: () => void }) {
  const { lessons, glossary } = useCatalog();
  const { notebook } = character;
  const reviewed = notebook.filter((entry) => entry.reviewed).length;

  return (
    <PanelDialog title="Caderno" onClose={onClose}>
      <p>
        {notebook.length} de {Object.keys(lessons).length} conceitos vistos, {reviewed} lembrados em revisão.
        As seções seguem as funções do NIST CSF 2.0, um guia usado para organizar a segurança de uma empresa.
      </p>
      {PILLARS.map((pillar) => {
        const all = Object.values(lessons).filter((lesson) => lesson.pillar === pillar).length;
        const learned = notebook.filter(({ cardId }) => lessons[cardId].pillar === pillar);
        return (
          <section key={pillar} className="pillar">
            <h3>{PILLAR_LABELS[pillar].name} <small>{learned.length} de {all}</small></h3>
            <p>{PILLAR_LABELS[pillar].meaning}</p>
            {learned.map(({ cardId, week, reviewed: remembered }) => (
              <details key={cardId}>
                <summary>
                  {lessons[cardId].concept}
                  <small>semana {week}{remembered && ', lembrado'}</small>
                </summary>
                <LessonBlock cardId={cardId} lesson={lessons[cardId]} />
              </details>
            ))}
          </section>
        );
      })}
      <section className="pillar">
        <h3>Glossário <small>{glossary.length} termos</small></h3>
        <details>
          <summary>Ver os termos</summary>
          <dl className="glossary">
            {glossary.map(({ term, meaning }) => (
              <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>
            ))}
          </dl>
        </details>
      </section>
    </PanelDialog>
  );
}
