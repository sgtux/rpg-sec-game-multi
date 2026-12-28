import type { ComicTone } from '@/domain/entities/Comic';

/** Cada quadro usa poucas cores: tinta preta, dois tons de sombra, luz e um brilho de destaque. */
export interface Palette {
  dark: string;
  mid: string;
  light: string;
  glow: string;
}

export const INK = '#050609';

export const PALETTES: Record<ComicTone, Palette> = {
  blue: { dark: '#0a1526', mid: '#1d3a5c', light: '#a9c8de', glow: '#4cc0ff' },
  red: { dark: '#1d060c', mid: '#6a1022', light: '#e3aaa6', glow: '#ff2f4b' },
  green: { dark: '#06160f', mid: '#174a39', light: '#a9d3bd', glow: '#3fe592' },
  gold: { dark: '#1b1307', mid: '#64491c', light: '#ead09a', glow: '#ffbd45' },
  grey: { dark: '#0e1016', mid: '#3a4150', light: '#c8ced9', glow: '#f0f4fb' },
};
