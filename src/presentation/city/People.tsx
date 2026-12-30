import { npcStatus } from '@/application/usecases/talkToNpc';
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

function buttonLabel(game: GameState, npc: Npc) {
  switch (npcStatus(game, npc)) {
    case 'free':
      return 'Ir até';
    case 'busy':
      return 'Depois';
    case 'locked':
      return `Nível ${npc.access!.minLevel}`;
  }
}

function PeopleList({ title, npcs, game, places, onGo }: Props & { title: string }) {
  return (
    <>
      <h3>{title}</h3>
      <ul>
        {npcs.map((npc) => (
          <li key={npc.id}>
            <span>
              <b>{npc.name}</b>
              <small>{[npc.role, placeOf(npc, places)].filter(Boolean).join(' · ')}</small>
            </span>
            <button
              className="btn ghost"
              type="button"
              disabled={npcStatus(game, npc) !== 'free'}
              aria-label={`${buttonLabel(game, npc)}: ${npc.name}`}
              onClick={(event) => onGo(npc, event.detail > 1)}
            >
              {buttonLabel(game, npc)}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

/** Quem procurar na cidade. O botão leva o personagem até a pessoa. */
export function People(props: Props) {
  return (
    <section className="people" aria-label="Pessoas da cidade">
      <PeopleList {...props} title="Pessoas da cidade" npcs={props.npcs.filter(({ shopId }) => !shopId)} />
      <PeopleList {...props} title="Onde comprar" npcs={props.npcs.filter(({ shopId }) => shopId)} />
    </section>
  );
}
