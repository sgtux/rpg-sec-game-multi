import { createHash } from 'node:crypto';
import { Room, ServerError, type Client } from '@colyseus/core';
import type { City, CityPlayer } from '@/application/city/City';
import type { ChatLine } from '@/application/ports/CityGateway';
import type { PlayerRepository } from '@/application/ports/PlayerRepository';
import { REPLACED_CODE } from '../network/protocol';
import { CitySchema, PlayerSchema } from '../network/schema';
import { readEnterOptions, readIndex, readMove, readString } from './validation';

/** O token nunca é gravado: só o seu resumo identifica a conta. */
export const accountIdOf = (token: string) => createHash('sha256').update(token).digest('hex');

export interface CityRoomOptions {
  createCity: () => City;
  repository: PlayerRepository;
}

/** Adaptador de rede: traduz mensagens em ações da cidade e publica o resultado. */
export class CityRoom extends Room<{ state: CitySchema }> {
  state = new CitySchema();
  maxClients = 30;
  /** O movimento usa 20; a folga cobre mensagens que a rede segura e entrega juntas. */
  maxMessagesPerSecond = 90;

  private city!: City;
  private repository!: PlayerRepository;

  onCreate({ createCity, repository }: CityRoomOptions) {
    this.city = createCity();
    this.repository = repository;

    this.onMessage('ready', (client) => this.sendGame(client));
    this.onMessage('move', (client, message: unknown) => {
      const move = readMove(message);
      const visible = this.state.players.get(client.sessionId);
      if (!move || !visible) return;
      this.city.move(client.sessionId, move, move.heading, Date.now());
      visible.ack = move.sequence;
      visible.at = move.at;
      this.publish(client.sessionId);
    });
    this.onMessage('talk', (client, message: unknown) => {
      const npcId = readString(message, 'npcId');
      if (!npcId) return;
      this.changeGame(client, () => {
        const refusal = this.city.talk(client.sessionId, npcId);
        if (refusal) client.send('chat', refusal);
      });
    });
    this.onMessage('choose', (client, message: unknown) => {
      const index = readIndex(message);
      if (index !== null) this.changeGame(client, () => this.city.choose(client.sessionId, index));
    });
    this.onMessage('command', (client, message: unknown) => {
      const line = readString(message, 'line');
      if (line) this.changeGame(client, () => this.city.runCommand(client.sessionId, line));
    });
    this.onMessage('proceed', (client) => {
      this.changeGame(client, () => this.city.proceed(client.sessionId));
    });
    this.onMessage('say', (client, message: unknown) => {
      const line = this.city.say(client.sessionId, readString(message, 'text') ?? '', Date.now());
      if (line) this.announce(line);
    });
  }

  async onJoin(client: Client, rawOptions: unknown) {
    const options = readEnterOptions(rawOptions);
    if (!options) throw new ServerError(400, 'Dados de entrada inválidos.');
    const accountId = accountIdOf(options.token);
    const saved = await this.repository.load(accountId);
    const entry = this.city.enter(client.sessionId, accountId, saved, options.newGame);
    if (!entry) throw new ServerError(404, 'Nenhuma partida em andamento.');

    if (entry.replaced) {
      this.state.players.delete(entry.replaced.id);
      this.clients.getById(entry.replaced.id)?.leave(REPLACED_CODE);
    }
    const visible = new PlayerSchema();
    visible.ack = 0;
    visible.at = 0;
    this.state.players.set(client.sessionId, visible);
    this.publish(client.sessionId);
    this.persist(entry.player);
    this.announce({ text: `${entry.player.name} entrou na cidade.` });
  }

  async onLeave(client: Client) {
    const player = this.city.leave(client.sessionId);
    this.state.players.delete(client.sessionId);
    if (!player) return;
    this.announce({ text: `${player.name} saiu da cidade.` });
    await this.persist(player);
  }

  private announce(line: ChatLine) {
    this.broadcast('chat', line);
  }

  private sendGame(client: Client) {
    const player = this.city.players.get(client.sessionId);
    if (player) client.send('game', player.game);
  }

  /** Executa a ação e, se a partida mudou, avisa só o próprio jogador e grava. */
  private changeGame(client: Client, action: () => void) {
    const player = this.city.players.get(client.sessionId);
    if (!player) return;
    const before = player.game;
    action();
    this.publish(client.sessionId);
    if (player.game === before) return;
    this.sendGame(client);
    void this.persist(player);
  }

  private persist({ accountId, game, position, outfit }: CityPlayer) {
    return this.repository.save(accountId, { game, position, outfit });
  }

  private publish(id: string) {
    const player = this.city.players.get(id);
    const visible = this.state.players.get(id);
    if (!player || !visible) return;
    visible.name = player.name;
    visible.outfit = player.outfit;
    visible.x = player.position.x;
    visible.y = player.position.y;
    visible.heading = player.heading;
    visible.busy = player.game.scene.type !== 'city';
  }
}
