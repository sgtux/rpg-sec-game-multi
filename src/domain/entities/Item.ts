import type { Skills } from './Skill';

export type ItemId = 'acesso' | 'senha' | 'contato' | 'cert' | 'sindicato';

export interface Item {
  name: string;
  description: string;
  bonus: Partial<Skills>;
}
