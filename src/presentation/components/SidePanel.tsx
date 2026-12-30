import type { Character } from '@/domain/entities/GameState';
import { MAX_SKILL, TIRED_ENERGY } from '@/domain/rules';
import { currentLevel, isMaxLevel, roleTitle, xpProgress } from '@/domain/services/career';
import { formatMoney } from '@/domain/services/money';
import { useCatalog } from '../CatalogContext';
import { alignmentLabel, moralLabel } from '../labels';
import { Avatar } from './Avatar';
import { MoralGauge } from './MoralGauge';
import { SegmentMeter } from './SegmentMeter';
import { SkillRadar } from './SkillRadar';

interface Props {
  character: Character;
  /** Endereço da foto, no lugar do desenho encapuzado. */
  portrait?: string;
}

export function SidePanel({ character, portrait }: Props) {
  const catalog = useCatalog();
  const { target, ratio } = xpProgress(character, catalog);
  const goal = isMaxLevel(character, catalog)
    ? 'o final da carreira'
    : `o nível ${character.level + 1}`;

  return (
    <aside className="side" aria-label="Personagem">
      <section className="who">
        <div className="avatar">
          {portrait
            ? <img src={portrait} alt="" />
            : <Avatar name={character.playerName} moral={character.moral} level={character.level} />}
        </div>
        <div>
          <p className="nm">{character.playerName}</p>
          <p className="role">
            {roleTitle(character, catalog)} · {formatMoney(currentLevel(character, catalog).salary)} por semana
          </p>
          <span className="path">{alignmentLabel(character.moral)}</span>
        </div>
      </section>
      <section style={{ paddingTop: 0, borderTop: 0 }}>
        <div className="xp">
          <div className="bar"><i style={{ width: `${ratio * 100}%` }} /></div>
          <small>Experiência {character.xp} de {target} para {goal}</small>
        </div>
      </section>
      <section className="tiles">
        <div className="tile"><div className="k">Dinheiro</div><div className="v money">{formatMoney(character.credits)}</div></div>
        <div className="tile"><div className="k">Reputação</div><SegmentMeter variant="rep" value={character.reputation} /></div>
        <div className="tile"><div className="k">Procurado</div><SegmentMeter variant="heat" value={character.heat} /></div>
        <div className="tile">
          <div className="k">Energia</div>
          <SegmentMeter variant="energy" value={character.energy} />
          {character.energy <= TIRED_ENERGY && <small>Cansaço: −1 nos testes. Coma algo.</small>}
          {character.focus > 0 && <small>Foco: +{character.focus} no próximo teste</small>}
        </div>
      </section>
      <section className="gauge">
        <h3>
          <span>Moralidade</span>
          <span style={{ color: 'var(--accent)' }}>{moralLabel(character.moral)}</span>
        </h3>
        <MoralGauge moral={character.moral} />
        <div className="glab"><span>Black hat</span><span>Grey hat</span><span>White hat</span></div>
      </section>
      <section className="sk">
        <h3><span>Habilidades</span><span>máx. {MAX_SKILL}</span></h3>
        <SkillRadar character={character} />
      </section>
      <section className="it">
        <h3><span>Equipamento</span></h3>
        <ul className="items">
          {character.items.map((id) => (
            <li key={id}>
              {catalog.items[id].name}
              <small>{catalog.items[id].description}</small>
            </li>
          ))}
          {!character.items.length && <li className="none">Nenhum item ainda</li>}
        </ul>
      </section>
    </aside>
  );
}
