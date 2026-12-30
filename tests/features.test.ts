import { describe, expect, it } from 'vitest';
import { startGame } from '@/application/usecases/startGame';
import { suggestNpc } from '@/application/usecases/suggestNpc';
import { catalog } from '@/infrastructure/content/catalog';
import { npcs } from '@/infrastructure/content/city/npcs';
import { resolveFeature } from '@/presentation/features';
import { readStick } from '@/presentation/world/stick';

describe('chave do visual infantil', () => {
  const resolve = (search: string, stored: string | null, build?: string) =>
    resolveFeature('layoutInfantil', { search, stored, build });

  it('vem desligada e respeita endereço, escolha guardada e configuração, nesta ordem', () => {
    expect(resolve('', null)).toBe(false);
    expect(resolve('', null, 'outra, layoutInfantil')).toBe(true);
    expect(resolve('', '0', 'layoutInfantil')).toBe(false);
    expect(resolve('?layoutInfantil=1', '0')).toBe(true);
    expect(resolve('?layoutInfantil=0', '1')).toBe(false);
    expect(resolve('?layoutInfantil=talvez', '1')).toBe(true);
  });
});

describe('guia', () => {
  const game = startGame({ playerName: '', originId: 'auto', maxWeeks: 60, outfit: 'capuz' }, catalog);

  it('leva só a quem pode atender e tem algo novo, nunca a quem oferece atalhos', () => {
    for (let week = 1; week <= 60; week++) {
      const state = { ...game, week, lastNpcId: 'marta', seenCardIds: npcs.find(({ id }) => id === 'iara')!.cardIds };
      const { npc, reason } = suggestNpc(state, npcs)!;
      expect(reason).toBe('learn');
      expect(npc.isTempter ?? npc.shopId ?? npc.access).toBeUndefined();
      expect(['marta', 'iara', 'zero']).not.toContain(npc.id);
    }
  });

  it('sugere comer quando a energia acaba, e nunca fica sem sugestão', () => {
    expect(suggestNpc({ ...game, energy: 2 }, npcs)).toMatchObject({ reason: 'food', npc: { id: 'jorge' } });
    expect(suggestNpc({ ...game, seenCardIds: catalog.cards.map(({ id }) => id) }, npcs)?.reason).toBe('learn');
  });
});

describe('manche de toque', () => {
  it('ignora o dedo parado, anda em qualquer direção e corre na borda', () => {
    expect(readStick(3, 3, 40)).toBeNull();
    expect(readStick(20, 0, 40)).toEqual({ x: 1, y: 0, running: false });
    const diagonal = readStick(-60, 60, 40)!;
    expect(diagonal.running).toBe(true);
    expect(Math.hypot(diagonal.x, diagonal.y)).toBeCloseTo(1);
    expect(diagonal.x).toBeCloseTo(-diagonal.y);
  });
});
