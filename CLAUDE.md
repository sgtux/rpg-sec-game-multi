## Padrões de TypeScript e Qualidade
- **Proibição de APIs Depreciadas:** Nunca utilize funções, métodos, tipos ou propriedades marcadas como `@deprecated`.
- **Verificação:** Antes de finalizar qualquer tarefa que envolva código TypeScript, garanta que o linter passe sem erros da regra `@typescript-eslint/no-deprecated`. Se encontrar uma API depreciada no código existente, substitua-a pela alternativa moderna recomendada no JSDoc.
