import type { LogEntry } from '@/domain/entities/GameState';

const VISIBLE_ENTRIES = 7;

export function Diary({ entries }: { entries: LogEntry[] }) {
  return (
    <section className="diary" aria-label="Diário">
      <h3>Diário de bordo</h3>
      <ol>
        {entries.slice(0, VISIBLE_ENTRIES).map((entry, i) => (
          <li key={i}><b>sem. {entry.week}</b><span>{entry.text}</span></li>
        ))}
      </ol>
    </section>
  );
}
