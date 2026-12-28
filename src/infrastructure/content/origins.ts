import type { Origin, OriginId } from '@/domain/entities/Career';

export const origins: Record<OriginId, Origin> = {
  auto: {
    name: 'Autodidata',
    description: 'Aprendeu com fóruns e vídeos de madrugada.',
    bonusLabel: '+1 Programação, +1 Criptografia',
    skills: { programming: 1, crypto: 1 },
    moral: 0,
  },
  fac: {
    name: 'Faculdade de TI',
    description: 'Diploma novo e uma base sólida em redes.',
    bonusLabel: '+1 Redes, +1 Forense',
    skills: { network: 1, forensics: 1 },
    moral: 0,
  },
  cur: {
    name: 'Curioso de fórum',
    description: 'Já flertou com o lado sombrio da internet.',
    bonusLabel: '+1 Eng. social, +1 Redes, moralidade -1',
    skills: { social: 1, network: 1 },
    moral: -1,
  },
};
