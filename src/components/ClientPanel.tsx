import type { Case } from '../types/game';

type ClientPanelProps = {
  caseData: Case;
};

export function ClientPanel({ caseData }: ClientPanelProps) {
  return (
    <section className="flex h-full min-h-0 flex-col bg-slate-950 p-4 text-white">
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-rose-200">Canal seguro</p>
        <h2 className="text-xl font-bold">{caseData.client.name}</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">Conexão da contratante.</p>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        {caseData.clientBriefing.map((message) => {
          const fromClient = message.from === 'client';
          return (
            <div
              className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                fromClient ? 'bg-white text-slate-950' : 'ml-auto bg-cyan-600 text-white'
              }`}
              key={message.id}
            >
              <p>{message.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
