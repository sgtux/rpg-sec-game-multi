export type Rgb = [number, number, number];

const WHITE_HAT: Rgb = [64, 224, 255];
const GREY_HAT: Rgb = [160, 172, 192];
const BLACK_HAT: Rgb = [255, 66, 140];

const mix = (from: Rgb, to: Rgb, t: number) =>
  from.map((channel, i) => Math.round(channel + (to[i] - channel) * t)) as Rgb;

/** Cor de destaque: do rosa (black hat) ao ciano (white hat), passando pelo cinza. */
export const moralColor = (moral: number): Rgb =>
  moral >= 0 ? mix(GREY_HAT, WHITE_HAT, moral / 10) : mix(GREY_HAT, BLACK_HAT, -moral / 10);
