import { useState } from 'react';
import type { Case, NoteItem } from '../types/game';

type NotesAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

export function NotesApp({ caseData, onDiscoverClue }: NotesAppProps) {
  const [selected, setSelected] = useState<NoteItem | null>(null);

  if (selected) {
    return (
      <div className="h-full bg-amber-50 p-4 text-slate-950">
        <button
          className="mb-4 text-sm font-bold text-amber-700"
          onClick={() => setSelected(null)}
          type="button"
        >
          Voltar para Notes
        </button>
        <button
          className="h-[86%] w-full rounded-3xl bg-yellow-100 p-5 text-left shadow-inner ring-1 ring-amber-200"
          onClick={() => onDiscoverClue(selected.clueId)}
          type="button"
        >
          <h2 className="text-2xl font-black">{selected.title}</h2>
          <p className="mt-1 text-xs text-amber-700">{selected.updatedAt}</p>
          <p className="mt-6 whitespace-pre-line text-lg leading-relaxed">{selected.content}</p>
        </button>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-amber-50 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Notes</h2>
      <p className="text-sm text-amber-800">Anotacoes pessoais</p>
      <div className="mt-5 space-y-3">
        {caseData.notes.map((note) => (
          <button
            className="w-full rounded-2xl bg-yellow-100 p-4 text-left shadow-sm ring-1 ring-amber-200 transition hover:-translate-y-1"
            key={note.id}
            onClick={() => setSelected(note)}
            type="button"
          >
            <h3 className="text-lg font-black">{note.title}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-700">{note.content}</p>
            <span className="mt-3 block text-xs text-amber-700">{note.updatedAt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
