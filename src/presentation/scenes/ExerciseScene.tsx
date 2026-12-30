import { useState, type SubmitEvent } from 'react';
import {
  IMPACTS, LIKELIHOODS, TREATMENTS,
  type BriefingExercise, type BudgetExercise, type CapacityExercise, type Exercise, type ExerciseReport, type RiskExercise,
} from '@/domain/entities/Exercise';
import { budgetCost } from '@/domain/services/exercise';
import { formatMoney } from '@/domain/services/money';
import { useSceneFocus } from '../hooks/useSceneFocus';

interface OptionsProps {
  name: string;
  legend: string;
  options: readonly string[];
  value: number | undefined;
  onChange: (index: number) => void;
  inline?: boolean;
}

function Options({ name, legend, options, value, onChange, inline }: OptionsProps) {
  return (
    <fieldset className={inline ? 'options inline' : 'options'}>
      <legend>{legend}</legend>
      {options.map((option, i) => (
        <label key={i}>
          <input type="radio" name={name} required checked={value === i} onChange={() => onChange(i)} />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  );
}

interface FormProps<T extends Exercise> {
  exercise: T;
  onSubmit: (answers: number[]) => void;
}

function BudgetForm({ exercise, onSubmit }: FormProps<BudgetExercise>) {
  const [chosen, setChosen] = useState<number[]>([]);
  const cost = budgetCost(exercise, chosen);
  const isOver = cost > exercise.limit;

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    onSubmit(chosen);
  }

  return (
    <form onSubmit={handleSubmit}>
      <ul className="investments">
        {exercise.investments.map(({ name, description, cost: price }, i) => (
          <li key={name}>
            <label>
              <input
                type="checkbox"
                checked={chosen.includes(i)}
                onChange={() => setChosen(chosen.includes(i) ? chosen.filter((c) => c !== i) : [...chosen, i])}
              />
              <span><b>{name}</b>{description}</span>
              <span className="price">R$ {price} mil</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="sheet-foot">
        <p role="status" className={isOver ? 'over' : undefined}>
          R$ {cost} mil de R$ {exercise.limit} mil
          {isOver && `. Corte R$ ${cost - exercise.limit} mil.`}
        </p>
        <button className="btn" type="submit" disabled={isOver || !chosen.length}>Apresentar o orçamento</button>
      </div>
    </form>
  );
}

const RISK_QUESTIONS = [
  { legend: 'Probabilidade', options: LIKELIHOODS },
  { legend: 'Impacto', options: IMPACTS },
  { legend: 'O que fazer', options: TREATMENTS },
];

/** Guarda as respostas numa lista plana, na ordem em que o domínio as corrige. */
function useAnswers(count: number, onSubmit: (answers: number[]) => void) {
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => Array.from({ length: count }, () => undefined));
  return {
    answers,
    answer: (index: number, value: number) => setAnswers(answers.map((old, i) => (i === index ? value : old))),
    handleSubmit: (event: SubmitEvent) => {
      event.preventDefault();
      const given = answers.filter((value) => value !== undefined);
      if (given.length === count) onSubmit(given);
    },
  };
}

function RiskForm({ exercise, onSubmit }: FormProps<RiskExercise>) {
  const { answers, answer, handleSubmit } = useAnswers(exercise.risks.length * 3, onSubmit);
  return (
    <form onSubmit={handleSubmit}>
      <ol className="questions">
        {exercise.risks.map(({ text }, i) => (
          <li key={text}>
            <p>{text}</p>
            {RISK_QUESTIONS.map(({ legend, options }, j) => (
              <Options
                key={legend}
                inline
                name={`risk-${i}-${j}`}
                legend={legend}
                options={options}
                value={answers[i * 3 + j]}
                onChange={(value) => answer(i * 3 + j, value)}
              />
            ))}
          </li>
        ))}
      </ol>
      <div className="sheet-foot">
        <p>{answers.filter((value) => value !== undefined).length} de {answers.length} respostas</p>
        <button className="btn" type="submit">Entregar a matriz</button>
      </div>
    </form>
  );
}

function BriefingForm({ exercise, onSubmit }: FormProps<BriefingExercise>) {
  const { answers, answer, handleSubmit } = useAnswers(exercise.questions.length, onSubmit);
  return (
    <form onSubmit={handleSubmit}>
      <ol className="questions">
        {exercise.questions.map(({ question, options }, i) => (
          <li key={question}>
            <Options
              name={`question-${i}`}
              legend={question}
              options={options.map(({ text }) => text)}
              value={answers[i]}
              onChange={(value) => answer(i, value)}
            />
          </li>
        ))}
      </ol>
      <div className="sheet-foot">
        <p>{answers.filter((value) => value !== undefined).length} de {answers.length} respostas</p>
        <button className="btn" type="submit">Responder ao conselho</button>
      </div>
    </form>
  );
}

const perSecond = (value: number) => `${value.toLocaleString('pt-BR')}/s`;
const inDays = (days: number) => `${days} ${days === 1 ? 'dia' : 'dias'}`;

function CapacityForm({ exercise, onSubmit }: FormProps<CapacityExercise>) {
  const { answers, answer, handleSubmit } = useAnswers(1, onSubmit);
  const { normal, peak, hostile, minutes, failures, maxWait, deadline, budget } = exercise.demand;
  const facts = [
    ['Dia comum', perSecond(normal)],
    ['Pico previsto', perSecond(peak)],
    ...(hostile ? [['Robôs no pico', perSecond(hostile)]] : []),
    ['Duração', `${minutes} min`],
    ...(maxWait ? [['Espera aceitável', `${maxWait} min`]] : []),
    ...(failures ? [['Servidores que podem cair', String(failures)]] : []),
    ['Prazo', inDays(deadline)],
    ['Orçamento', formatMoney(budget)],
  ];
  return (
    <form onSubmit={handleSubmit}>
      <dl className="facts">
        {facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <fieldset className="options plans">
        <legend>Qual plano atende?</legend>
        {exercise.plans.map((plan, i) => (
          <label key={plan.name}>
            <input type="radio" name="plan" required checked={answers[0] === i} onChange={() => answer(0, i)} />
            <span>
              <b>{plan.name}</b>
              {plan.description}
              <small>
                {plan.servers} × {perSecond(plan.perServer)} nos servidores · banco: {perSecond(plan.database)}
                {plan.cached ? ` · cache: ${plan.cached}%` : ''}
                {plan.filtered ? ` · barra ${plan.filtered}% dos robôs` : ''}
                {plan.queue ? ' · com fila' : ''}
                {` · pronto em ${inDays(plan.days)} · ${formatMoney(plan.cost)}`}
              </small>
            </span>
          </label>
        ))}
      </fieldset>
      <div className="sheet-foot">
        <p>Compare cada parte do plano com o pico.</p>
        <button className="btn" type="submit">Aplicar o plano</button>
      </div>
    </form>
  );
}

function ExerciseForm({ exercise, onSubmit }: FormProps<Exercise>) {
  switch (exercise.kind) {
    case 'budget':
      return <BudgetForm exercise={exercise} onSubmit={onSubmit} />;
    case 'risks':
      return <RiskForm exercise={exercise} onSubmit={onSubmit} />;
    case 'briefing':
      return <BriefingForm exercise={exercise} onSubmit={onSubmit} />;
    case 'capacity':
      return <CapacityForm exercise={exercise} onSubmit={onSubmit} />;
  }
}

function Report({ report, onFinish }: { report: ExerciseReport; onFinish: () => void }) {
  const finishRef = useSceneFocus<HTMLButtonElement>();
  return (
    <>
      <ul className="report">
        {report.lines.map(({ ok, text }) => (
          <li key={text} className={ok ? 'ok' : undefined}>
            <b>{ok ? 'Certo' : 'Atenção'}</b>
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <div className="sheet-foot">
        <p><b>{report.verdict ?? (report.passed ? 'Aprovado' : 'Não convenceu')}</b></p>
        <button ref={finishRef} className="btn" type="button" onClick={onFinish}>Ver o que aconteceu</button>
      </div>
    </>
  );
}

interface Props {
  title: string;
  exercise: Exercise;
  report: ExerciseReport | null;
  onSubmit: (answers: number[]) => void;
  onFinish: () => void;
}

/** Tarefa de gestão ou de arquitetura. O servidor corrige; aqui só se preenche e se lê a correção. */
export function ExerciseScene({ title, exercise, report, onSubmit, onFinish }: Props) {
  const titleRef = useSceneFocus<HTMLHeadingElement>();
  return (
    <article className="page sheet">
      <header className="page-head"><h2 ref={titleRef} tabIndex={-1}>{report ? 'Correção' : title}</h2></header>
      {!report && <p>{exercise.briefing}</p>}
      {report
        ? <Report report={report} onFinish={onFinish} />
        : <ExerciseForm exercise={exercise} onSubmit={onSubmit} />}
    </article>
  );
}
