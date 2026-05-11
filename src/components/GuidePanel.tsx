import type { Case } from '../types/game';

type GuidePanelProps = {
  caseData: Case;
};

export function GuidePanel({ caseData }: GuidePanelProps) {
  const messages = [
    {
      id: 'g1',
      body: `Caso aberto: ${caseData.title}. A Laura trouxe uma suspeita, mas ainda não temos uma conclusão limpa.`,
    },
    {
      id: 'g2',
      body:
        'Primeiro, escute o que ela está dizendo. Pessoas assustadas misturam fato, medo e intuição.',
    },
    {
      id: 'g3',
      body:
        'Depois compare horários no celular. Mensagens, Chamadas e Fotos costumam entregar contradições pequenas.',
    },
    {
      id: 'g4',
      body:
        'Quando algo parecer óbvio demais, procure contexto em E-mails, Rede e Arquivos antes de fechar a história.',
    },
    {
      id: 'g5',
      body:
        'Seu trabalho não é confirmar a suspeita da Laura. É descobrir qual versão explica melhor todas as pistas.',
    },
  ];

  return (
    <aside className="flex h-full min-h-0 flex-col bg-slate-950 p-4 text-white">
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Linha segura</p>
        <h2 className="text-xl font-bold">Orientador</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">Canal interno da investigação.</p>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((message) => (
          <div
            className="max-w-[92%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
            key={message.id}
          >
            {message.body}
          </div>
        ))}
      </div>
    </aside>
  );
}
