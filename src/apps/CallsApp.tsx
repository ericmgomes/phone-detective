import type { Case } from '../types/game';

type CallsAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

const typeLabels = {
  missed: 'Perdida',
  incoming: 'Recebida',
  outgoing: 'Feita',
};

export function CallsApp({ caseData, onDiscoverClue }: CallsAppProps) {
  const contact = (id: string) => caseData.characters.find((item) => item.id === id);

  return (
    <div className="h-full overflow-y-auto bg-white p-4 text-slate-950">
      <h2 className="text-2xl font-black">Chamadas</h2>
      <p className="text-sm text-slate-500">Histórico de chamadas</p>
      <div className="mt-5 space-y-3">
        {caseData.calls.map((call) => {
          const person = contact(call.contactId);
          return (
            <button
              className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-cyan-300 hover:bg-cyan-50"
              key={call.id}
              onClick={() => onDiscoverClue(call.clueId)}
              type="button"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-full text-xs font-black text-white ${
                  call.type === 'missed' ? 'bg-slate-500' : 'bg-emerald-500'
                }`}
              >
                {person?.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-bold">{person?.name}</span>
                <span className="block text-xs text-slate-500">
                  {typeLabels[call.type]} - {call.time}
                </span>
              </span>
              <span className="text-xs font-semibold text-slate-500">{call.duration}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
