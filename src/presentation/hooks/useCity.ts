import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChatLine, CityConnection, CityGateway, DisconnectReason } from '@/application/ports/CityGateway';
import type { NewGameInput } from '@/application/usecases/startGame';
import type { CrisisView } from '@/domain/entities/Crisis';
import type { GameState } from '@/domain/entities/GameState';
import type { SkillId } from '@/domain/entities/Skill';
import { prefersReducedMotion } from '../theme/reducedMotion';

const ROLL_DURATION = prefersReducedMotion ? 50 : 950;
const MAX_LINES = 80;

export type Lobby = 'checking' | 'offline' | 'ready' | 'entering';
export interface LoggedLine extends ChatLine {
  key: number;
}

const NOTICES: Record<DisconnectReason, string> = {
  lost: 'A conexão com a cidade caiu. Seu progresso está salvo.',
  replaced: 'Este personagem entrou na cidade por outra aba.',
};

/** Liga a cidade ao React: sala de espera, partida, conversa e a rolagem do dado. */
export function useCity(gateway: CityGateway, onLine: (line: ChatLine) => void) {
  const [lobby, setLobby] = useState<Lobby>('checking');
  const [notice, setNotice] = useState<string | null>(null);
  const [savedGame, setSavedGame] = useState<GameState | null>(null);
  const [connection, setConnection] = useState<CityConnection | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [lines, setLines] = useState<LoggedLine[]>([]);
  const [crisis, setCrisis] = useState<CrisisView | null>(null);
  const [rollingSkill, setRollingSkill] = useState<SkillId | null>(null);
  const waitingChoice = useRef(false);
  const rollTimer = useRef<number | undefined>(undefined);
  const lineKey = useRef(0);
  const onLineRef = useRef(onLine);
  useEffect(() => {
    onLineRef.current = onLine;
  }, [onLine]);

  const check = useCallback(async () => {
    setLobby('checking');
    try {
      setSavedGame(await gateway.findSavedGame());
      setLobby('ready');
    } catch {
      setLobby('offline');
    }
  }, [gateway]);

  useEffect(() => void check(), [check]);

  const reset = useCallback(() => {
    clearTimeout(rollTimer.current);
    waitingChoice.current = false;
    setRollingSkill(null);
    setConnection(null);
    setGame(null);
    setLines([]);
    setCrisis(null);
  }, []);

  const receiveGame = useCallback((next: GameState) => {
    const roll = next.scene.type === 'result' ? next.scene.result.roll : null;
    const animate = waitingChoice.current && roll;
    waitingChoice.current = false;
    if (!animate) {
      setGame(next);
      return;
    }
    // O servidor já decidiu; a rolagem é só suspense.
    setRollingSkill(roll.skill);
    rollTimer.current = window.setTimeout(() => {
      setRollingSkill(null);
      setGame(next);
    }, ROLL_DURATION);
  }, []);

  const enter = useCallback(
    async (newGame?: NewGameInput) => {
      setLobby('entering');
      setNotice(null);
      try {
        const next = await gateway.enter(newGame);
        next.listen({
          onGame: receiveGame,
          onChat: (line) => {
            const logged = { ...line, key: lineKey.current++ };
            setLines((previous) => [...previous, logged].slice(-MAX_LINES));
            onLineRef.current(line);
          },
          onCrisis: setCrisis,
          onDisconnect: (reason) => {
            reset();
            setNotice(NOTICES[reason]);
            void check();
          },
        });
        setConnection(next);
        setLobby('ready');
      } catch {
        setNotice('Não foi possível entrar na cidade. Tente de novo.');
        void check();
      }
    },
    [check, gateway, receiveGame, reset],
  );

  const choose = useCallback(
    (index: number) => {
      if (waitingChoice.current || rollingSkill || game?.scene.type !== 'card') return;
      waitingChoice.current = true;
      connection?.choose(index);
      // Opções inexistentes ou bloqueadas são ignoradas pelo servidor: libera uma nova tentativa.
      window.setTimeout(() => {
        waitingChoice.current = false;
      }, 1500);
    },
    [connection, game, rollingSkill],
  );

  const proceed = useCallback(() => connection?.proceed(), [connection]);

  /** Volta à tela inicial. A partida continua salva, a menos que já tenha terminado. */
  const leave = useCallback(() => {
    connection?.leave();
    setSavedGame(game && game.scene.type !== 'end' ? game : null);
    reset();
  }, [connection, game, reset]);

  return { lobby, notice, savedGame, connection, game, lines, crisis, rollingSkill, check, enter, choose, proceed, leave };
}
