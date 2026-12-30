import { Color, SRGBColorSpace } from 'three';
import { isEnabled } from '../features';

/** Cidade em desenho, no lugar da realista. */
export const isPlayful = () => isEnabled('layoutInfantil');

/** Guarda o que é caro de criar, uma vez por estilo e por chave. */
export function perStyle<K, V>(create: (key: K) => V): (key: K) => V {
  const caches = { playful: new Map<K, V>(), realistic: new Map<K, V>() };
  return (key) => {
    const cache = isPlayful() ? caches.playful : caches.realistic;
    let found = cache.get(key);
    if (found === undefined) cache.set(key, (found = create(key)));
    return found;
  };
}

/** Versão alegre de uma cor sóbria: mais clara e mais viva, sem trocar de matiz. */
export function cheer(color: string): Color {
  const { h, s, l } = new Color(color).getHSL({ h: 0, s: 0, l: 0 }, SRGBColorSpace);
  const isGrey = s < 0.09;
  return new Color().setHSL(
    isGrey ? 0.68 : h, isGrey ? 0.22 : Math.min(0.85, s * 1.35 + 0.12), 0.34 + l * 0.58, SRGBColorSpace,
  );
}
