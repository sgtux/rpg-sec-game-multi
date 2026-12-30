import type { Skills } from './Skill';

export type ItemId =
  | 'acesso' | 'senha' | 'contato' | 'cert' | 'sindicato'
  | 'chave' | 'notebook' | 'kitforense' | 'laboratorio' | 'livrorisco' | 'livrolideranca' | 'livronegocios' | 'livropersuasao';

export interface Item {
  name: string;
  description: string;
  bonus: Partial<Skills>;
}
