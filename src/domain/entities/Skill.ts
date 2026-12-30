export const SKILL_IDS = [
  'programming', 'network', 'social', 'crypto', 'forensics', 'governance', 'leadership', 'business',
] as const;

export type SkillId = (typeof SKILL_IDS)[number];
export type Skills = Record<SkillId, number>;
