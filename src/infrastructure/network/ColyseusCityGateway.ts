import { Client, type Room } from '@colyseus/sdk';
import type { CityConnection, CityGateway, CityListeners, VisiblePlayer } from '@/application/ports/CityGateway';
import type { NewGameInput } from '@/application/usecases/startGame';
import type { CrisisRole } from '@/domain/entities/Crisis';
import type { GameState } from '@/domain/entities/GameState';
import type { OutfitId, Position } from '@/domain/entities/World';
import {
  REPLACED_CODE, ROOM_NAME, SAVED_GAME_PATH,
  type ClientMessages, type EnterOptions, type ServerMessages,
} from './protocol';
import { CitySchema } from './schema';

const TOKEN_KEY = 'codigo-cinza-multi:token';

/** Cria na primeira visita o segredo que identifica este navegador. */
function browserToken(): string {
  const saved = localStorage.getItem(TOKEN_KEY);
  if (saved) return saved;
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const token = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  localStorage.setItem(TOKEN_KEY, token);
  return token;
}

class ColyseusCityConnection implements CityConnection {
  constructor(private readonly room: Room<any, CitySchema>) {}

  get selfId() {
    return this.room.sessionId;
  }

  players() {
    const players = new Map<string, VisiblePlayer>();
    this.room.state.players?.forEach((p, id) => {
      players.set(id, {
        id,
        name: p.name,
        outfit: p.outfit as OutfitId,
        x: p.x,
        y: p.y,
        heading: p.heading,
        at: p.at,
        busy: p.busy,
        ack: p.ack,
      });
    });
    return players;
  }

  listen({ onGame, onChat, onCrisis, onDisconnect }: CityListeners) {
    this.room.onMessage('game', (game: ServerMessages['game']) => onGame(game));
    this.room.onMessage('chat', (line: ServerMessages['chat']) => onChat(line));
    this.room.onMessage('crisis', ({ view }: ServerMessages['crisis']) => onCrisis(view ?? null));
    this.room.onLeave((code) => onDisconnect(code === REPLACED_CODE ? 'replaced' : 'lost'));
    this.send('ready', undefined);
  }

  move({ x, y }: Position, heading: number, sequence: number, at: number) {
    this.send('move', { x, y, heading, sequence, at: Math.round(at) });
  }

  talk(npcId: string) {
    this.send('talk', { npcId });
  }

  choose(index: number) {
    this.send('choose', { index });
  }

  runCommand(line: string) {
    this.send('command', { line });
  }

  prepare() {
    this.send('prepare', undefined);
  }

  submitExercise(answers: number[]) {
    this.send('submit', { answers });
  }

  buy(productId: string) {
    this.send('buy', { productId });
  }

  joinCrisis(role: CrisisRole) {
    this.send('crisisJoin', { role });
  }

  leaveCrisis() {
    this.send('crisisLeave', undefined);
  }

  nextCrisisPhase() {
    this.send('crisisNext', undefined);
  }

  answerCrisis(index: number) {
    this.send('crisisAnswer', { index });
  }

  proceed() {
    this.send('proceed', undefined);
  }

  say(text: string) {
    this.send('say', { text });
  }

  leave() {
    this.room.removeAllListeners();
    void this.room.leave();
  }

  private send<T extends keyof ClientMessages>(type: T, message: ClientMessages[T]) {
    this.room.send(type as string, message);
  }
}

export class ColyseusCityGateway implements CityGateway {
  private readonly client: Client;

  constructor(private readonly serverUrl: string) {
    this.client = new Client(serverUrl);
  }

  async findSavedGame(): Promise<GameState | null> {
    const response = await fetch(this.serverUrl + SAVED_GAME_PATH, {
      headers: { Authorization: `Bearer ${browserToken()}` },
    });
    if (!response.ok) throw new Error(`O servidor respondeu ${response.status}`);
    return (await response.json()) as GameState | null;
  }

  async enter(newGame?: NewGameInput): Promise<CityConnection> {
    const options: EnterOptions = { token: browserToken(), newGame };
    const room = await this.client.joinOrCreate(ROOM_NAME, options, CitySchema);
    // Quem decide voltar é o jogador, pelo botão da tela; a partida está salva no servidor.
    room.reconnection.enabled = false;
    return new ColyseusCityConnection(room as unknown as Room<any, CitySchema>);
  }
}
