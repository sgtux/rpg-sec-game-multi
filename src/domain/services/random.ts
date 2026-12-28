/** Retorna um número em [0, 1). Injetado para manter as regras determinísticas. */
export type RandomSource = () => number;

export const rollDie = (random: RandomSource) => 1 + Math.floor(random() * 6);
