import type { Card } from '@/domain/entities/Card';
import { dilemaCards } from './dilemas';
import { trabalhoCards } from './trabalho';
import { criseCards } from './crises';
import { tentacaoCards } from './tentacoes';
import { aprendizadoCards } from './aprendizado';
import { redeCards } from './rede';
import { oportunidadeCards } from './oportunidades';
import { conviteCards } from './convites';
import { recepcaoBancoCards, recepcaoClinicaCards } from './recepcao';
import { portariaBancoCards, portariaClinicaCards } from './portaria';
import { cobrancaCards, conselhoCards, continuidadeCards, financasCards, juridicoCards, liderancaCards } from './gestao';
import { arquiteturaCards } from './arquitetura';
import { eventoEspecialCards } from './eventosEspeciais';

export const cards: Card[] = [
  ...dilemaCards,
  ...trabalhoCards,
  ...criseCards,
  ...tentacaoCards,
  ...aprendizadoCards,
  ...redeCards,
  ...oportunidadeCards,
  ...conviteCards,
  ...recepcaoBancoCards,
  ...recepcaoClinicaCards,
  ...portariaBancoCards,
  ...portariaClinicaCards,
  ...juridicoCards,
  ...financasCards,
  ...conselhoCards,
  ...liderancaCards,
  ...continuidadeCards,
  ...cobrancaCards,
  ...arquiteturaCards,
  ...eventoEspecialCards,
];
