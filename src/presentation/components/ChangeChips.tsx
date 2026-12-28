import type { Change } from '@/domain/entities/GameState';
import { useCatalog } from '../CatalogContext';
import { changeLabel } from '../labels';

export function ChangeChips({ changes }: { changes: Change[] }) {
  const catalog = useCatalog();
  if (!changes.length) return null;
  return (
    <div className="chips">
      {changes.map((change, i) => (
        <span key={i} className="chip">{changeLabel(change, catalog)}</span>
      ))}
    </div>
  );
}
