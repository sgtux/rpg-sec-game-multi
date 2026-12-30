import type { CareerPath, Level } from '@/domain/entities/Career';

/**
 * Salário semanal: referência mensal de mercado (Brasil, 2026) dividida por 4,33 e arredondada.
 * Mensal: estágio 2.200, suporte 2.800, júnior 6.200, pleno 11.150, especialista/pentester 15.400.
 * Os cargos de gestão são estimativas do jogo: coordenação 19.000, gerência 26.000, CISO 40.000.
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
  {
    name: 'Coordenação de segurança',
    salary: 4400,
    xp: 62,
    promotionText: 'Agora o resultado depende de outras pessoas. Procure Otávio, das finanças, e Helena, do conselho.',
  },
  {
    name: 'Gerência de segurança',
    salary: 6000,
    xp: 92,
    promotionText: 'Riscos, contratos e orçamento passam pela sua mesa. A técnica ajuda, mas já não basta.',
  },
  {
    name: 'CISO',
    salary: 9250,
    xp: 130,
    promotionText: 'A diretoria inteira olha para você quando algo dá errado. E também quando é hora de decidir para onde ir.',
  },
];

export const finalRoles: Record<CareerPath, string> = {
  white: 'CISO',
  grey: 'CISO consultor',
  black: 'CISO de vida dupla',
};
