import type { Lesson } from '@/domain/entities/Lesson';
import { carreiraLessons } from './carreira';
import { empresasLessons } from './empresas';
import { gestaoLessons } from './gestao';

/** Uma lição por carta, pelo id da carta. */
export const lessons: Record<string, Lesson> = { ...carreiraLessons, ...empresasLessons, ...gestaoLessons };
