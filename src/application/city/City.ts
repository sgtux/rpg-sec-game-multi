import type { CrisisRole, CrisisView } from '@/domain/entities/Crisis';
import type { GameCatalog } from '@/domain/entities/GameCatalog';
import type { GameState } from '@/domain/entities/GameState';
import type { Npc, OutfitId, Position, WorldMap } from '@/domain/entities/World';
import { CRISIS_REWARD_INTERVAL } from '@/domain/rules';
import { memberScore, teamScore } from '@/domain/services/crisis';
import { applyEffects } from '@/domain/services/effects';
import { addLog } from '@/domain/services/log';
import { BODY_RADIUS, canCross, canStand, canTalkTo, distance, headingOf, RUN_SPEED } from '@/domain/services/movement';
import type { RandomSource } from '@/domain/services/random';
import type { ChatLine } from '../ports/CityGateway';
import type { SavedPlayer } from '../ports/PlayerRepository';
import { advanceWeek } from '../usecases/advanceWeek';
import { answerReview } from '../usecases/answerReview';
import { buy } from '../usecases/buy';
import { chooseOption } from '../usecases/chooseOption';
import { continueAfterPromotion } from '../usecases/continueAfterPromotion';
import { closeExercise, submitExercise } from '../usecases/doExercise';
import { prepare } from '../usecases/prepare';
import { startGame, type NewGameInput } from '../usecases/startGame';
import { refusalOf, talkToNpc } from '../usecases/talkToNpc';
import { closeTerminal, runTerminalLine } from '../usecases/useTerminal';
import { CrisisDrill } from './CrisisDrill';

export const MAX_CHAT_LENGTH = 120;
/** Blocos por milissegundo, com uma folga para relógios que não batem. */
const MAX_PACE = (RUN_SPEED * 1.05) / 1000;
/** Distância que pode chegar de uma vez, para absorver oscilações da rede. */
const MAX_BURST = 3;
/** Folga na posição, bem maior que os arredondamentos do navegador. */
const CONTACT_TOLERANCE = 0.02;
/** Entre dois avisos o jogador pode ter contornado uma quina, que a linha reta corta. */
const CROSSING_RADIUS = 0.1;
const CHAT_INTERVAL_MS = 1200;
const CHAT_BURST = 4;

export interface CityPlayer {
  id: string;
  accountId: string;
  /** Nome exibido; ganha um número quando já há alguém com o mesmo. */
  name: string;
  outfit: OutfitId;
  position: Position;
  /** Ângulo para onde olha; ver `headingOf`. */
  heading: number;
  game: GameState;
  /** Distância que ainda pode andar sem passar do ritmo máximo. */
  reach: number;
  movedAt: number;
  nextChatAt: number;
}

interface Dependencies {
  catalog: GameCatalog;
  map: WorldMap;
  npcs: Npc[];
  random: RandomSource;
}

/** A cidade compartilhada. Toda regra é decidida aqui, no servidor, sem conhecer a rede. */
export class City {
  readonly players = new Map<string, CityPlayer>();
  private crisis: CrisisDrill | null = null;

  constructor(private readonly deps: Dependencies) {}

  /**
   * Coloca o jogador na cidade, com uma partida nova ou a salva. A mesma conta só joga uma vez:
   * `replaced` é a sessão anterior, já retirada. Sem partida para continuar, devolve null.
   */
  enter(
    id: string,
    accountId: string,
    saved: SavedPlayer | null,
    newGame?: NewGameInput,
  ): { player: CityPlayer; replaced: CityPlayer | null } | null {
    const { map, npcs, catalog } = this.deps;
    const replaced = [...this.players.values()].find((p) => p.accountId === accountId) ?? null;
    // Quem ainda está conectado tem dados mais novos que os gravados.
    const current = replaced ?? saved;
    const game = newGame ? startGame(newGame, catalog) : current?.game;
    if (!game || game.scene.type === 'end') return null;
    if (replaced) this.leave(replaced.id);

    const canStay = !newGame && current && canStand(map, npcs, current.position, BODY_RADIUS - CONTACT_TOLERANCE);
    const player: CityPlayer = {
      id,
      accountId,
      name: this.uniqueName(game.playerName),
      outfit: newGame?.outfit ?? current!.outfit,
      position: canStay ? current.position : map.spawn,
      heading: 0,
      game,
      reach: MAX_BURST,
      movedAt: 0,
      nextChatAt: 0,
    };
    this.players.set(id, player);
    return { player, replaced };
  }

  leave(id: string): CityPlayer | null {
    const player = this.players.get(id) ?? null;
    this.players.delete(id);
    this.leaveCrisis(id);
    return player;
  }

  /** Vira e, se o ritmo for possível e o trajeto estiver livre, vai até a posição. */
  move(id: string, { x, y }: Position, heading: number, now: number): boolean {
    const { map, npcs } = this.deps;
    const player = this.players.get(id);
    if (!player || player.game.scene.type !== 'city') return false;
    player.heading = heading;
    player.reach = Math.min(MAX_BURST, player.reach + Math.max(0, now - player.movedAt) * MAX_PACE);
    player.movedAt = now;
    const target = { x, y };
    const length = distance(player.position, target);
    if (length > player.reach) return false;
    if (!canStand(map, npcs, target, BODY_RADIUS - CONTACT_TOLERANCE)) return false;
    if (!canCross(map, npcs, player.position, target, CROSSING_RADIUS)) return false;
    player.reach -= length;
    player.position = target;
    return true;
  }

  /** Abre uma situação com o NPC. Devolve a fala dele quando ainda não pode atender. */
  talk(id: string, npcId: string): ChatLine | null {
    const player = this.players.get(id);
    const npc = this.deps.npcs.find((n) => n.id === npcId);
    if (!player || !npc || player.game.scene.type !== 'city') return null;
    if (!canTalkTo(player.position, npc)) return null;
    player.heading = headingOf(npc.position.x - player.position.x, npc.position.y - player.position.y);
    if (this.isInCrisis(id)) return null;
    const refusal = refusalOf(player.game, npc);
    if (refusal) return { speakerId: npc.id, speaker: npc.name, text: refusal };
    player.game = talkToNpc(player.game, npc, this.deps.catalog, this.deps.random);
    return null;
  }

  choose(id: string, index: number): void {
    const player = this.players.get(id);
    if (!player) return;
    player.game = player.game.scene.type === 'review'
      ? answerReview(player.game, index)
      : chooseOption(player.game, index, this.deps.catalog, this.deps.random);
  }

  prepare(id: string): void {
    const player = this.players.get(id);
    if (player) player.game = prepare(player.game);
  }

  submitExercise(id: string, answers: number[]): void {
    const player = this.players.get(id);
    if (player) player.game = submitExercise(player.game, answers, this.deps.catalog);
  }

  buy(id: string, productId: string): void {
    const player = this.players.get(id);
    if (player) player.game = buy(player.game, productId, this.deps.catalog);
  }

  /** Executa uma linha no terminal simulado da situação aberta. */
  runCommand(id: string, line: string): void {
    const player = this.players.get(id);
    if (!player) return;
    player.game = runTerminalLine(player.game, line, this.deps.catalog);
  }

  /** Segue em frente depois de uma loja, uma tarefa encerrada, um resultado ou uma promoção. */
  proceed(id: string): void {
    const player = this.players.get(id);
    if (!player) return;
    const { catalog } = this.deps;
    switch (player.game.scene.type) {
      case 'terminal':
        player.game = closeTerminal(player.game, catalog);
        break;
      case 'exercise':
        player.game = closeExercise(player.game, catalog);
        break;
      case 'shop':
        player.game = { ...player.game, scene: { type: 'city' } };
        break;
      case 'review':
        if (player.game.scene.answer !== null) player.game = { ...player.game, scene: { type: 'city' } };
        break;
      case 'promotion':
        player.game = continueAfterPromotion(player.game, catalog);
        break;
      default:
        player.game = advanceWeek(player.game, catalog);
    }
  }

  /** Mensagem pronta para todos, ou null se for vazia ou rápida demais. */
  say(id: string, text: string, now: number): ChatLine | null {
    const player = this.players.get(id);
    const clean = text.replace(/[\p{C}\s]+/gu, ' ').trim().slice(0, MAX_CHAT_LENGTH);
    if (!player || !clean) return null;
    if (player.nextChatAt - now > CHAT_INTERVAL_MS * (CHAT_BURST - 1)) return null;
    player.nextChatAt = Math.max(player.nextChatAt, now) + CHAT_INTERVAL_MS;
    return { speakerId: id, speaker: player.name, text: clean };
  }

  isInCrisis(id: string): boolean {
    return this.crisis?.members.some((member) => member.id === id) ?? false;
  }

  /** Abre uma simulação, ou entra na que estiver esperando gente. Só há uma por cidade. */
  joinCrisis(id: string, role: CrisisRole, now: number): 'opened' | 'joined' | null {
    const player = this.players.get(id);
    if (!player || player.game.scene.type !== 'city') return null;
    if (this.crisis) return this.crisis.join({ id, name: player.name }, role) ? 'joined' : null;
    this.crisis = new CrisisDrill(this.deps.catalog.crisis, { id, name: player.name }, role, now);
    return 'opened';
  }

  leaveCrisis(id: string): boolean {
    const left = this.crisis?.leave(id) ?? false;
    if (this.crisis?.isOver) this.crisis = null;
    return left;
  }

  nextCrisisPhase(id: string, now: number): boolean {
    return this.changeCrisis((crisis) => crisis.next(id, now));
  }

  answerCrisis(id: string, option: number, now: number): boolean {
    return this.changeCrisis((crisis) => crisis.answer(id, option, now));
  }

  /** Faz o tempo da simulação andar. Devolve se todos precisam ser avisados. */
  tickCrisis(now: number): boolean {
    return this.changeCrisis((crisis) => crisis.tick(now));
  }

  crisisView(now: number): CrisisView | null {
    return this.crisis?.view(now) ?? null;
  }

  private changeCrisis(change: (crisis: CrisisDrill) => boolean): boolean {
    const { crisis } = this;
    if (!crisis) return false;
    const { phase } = crisis;
    const changed = change(crisis);
    if (phase !== 'done' && crisis.phase === 'done') this.rewardCrisis(crisis);
    if (crisis.isOver) this.crisis = null;
    return changed;
  }

  /** Experiência pelo resultado da equipe e habilidade por quem foi bem no próprio papel. */
  private rewardCrisis({ members }: CrisisDrill) {
    const { crisis: scenario } = this.deps.catalog;
    const score = teamScore(scenario, members);
    for (const member of members) {
      const player = this.players.get(member.id);
      if (!player) continue;
      const { game } = player;
      if (game.lastCrisisWeek !== null && game.week - game.lastCrisisWeek < CRISIS_REWARD_INTERVAL) continue;
      const { state } = applyEffects(game, {
        xp: 1 + Math.round(score * 3),
        reputation: score >= 0.7 ? 1 : 0,
        skills: memberScore(scenario, member) >= 0.8 ? { [scenario.roles[member.role].skill]: 1 } : {},
      });
      player.game = addLog(
        { ...state, lastCrisisWeek: game.week },
        `Simulação de crise: equipe com ${Math.round(score * 100)}% de acerto`,
      );
    }
  }

  private uniqueName(name: string): string {
    const taken = new Set([
      ...[...this.players.values()].map((p) => p.name.toLowerCase()),
      ...this.deps.npcs.map((npc) => npc.name.toLowerCase()),
    ]);
    let candidate = name;
    for (let n = 2; taken.has(candidate.toLowerCase()); n++) candidate = `${name} ${n}`;
    return candidate;
  }
}
