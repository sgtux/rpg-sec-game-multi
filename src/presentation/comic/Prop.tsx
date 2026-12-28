import type { ReactNode } from 'react';
import type { IconName } from '@/domain/entities/Card';
import type { ComicObject } from '@/domain/entities/Comic';
import { ICONS } from '../components/Icon';
import { INK, type Palette } from './palette';

type DrawnObject = Exclude<ComicObject, IconName>;

function Screen({ palette, children }: { palette: Palette; children: ReactNode }) {
  return (
    <>
      <path d="M100 162L140 162L148 188L92 188Z" fill={INK} stroke={palette.mid} strokeWidth="2" />
      <rect x="42" y="66" width="156" height="100" rx="5" fill={INK} stroke={palette.light} strokeWidth="3" />
      <rect x="50" y="74" width="140" height="84" fill={palette.dark} />
      {children}
      <path d="M50 74L104 74L70 158L50 158Z" fill="#fff" opacity=".08" />
    </>
  );
}

const DRAWN: Record<DrawnObject, (palette: Palette) => ReactNode> = {
  postit: () => (
    <g transform="rotate(-7 120 120)">
      <path d="M76 82L172 82L172 178L76 178Z" fill={INK} opacity=".6" />
      <path d="M68 72L166 72L166 148L142 170L68 170Z" fill="#ffd54a" stroke={INK} strokeWidth="3" />
      <path d="M166 148L142 170L144 146Z" fill="#c4951c" stroke={INK} strokeWidth="2" />
      <text x="80" y="104" fontFamily="var(--mono)" fontSize="15" fontWeight="600" fill={INK}>senha:</text>
      <path d="M80 122L152 118M80 136L132 134" stroke="#b3122b" strokeWidth="4.5" strokeLinecap="round" />
    </g>
  ),
  phone: ({ light, glow, mid }) => (
    <g transform="rotate(9 120 120)">
      <rect x="78" y="52" width="86" height="146" rx="11" fill={INK} stroke={light} strokeWidth="3" />
      <rect x="84" y="64" width="74" height="122" fill={mid} />
      <path d="M90 76L136 76L136 98L98 98L90 104Z M90 144L142 144L142 168L98 168L90 175Z" fill={light} />
      <path d="M152 112L108 112L108 132L146 132L152 138Z" fill={glow} />
      <path d="M96 84L128 84M96 91L116 91M96 152L134 152M96 160L122 160" stroke={INK} strokeWidth="2.6" />
    </g>
  ),
  monitor: (palette) => (
    <Screen palette={palette}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M60 ${86 + i * 12}L${[126, 96, 162, 140, 88, 150][i]} ${86 + i * 12}`} stroke={i === 2 ? '#fff' : palette.glow} strokeWidth="4.5" />
      ))}
    </Screen>
  ),
  alarm: (palette) => (
    <Screen palette={palette}>
      <rect x="50" y="74" width="140" height="84" fill="#e01835" opacity=".85" />
      <path d="M120 82L152 146L88 146Z" fill={INK} stroke="#fff" strokeWidth="3" />
      <path d="M120 102L120 126M120 134L120 138" stroke="#fff" strokeWidth="6" />
    </Screen>
  ),
  laptop: ({ light, glow, mid }) => (
    <>
      <path d="M66 64L176 64L176 144L66 144Z" fill={INK} stroke={light} strokeWidth="3" />
      <rect x="74" y="72" width="94" height="64" fill={glow} opacity=".8" />
      <path d="M121 88A9 9 0 1 1 120.900 88M103 126Q106 108 121 108Q136 108 139 126Z" fill={INK} />
      <path d="M66 144L176 144L202 174L40 174Z" fill={mid} stroke={INK} strokeWidth="3" />
      <path d="M72 150L170 150L178 161L64 161Z" fill={INK} />
    </>
  ),
  newspaper: ({ light }) => (
    <g transform="rotate(-6 120 120)">
      <path d="M56 62L184 62L184 184L56 184Z" fill={INK} opacity=".55" transform="translate(6 6)" />
      <path d="M56 62L184 62L184 184L56 184Z" fill={light} stroke={INK} strokeWidth="3" />
      <text x="120" y="88" textAnchor="middle" fontFamily="var(--display)" fontSize="14.5" fontWeight="800" fill={INK}>URGENTE</text>
      <path d="M64 96L176 96" stroke={INK} strokeWidth="3" />
      <rect x="66" y="104" width="50" height="44" fill={INK} />
      <path d="M124 108L174 108M124 118L174 118M124 128L168 128M124 138L174 138M66 158L174 158M66 168L160 168" stroke={INK} strokeWidth="3" />
    </g>
  ),
  traffic: ({ light }) => (
    <>
      <path d="M113 178L127 178L127 240L113 240Z" fill={INK} />
      <rect x="86" y="50" width="68" height="134" rx="10" fill={INK} stroke={light} strokeWidth="3" />
      {['#ff2f4b', '#ffbd45', '#3fe592'].map((color, i) => (
        <g key={color}>
          <circle cx="120" cy={76 + i * 41} r="25" fill={color} opacity=".25" />
          <circle cx="120" cy={76 + i * 41} r="16" fill={color} />
        </g>
      ))}
    </>
  ),
  enter: ({ light, glow, mid }) => (
    <>
      {[0, 1, 2].map((row) => [0, 1, 2, 3].map((column) => (
        <rect key={`${row}-${column}`} x={-8 + column * 66 - row * 12} y={58 + row * 50} width="58" height="42" rx="6" fill={INK} stroke={mid} strokeWidth="3" />
      )))}
      <rect x="92" y="100" width="100" height="62" rx="7" fill={glow} stroke={INK} strokeWidth="5" />
      <path d="M160 114L160 132L124 132M134 122L123 132L134 142" fill="none" stroke={INK} strokeWidth="6" />
      <path d="M240 232L184 176Q160 158 150 148Q144 136 156 136Q172 142 188 154L240 172Z" fill={light} stroke={INK} strokeWidth="3" />
      <path d="M240 232L190 182L204 178L240 200Z" fill={INK} opacity=".6" />
    </>
  ),
};

const isDrawn = (object: ComicObject): object is DrawnObject => object in DRAWN;

export function Prop({ object, palette }: { object: ComicObject; palette: Palette }) {
  if (isDrawn(object)) return DRAWN[object](palette);
  return (
    <g strokeLinecap="round" strokeLinejoin="round" transform="rotate(-6 120 120) translate(56 56) scale(2)">
      <g fill={INK} stroke={INK} strokeWidth="7">{ICONS[object]}</g>
      <g fill={palette.mid} stroke={palette.light} strokeWidth="2.4">{ICONS[object]}</g>
    </g>
  );
}
