import type { ComicPanel } from '@/domain/entities/Comic';
import { dilemaComics } from './dilemas';
import { trabalhoComics } from './trabalho';
import { criseComics } from './crises';
import { tentacaoComics } from './tentacoes';
import { aprendizadoComics } from './aprendizado';
import { redeComics } from './rede';
import { oportunidadeComics } from './oportunidades';
import { conviteComics } from './convites';
import { recepcaoComics } from './recepcao';
import { portariaComics } from './portaria';
import { gestaoComics } from './gestao';
import { arquiteturaComics } from './arquitetura';
import { eventoEspecialComics } from './eventosEspeciais';

/** Roteiro dos quadrinhos, com as mesmas categorias da pasta `cards`. */
export const comics: Record<string, ComicPanel[]> = {
  ...dilemaComics,
  ...trabalhoComics,
  ...criseComics,
  ...tentacaoComics,
  ...aprendizadoComics,
  ...redeComics,
  ...oportunidadeComics,
  ...conviteComics,
  ...recepcaoComics,
  ...portariaComics,
  ...gestaoComics,
  ...arquiteturaComics,
  ...eventoEspecialComics,
};
