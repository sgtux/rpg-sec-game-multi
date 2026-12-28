import type { Character } from '@/domain/entities/GameState';
import { SKILL_IDS } from '@/domain/entities/Skill';
import { MAX_SKILL } from '@/domain/rules';
import { itemBonus } from '@/domain/services/choices';
import { useCatalog } from '../CatalogContext';
import { SKILL_LABELS } from '../labels';

const CENTER = { x: 110, y: 104 };
const RADIUS = 62;
const RINGS = [2, 4, 6];

const angleOf = (index: number) => ((-90 + (index * 360) / SKILL_IDS.length) * Math.PI) / 180;

function pointAt(index: number, value: number) {
  const distance = (RADIUS * value) / MAX_SKILL;
  return {
    x: CENTER.x + Math.cos(angleOf(index)) * distance,
    y: CENTER.y + Math.sin(angleOf(index)) * distance,
  };
}

const polygon = (values: number[]) =>
  values.map((value, i) => pointAt(i, value)).map(({ x, y }) => `${x},${y}`).join(' ');

function labelPosition(index: number) {
  const cos = Math.cos(angleOf(index));
  const sin = Math.sin(angleOf(index));
  const anchor = Math.abs(cos) < 0.3 ? 'middle' : cos > 0 ? 'start' : 'end';
  const offset = sin < -0.5 ? -8 : sin > 0.5 ? 14 : 4;
  return {
    x: CENTER.x + cos * (RADIUS + 14),
    y: CENTER.y + sin * (RADIUS + 14) + offset,
    anchor,
  } as const;
}

export function SkillRadar({ character }: { character: Character }) {
  const catalog = useCatalog();
  const { skills } = character;
  const summary = SKILL_IDS.map((id) => `${SKILL_LABELS[id]} ${skills[id]}`).join(', ');

  return (
    <svg className="radar" viewBox="-26 -4 272 220" role="img" aria-label={`Habilidades: ${summary}`}>
      {RINGS.map((ring) => (
        <polygon key={ring} className="rx" points={polygon(SKILL_IDS.map(() => ring))} />
      ))}
      {SKILL_IDS.map((id, i) => {
        const end = pointAt(i, MAX_SKILL);
        return <line key={id} className="ra" x1={CENTER.x} y1={CENTER.y} x2={end.x} y2={end.y} />;
      })}
      <polygon className="rv" points={polygon(SKILL_IDS.map((id) => skills[id]))} />
      {SKILL_IDS.map((id, i) => {
        const point = pointAt(i, skills[id]);
        const label = labelPosition(i);
        const bonus = itemBonus(character, id, catalog);
        return (
          <g key={id}>
            <circle className="rd" cx={point.x} cy={point.y} r="3.4" />
            <text className="rl" x={label.x} y={label.y - 3} textAnchor={label.anchor}>
              {SKILL_LABELS[id]}
            </text>
            <text className="rn" x={label.x} y={label.y + 9} textAnchor={label.anchor}>
              {skills[id]}{bonus ? ` +${bonus}` : ''}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
