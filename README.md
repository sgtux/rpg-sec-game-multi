# Código Cinza: a cidade

Versão multiplayer do Código Cinza, com a cidade em 3D vista de cima, como nos RPGs de ação. Os jogadores dividem a mesma cidade, conversam no chat e procuram os NPCs, que abrem as situações em quadrinhos. Cada situação resolvida fecha uma semana da carreira, que vai do estágio até CISO.

## Como o jogo ensina

- **Lição:** depois de cada escolha, o resultado mostra o conceito, a prática recomendada, por que as outras opções são piores e a fonte.
- **Caderno:** guarda as lições pelas seis funções do NIST CSF 2.0, com um glossário.
- **Revisão:** a cada quatro semanas, uma pergunta sobre algo já visto. Quem erra encontra a pergunta de novo.
- **Preparo:** gastar energia antes de decidir dá +2 no teste. Comida e bebida recuperam a energia.
- **Exercícios de gestão:** matriz de riscos, orçamento anual (o que fica de fora cobra a conta depois) e reunião com o conselho.
- **Picos de acesso:** o jogador compara planos com números fictícios, e o jogo calcula se servidores, banco, prazo e custo atendem, e por quê.
- **Crise em grupo:** até quatro pessoas, uma por papel, decidem as três etapas de um ataque de ransomware.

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

### Outros computadores da mesma rede

Os dois modos aceitam conexões de fora. Descubra o IP desta máquina com `hostname -I` e abra no outro computador:

- `pnpm dev`: `http://IP:5180/gray-code-multi/`
- `pnpm start`: `http://IP:2567/gray-code-multi/`

Se não abrir, libere a porta no firewall. O tráfego vai sem criptografia: use só em rede de confiança e, para publicar na internet, rode `pnpm build` e `pnpm start` atrás de um proxy com HTTPS.

### No celular

- **Andar:** arraste a esfera à esquerda; até a borda, o personagem corre.
- **Falar:** o botão aparece à direita quando há alguém perto. Tocar na pessoa também funciona; tocar no chão, não.
- **Tela deitada:** ao entrar, o jogo pede tela cheia e trava na horizontal. Onde o navegador não permite, como no iPhone, um aviso pede para girar o aparelho.

## Visual infantil

O jogo tem dois visuais, trocados pela chave **Visual infantil** na tela inicial e no topo da cidade, a qualquer momento da partida:

- **Realista** (padrão): cidade à noite, painel lateral e quadrinhos sombrios.
- **Infantil:** cidade à noite em estilo de desenho, com luzes coloridas, botões grandes, estrelas no resultado e o robô Bit, que sugere o próximo passo.

As regras, as situações e as partidas são as mesmas, e jogadores com visuais diferentes dividem a mesma cidade. A chave se chama `layoutInfantil` e fica em `presentation/features.ts`. Ela é lida nesta ordem:

1. Endereço da página: `?layoutInfantil=1` ou `?layoutInfantil=0`, útil para mandar o link a uma turma.
2. O que o jogador escolheu, guardado no navegador.
3. `VITE_FEATURES=layoutInfantil` ao gerar o site, para já começar ligada.

## Organização

| Pasta | Conteúdo |
|---|---|
| `src/domain` | Regras puras: cartas, carreira, movimento e caminho no mapa |
| `src/application` | Casos de uso, `City` (a cidade compartilhada) e as portas |
| `src/infrastructure/content` | Cartas, lições, exercícios, lojas, quadrinhos, mapa e NPCs |
| `src/infrastructure/network` | Protocolo, estado sincronizado e cliente Colyseus |
| `src/infrastructure/server` | Sala do Colyseus, validação e gravação em arquivo |
| `src/presentation` | React (interface e quadrinhos) e Three.js (`world/`) |

`src/main.tsx` monta o cliente e `src/server.ts` monta o servidor.

- **O servidor decide tudo.** O navegador só pede "falar" ou "escolher a opção 2".
- **Movimento livre:** o navegador anda na hora e avisa a posição 20 vezes por segundo; o servidor confere a velocidade e as paredes e, se recusar, o personagem volta. As regras estão em `domain/services/movement.ts`.
- **Dados privados:** dinheiro, moral e nível de procurado vão apenas para o próprio jogador.
- **Novo NPC:** edite `content/city/npcs.ts`. Cada carta comum precisa pertencer a exatamente um; o teste confere.
- **Terminal:** uma opção com `terminal` no lugar de `check` abre um terminal simulado. As tarefas ficam em `content/terminals.ts` e os comandos em `domain/services/terminal`. Nada é executado na máquina: o servidor só interpreta o texto. Mais habilidade dá mais ações.
- **Lições:** toda carta precisa de uma em `content/lessons`; o teste confere. As fontes ficam em `lessons/sources.ts`.
- **Exercícios:** uma opção com `exercise` abre um exercício de `content/exercises.ts`. O teste confere se há solução. Os de pico ficam em `content/capacity.ts`: basta informar os números, e as contas são de `domain/services/capacity.ts`.
- **Lojas:** produtos e preços em `content/shops.ts`. O NPC com `shopId` abre a loja.
- **Cargos:** experiência e salário em `content/levels.ts`. Os salários de gestão são estimativas do jogo.
- **Partidas antigas:** `domain/services/upgradeGame.ts` completa os campos novos ao carregar.
- **Mapa:** `content/city/map.ts`. O teste confere se há caminho até cada NPC.
- **Arte:** modelos, texturas e animações são gerados em código, em `presentation/world`. Não há imagens nem modelos de terceiros.
- **Estilos do 3D:** `world/style.ts` diz qual está ativo. Os dois usam os mesmos mapas e modelos, com cores, luz e texturas próprias.
- **Desempenho:** se o computador não acompanhar, a cena reduz sozinha a resolução, o brilho e as sombras (`Stage3D.ts`).

## Limites atuais

- Não há login: quem limpar os dados do navegador perde o acesso ao personagem.
- Os personagens ficam em `data/personagens`, um arquivo cada, para um único processo de servidor.
- Cada cidade comporta 30 jogadores. A partir daí outra é aberta, e elas não se enxergam.
- O conteúdo jurídico é educativo e não substitui orientação profissional.
- Há um só cenário de crise em grupo.
- O chat tem limite de velocidade e de tamanho, mas não tem moderação.

## Publicar

O caminho base é `/gray-code-multi/`. O servidor precisa ficar sempre ligado e aceitar WebSocket, então hospedagem só de arquivos estáticos não basta. Use HTTPS. Se o site e o servidor ficarem em endereços diferentes, gere o site com `VITE_SERVER_URL` apontando para o servidor.
