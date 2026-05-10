import type { Case } from '../types/game';

export const caseOne: Case = {
  id: 'case-one',
  title: 'A noite mal explicada',
  premise:
    'Laura contratou você para investigar o celular fictício de Rafael. Ela acha que ele mentiu sobre sexta-feira e quer uma conclusão antes de confrontá-lo.',
  fictionNotice:
    'Obra de ficção interativa. Tudo aqui é inventado: apps, pessoas, dados, mensagens e eventos. Não use isto como incentivo para acessar dados reais de ninguém.',
  client: { id: 'laura', name: 'Laura', role: 'cliente e noiva em dúvida', initials: 'LA' },
  target: { id: 'rafael', name: 'Rafael', role: 'namorado investigado', initials: 'RA' },
  clientBriefing: [
    {
      id: 'b1',
      from: 'client',
      body:
        'Oi. Eu sou a Laura. Desculpa ir direto ao ponto, mas eu preciso de ajuda. O Rafael mentiu sobre sexta à noite e eu não consigo parar de ligar os pontos.',
      hintApp: 'messages',
    },
    {
      id: 'b2',
      from: 'player',
      body: 'Qual é a suspeita principal?',
    },
    {
      id: 'b3',
      from: 'client',
      body:
        'Ele disse que ficou no Bar Prisma até tarde, mas tem coisa que não fecha. Bruno mudou o horário, Nina apareceu na história e existe um comprovante estranho.',
      hintApp: 'mail',
    },
    {
      id: 'b4',
      from: 'client',
      body:
        'Eu não quero acusar ninguém sem prova. Se eu estiver errada, eu preciso saber. Se eu estiver certa, também. Olha com calma, por favor.',
      hintApp: 'social',
    },
  ],
  characters: [
    { id: 'laura', name: 'Laura', role: 'cliente e noiva em dúvida', initials: 'LA' },
    { id: 'rafael', name: 'Rafael', role: 'namorado investigado', initials: 'RA' },
    { id: 'nina', name: 'Nina', role: 'colega de trabalho', initials: 'NI' },
    { id: 'bruno', name: 'Bruno', role: 'amigo de Rafael', initials: 'BR' },
    { id: 'clinica', name: 'Clínica Aurora', role: 'contato misterioso', initials: 'CA' },
    { id: 'motorista', name: 'Motorista 428', role: 'transporte', initials: 'M4' },
  ],
  clues: [
    {
      id: 'bruno-time-contradiction',
      title: 'Horário contraditório',
      description:
        'Bruno diz que Rafael saiu do bar antes das 22h, mas depois fala como se ele ainda estivesse por perto as 23h10.',
      source: 'messages',
      weight: 'suspect',
    },
    {
      id: 'nina-ambiguous-meet',
      title: 'Mensagem ambígua de Nina',
      description:
        'Nina menciona "não comentar com a Laura ainda", parecendo suspeito sem revelar o motivo.',
      source: 'messages',
      weight: 'suspect',
    },
    {
      id: 'deleted-message',
      title: 'Mensagem incompleta',
      description:
        'Uma mensagem apagada cita "encontro às 21h40", mas o contexto foi removido.',
      source: 'messages',
      weight: 'suspect',
    },
    {
      id: 'clinic-context',
      title: 'Contexto da Clínica Aurora',
      description:
        'A clínica confirma que Rafael acompanhou Nina em atendimento e pediu discrição por privacidade.',
      source: 'messages',
      weight: 'exonerating',
    },
    {
      id: 'restaurant-reflection',
      title: 'Reflexo no restaurante',
      description:
        'A foto do restaurante mostra Rafael no vidro, mas também revela uma pulseira de visitante da Clínica Aurora.',
      source: 'gallery',
      weight: 'context',
    },
    {
      id: 'transport-receipt',
      title: 'Comprovante de transporte',
      description:
        'O trajeto termina perto da Clínica Aurora, não em um hotel ou apartamento.',
      source: 'gallery',
      weight: 'exonerating',
    },
    {
      id: 'facade-blur',
      title: 'Fachada borrada',
      description:
        'A foto borrada combina com a entrada lateral da Clínica Aurora vista no comprovante.',
      source: 'gallery',
      weight: 'context',
    },
    {
      id: 'metadata-location',
      title: 'Metadados fictícios',
      description:
        'Os metadados indicam 22h18 nas proximidades da clínica, contrariando a versão inicial de Rafael.',
      source: 'gallery',
      weight: 'context',
    },
    {
      id: 'nina-missed-call',
      title: 'Ligação perdida de Nina',
      description:
        'Nina ligou exatamente quando Rafael dizia estar sem sinal, aumentando a suspeita inicial.',
      source: 'calls',
      weight: 'suspect',
    },
    {
      id: 'clinic-call',
      title: 'Ligação para a clínica',
      description:
        'Rafael ligou para a Clínica Aurora por seis minutos antes de sair do bar.',
      source: 'calls',
      weight: 'exonerating',
    },
    {
      id: 'bruno-short-call',
      title: 'Chamada curta com Bruno',
      description:
        'A chamada de 18 segundos parece combinação rápida de versão, mas pode ter sido apenas pedido de carona.',
      source: 'calls',
      weight: 'context',
    },
    {
      id: 'folder-code',
      title: 'Código 4281',
      description:
        'Uma anotação guarda o código 4281 para abrir uma pasta protegida chamada Aurora.',
      source: 'notes',
      weight: 'context',
    },
    {
      id: 'dont-tell-yet',
      title: 'Não contar ainda',
      description:
        'A nota "não contar ainda" parece encobrir algo, mas aparece junto de tarefas médicas e documentos.',
      source: 'notes',
      weight: 'context',
    },
    {
      id: 'aurora-appointment',
      title: 'Agendamento Aurora',
      description:
        'O PDF indica acompanhamento de uma pessoa próxima, com horário compatível com a ausência de Rafael.',
      source: 'files',
      weight: 'exonerating',
    },
    {
      id: 'locked-folder-proof',
      title: 'Pasta Aurora desbloqueada',
      description:
        'A pasta protegida contém recibo, agendamento e rascunho do pedido. Rafael mentiu sobre o bar, mas não sobre uma traição.',
      source: 'files',
      weight: 'exonerating',
    },
    {
      id: 'ring-invoice',
      title: 'Recibo da joia',
      description:
        'Um e-mail da Ourivesaria Lumen mostra uma aliança reservada no nome de Rafael para uma surpresa a Laura.',
      source: 'mail',
      weight: 'exonerating',
    },
    {
      id: 'dinner-reservation',
      title: 'Reserva para dois',
      description:
        'A reserva não era encontro secreto com Nina: o nome da convidada no rascunho é Laura.',
      source: 'mail',
      weight: 'context',
    },
    {
      id: 'nina-social-alibi',
      title: 'Postagem de Nina',
      description:
        'Nina publicou indiretamente sobre uma noite difícil na clínica, reforçando que Rafael estava como apoio.',
      source: 'social',
      weight: 'exonerating',
    },
    {
      id: 'jewelry-social-tease',
      title: 'Vitrine de joias',
      description:
        'Uma postagem local mostra Rafael perto da Ourivesaria Lumen, um detalhe suspeito que ganha outro sentido com o recibo.',
      source: 'social',
      weight: 'context',
    },
  ],
  messages: [
    {
      id: 'laura',
      contactId: 'laura',
      preview: 'Você chegou em casa estranho.',
      unread: 0,
      messages: [
        {
          id: 'm0-laura-1',
          from: 'laura',
          body: 'Você chegou em casa estranho. Foi mesmo só o bar com o Bruno?',
          time: 'Sáb 00:42',
        },
        {
          id: 'm0-laura-2',
          from: 'rafael',
          body: 'Foi. Eu fiquei mais tempo do que devia, mas não aconteceu nada demais.',
          time: 'Sáb 00:44',
          clueId: 'bruno-time-contradiction',
        },
        {
          id: 'm0-laura-3',
          from: 'laura',
          body: 'Então por que a Nina te ligou naquele horário?',
          time: 'Sáb 00:45',
          clueId: 'nina-missed-call',
        },
        {
          id: 'm0-laura-4',
          from: 'rafael',
          body: 'Eu não posso explicar isso agora sem expor outra pessoa. Me dá até amanhã, por favor.',
          time: 'Sáb 00:47',
          clueId: 'dont-tell-yet',
        },
      ],
    },
    {
      id: 'bruno',
      contactId: 'bruno',
      preview: 'Você saiu antes das 22h, né?',
      unread: 1,
      messages: [
        {
          id: 'm1',
          from: 'bruno',
          body: 'Você saiu antes das 22h, né? Se a Laura perguntar, eu digo que o grupo dispersou cedo.',
          time: 'Sex 22:04',
          clueId: 'bruno-time-contradiction',
        },
        {
          id: 'm2',
          from: 'rafael',
          body: 'Fala que foi tranquilo. Eu resolvo o resto.',
          time: 'Sex 22:06',
        },
        {
          id: 'm3',
          from: 'bruno',
          body: 'Mas às 23h10 você ainda estava esperando o 428? Fiquei confuso.',
          time: 'Sex 23:12',
          clueId: 'bruno-time-contradiction',
        },
      ],
    },
    {
      id: 'nina',
      contactId: 'nina',
      preview: 'Obrigada por ter ido comigo.',
      unread: 2,
      messages: [
        {
          id: 'm4',
          from: 'nina',
          body: 'Obrigada por ter ido comigo. Eu sei que ficou estranho.',
          time: 'Sex 23:48',
          clueId: 'nina-ambiguous-meet',
        },
        {
          id: 'm5',
          from: 'rafael',
          body: 'Só não comenta com a Laura ainda. Não é meu assunto pra contar.',
          time: 'Sex 23:50',
          clueId: 'nina-ambiguous-meet',
        },
        {
          id: 'm6',
          from: 'nina',
          body: 'Mensagem apagada: encontro as 21h40...',
          time: 'Sex 23:51',
          deleted: true,
          clueId: 'deleted-message',
        },
      ],
    },
    {
      id: 'clinica',
      contactId: 'clinica',
      preview: 'Confirmamos sua chegada as 22h13.',
      messages: [
        {
          id: 'm7',
          from: 'clinica',
          body: 'Clínica Aurora: confirmamos sua chegada como acompanhante às 22h13.',
          time: 'Sex 22:14',
          clueId: 'clinic-context',
        },
        {
          id: 'm8',
          from: 'rafael',
          body: 'Por favor, mantenham qualquer contato só neste número até a Nina autorizar contar.',
          time: 'Sex 22:15',
          clueId: 'clinic-context',
        },
      ],
    },
    {
      id: 'motorista',
      contactId: 'motorista',
      preview: 'Seu motorista 428 chegou.',
      messages: [
        {
          id: 'm9',
          from: 'motorista',
          body: 'Seu motorista 428 chegou ao ponto lateral. Destino: Rua Aurora, 118.',
          time: 'Sex 21:58',
          clueId: 'transport-receipt',
        },
      ],
    },
  ],
  gallery: [
    {
      id: 'g1',
      title: 'Jantar no vidro',
      description:
        'Uma mesa vazia, duas águas e um reflexo quase imperceptível de Rafael usando uma pulseira clara.',
      time: 'Sex 21:31',
      location: 'Bairro Central',
      visual: 'restaurant',
      clueId: 'restaurant-reflection',
    },
    {
      id: 'g2',
      title: 'Screenshot de comprovante',
      description: 'Corrida 428: Bar Prisma para Rua Aurora, 118. Pago as 22h02.',
      time: 'Sex 22:03',
      location: 'Trajeto salvo',
      visual: 'receipt',
      clueId: 'transport-receipt',
    },
    {
      id: 'g3',
      title: 'Fachada borrada',
      description: 'Placa azul desfocada com as letras AUR parcialmente visíveis.',
      time: 'Sex 22:17',
      location: 'Rua Aurora',
      visual: 'facade',
      clueId: 'facade-blur',
    },
    {
      id: 'g4',
      title: 'Detalhes da imagem',
      description: 'Metadados fictícios: 22h18, Rua Aurora, dispositivo Nebula X.',
      time: 'Sex 22:18',
      location: 'Rua Aurora, 118',
      visual: 'metadata',
      clueId: 'metadata-location',
    },
  ],
  calls: [
    {
      id: 'c1',
      contactId: 'nina',
      type: 'missed',
      time: 'Sex 21:43',
      duration: '0s',
      clueId: 'nina-missed-call',
    },
    {
      id: 'c2',
      contactId: 'clinica',
      type: 'outgoing',
      time: 'Sex 21:49',
      duration: '6min 12s',
      clueId: 'clinic-call',
    },
    {
      id: 'c3',
      contactId: 'bruno',
      type: 'outgoing',
      time: 'Sex 22:01',
      duration: '18s',
      clueId: 'bruno-short-call',
    },
  ],
  notes: [
    {
      id: 'n1',
      title: 'Coisas para sexta',
      content:
        'Sair do bar cedo. Pegar o 428. Levar documento. Comprar chá para depois. Código da pasta: 4281.',
      updatedAt: 'Sex 18:22',
      clueId: 'folder-code',
    },
    {
      id: 'n2',
      title: 'Não contar ainda',
      content:
        'Não contar ainda. Esperar ela decidir sobre a clínica. Não transformar uma noite difícil em fofoca. E não estragar o pedido de sábado.',
      updatedAt: 'Sex 20:05',
      clueId: 'dont-tell-yet',
    },
  ],
  files: [
    {
      id: 'f1',
      name: 'recibo-transporte-428.txt',
      kind: 'receipt',
      content:
        'Recibo fictício: Motorista 428, origem Bar Prisma, destino Rua Aurora 118, chegada 22h12.',
      clueId: 'transport-receipt',
    },
    {
      id: 'f2',
      name: 'agendamento-aurora.pdf',
      kind: 'pdf',
      content:
        'PDF simulado: Paciente Nina. Acompanhante Rafael. Atendimento reservado as 22h20. Paciente autorizou contato apenas com o acompanhante.',
      clueId: 'aurora-appointment',
    },
    {
      id: 'f3',
      name: 'Pasta Aurora',
      kind: 'folder',
      content:
        'Pasta protegida aberta. Contém comprovante, agendamento, orientações de acompanhante e um rascunho: "Laura, casa comigo?". Nada indica encontro romântico com Nina.',
      locked: true,
      unlockCode: '4281',
      clueId: 'locked-folder-proof',
    },
  ],
  emails: [
    {
      id: 'e1',
      from: 'Ourivesaria Lumen',
      subject: 'Sua reserva está confirmada',
      body:
        'Rafael, a aliança escolhida estará pronta no sábado às 11h. Gravação interna: L + R. Favor manter o pedido como surpresa.',
      time: 'Qui 16:42',
      clueId: 'ring-invoice',
    },
    {
      id: 'e2',
      from: 'Mesa 12 Reservas',
      subject: 'Reserva para sábado',
      body:
        'Confirmamos uma mesa para duas pessoas. Observação do cliente: entregar envelope depois da sobremesa. Nome da convidada: Laura.',
      time: 'Sex 12:10',
      clueId: 'dinner-reservation',
    },
    {
      id: 'e3',
      from: 'Clínica Aurora',
      subject: 'Orientações de acompanhante',
      body:
        'Lembrete: o acompanhante deve portar documento e permanecer disponível até a liberação da paciente.',
      time: 'Sex 18:01',
      clueId: 'aurora-appointment',
    },
  ],
  socialPosts: [
    {
      id: 's1',
      author: 'Nina',
      handle: '@nina.arq',
      body:
        'Nem toda noite difícil precisa virar explicação pública. Obrigada a quem ficou até tudo se acalmar.',
      time: 'Sab 00:20',
      imageTone: 'street',
      clueId: 'nina-social-alibi',
    },
    {
      id: 's2',
      author: 'Rua Aurora Hoje',
      handle: '@aurora.local',
      body:
        'Movimento incomum entre a clínica e a vitrine da Ourivesaria Lumen ontem à noite.',
      time: 'Sab 09:12',
      imageTone: 'jewelry',
      clueId: 'jewelry-social-tease',
    },
    {
      id: 's3',
      author: 'Mesa 12',
      handle: '@mesa12',
      body: 'Sábado com mesas reservadas para histórias importantes. Hoje a casa está cheia.',
      time: 'Sab 10:00',
      imageTone: 'dinner',
      clueId: 'dinner-reservation',
    },
  ],
  conclusions: [
    {
      id: 'betrayal',
      title: 'Rafael traiu Laura',
      resultTitle: 'Conclusão precipitada',
      resultBody:
        'As pistas suspeitas existem, mas as evidências da Clínica Aurora e do trajeto explicam a noite sem apontar traição.',
      correct: false,
    },
    {
      id: 'lie-no-betrayal',
      title: 'Rafael mentiu para proteger Nina',
      resultTitle: 'Parcialmente correto',
      resultBody:
        'Ele realmente protegeu Nina e mentiu sobre o bar, mas o quadro completo ainda inclui a aliança e o pedido surpresa para Laura.',
      correct: false,
    },
    {
      id: 'proposal',
      title: 'Rafael mentiu, não traiu, e planejava pedir Laura em casamento',
      resultTitle: 'Plot twist correto',
      resultBody:
        'Rafael saiu do bar para acompanhar Nina na Clínica Aurora e escondeu detalhes para preservar a privacidade dela. A joia e a reserva eram para pedir Laura em casamento.',
      correct: true,
    },
  ],
};
