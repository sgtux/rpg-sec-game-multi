import type { CapacityExercise } from '@/domain/entities/Exercise';

/** Picos de acesso. Todos os números são fictícios; o teste confere se só um plano atende. */
export const capacityExercises: Record<string, CapacityExercise> = {
  picoloja: {
    kind: 'capacity',
    briefing: 'Hoje a loja tem 4 servidores de 500 acessos por segundo e um banco que aguenta 1.500 consultas por segundo. Quase todo mundo só olha o catálogo, e cada acesso faz uma consulta.',
    demand: { normal: 800, peak: 8000, minutes: 120, failures: 0, deadline: 5, budget: 30000 },
    plans: [
      { name: 'Um servidor gigante', description: 'Trocar os quatro por uma única máquina, a maior disponível.', servers: 1, perServer: 6000, database: 1500, days: 3, cost: 28000 },
      { name: 'Muito mais servidores', description: 'Passar de 4 para 20 servidores iguais. O banco continua como está.', servers: 20, perServer: 500, database: 1500, days: 1, cost: 18000 },
      { name: 'Mais servidores e cache do catálogo', description: 'Passar para 20 servidores e guardar as páginas mais vistas fora do banco.', servers: 20, perServer: 500, database: 1500, cached: 85, days: 2, cost: 24000 },
      { name: 'Refazer tudo em microsserviços', description: 'Dividir a loja em serviços independentes, cada um com o seu banco.', servers: 24, perServer: 500, database: 4000, cached: 90, days: 90, cost: 180000 },
    ],
  },
  picoinscricao: {
    kind: 'capacity',
    briefing: 'As inscrições abrem ao meio-dia, e todos vão clicar juntos. Cada pedido é novo e precisa ser gravado no banco. Quem se inscreve aceita esperar a confirmação, desde que ela chegue.',
    demand: { normal: 20, peak: 900, minutes: 10, failures: 0, maxWait: 45, deadline: 7, budget: 20000 },
    plans: [
      { name: 'Dobrar os servidores', description: 'Mais máquinas para receber os pedidos.', servers: 8, perServer: 300, database: 180, days: 1, cost: 8000 },
      { name: 'Trocar o banco por um bem maior', description: 'Um banco que grava tudo na hora, contratado por um ano.', servers: 4, perServer: 300, database: 1000, days: 5, cost: 60000 },
      { name: 'Cache das páginas', description: 'Guardar as páginas de instruções. As inscrições não se repetem, então continuam indo ao banco.', servers: 4, perServer: 300, database: 180, cached: 10, days: 1, cost: 5000 },
      { name: 'Fila com aviso de confirmação', description: 'Receber todos os pedidos na hora, gravar aos poucos e confirmar por e-mail.', servers: 4, perServer: 300, database: 180, queue: true, days: 4, cost: 9000 },
    ],
  },
  picopagamento: {
    kind: 'capacity',
    briefing: 'No dia do pagamento, todos abrem o aplicativo do banco. Nos últimos três meses, um servidor caiu bem nessa hora. O plano precisa aguentar o pico mesmo se isso se repetir.',
    demand: { normal: 900, peak: 2400, minutes: 180, failures: 1, deadline: 5, budget: 12000 },
    plans: [
      { name: 'Três servidores, a conta exata', description: 'Três vezes 800 dá 2.400, o tamanho do pico.', servers: 3, perServer: 800, database: 3000, days: 1, cost: 6000 },
      { name: 'Quatro servidores', description: 'Um a mais do que a conta pede.', servers: 4, perServer: 800, database: 3000, days: 1, cost: 8000 },
      { name: 'Um servidor muito potente', description: 'Sozinho, atende o dobro do pico.', servers: 1, perServer: 5000, database: 3000, days: 2, cost: 9000 },
      { name: 'Dez servidores, para garantir', description: 'Folga de sobra, ligada o mês inteiro.', servers: 10, perServer: 800, database: 3000, days: 1, cost: 20000 },
    ],
  },
  picorobos: {
    kind: 'capacity',
    briefing: 'O site espera 1.500 acessos por segundo de clientes. O teste de hoje mostrou 12.000, e a maior parte repete o mesmo pedido sem nunca comprar nada. Metade desses robôs usa endereços do Brasil.',
    demand: { normal: 900, peak: 12000, hostile: 10500, minutes: 240, failures: 0, deadline: 1, budget: 15000 },
    plans: [
      { name: 'Servidores para todo mundo', description: 'Crescer até atender os 12.000, robôs inclusive.', servers: 26, perServer: 500, database: 13000, days: 1, cost: 90000 },
      { name: 'Cache nas páginas', description: 'Poupar o banco, com os servidores de hoje.', servers: 4, perServer: 500, database: 2500, cached: 90, days: 1, cost: 4000 },
      { name: 'Bloquear acessos de fora do país', description: 'Simples de ligar, e barra a metade estrangeira dos robôs.', servers: 5, perServer: 500, database: 2500, filtered: 50, days: 1, cost: 3000 },
      { name: 'Filtro de robôs e limite por visitante', description: 'Barrar pelo comportamento antes que o pedido chegue aos servidores.', servers: 5, perServer: 500, database: 2500, filtered: 95, days: 1, cost: 7000 },
    ],
  },
};
