import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { DEFAULT_PLAYER_NAME, MAX_NAME_LENGTH, type NewGameInput } from '@/application/usecases/startGame';
import type { OriginId } from '@/domain/entities/Career';
import type { GameState } from '@/domain/entities/GameState';
import type { OutfitId } from '@/domain/entities/World';
import { DEFAULT_DURATION, GAME_DURATIONS, type GameDuration } from '@/domain/rules';
import { useCatalog } from '../CatalogContext';
import { LayoutSwitch } from '../components/LayoutSwitch';
import { OutfitPicker } from '../components/OutfitPicker';
import { ResumeMenu } from '../components/ResumeMenu';
import type { Lobby } from '../hooks/useCity';

interface Props {
  hidden: boolean;
  lobby: Lobby;
  notice: string | null;
  savedGame: GameState | null;
  onStart: (input: NewGameInput) => void;
  onContinue: () => void;
  onRetry: () => void;
}

/** Fica montada durante a partida para manter o nome e a origem escolhidos ao jogar de novo. */
export function Intro({ hidden, lobby, notice, savedGame, onStart, onContinue, onRetry }: Props) {
  const { origins } = useCatalog();
  const [name, setName] = useState(DEFAULT_PLAYER_NAME);
  const [originId, setOriginId] = useState<OriginId>('auto');
  const [maxWeeks, setMaxWeeks] = useState<GameDuration>(DEFAULT_DURATION);
  const [outfit, setOutfit] = useState<OutfitId>('capuz');
  const nameRef = useRef<HTMLInputElement>(null);
  const [creating, setCreating] = useState(false);
  const view = hidden || lobby !== 'ready' ? 'hidden' : savedGame && !creating ? 'resume' : 'form';
  const previousView = useRef(view);

  useEffect(() => {
    if (previousView.current !== view && view === 'form') nameRef.current?.focus();
    previousView.current = view;
  }, [view]);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setCreating(false);
    onStart({ playerName: name, originId, maxWeeks, outfit });
  }

  return (
    <section className="intro" hidden={hidden} aria-label="Início do jogo">
      <div className="intro-in">
        <div>
          <LayoutSwitch />
          <div className="eyebrow">RPG multiplayer de carreira em segurança digital</div>
          <h1>Código<span>Cinza</span></h1>
        </div>
        <p className="lead">
          Você começa como estagiário de TI numa cidade dividida com outros jogadores. Cada conversa
          abre uma situação, e cada escolha empurra a sua carreira para um lado, do estágio até CISO, a
          direção de segurança.
        </p>
        <ul className="how">
          <li><b>Ande e converse</b>Cada pessoa tem um tipo de problema. Resolver um fecha a semana, e a explicação vai para o seu caderno.</li>
          <li><b>Habilidades contam</b>Da programação à liderança. Preparar-se ajuda nos testes, mas cansa: coma algo.</li>
          <li><b>Tudo tem consequência</b>Dinheiro rápido atrai a polícia. Honestidade abre portas.</li>
        </ul>
        {notice && <p className="notice" role="status">{notice}</p>}
        {(lobby === 'checking' || lobby === 'entering') && (
          <p className="notice" role="status">
            {lobby === 'checking' ? 'Procurando a cidade...' : 'Entrando na cidade...'}
          </p>
        )}
        {lobby === 'offline' && (
          <div className="form">
            <p className="notice" role="alert">O servidor da cidade não respondeu.</p>
            <button className="btn" type="button" onClick={onRetry}>Tentar de novo</button>
          </div>
        )}
        {view === 'resume' && savedGame && (
          <ResumeMenu
            savedGame={savedGame}
            onContinue={onContinue}
            onNewGame={() => setCreating(true)}
          />
        )}
        <form className="form" hidden={view !== 'form'} onSubmit={handleSubmit}>
          <div>
            <label className="l" htmlFor="name">Seu nome de usuário</label>
            <input
              ref={nameRef}
              type="text"
              id="name"
              maxLength={MAX_NAME_LENGTH}
              autoComplete="off"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <OutfitPicker value={outfit} onChange={setOutfit} />
          <fieldset className="origins">
            <legend>De onde você veio</legend>
            {(Object.keys(origins) as OriginId[]).map((id) => (
              <div key={id}>
                <input
                  type="radio"
                  name="origin"
                  id={`origin-${id}`}
                  checked={originId === id}
                  onChange={() => setOriginId(id)}
                />
                <label htmlFor={`origin-${id}`}>
                  <b>{origins[id].name}</b>
                  {origins[id].description}
                  <em>{origins[id].bonusLabel}</em>
                </label>
              </div>
            ))}
          </fieldset>
          <fieldset className="origins durations">
            <legend>Duração da partida</legend>
            {GAME_DURATIONS.map((weeks) => (
              <div key={weeks}>
                <input
                  type="radio"
                  name="duration"
                  id={`duration-${weeks}`}
                  checked={maxWeeks === weeks}
                  onChange={() => setMaxWeeks(weeks)}
                />
                <label htmlFor={`duration-${weeks}`}><b>{weeks}</b>semanas</label>
              </div>
            ))}
          </fieldset>
          <button className="btn" type="submit">Entrar na cidade</button>
          {savedGame && (
            <button className="btn ghost" type="button" onClick={() => setCreating(false)}>Voltar</button>
          )}
        </form>
      </div>
    </section>
  );
}
