import type { CapacityPlan, Demand, ExerciseReport } from '../entities/Exercise';
import { formatMoney } from './money';

type Line = ExerciseReport['lines'][number];

const format = (value: number) => Math.round(value).toLocaleString('pt-BR');
const share = (value: number, percent: number) => (value * percent) / 100;
const days = (value: number) => `${value} ${value === 1 ? 'dia' : 'dias'}`;

function checkServers(arriving: number, { failures }: Demand, { servers, perServer, filtered }: CapacityPlan): Line {
  const capacity = Math.max(0, servers - failures) * perServer;
  const ok = capacity >= arriving;
  const after = filtered ? ' depois do filtro' : '';
  const lost = failures ? `, já sem ${failures === 1 ? 'o servidor que caiu' : `os ${failures} que caíram`}` : '';
  const end = ok ? 'Dá conta.' : `Faltam ${format(arriving - capacity)}/s, e o site cai.`;
  return { ok, text: `Servidores: chegam ${format(arriving)} acessos/s${after} e eles atendem ${format(capacity)}/s${lost}. ${end}` };
}

function checkDatabase(arriving: number, { minutes, maxWait = 0 }: Demand, plan: CapacityPlan): Line {
  const { database, cached = 0, queue } = plan;
  const queries = arriving - share(arriving, cached);
  const start = `Banco de dados: recebe ${format(queries)} consultas/s${cached ? `, porque o cache responde ${cached}%,` : ''} e aguenta ${format(database)}/s.`;
  if (queries <= database) return { ok: true, text: `${start} Dá conta.` };
  if (!queue) return { ok: false, text: `${start} É o gargalo: os pedidos travam mesmo com servidores sobrando.` };
  // Quem chega no fim do pico espera o banco atender todos os que se acumularam antes.
  const wait = ((queries - database) * minutes) / database;
  const ok = wait <= maxWait;
  return {
    ok,
    text: `${start} O excesso espera na fila por até ${format(wait)} min; o aceitável são ${maxWait} min. ${ok ? 'Ninguém perde o pedido.' : 'Muita gente desiste.'}`,
  };
}

/** Compara o plano com o pico, parte por parte. O plano atende quando todas as linhas estão certas. */
export function checkCapacity(demand: Demand, plan: CapacityPlan): Line[] {
  const { peak, hostile = 0, deadline, budget } = demand;
  const arriving = peak - share(hostile, plan.filtered ?? 0);
  const isReady = plan.days <= deadline;
  const isAffordable = plan.cost <= budget;
  return [
    checkServers(arriving, demand, plan),
    checkDatabase(arriving, demand, plan),
    {
      ok: isReady,
      text: `Prazo: fica pronto em ${days(plan.days)}, e o limite é de ${days(deadline)}. ${isReady ? 'Chega a tempo.' : 'O pico vem antes.'}`,
    },
    {
      ok: isAffordable,
      text: `Custo: ${formatMoney(plan.cost)}, com orçamento de ${formatMoney(budget)}. ${isAffordable ? 'Cabe.' : `Passa em ${formatMoney(plan.cost - budget)}.`}`,
    },
  ];
}
