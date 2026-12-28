import { isNpcBusy } from '@/application/usecases/talkToNpc';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc, Place } from '@/domain/entities/World';

interface Props {
  game: GameState;
  npcs: Npc[];
  places: Place[];
  /** Dois cliques vão correndo. */
  onGo: (npc: Npc, running: boolean) => void;
}

const placeOf = ({ position }: Npc, places: Place[]) =>
  places.find(
    (p) => position.x >= p.x && position.x < p.x + p.width && position.y >= p.y && position.y < p.y + p.height,
  )?.name;

/** Quem procurar na cidade. O botão leva o personagem até a pessoa. */
export function People({ game, npcs, places, onGo }: Props) {
  return (
    <section className="people" aria-label="Pessoas da cidade">
      <h3>Pessoas da cidade</h3>
      <ul>
        {npcs.map((npc) => (
          <li key={npc.id}>
            <span>
              <b>{npc.name}</b>
              <small>{npc.role} · {placeOf(npc, places)}</small>
            </span>
            <button
              className="btn ghost"
              type="button"
              disabled={isNpcBusy(game, npc)}
              aria-label={`Ir até ${npc.name}`}
              onClick={(event) => onGo(npc, event.detail > 1)}
            >
              {isNpcBusy(game, npc) ? 'Depois' : 'Ir até'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
