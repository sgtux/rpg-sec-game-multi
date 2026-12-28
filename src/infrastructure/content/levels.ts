import type { CareerPath, Level } from '@/domain/entities/Career';

/**
 * Salário semanal: referência mensal de mercado (Brasil, 2026) dividida por 4,33 e arredondada.
 * Mensal: estágio 2.200, suporte 2.800, júnior 6.200, pleno 11.150, especialista/pentester 15.400.
 */
export const levels: Level[] = [
  { name: 'Estagiário de TI', salary: 500, xp: 0, promotionText: '' },
  {
    name: 'Suporte técnico',
    salary: 650,
    xp: 6,
    promotionText: 'Você agora cuida dos chamados mais sérios da empresa.',
  },
  {
    name: 'Analista júnior',
    salary: 1450,
    xp: 15,
    promotionText: 'Você passa a lidar com incidentes e com contratos de fora.',
  },
  {
    name: 'Analista de segurança',
    salary: 2550,
    xp: 26,
    promotionText: 'Sua função agora é segurança. Convites mais arriscados começam a aparecer.',
  },
  {
    name: 'Especialista em segurança',
    salary: 3550,
    xp: 40,
    promotionText: 'Você é uma referência. Seu caminho agora depende do que você escolher.',
  },
];

export const finalRoles: Record<CareerPath, string> = {
  white: 'Pentester',
  grey: 'Freelancer de segurança',
  black: 'Operador do submundo',
};
