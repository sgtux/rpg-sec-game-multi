/** Valor em reais, sem centavos. O espaço não quebra linha. */
export const formatMoney = (value: number) => `R$\u00a0${value.toLocaleString('pt-BR')}`;
