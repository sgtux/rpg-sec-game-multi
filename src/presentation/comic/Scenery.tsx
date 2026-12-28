import type { ReactNode } from 'react';
import type { ComicSet } from '@/domain/entities/Comic';
import { INK, type Palette } from './palette';

const range = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Pseudoaleatório fixo: o cenário é sempre igual entre renderizações. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

function Office({ dark, mid, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={mid} />
      <rect x="20" y="20" width="200" height="120" fill={light} opacity=".5" />
      {range(11).map((i) => <rect key={i} x="14" y={20 + i * 12} width="212" height="6" fill={dark} />)}
      <path d="M118 14L126 14L126 146L118 146Z M0 146L240 146L240 240L0 240Z" fill={dark} />
      <path d="M14 150L90 150L90 104L14 104Z M162 154L232 154L232 112L162 112Z" fill={INK} />
      <path d="M19 144L85 144L85 109L19 109Z M167 148L227 148L227 117L167 117Z" fill={glow} opacity=".55" />
      <path d="M0 160L240 160L240 172L0 172Z M46 150L58 150L58 160L46 160Z M192 154L202 154L202 160L192 160Z" fill={INK} />
      <path d="M26 20L96 146L150 146L70 20Z" fill="#fff" opacity=".07" />
    </>
  );
}

function Servers({ dark, mid, glow, light }: Palette) {
  const racks = [[0, 50], [50, 82], [82, 102]];
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <path d="M102 100L138 100L138 138L102 138Z" fill={light} />
      <path d="M0 240L102 138L138 138L240 240Z" fill={mid} />
      <path d="M108 138L132 138L160 240L80 240Z" fill={glow} opacity=".22" />
      {racks.map(([x1, x2]) => (
        <g key={x1}>
          {[false, true].map((flip) => (
            <g key={String(flip)} transform={flip ? 'translate(240 0) scale(-1 1)' : undefined}>
              <path
                d={`M${x1} ${x1}L${x2} ${x2}L${x2} ${240 - x2}L${x1} ${240 - x1}Z`}
                fill={INK}
                stroke={mid}
                strokeWidth="2.5"
              />
              {range(9).map((i) => {
                const t = (i + 1) / 10;
                const y1 = x1 + (240 - 2 * x1) * t;
                const y2 = x2 + (240 - 2 * x2) * t;
                return (
                  <g key={i}>
                    <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={mid} strokeWidth="1.2" />
                    <circle cx={x1 + (x2 - x1) * 0.7} cy={y1 + (y2 - y1) * 0.7 - 4} r="1.9" fill={glow} opacity={0.4 + noise(i + x1) * 0.6} />
                    <circle cx={x1 + (x2 - x1) * 0.4} cy={y1 + (y2 - y1) * 0.4 - 5} r="2.2" fill={glow} opacity={noise(i * 3 + x1)} />
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function City({ dark, mid, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <rect y="60" width="240" height="180" fill={mid} opacity=".7" />
      <circle cx="172" cy="76" r="44" fill={light} opacity=".2" />
      <circle cx="172" cy="76" r="33" fill={light} />
      <path d="M100 82L240 70L240 78L120 90Z M120 60L210 54L200 60L130 66Z" fill={dark} opacity=".8" />
      {range(9).map((i) => {
        const top = 98 + noise(i + 4) * 50;
        return <rect key={i} x={i * 28 - 6} y={top} width="30" height={240 - top} fill={dark} />;
      })}
      {range(7).map((i) => {
        const top = 130 + noise(i + 20) * 48;
        return (
          <g key={i}>
            <rect x={i * 36 - 8} y={top} width="33" height={240 - top} fill={INK} />
            {range(12).map((w) => noise(i * 13 + w) > 0.52 && (
              <rect key={w} x={i * 36 - 3 + (w % 3) * 9} y={top + 8 + Math.floor(w / 3) * 13} width="5" height="7" fill={glow} opacity=".85" />
            ))}
          </g>
        );
      })}
    </>
  );
}

function Cafe({ dark, mid, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={mid} />
      <path d="M16 40L110 40L110 150L16 150Z M126 40L224 40L224 150L126 150Z" fill={light} opacity=".45" stroke={INK} strokeWidth="5" />
      {[44, 120, 196].map((x) => (
        <g key={x}>
          <path d={`M${x - 14} 76L${x + 14} 76L${x + 48} 200L${x - 48} 200Z`} fill={glow} opacity=".17" />
          <path d={`M${x} 0L${x} 58M${x - 16} 78Q${x} 44 ${x + 16} 78Z`} fill={INK} stroke={INK} strokeWidth="3" />
        </g>
      ))}
      <rect y="164" width="240" height="76" fill={dark} />
      {[34, 96, 204].map((x) => (
        <path key={x} d={`M${x - 20} 182Q${x - 18} 154 ${x - 6} 150A12 13 0 1 1 ${x + 6} 150Q${x + 18} 154 ${x + 20} 182Z`} fill={INK} />
      ))}
      <rect y="180" width="240" height="10" fill={INK} />
    </>
  );
}

function Room({ dark, mid, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <rect x="158" y="24" width="62" height="86" fill={mid} stroke={INK} strokeWidth="6" />
      <circle cx="196" cy="54" r="14" fill={light} />
      <path d="M189 24L189 110M158 66L220 66" stroke={INK} strokeWidth="5" />
      <path d="M158 116L220 116L170 240L60 240Z" fill={light} opacity=".08" />
      <path d="M36 82L142 82L186 0L0 0L0 170L36 150Z" fill={glow} opacity=".1" />
      <rect x="34" y="80" width="110" height="74" rx="3" fill={INK} />
      <rect x="40" y="86" width="98" height="61" fill={glow} opacity=".75" />
      {range(6).map((i) => (
        <rect key={i} x="47" y={92 + i * 9} width={26 + noise(i + 2) * 56} height="3.6" fill={dark} />
      ))}
      <path d="M0 170L240 170L240 184L0 184Z M78 154L100 154L106 170L72 170Z M160 170L160 146L190 146L190 170Z" fill={INK} />
    </>
  );
}

function Meeting({ dark, mid, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={light} opacity=".85" />
      <rect width="240" height="240" fill={mid} opacity=".45" />
      {range(6).map((i) => <rect key={i} x={i * 48 - 3} width="6" height="150" fill={dark} />)}
      <path d="M0 70L240 70L240 74L0 74Z M0 146L240 146L240 240L0 240Z" fill={dark} />
      {[22, 72, 168, 218].map((x) => (
        <path key={x} d={`M${x - 28} 172Q${x - 24} 132 ${x - 8} 126A14 16 0 1 1 ${x + 8} 126Q${x + 24} 132 ${x + 28} 172Z`} fill={INK} />
      ))}
      <path d="M60 158L180 158L250 240L-10 240Z" fill={mid} stroke={INK} strokeWidth="4" />
      <path d="M92 160L148 160L176 240L64 240Z" fill={glow} opacity=".16" />
    </>
  );
}

function Classroom({ dark, mid, light }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={mid} />
      <rect x="18" y="34" width="204" height="102" fill={dark} stroke={INK} strokeWidth="6" />
      <g fill="none" stroke={light} strokeWidth="2.6" opacity=".75">
        <path d="M40 62L96 62M40 76L82 76M40 90L90 90M158 58L200 58L200 86L158 86Z M166 58L166 48Q179 34 192 48L192 58M120 112L150 112L150 100L162 114L150 126L150 116" />
      </g>
      {[10, 66, 122, 178, 234].map((x) => (
        <path key={x} d={`M${x - 30} 240Q${x - 28} 200 ${x - 9} 194A18 20 0 1 1 ${x + 9} 194Q${x + 28} 200 ${x + 30} 240Z`} fill={INK} />
      ))}
    </>
  );
}

function Stage({ dark, light, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <path d="M100 0L140 0L212 204L28 204Z" fill={light} opacity=".28" />
      <path d="M0 0L24 0L170 204L90 204Z M240 0L216 0L70 204L150 204Z" fill={glow} opacity=".14" />
      <ellipse cx="120" cy="202" rx="96" ry="14" fill={light} opacity=".5" />
      {range(9).map((i) => <ellipse key={i} cx={i * 30} cy={232 - noise(i) * 8} rx="17" ry="22" fill={INK} />)}
    </>
  );
}

function Corridor({ dark, mid, light }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={mid} />
      <path d="M0 0L90 84L90 150L0 240Z M240 0L150 84L150 150L240 240Z" fill={dark} />
      <path d="M0 240L90 150L150 150L240 240Z" fill={INK} />
      <rect x="90" y="84" width="60" height="66" fill={light} />
      <path d="M90 150L150 150L176 240L64 240Z" fill={light} opacity=".25" />
      <path d="M106 0L134 0L126 60L114 60Z" fill="#fff" opacity=".7" />
      <path d="M22 60L54 82L54 182L22 210Z M66 88L80 96L80 158L66 170Z M218 60L186 82L186 182L218 210Z M174 88L160 96L160 158L174 170Z" fill={INK} stroke={mid} strokeWidth="2" />
    </>
  );
}

function Code({ dark, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <g fill={glow} fontFamily="var(--mono)" fontSize="11" fontWeight="600">
        {range(17).map((column) => range(20).map((row) => (
          <text key={`${column}-${row}`} x={4 + column * 14} y={12 + row * 12} opacity={noise(column * 31 + row) ** 2 * 0.75}>
            {noise(column * 7 + row * 3) > 0.5 ? 1 : 0}
          </text>
        )))}
      </g>
    </>
  );
}

function Void({ dark, mid, glow }: Palette) {
  return (
    <>
      <rect width="240" height="240" fill={dark} />
      <circle cx="120" cy="120" r="118" fill={mid} opacity=".5" />
      <circle cx="120" cy="120" r="78" fill={mid} />
      <circle cx="120" cy="120" r="46" fill={glow} opacity=".2" />
    </>
  );
}

const SETS: Record<ComicSet, (palette: Palette) => ReactNode> = {
  office: Office,
  servers: Servers,
  city: City,
  cafe: Cafe,
  room: Room,
  meeting: Meeting,
  classroom: Classroom,
  stage: Stage,
  corridor: Corridor,
  code: Code,
  void: Void,
};

export const Scenery = ({ set, palette }: { set: ComicSet; palette: Palette }) => SETS[set](palette);

export function SpeedLines({ color }: { color: string }) {
  return (
    <g fill={color}>
      {range(44).map((i) => {
        const angle = ((i + noise(i) * 0.7) / 44) * Math.PI * 2;
        const width = 0.012 + noise(i + 50) * 0.03;
        const inner = 92 + noise(i + 90) * 34;
        const at = (a: number, r: number) => `${(120 + Math.cos(a) * r).toFixed(1)} ${(120 + Math.sin(a) * r).toFixed(1)}`;
        return <path key={i} d={`M${at(angle, inner)}L${at(angle - width, 240)}L${at(angle + width, 240)}Z`} />;
      })}
    </g>
  );
}

export function Rain({ color }: { color: string }) {
  return (
    <g stroke={color} strokeWidth="1.4" opacity=".55">
      {range(46).map((i) => {
        const x = noise(i) * 270;
        const y = noise(i + 60) * 240;
        const length = 12 + noise(i + 7) * 20;
        return <path key={i} d={`M${x} ${y}l${-length * 0.3} ${length}`} />;
      })}
    </g>
  );
}
