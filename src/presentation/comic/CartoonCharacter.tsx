import type { ReactNode } from 'react';
import type { ComicCharacter, ComicMood } from '@/domain/entities/Comic';
import { LOOKS } from './Character';
import { INK } from './palette';

type Look = (typeof LOOKS)[ComicCharacter];

const CLOTHES: Record<Look['outfit'], { main: string; detail: ReactNode }> = {
  hoodie: {
    main: '#7c6cf2',
    detail: (
      <>
        <path d="M84 196Q120 222 156 196Q150 186 120 186Q90 186 84 196Z" fill="#5a45c9" />
        <path d="M108 208v18M132 208v18" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  suit: {
    main: '#3f78c4',
    detail: (
      <>
        <path d="M100 188L120 240L140 188Z" fill="#fff" />
        <path d="M114 194h12l-2 10 5 28-9 8-9-8 5-28z" fill="#ff5d73" />
      </>
    ),
  },
  coat: { main: '#2f9e8f', detail: <path d="M98 188L120 236L142 188Q120 200 98 188Z" fill="#fff3d1" /> },
  shirt: { main: '#ff9040', detail: <path d="M98 188L120 206L142 188L136 212L120 206L104 212Z" fill="#fff" /> },
};

/** Cabelo atrás da cabeça. */
const BACK: Partial<Record<Look['hair'], string>> = {
  bob: 'M48 168Q40 58 120 56Q200 58 192 168Q180 184 162 172L78 172Q60 184 48 168Z',
  long: 'M46 214Q36 58 120 56Q204 58 194 214Q176 224 164 206L76 206Q64 224 46 214Z',
  hood: 'M40 190Q32 46 120 44Q208 46 200 190Q120 214 40 190Z',
};

const FRONT: Record<Look['hair'], string> = {
  messy: 'M57 128L50 98L66 98L60 72L84 80L90 54L112 70L130 46L144 70L168 60L164 84L188 88L180 104L184 128Q174 108 160 102L146 114L132 100L116 114L100 100L84 114Q68 108 57 128Z',
  bob: 'M60 126Q58 66 120 64Q182 66 180 126Q172 104 150 98Q104 104 84 92Q66 104 60 126Z',
  long: 'M60 128Q58 66 120 64Q182 66 180 128Q168 96 120 88Q72 96 60 128Z',
  slick: 'M61 118Q58 62 124 62Q184 66 179 118Q168 90 128 86Q88 84 61 118Z',
  short: 'M60 120Q54 74 88 70Q96 56 116 64Q134 52 150 68Q188 74 180 120Q168 96 146 100Q128 90 110 100Q84 92 60 120Z',
  cap: 'M59 106Q62 56 120 56Q178 56 181 106Q194 110 196 122Q120 98 44 122Q46 110 59 106Z',
  fedora: 'M70 92Q74 50 98 54Q120 62 142 54Q166 50 170 92Q206 96 208 110Q120 128 32 110Q34 96 70 92Z',
  hood: 'M40 190Q32 46 120 44Q208 46 200 190L170 176Q190 84 120 82Q50 84 70 176Z',
};

const MOUTHS: Record<ComicMood, ReactNode> = {
  calm: <path d="M108 160Q120 168 132 160" />,
  smile: <path d="M102 156Q120 180 138 156Z" fill="#c2384f" />,
  sinister: <path d="M106 160Q124 170 138 154" />,
  shock: <ellipse cx="120" cy="163" rx="8" ry="10" fill="#c2384f" />,
  angry: <path d="M108 166Q120 156 132 166" />,
  worried: <path d="M106 163q7-7 14 0t14 0" />,
};

const BROWS: Record<ComicMood, string> = {
  calm: 'M88 113q9-5 18-2M134 111q9-3 18 2',
  smile: 'M88 111q9-7 18-3M134 108q9-4 18 3',
  sinister: 'M88 106l18 8M152 106l-18 8',
  shock: 'M87 104q10-8 19-3M134 101q9-5 19 3',
  angry: 'M88 106l18 9M152 106l-18 9',
  worried: 'M88 114l18-8M152 114l-18-8',
};

function Face({ mood, iris, onDark }: { mood: ComicMood; iris: string; onDark?: boolean }) {
  const ink = onDark ? '#ffd23f' : INK;
  const open = mood === 'shock' ? 15 : 12;
  return (
    <>
      {[97, 143].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="133" rx="11" ry={open} fill={onDark ? ink : '#fff'} />
          <ellipse cx={x} cy="134" rx="8" ry={open - 3} fill={iris} />
          <ellipse cx={x} cy="134" rx="4.5" ry={open - 6.5} fill="#241c4d" />
          <circle cx={x + 3} cy="129" r="3" fill="#fff" />
          <ellipse cx={x < 120 ? x - 14 : x + 14} cy="152" rx="9" ry="6" fill="#ff8fa3" opacity=".6" />
        </g>
      ))}
      <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d={BROWS[mood]} />
        {MOUTHS[mood]}
      </g>
    </>
  );
}

const hairOf = ({ hairColor }: Look) => `color-mix(in srgb, ${hairColor} 72%, #8464e8)`;

/** Personagem redondo e simpático, com o mesmo cabelo, pele e roupa do elenco original. */
export function CartoonBust({ who, mood }: { who: ComicCharacter; mood: ComicMood }) {
  const look = LOOKS[who];
  const { main, detail } = CLOTHES[look.outfit];
  const back = BACK[look.hair];
  const isMasked = look.hair === 'hood';
  const hair = isMasked ? '#5a45a8' : hairOf(look);
  return (
    <g strokeLinejoin="round">
      {back && <path d={back} fill={hair} />}
      <path d="M44 250Q46 192 96 186L144 186Q194 192 196 250Z" fill={main} />
      <rect x="104" y="172" width="32" height="26" rx="14" fill={isMasked ? '#3b2d78' : look.skin} />
      {detail}
      {!isMasked && [60, 180].map((x) => <circle key={x} cx={x} cy="136" r="11" fill={look.skin} />)}
      <ellipse cx="120" cy="128" rx="61" ry="57" fill={isMasked ? '#3b2d78' : look.skin} />
      <Face mood={mood} iris={look.iris ?? '#6b4423'} onDark={isMasked} />
      <path d={FRONT[look.hair]} fill={hair} />
      {look.glasses && (
        <g fill="#fff" fillOpacity=".3" stroke={INK} strokeWidth="4">
          <circle cx="97" cy="133" r="19" />
          <circle cx="143" cy="133" r="19" />
          <path d="M116 131h8" />
        </g>
      )}
    </g>
  );
}

export function CartoonBack() {
  const { main } = CLOTHES.hoodie;
  // Pequena no quadro, para a cidade aparecer em volta mesmo nos quadros bem largos.
  return (
    <g transform="translate(60 62) scale(.5)">
      <path d="M44 420V250Q46 192 96 186L144 186Q194 192 196 250V420Z" fill={main} />
      <path d="M78 198Q120 236 162 198Q150 182 120 182Q90 182 78 198Z" fill="#5a45c9" />
      <circle cx="120" cy="128" r="60" fill={hairOf(LOOKS.hero)} />
      <path d={FRONT.messy} fill={hairOf(LOOKS.hero)} />
    </g>
  );
}

export function CartoonDuel() {
  return (
    <>
      <g transform="translate(-22 60) scale(.72)"><CartoonBust who="hero" mood="calm" /></g>
      <g transform="translate(90 60) scale(.72)"><CartoonBust who="stranger" mood="calm" /></g>
    </>
  );
}
