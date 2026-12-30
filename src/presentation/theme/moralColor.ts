export type Rgb = [number, number, number];

const WHITE_HAT: Rgb = [64, 224, 255];
const GREY_HAT: Rgb = [160, 172, 192];
const BLACK_HAT: Rgb = [255, 66, 140];

/** No visual infantil até o meio-termo tem cor. */
const PLAYFUL = { white: [90, 214, 255] as Rgb, grey: [180, 162, 255] as Rgb, black: [255, 122, 182] as Rgb };
const REALISTIC = { white: WHITE_HAT, grey: GREY_HAT, black: BLACK_HAT };

const mix = (from: Rgb, to: Rgb, t: number) =>
  from.map((channel, i) => Math.round(channel + (to[i] - channel) * t)) as Rgb;

/** Cor de destaque: do rosa (black hat) ao ciano (white hat), passando pelo cinza. */
export function moralColor(moral: number, isPlayful = false): Rgb {
  const { white, grey, black } = isPlayful ? PLAYFUL : REALISTIC;
  return moral >= 0 ? mix(grey, white, moral / 10) : mix(grey, black, -moral / 10);
}
