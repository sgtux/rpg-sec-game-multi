import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { MAX_CHAT_LENGTH } from '@/application/city/City';
import type { LoggedLine } from '../hooks/useCity';

/** Conversa da cidade. Enter abre a escrita; Enter vazio ou Esc devolve o controle ao mapa. */
export function Chat({ lines, onSay }: { lines: LoggedLine[]; onSay: (text: string) => void }) {
  const [text, setText] = useState('');
  const listRef = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [lines]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const isIdle = document.activeElement === document.body || document.activeElement === null;
      if (event.key !== 'Enter' || !isIdle) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (text.trim()) onSay(text);
    setText('');
    inputRef.current?.blur();
  }

  return (
    <section className="chat" aria-label="Conversa">
      <ol ref={listRef} role="log" tabIndex={0} aria-label="Mensagens">
        {lines.map((line) => (
          <li key={line.key} className={line.speaker ? undefined : 'system'}>
            {line.speaker && <b>{line.speaker}: </b>}
            {line.text}
          </li>
        ))}
      </ol>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={text}
          maxLength={MAX_CHAT_LENGTH}
          autoComplete="off"
          aria-label="Mensagem para a cidade"
          placeholder="Aperte Enter para conversar"
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => event.key === 'Escape' && event.currentTarget.blur()}
        />
        <button className="btn ghost" type="submit">Enviar</button>
      </form>
    </section>
  );
}
