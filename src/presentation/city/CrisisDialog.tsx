import { useEffect, useState } from 'react';
import type { CityConnection } from '@/application/ports/CityGateway';
import { CRISIS_ROLES, type CrisisMember, type CrisisScenario, type CrisisView } from '@/domain/entities/Crisis';
import { memberScore, teamScore } from '@/domain/services/crisis';
import { useCatalog } from '../CatalogContext';
import { PanelDialog } from '../components/PanelDialog';
import type { LoggedLine } from '../hooks/useCity';
import { SKILL_LABELS } from '../labels';
import { Chat } from './Chat';

const percent = (ratio: number) => `${Math.round(ratio * 100)}%`;

/** Conta o tempo aqui, a partir do que o servidor informou na última mudança. */
function Countdown({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const endsAt = Date.now() + seconds * 1000;
    const update = () => setLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
    update();
    const interval = setInterval(update, 500);
    return () => clearInterval(interval);
  }, [seconds]);
  return <span className="countdown">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>;
}

interface PartProps {
  scenario: CrisisScenario;
  connection: CityConnection;
}

function Lobby({ scenario, connection, view }: PartProps & { view: CrisisView | null }) {
  const self = view?.members.find(({ id }) => id === connection.selfId);
  return (
    <>
      <p>{scenario.intro}</p>
      <p>De uma a quatro pessoas, uma por papel. Dá para jogar só, mas em grupo é mais parecido com a vida real.</p>
      <ul className="products">
        {CRISIS_ROLES.map((role) => {
          const { name, mission, skill } = scenario.roles[role];
          const member = view?.members.find((m) => m.role === role);
          return (
            <li key={role}>
              <div>
                <b>{name}</b>
                <p>{mission}</p>
                <small>Desenvolve {SKILL_LABELS[skill]}</small>
              </div>
              {member
                ? <span className="taken">{member === self ? 'Você' : member.name}</span>
                : (
                  <button className="btn" type="button" onClick={() => connection.joinCrisis(role)}>
                    {self ? 'Trocar' : 'Escolher'}<span className="sr-only">: {name}</span>
                  </button>
                )}
            </li>
          );
        })}
      </ul>
      {view && self && (
        <div className="sheet-foot">
          <p>
            {view.hostId === self.id ? 'Comece quando a equipe estiver pronta.' : 'Quem abriu a simulação vai começar.'}
          </p>
          <button className="btn" type="button" onClick={() => connection.leaveCrisis()}>Sair da equipe</button>
          {view.hostId === self.id && (
            <button className="btn" type="button" onClick={() => connection.nextCrisisPhase()}>Começar</button>
          )}
        </div>
      )}
    </>
  );
}

function Question({ scenario, connection, view, self }: PartProps & { view: CrisisView; self: CrisisMember }) {
  const { question, options } = scenario.stages[view.stage].questions[self.role];
  const isAnswered = view.answeredIds.includes(self.id);
  const waiting = view.members.filter(({ id }) => !view.answeredIds.includes(id)).map(({ name }) => name);
  return (
    <>
      <h3>{scenario.roles[self.role].name}: {question}</h3>
      {isAnswered ? <p role="status">Resposta enviada. Falta: {waiting.join(', ')}.</p> : (
        <div className="choices">
          {options.map(({ text }, i) => (
            <button key={text} className="choice" type="button" onClick={() => connection.answerCrisis(i)}>
              <span className="n">{i + 1}</span>
              <span className="t">{text}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}

const VERDICTS = ['Piorou a crise', 'Ajudou em parte', 'Melhor resposta'];

function Feedback({ scenario, connection, view }: PartProps & { view: CrisisView }) {
  const isLast = view.stage === scenario.stages.length - 1;
  return (
    <>
      <ul className="report">
        {view.members.map((member) => {
          const { question, options } = scenario.stages[view.stage].questions[member.role];
          const answer = options[member.answers[view.stage] ?? -1];
          const best = options.find(({ points }) => points === 2)!;
          return (
            <li key={member.id} className={answer === best ? 'ok' : undefined}>
              <b>{scenario.roles[member.role].name}</b>
              <span>
                {member.name}. {question}
                <br />
                {answer ? <><b>{VERDICTS[answer.points]}:</b> “{answer.text}”. {answer.why}</> : <b>Não respondeu a tempo.</b>}
                {answer !== best && <><br /><b>Melhor:</b> “{best.text}”. {best.why}</>}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="sheet-foot">
        <p>Conversem sobre as respostas antes de seguir.</p>
        {view.hostId === connection.selfId && (
          <button className="btn" type="button" onClick={() => connection.nextCrisisPhase()}>
            {isLast ? 'Ver o resultado' : 'Próxima etapa'}
          </button>
        )}
      </div>
    </>
  );
}

function Outcome({ scenario, view }: { scenario: CrisisScenario; view: CrisisView }) {
  const score = teamScore(scenario, view.members);
  return (
    <>
      <p>
        <b>Aproveitamento da equipe: {percent(score)}.</b>{' '}
        {score >= 0.75
          ? 'As clínicas voltaram, os pacientes foram avisados e a causa foi corrigida.'
          : score >= 0.5
            ? 'As clínicas voltaram, mas com atrasos e explicações a dar.'
            : 'A crise custou caro. Releiam as respostas: cada uma traz o motivo.'}
      </p>
      <ul className="report">
        {view.members.map((member) => (
          <li key={member.id} className="ok">
            <b>{scenario.roles[member.role].name}</b>
            <span>{member.name}: {percent(memberScore(scenario, member))}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

interface Props {
  connection: CityConnection;
  view: CrisisView | null;
  lines: LoggedLine[];
  onClose: () => void;
}

/** Simulação de crise da cidade: cada pessoa decide pelo seu papel, e as respostas aparecem juntas. */
export function CrisisDialog({ connection, view, lines, onClose }: Props) {
  const { crisis: scenario } = useCatalog();
  const self = view?.members.find(({ id }) => id === connection.selfId);
  const stage = view && view.phase !== 'lobby' && view.phase !== 'done' ? scenario.stages[view.stage] : null;

  function body() {
    if (!view || view.phase === 'lobby') return <Lobby scenario={scenario} connection={connection} view={view} />;
    if (!self) return <p>Uma equipe está em simulação agora. Assim que terminar, você pode abrir outra.</p>;
    switch (view.phase) {
      case 'question':
        return <Question scenario={scenario} connection={connection} view={view} self={self} />;
      case 'feedback':
        return <Feedback scenario={scenario} connection={connection} view={view} />;
      case 'done':
        return <Outcome scenario={scenario} view={view} />;
    }
  }

  return (
    <PanelDialog title={`Crise em grupo: ${scenario.title}`} onClose={onClose}>
      {view && self && (
        <div className="page-meta">
          <span>{stage ? `Etapa ${view.stage + 1} de ${scenario.stages.length}: ${stage.title}` : 'Equipe'}</span>
          {/* A chave reinicia a contagem quando a fase muda com o mesmo tempo restante. */}
          {view.phase !== 'done' && <Countdown key={`${view.stage}-${view.phase}`} seconds={view.secondsLeft} />}
        </div>
      )}
      {stage && self && <p className="caption">{stage.text}</p>}
      {body()}
      {/* A janela cobre a conversa da cidade, e a equipe precisa dela. */}
      {self && <Chat lines={lines} onSay={(text) => connection.say(text)} />}
    </PanelDialog>
  );
}
