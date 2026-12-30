import { useSyncExternalStore } from 'react';

/** Recursos que podem ser ligados e desligados sem mexer no código que já funciona. */
export const FEATURES = {
  /** Cidade em desenho, tela com botões grandes e um guia. Desligado, vale o visual realista. */
  layoutInfantil: false,
} as const satisfies Record<string, boolean>;
export type FeatureId = keyof typeof FEATURES;

interface Sources {
  /** Endereço da página: `?layoutInfantil=1` ou `=0`. Vale mais que o resto. */
  search: string;
  /** O que o jogador escolheu antes. */
  stored: string | null;
  /** Lista separada por vírgulas, definida ao gerar o site em VITE_FEATURES. */
  build: string | undefined;
}

const read = (value: string | null) => (value === '1' ? true : value === '0' ? false : null);

export function resolveFeature(id: FeatureId, { search, stored, build = '' }: Sources): boolean {
  const isInBuild = build.split(',').some((name) => name.trim() === id);
  return read(new URLSearchParams(search).get(id)) ?? read(stored) ?? (isInBuild || FEATURES[id]);
}

const keyOf = (id: FeatureId) => `codigo-cinza:recurso:${id}`;
const enabled = new Map<FeatureId, boolean>();
const listeners = new Set<() => void>();

export function isEnabled(id: FeatureId): boolean {
  let value = enabled.get(id);
  if (value === undefined) {
    value = resolveFeature(id, {
      search: window.location.search,
      stored: localStorage.getItem(keyOf(id)),
      build: import.meta.env.VITE_FEATURES as string | undefined,
    });
    enabled.set(id, value);
  }
  return value;
}

export function setFeature(id: FeatureId, value: boolean) {
  enabled.set(id, value);
  localStorage.setItem(keyOf(id), value ? '1' : '0');
  // Sem isto, o endereço desfaria a escolha ao recarregar.
  const url = new URL(window.location.href);
  if (url.searchParams.has(id)) {
    url.searchParams.delete(id);
    window.history.replaceState(window.history.state, '', url);
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useFeature = (id: FeatureId) => useSyncExternalStore(subscribe, () => isEnabled(id));
