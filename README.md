# Código Cinza: a cidade

Versão multiplayer do Código Cinza, com a cidade em 3D vista de cima, como nos RPGs de ação. Os jogadores dividem a mesma cidade, conversam no chat e procuram os NPCs, que abrem as situações em quadrinhos. Cada situação resolvida fecha uma semana da carreira.

## Rodar

```bash
pnpm install
pnpm dev      # servidor na porta 2567 e site em http://localhost:5180/gray-code-multi/
```

Para testar sozinho com dois jogadores, abra uma janela normal e uma anônima: o personagem pertence ao navegador.

```bash
pnpm test     # regras, mapa e 1.500 carreiras simuladas
pnpm build    # confere os tipos e gera dist/
pnpm start    # um só processo Node serve o site e o jogo (porta 2567, ou PORT)
```

## Organização

| Pasta | Conteúdo |
|---|---|
| `src/domain` | Regras puras: cartas, carreira, movimento e caminho no mapa |
| `src/application` | Casos de uso, `City` (a cidade compartilhada) e as portas |
| `src/infrastructure/content` | Cartas, quadrinhos, mapa e NPCs |
| `src/infrastructure/network` | Protocolo, estado sincronizado e cliente Colyseus |
| `src/infrastructure/server` | Sala do Colyseus, validação e gravação em arquivo |
| `src/presentation` | React (interface e quadrinhos) e Three.js (`world/`) |

`src/main.tsx` monta o cliente e `src/server.ts` monta o servidor.

- **O servidor decide tudo.** O navegador só pede "falar" ou "escolher a opção 2".
- **Movimento livre:** o navegador anda na hora e avisa a posição 20 vezes por segundo; o servidor confere a velocidade e as paredes e, se recusar, o personagem volta. As regras estão em `domain/services/movement.ts`.
- **Dados privados:** dinheiro, moral e nível de procurado vão apenas para o próprio jogador.
- **Novo NPC:** edite `content/city/npcs.ts`. Cada carta comum precisa pertencer a exatamente um; o teste confere.
- **Terminal:** uma opção com `terminal` no lugar de `check` abre um terminal simulado. As tarefas ficam em `content/terminals.ts` e os comandos em `domain/services/terminal`. Nada é executado na máquina: o servidor só interpreta o texto. Mais habilidade dá mais ações.
- **Mapa:** `content/city/map.ts`. O teste confere se há caminho até cada NPC.
- **Arte:** modelos, texturas e animações são gerados em código, em `presentation/world`. Não há imagens nem modelos de terceiros.
- **Desempenho:** se o computador não acompanhar, a cena reduz sozinha a resolução, o brilho e as sombras (`Stage3D.ts`).

## Limites atuais

- Não há login: quem limpar os dados do navegador perde o acesso ao personagem.
- Os personagens ficam em `data/personagens`, um arquivo cada, para um único processo de servidor.
- Cada cidade comporta 30 jogadores. A partir daí outra é aberta, e elas não se enxergam.
- O chat tem limite de velocidade e de tamanho, mas não tem moderação.

## Publicar

O caminho base é `/gray-code-multi/`. O servidor precisa ficar sempre ligado e aceitar WebSocket, então hospedagem só de arquivos estáticos não basta. Use HTTPS. Se o site e o servidor ficarem em endereços diferentes, gere o site com `VITE_SERVER_URL` apontando para o servidor.
