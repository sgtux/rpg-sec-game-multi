import type { ReactNode } from 'react';
import type { ComicCharacter, ComicMood } from '@/domain/entities/Comic';
import { INK, type Palette } from './palette';

type Hair = 'messy' | 'bob' | 'long' | 'slick' | 'short' | 'cap' | 'fedora' | 'hood';
type Outfit = 'hoodie' | 'suit' | 'coat' | 'shirt';

interface Look {
  hair: Hair;
  hairColor: string;
  skin: string;
  outfit: Outfit;
  glasses?: boolean;
  /** Cor da íris; sem ela, usa o brilho do quadro. */
  iris?: string;
}

/** A íris do protagonista acompanha a moralidade, pela cor de destaque da interface. */
export const LOOKS: Record<ComicCharacter, Look> = {
  hero: { hair: 'messy', hairColor: '#0c0e15', skin: '#e3bfa4', outfit: 'hoodie', iris: 'var(--accent)' },
  colleague: { hair: 'bob', hairColor: '#4a2018', skin: '#c98f6b', outfit: 'shirt' },
  boss: { hair: 'slick', hairColor: '#23252d', skin: '#dcb596', outfit: 'suit', glasses: true },
  mentor: { hair: 'long', hairColor: '#15121a', skin: '#8d5b3f', outfit: 'coat', glasses: true },
  coworker: { hair: 'short', hairColor: '#6b4a22', skin: '#e8c7ab', outfit: 'shirt' },
  youth: { hair: 'short', hairColor: '#14100f', skin: '#a26b48', outfit: 'hoodie' },
  technician: { hair: 'cap', hairColor: '#7a3b12', skin: '#d3a582', outfit: 'shirt' },
  detective: { hair: 'fedora', hairColor: '#191a20', skin: '#cfa689', outfit: 'coat' },
  client: { hair: 'long', hairColor: '#7d5a2c', skin: '#ecccb4', outfit: 'suit' },
  receptionist: { hair: 'short', hairColor: '#2a1a12', skin: '#c48c66', outfit: 'suit' },
  attendant: { hair: 'bob', hairColor: '#6b3418', skin: '#dcab88', outfit: 'shirt' },
  guard: { hair: 'cap', hairColor: '#14161c', skin: '#8a5638', outfit: 'shirt' },
  watchman: { hair: 'slick', hairColor: '#0f0d0e', skin: '#5f3a28', outfit: 'shirt' },
  stranger: { hair: 'hood', hairColor: '#0b0b10', skin: '#0a0a0f', outfit: 'hoodie' },
};

const FACE = 'M74 76L75 103Q78 117 90 129L100 137L110 129Q122 117 125 103L126 76Q120 56 100 56Q80 56 74 76Z';
/** Metade do rosto na sombra, com o recorte anguloso do nariz. */
const FACE_SHADOW = 'M106 56L103 84L106 95L98 112L104 116L101 124L104 134L110 129Q122 117 125 103L126 76Q122 60 106 56Z';

const HAIR_BACK: Partial<Record<Hair, string>> = {
  messy: 'M61 108L55 86L63 73L54 62L70 57L70 41L86 47L97 31L108 45L125 35L128 51L146 53L138 67L148 83L137 91L141 110L126 100L126 76L74 76L74 100Z',
  bob: 'M60 134Q54 70 77 52Q100 38 123 52Q146 70 140 134L124 139L127 80L73 80L76 139Z',
  long: 'M56 186Q48 70 77 50Q100 36 123 50Q152 70 144 186L122 164L127 80L73 80L78 164Z',
  hood: 'M46 164Q40 58 100 28Q160 58 154 164Z',
};

const HAIR_FRONT: Record<Hair, string> = {
  messy: 'M68 90L73 58L100 46L128 58L133 90L123 77L119 97L112 77L104 103L97 78L88 98L85 77L77 95Z',
  bob: 'M71 94Q71 60 97 50L88 80L106 54Q128 58 130 94L118 76L101 84L84 79Z',
  long: 'M71 104Q69 60 98 48Q131 58 129 104Q122 76 100 60Q80 76 71 104Z',
  slick: 'M71 84Q64 48 100 42Q137 47 129 84L123 66Q112 57 100 59Q86 57 78 67Z',
  short: 'M70 84L64 62L77 58L78 44L93 48L103 37L111 47L126 43L127 58L137 64L130 84L125 70L114 64L106 73L95 63L78 73Z',
  cap: 'M70 76Q68 42 100 40Q132 42 130 76L140 82Q100 67 60 82Z',
  fedora: 'M48 74Q62 64 74 65Q74 34 89 38L100 43L111 38Q126 34 126 65Q138 64 152 74Q100 86 48 74Z',
  hood: 'M46 164Q40 58 100 28Q160 58 154 164L128 148Q138 86 100 58Q62 86 72 148Z',
};

/** Mechas de luz que dão o acabamento brilhante de anime ao cabelo. */
const HAIR_SHINE: Partial<Record<Hair, string>> = {
  messy: 'M78 63L84 56M91 57L102 52M112 57L121 63',
  bob: 'M76 68Q82 57 92 54M112 57Q121 61 124 70',
  long: 'M75 74Q82 58 95 53M106 53Q120 58 125 74M62 120L63 150M138 120L137 150',
  slick: 'M80 57Q90 49 101 49M109 50L120 58',
  short: 'M81 57L90 54M102 48L110 54',
};

const SHOULDERS = 'M22 225Q26 170 64 158L88 147L100 158L112 147L136 158Q174 170 178 225Z';

function Clothes({ outfit, palette }: { outfit: Outfit; palette: Palette }) {
  const details: Record<Outfit, ReactNode> = {
    hoodie: (
      <>
        <path d="M66 157Q72 142 88 138L100 158L112 138Q128 142 134 157Q118 178 100 180Q82 178 66 157Z" fill={INK} />
        <path d="M89 168L86 198M111 168L114 198" stroke={palette.light} strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
    suit: (
      <>
        <path d="M86 147L100 212L114 147L100 158Z" fill={palette.light} />
        <path d="M95 160L100 156L105 160L103 168L107 206L100 218L93 206L97 168Z" fill={palette.glow} />
        <path d="M86 146L72 160L79 176L73 182L99 220L100 214Z M114 146L128 160L121 176L127 182L101 220L100 214Z" fill={INK} stroke={palette.mid} strokeWidth="1.2" />
      </>
    ),
    coat: (
      <path d="M86 138L62 150L76 192L98 222L100 172Z M114 138L138 150L124 192L102 222L100 172Z" fill={INK} stroke={palette.light} strokeWidth="1.2" />
    ),
    shirt: (
      <path d="M87 144L77 154L90 174L100 160L110 174L123 154L113 144L100 158Z M100 160L100 222" fill={palette.light} stroke={INK} strokeWidth="2" />
    ),
  };
  return (
    <>
      <path d={SHOULDERS} fill={palette.mid} stroke={INK} strokeWidth="3" />
      <path className="shade" d="M112 147L136 158Q174 170 178 225L104 225L118 180Z" fill={INK} opacity=".62" />
      {details[outfit]}
      <path d="M24 215Q29 173 65 160" fill="none" stroke={palette.glow} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

const BROWS: Record<ComicMood, string> = {
  calm: 'M77 88L94 89M106 89L123 88',
  smile: 'M77 88Q86 83 94 87M106 87Q114 83 123 88',
  sinister: 'M76 83L95 92M105 92L124 83',
  shock: 'M77 83Q86 78 94 83M106 83Q114 78 123 83',
  angry: 'M76 84L95 93M105 93L124 84',
  worried: 'M77 90L94 84M106 84L123 90',
};

const MOUTHS: Record<ComicMood, ReactNode> = {
  calm: <path d="M93 122L107 122" />,
  smile: <path d="M91 120Q100 127 109 120" />,
  sinister: <path d="M88 119Q102 130 114 115L111 114" />,
  shock: <path d="M96 119Q100 115 104 119L103 127Q100 129 97 127Z" fill={INK} />,
  angry: <path d="M91 124L95 119L106 119L110 124Z M95 119L96 124M100 119L100 124M105 119L105 124" fill="#e9e6e0" />,
  worried: <path d="M92 124Q100 118 108 124" />,
};

function Eye({ x, mood, iris }: { x: number; mood: ComicMood; iris: string }) {
  const height = mood === 'shock' ? 6 : mood === 'sinister' || mood === 'angry' ? 3.2 : 4.2;
  const pupil = mood === 'shock' ? 1.7 : 3.1;
  return (
    <g>
      <path
        d={`M${x - 9} 97Q${x} ${97 - height * 2} ${x + 9} 97Q${x} ${97 + height} ${x - 9} 97Z`}
        fill="#e9ecf0"
      />
      <ellipse cx={x} cy="96" rx={pupil} ry={Math.min(height, pupil + 0.8)} fill={iris} />
      <circle cx={x} cy="96" r={pupil / 2.4} fill={INK} />
      <path
        d={`M${x - 10} 98Q${x} ${97 - height * 2.2} ${x + 10} 98`}
        fill="none"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function ShadowedFace({ mood, palette }: { mood: ComicMood; palette: Palette }) {
  return (
    <g fill={palette.glow}>
      <path d="M79 92L95 98L94 102L81 98Z M121 92L105 98L106 102L119 98Z" />
      {mood !== 'calm' && (
        <path d="M80 114Q100 134 120 114Q100 126 80 114Z" stroke={palette.glow} strokeWidth="1.5" />
      )}
    </g>
  );
}

interface CharacterProps {
  who: ComicCharacter;
  mood: ComicMood;
  palette: Palette;
}

export function Bust({ who, mood, palette }: CharacterProps) {
  const look = LOOKS[who];
  const iris = look.iris ?? palette.glow;
  const isShadowed = look.hair === 'hood';
  const back = HAIR_BACK[look.hair];
  const shine = HAIR_SHINE[look.hair];
  return (
    <g transform="translate(-5 -2) scale(1.25)" strokeLinejoin="round">
      {back && <path d={back} fill={look.hairColor} stroke={INK} strokeWidth="2" />}
      <path d="M88 122L87 150L100 160L113 150L112 122Z" fill={look.skin} />
      <path className="shade" d="M88 128Q102 146 112 126L113 150L100 160L92 154Z" fill={INK} opacity=".6" />
      <Clothes outfit={look.outfit} palette={palette} />
      <path d={FACE} fill={look.skin} stroke={INK} strokeWidth="2" />
      {isShadowed ? (
        <ShadowedFace mood={mood} palette={palette} />
      ) : (
        <>
          <path d={FACE} fill={palette.light} opacity=".28" />
          <Eye x={86} mood={mood} iris={iris} />
          <Eye x={114} mood={mood} iris={iris} />
          <path className="shade" d={FACE_SHADOW} fill={INK} opacity=".6" />
          <circle cx="114" cy="96" r="2" fill={iris} />
          <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
            <path d={BROWS[mood]} strokeWidth="3" />
            <path d="M100 99L97 112L101 113" strokeWidth="1.5" />
            {MOUTHS[mood]}
          </g>
          {look.glasses && (
            <g fill={palette.glow} fillOpacity=".22" stroke={INK} strokeWidth="2">
              <path d="M75 90L97 90L95 104L78 104Z M103 90L125 90L122 104L105 104Z M97 94L103 94" />
              <path d="M79 102L88 91L92 91L83 102Z" fill="#fff" fillOpacity=".75" stroke="none" />
            </g>
          )}
          {(mood === 'worried' || mood === 'shock') && (
            <path d="M79 108Q75 116 79 118Q83 116 79 108Z" fill="#dff3ff" stroke={INK} strokeWidth="1" />
          )}
        </>
      )}
      <path d={HAIR_FRONT[look.hair]} fill={look.hairColor} stroke={INK} strokeWidth="2" />
      {shine && (
        <path d={shine} fill="none" stroke={palette.light} strokeWidth="2.2" strokeLinecap="round" opacity=".75" />
      )}
      {(look.hair === 'cap' || look.hair === 'fedora') && (
        <path d="M74 63Q100 55 126 63" fill="none" stroke={palette.glow} strokeWidth="4" />
      )}
      {isShadowed && (
        <path d="M52 150Q48 66 98 36" fill="none" stroke={palette.glow} strokeWidth="2.4" strokeLinecap="round" />
      )}
    </g>
  );
}

function BigEye({ mirrored, mood, iris }: { mirrored?: boolean; mood: ComicMood; iris: string }) {
  const open = mood === 'shock' ? 25 : mood === 'sinister' || mood === 'angry' ? 13 : 17;
  const size = mood === 'shock' ? 11 : 16;
  const tilt = { sinister: 10, angry: 12, calm: 4, smile: 1, shock: -3, worried: -9 }[mood];
  return (
    <g transform={mirrored ? 'translate(240 0) scale(-1 1)' : undefined}>
      <path d={`M16 122Q58 ${120 - open * 1.5} 104 126Q62 ${122 + open} 16 122Z`} fill="#e8ebf0" />
      <g>
        <ellipse cx="62" cy="120" rx={size} ry={Math.min(size, open)} fill={INK} />
        <ellipse cx="62" cy="120" rx={size - 2.5} ry={Math.min(size, open) - 2} fill={iris} />
        <ellipse cx="62" cy="120" rx={size - 7} ry={Math.max(3, Math.min(size, open) - 6)} fill="none" stroke={INK} strokeWidth="1.4" opacity=".6" />
        <circle cx="62" cy="120" r={size / 3} fill={INK} />
        <circle cx="56" cy="114" r="3.2" fill="#fff" />
      </g>
      <path
        d={`M8 126Q56 ${112 - open * 1.6} 108 128Q60 ${121 - open * 1.1} 8 126Z`}
        fill={INK}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d={`M24 131Q60 ${128 + open} 96 131`} fill="none" stroke={INK} strokeWidth="1.8" />
      <path d={`M6 ${92 - tilt}L104 ${92 + tilt}L102 ${100 + tilt}L10 ${98 - tilt}Z`} fill={INK} />
    </g>
  );
}

export function EyesCloseUp({ who, mood, palette }: CharacterProps) {
  const look = LOOKS[who];
  const iris = look.iris ?? palette.glow;
  if (look.hair === 'hood') {
    return (
      <g fill={palette.glow}>
        <rect width="240" height="240" fill={INK} />
        <path d="M22 104L100 122L92 134L34 122Z M218 104L140 122L148 134L206 122Z" />
      </g>
    );
  }
  return (
    <g>
      <rect width="240" height="240" fill={look.skin} />
      <rect width="240" height="240" fill={palette.light} opacity=".3" />
      <BigEye mood={mood} iris={iris} />
      <BigEye mirrored mood={mood} iris={iris} />
      <path d="M150 0L124 92L132 118L112 164L128 172L118 240L240 240L240 0Z" fill={INK} opacity=".58" />
      <ellipse cx="178" cy="120" rx="7" ry="6" fill={iris} />
      <path d="M118 124L110 164L122 169" fill="none" stroke={INK} strokeWidth="3" />
      {look.glasses && (
        <g fill={palette.glow} fillOpacity=".14" stroke={INK} strokeWidth="6">
          <path d="M4 90L108 90L100 150L16 150Z M132 90L236 90L224 150L140 150Z M108 106L132 106" />
          <path d="M22 146L58 94L74 94L38 146Z" fill="#fff" fillOpacity=".5" stroke="none" />
        </g>
      )}
      <path
        d="M0 0L240 0L240 96L226 62L216 112L200 54L180 92L166 50L142 104L128 52L104 88L92 48L66 102L52 54L30 90L18 58L0 104Z"
        fill={look.hairColor}
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M40 30L52 46M84 24L94 42M132 26L130 44M182 28L170 44" stroke={palette.light} strokeWidth="3" strokeLinecap="round" opacity=".5" />
    </g>
  );
}

export function HeroBack({ palette }: { palette: Palette }) {
  return (
    <g strokeLinejoin="round" transform="translate(-30 -40) scale(1.25)">
      <path
        d="M52 250Q54 190 92 174L104 164Q94 150 96 132L90 122L98 118L98 106L109 109L118 99L127 108L140 103L141 115L150 121L144 132Q146 150 136 164L148 174Q186 190 188 250Z"
        fill={INK}
        stroke={palette.mid}
        strokeWidth="3"
      />
      <path d="M92 175Q120 204 148 175Q136 168 120 169Q104 168 92 175Z" fill={palette.dark} stroke={palette.mid} strokeWidth="2" />
      <path d="M55 240Q58 194 91 177M96 131Q95 149 103 162" fill="none" stroke={palette.glow} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

const PROFILE = 'M-6 240L-6 60Q30 52 52 72Q64 84 60 100L70 118L61 122L64 130L60 134L60 144Q54 152 38 148L40 170Q72 178 82 240Z';

/** Dois perfis em contraluz, cada um com a sua cor. */
export function Duel({ palette }: { palette: Palette }) {
  return (
    <g>
      <path d="M120 0L240 0L240 240L104 240Z" fill={palette.glow} opacity=".28" />
      <path d="M132 0L112 104L126 112L104 240" fill="none" stroke={palette.glow} strokeWidth="4" />
      <g transform="translate(0 -20) scale(1.3 1.15)">
        <path d={PROFILE} fill={INK} stroke={palette.light} strokeWidth="2.4" />
        <path d="M46 100L60 98L57 104L48 104Z" fill="var(--accent)" />
      </g>
      <g transform="translate(240 -20) scale(-1.3 1.15)">
        <path d={PROFILE} fill={INK} stroke={palette.glow} strokeWidth="2.4" />
        <path d="M46 100L60 98L57 104L48 104Z" fill={palette.glow} />
      </g>
    </g>
  );
}
