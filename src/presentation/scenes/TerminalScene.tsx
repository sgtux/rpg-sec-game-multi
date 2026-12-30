import { useEffect, useRef, useState, type SubmitEvent, type KeyboardEvent } from 'react';
import type { TerminalCheck, TerminalSession } from '@/domain/entities/Terminal';
import { MAX_COMMAND_LENGTH } from '@/domain/rules';
import { findTask, isObjectiveDone } from '@/domain/services/terminal/session';
import { useCatalog } from '../CatalogContext';

interface Props {
  title: string;
  check: TerminalCheck;
  session: TerminalSession;
  onRun: (line: string) => void;
  onFinish: () => void;
}

/** Terminal simulado. O servidor interpreta cada linha; aqui só se digita e se lê. */
export function TerminalScene({ title, check, session, onRun, onFinish }: Props) {
  const task = findTask(useCatalog(), check.task);
  const [line, setLine] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  /** Posição no histórico; igual ao tamanho dele quando se digita uma linha nova. */
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const finishRef = useRef<HTMLButtonElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const { outcome, transcript, actionsLeft } = session;
  const prompt = `${task.user}@${task.hostname}:~$`;

  useEffect(() => {
    (outcome ? finishRef : inputRef).current?.focus();
  }, [outcome]);

  useEffect(() => {
    const screen = screenRef.current!;
    screen.scrollTop = screen.scrollHeight;
  }, [transcript]);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const command = line.trim();
    if (!command) return;
    const next = [...history, command];
    setHistory(next);
    setCursor(next.length);
    setLine('');
    onRun(command);
  }

  function handleKeyDown(event: KeyboardEvent) {
    const move = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
    const next = cursor + move;
    if (!move || next < 0 || next > history.length) return;
    event.preventDefault();
    setCursor(next);
    setLine(history[next] ?? '');
  }

  return (
    <article className="terminal">
      <header>
        <h2>{title}</h2>
        <p>{task.briefing}</p>
        <ul aria-label="Objetivos">
          {task.objectives.map((objective) => {
            const done = isObjectiveDone(session, objective);
            return (
              <li key={objective.event} className={done ? 'done' : undefined}>
                <span aria-hidden="true">{done ? '[x]' : '[ ]'}</span> {objective.text}
                {objective.optional && <small> (opcional)</small>}
                {done && <span className="sr-only"> (feito)</span>}
              </li>
            );
          })}
        </ul>
      </header>
      <div
        ref={screenRef}
        className="terminal-screen"
        role="log"
        tabIndex={0}
        aria-label="Saída do terminal"
        onClick={() => !window.getSelection()?.toString() && inputRef.current?.focus()}
      >
        {transcript.map(({ kind, text }, i) => (
          <pre key={i} className={kind}>
            {kind === 'input' && <b>{prompt} </b>}
            {text}
          </pre>
        ))}
      </div>
      {outcome ? (
        <footer>
          <b className={outcome}>{outcome === 'success' ? 'Tarefa concluída' : 'Tarefa não concluída'}</b>
          <button ref={finishRef} className="btn" type="button" onClick={onFinish}>Ver o que aconteceu</button>
        </footer>
      ) : (
        <>
          <form onSubmit={handleSubmit}>
            <label htmlFor="terminal-line">{prompt}</label>
            <input
              ref={inputRef}
              id="terminal-line"
              type="text"
              value={line}
              maxLength={MAX_COMMAND_LENGTH}
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              onChange={(event) => setLine(event.target.value)}
              onKeyDown={handleKeyDown}
            />
          </form>
          <footer>
            <span aria-live="polite">Ações restantes: <b>{actionsLeft}</b></span>
            <button className="btn ghost" type="button" onClick={() => onRun('exit')}>Desistir</button>
          </footer>
        </>
      )}
    </article>
  );
}
