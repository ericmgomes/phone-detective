import { useState } from 'react';
import type { Case, EmailItem } from '../types/game';

type MailAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

export function MailApp({ caseData, onDiscoverClue }: MailAppProps) {
  const [selected, setSelected] = useState<EmailItem | null>(null);

  if (selected) {
    return (
      <div className="flex h-full flex-col bg-slate-50 text-slate-950">
        <button
          className="border-b border-slate-200 bg-white px-4 py-3 text-left text-sm font-bold text-sky-700"
          onClick={() => setSelected(null)}
          type="button"
        >
          Voltar para E-mails
        </button>
        <button
          className="flex-1 p-5 text-left"
          onClick={() => onDiscoverClue(selected.clueId)}
          type="button"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            {selected.from}
          </p>
          <h2 className="mt-2 text-2xl font-black">{selected.subject}</h2>
          <p className="mt-1 text-xs text-slate-500">{selected.time}</p>
          <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm leading-relaxed text-slate-700">{selected.body}</p>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-4 text-slate-950">
      <h2 className="text-2xl font-black">E-mails</h2>
      <p className="text-sm text-slate-500">E-mails do aparelho fictício</p>
      <div className="mt-5 space-y-3">
        {caseData.emails.map((email) => (
          <button
            className="w-full rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1"
            key={email.id}
            onClick={() => setSelected(email)}
            type="button"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="truncate text-sm font-bold text-slate-600">{email.from}</span>
              <span className="text-xs text-slate-400">{email.time}</span>
            </div>
            <h3 className="mt-1 truncate text-lg font-black">{email.subject}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-600">{email.body}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
