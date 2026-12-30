import type { CrisisOption, CrisisScenario } from '@/domain/entities/Crisis';

const best = (text: string, why: string): CrisisOption => ({ text, why, points: 2 });
const fair = (text: string, why: string): CrisisOption => ({ text, why, points: 1 });
const poor = (text: string, why: string): CrisisOption => ({ text, why, points: 0 });

/** Simulação em grupo. Cada papel responde a uma pergunta por etapa. */
export const crisis: CrisisScenario = {
  title: 'Operação Sexta-feira',
  intro: 'Sexta, 17h40. Uma rede de clínicas sofre um ataque de ransomware. A equipe tem três decisões pela frente, cada pessoa no seu papel. Combinem pelo chat antes ou depois: durante as perguntas, cada um responde por si.',
  roles: {
    technical: { name: 'Técnico', mission: 'Conter, investigar e restaurar.', skill: 'network' },
    legal: { name: 'Jurídico', mission: 'Prazos, provas e comunicação oficial.', skill: 'governance' },
    communication: { name: 'Comunicação', mission: 'Funcionários, pacientes e imprensa.', skill: 'leadership' },
    business: { name: 'Negócios', mission: 'Prioridades, dinheiro e operação.', skill: 'business' },
  },
  stages: [
    {
      title: 'A primeira hora',
      text: 'As telas de três clínicas mostram um pedido de resgate. Outras seis ainda funcionam. O telefone não para.',
      questions: {
        technical: {
          question: 'O que você faz primeiro?',
          options: [
            fair('Desligar todas as máquinas da tomada', 'Para o ataque, mas apaga o que está na memória, inclusive pistas e, às vezes, a chave.'),
            best('Isolar da rede as clínicas atingidas, sem desligar as máquinas', 'Contém o ataque e preserva a memória para a investigação.'),
            poor('Restaurar o backup imediatamente', 'Com o invasor ainda na rede, a cópia restaurada é atacada também.'),
          ],
        },
        legal: {
          question: 'O que não pode esperar?',
          options: [
            best('Registrar horários, decisões e quem tocou em cada prova', 'O registro sustenta a comunicação oficial, o seguro e a investigação.'),
            poor('Esperar a segunda-feira para começar', 'O prazo legal conta a partir do conhecimento do incidente.'),
            fair('Procurar no contrato do fornecedor de quem é a culpa', 'Vai ser útil depois. Na primeira hora, o que se perde são os fatos.'),
          ],
        },
        communication: {
          question: 'Os funcionários perguntam o que fazer. O que você diz?',
          options: [
            poor('Pedir silêncio e não explicar', 'Sem informação, cada um inventa a sua e conta para fora.'),
            fair('Avisar por e-mail da empresa', 'O e-mail pode estar fora do ar, ou sendo lido pelo invasor.'),
            best('Avisar por um canal fora da rede: não liguem as máquinas, e a próxima atualização sai às 19h', 'Orienta, usa um canal seguro e cria previsibilidade.'),
          ],
        },
        business: {
          question: 'O que precisa continuar funcionando?',
          options: [
            best('O atendimento de urgência, com fichas em papel', 'Protege as pessoas primeiro, com um processo que não depende do sistema.'),
            fair('O faturamento, para não perder a semana', 'Importa, mas pode esperar horas. O paciente, não.'),
            poor('Tudo ao mesmo tempo', 'Sem prioridade, a equipe se espalha e nada volta.'),
          ],
        },
      },
    },
    {
      title: 'O pedido de resgate',
      text: 'Os criminosos exigem pagamento em 48 horas e mostram exames de pacientes como prova. O backup de quarta-feira parece inteiro.',
      questions: {
        technical: {
          question: 'Como você confirma que o backup serve?',
          options: [
            poor('Confiar, porque a rotina mostrou “sucesso”', 'Sucesso na gravação não garante que restaura, nem que está limpo.'),
            best('Restaurar num ambiente isolado e procurar sinais do invasor', 'Testa a cópia e evita trazer o ataque de volta.'),
            fair('Restaurar direto numa clínica pequena', 'É um teste, mas arrisca infectar de novo a operação.'),
          ],
        },
        legal: {
          question: 'Exames de pacientes vazaram. O que fazer?',
          options: [
            fair('Avisar só a ANPD', 'Faltam os titulares: são eles que precisam se proteger.'),
            best('Comunicar a ANPD e os pacientes em três dias úteis, completando depois', 'Dado de saúde é sensível. O prazo vale mesmo sem todas as respostas.'),
            poor('Aguardar para ver se publicam mesmo', 'A amostra já mostra o risco. Esperar só reduz a defesa das pessoas.'),
          ],
        },
        communication: {
          question: 'Um jornalista pergunta se dados vazaram. O que você responde?',
          options: [
            best('“Há indícios, estamos apurando, e os pacientes afetados serão avisados diretamente”', 'É verdade, mostra ação e respeita quem foi atingido.'),
            poor('“Garantimos que nenhum dado foi afetado”', 'Os criminosos têm a amostra. A mentira vira a próxima notícia.'),
            fair('“Sem comentários”', 'Não mente, mas deixa outros contarem a história.'),
          ],
        },
        business: {
          question: 'Pagar resolveria?',
          options: [
            poor('Pagar logo, sai mais barato do que parar', 'Não há garantia, e os dados copiados continuam com eles.'),
            fair('Nunca discutir o assunto', 'A diretoria vai perguntar. É melhor ter os fatos prontos.'),
            best('Priorizar a restauração e levar a decisão à diretoria, com jurídico e polícia', 'O pagamento não garante nada, e a decisão não pode ser de uma pessoa só.'),
          ],
        },
      },
    },
    {
      title: 'A volta',
      text: 'Domingo à noite. Seis clínicas operam, e três voltam em etapas. A diretoria quer encerrar o assunto.',
      questions: {
        technical: {
          question: 'O que fazer antes de religar tudo?',
          options: [
            best('Fechar a porta de entrada, trocar credenciais e vigiar de perto', 'Sem corrigir a causa, o mesmo ataque volta em dias.'),
            poor('Religar já e investigar se der tempo', 'O invasor pode ter deixado outros acessos.'),
            fair('Reinstalar as máquinas atingidas', 'Ajuda, mas não corrige a falha nem as senhas roubadas.'),
          ],
        },
        legal: {
          question: 'O que fica documentado?',
          options: [
            poor('O mínimo possível, para evitar problemas', 'A falta de registro é que vira problema numa fiscalização.'),
            fair('Só o relatório técnico', 'Faltam decisões, comunicações e avaliação do risco às pessoas.'),
            best('O registro completo do incidente, guardado por cinco anos ou mais', 'É o prazo mínimo da regra da ANPD, mesmo para incidentes não comunicados.'),
          ],
        },
        communication: {
          question: 'Como encerrar com os pacientes?',
          options: [
            fair('Um pedido de desculpas nas redes sociais', 'É um começo, mas não diz a cada pessoa o que aconteceu com os dados dela.'),
            best('Contar o que houve, o que mudou e como se proteger de golpes', 'Os dados podem ser usados em fraudes. Orientação concreta reduz o dano.'),
            poor('Não falar mais no assunto', 'O próximo golpe com esses dados traz tudo de volta.'),
          ],
        },
        business: {
          question: 'A diretoria quer virar a página. O que você propõe?',
          options: [
            best('Uma análise sem caça a culpados, com três melhorias, donos e prazos', 'Transforma o prejuízo em mudança, e as pessoas contam o que viram.'),
            poor('Demitir quem clicou no e-mail', 'Pune o elo mais fraco e mantém a falha que permitiu o ataque.'),
            fair('Comprar uma ferramenta nova', 'Pode ajudar, mas antes é preciso saber o que falhou.'),
          ],
        },
      },
    },
  ],
};
