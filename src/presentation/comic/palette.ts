import type { ComicTone } from '@/domain/entities/Comic';

/** Cada quadro usa poucas cores: tinta preta, dois tons de sombra, luz e um brilho de destaque. */
export interface Palette {
  dark: string;
  mid: string;
  light: string;
  glow: string;
}

// As cores são variáveis de CSS para cada visual trocar as suas; ao lado, as do realista.
export const INK = 'var(--comic-ink, #050609)';

export const PALETTES: Record<ComicTone, Palette> = {
  blue: {
    dark: 'var(--blue-dark, #0a1526)', mid: 'var(--blue-mid, #1d3a5c)',
    light: 'var(--blue-light, #a9c8de)', glow: 'var(--blue-glow, #4cc0ff)',
  },
  red: {
    dark: 'var(--red-dark, #1d060c)', mid: 'var(--red-mid, #6a1022)',
    light: 'var(--red-light, #e3aaa6)', glow: 'var(--red-glow, #ff2f4b)',
  },
  green: {
    dark: 'var(--green-dark, #06160f)', mid: 'var(--green-mid, #174a39)',
    light: 'var(--green-light, #a9d3bd)', glow: 'var(--green-glow, #3fe592)',
  },
  gold: {
    dark: 'var(--gold-dark, #1b1307)', mid: 'var(--gold-mid, #64491c)',
    light: 'var(--gold-light, #ead09a)', glow: 'var(--gold-glow, #ffbd45)',
  },
  grey: {
    dark: 'var(--grey-dark, #0e1016)', mid: 'var(--grey-mid, #3a4150)',
    light: 'var(--grey-light, #c8ced9)', glow: 'var(--grey-glow, #f0f4fb)',
  },
};
