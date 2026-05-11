import { useState } from 'react';
import type { Case, FileItem } from '../types/game';

type FilesAppProps = {
  caseData: Case;
  unlockedFileIds: string[];
  onDiscoverClue: (clueId?: string) => void;
  onUnlockFile: (fileId: string) => void;
};

export function FilesApp({
  caseData,
  unlockedFileIds,
  onDiscoverClue,
  onUnlockFile,
}: FilesAppProps) {
  const [selected, setSelected] = useState<FileItem | null>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const isUnlocked = (file: FileItem) => !file.locked || unlockedFileIds.includes(file.id);

  const openFile = (file: FileItem) => {
    setSelected(file);
    setError('');
    if (isUnlocked(file)) onDiscoverClue(file.clueId);
  };

  const submitCode = () => {
    if (!selected?.unlockCode) return;
    if (code.trim() === selected.unlockCode) {
      onUnlockFile(selected.id);
      onDiscoverClue(selected.clueId);
      setError('');
      return;
    }
    setError('Código incorreto');
  };

  if (selected) {
    const unlocked = isUnlocked(selected);
    return (
      <div className="flex h-full flex-col bg-slate-100 text-slate-950">
        <button
          className="border-b border-slate-200 bg-white px-4 py-3 text-left text-sm font-bold text-slate-700"
          onClick={() => setSelected(null)}
          type="button"
        >
          Voltar para Arquivos
        </button>
        <div className="flex-1 p-4">
          <h2 className="text-2xl font-black">{selected.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{selected.kind.toUpperCase()}</p>
          {unlocked ? (
            <button
              className="mt-5 w-full rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-slate-200"
              onClick={() => onDiscoverClue(selected.clueId)}
              type="button"
            >
              <p className="whitespace-pre-line text-sm leading-relaxed">{selected.content}</p>
            </button>
          ) : (
            <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-600">Pasta bloqueada. Procure o código em outro app.</p>
              <input
                className="mt-4 w-full rounded-xl border border-slate-300 px-4 py-3 text-center text-xl font-black tracking-[0.35em] outline-none focus:border-cyan-500"
                maxLength={4}
                onChange={(event) => setCode(event.target.value)}
                placeholder="0000"
                value={code}
              />
              {error ? <p className="mt-2 text-sm font-semibold text-rose-600">{error}</p> : null}
              <button
                className="mt-4 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white"
                onClick={submitCode}
                type="button"
              >
                Desbloquear
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-100 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Arquivos</h2>
      <p className="text-sm text-slate-500">Arquivos locais</p>
      <div className="mt-5 space-y-3">
        {caseData.files.map((file) => (
          <button
            className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1"
            key={file.id}
            onClick={() => openFile(file)}
            type="button"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-xs font-black text-white">
              {file.kind === 'folder' ? 'DIR' : file.kind.toUpperCase().slice(0, 3)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">{file.name}</span>
              <span className="block text-xs text-slate-500">
                {file.locked && !unlockedFileIds.includes(file.id) ? 'Bloqueado' : 'Disponivel'}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
