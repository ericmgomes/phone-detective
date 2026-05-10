import { useState } from 'react';
import type { Case, GalleryItem } from '../types/game';

type GalleryAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

const visualClasses: Record<GalleryItem['visual'], string> = {
  restaurant:
    'bg-[radial-gradient(circle_at_76%_34%,rgba(255,255,255,0.9)_0_3%,transparent_4%),linear-gradient(135deg,#451a03,#f59e0b_48%,#111827_49%)]',
  receipt: 'bg-[linear-gradient(180deg,#f8fafc,#cbd5e1)]',
  facade: 'bg-[linear-gradient(135deg,#1e293b,#2563eb_46%,#94a3b8_48%,#0f172a)] blur-[0.2px]',
  metadata: 'bg-[linear-gradient(135deg,#164e63,#0f172a)]',
};

export function GalleryApp({ caseData, onDiscoverClue }: GalleryAppProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  if (selected) {
    return (
      <div className="flex h-full flex-col bg-slate-950 text-white">
        <button
          className="border-b border-white/10 px-4 py-3 text-left text-sm font-bold text-cyan-100"
          onClick={() => setSelected(null)}
          type="button"
        >
          Voltar para PicBox
        </button>
        <button
          className="flex flex-1 flex-col p-4 text-left"
          onClick={() => onDiscoverClue(selected.clueId)}
          type="button"
        >
          <div className={`min-h-72 w-full rounded-3xl shadow-xl ${visualClasses[selected.visual]}`}>
            <div className="flex h-full min-h-72 items-end rounded-3xl bg-black/20 p-4">
              <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-bold">
                {selected.time} - {selected.location}
              </span>
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-black">{selected.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{selected.description}</p>
        </button>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-100 p-4 text-slate-950">
      <h2 className="text-2xl font-black">PicBox</h2>
      <p className="text-sm text-slate-500">Fotos e capturas salvas</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {caseData.gallery.map((item) => (
          <button
            className="overflow-hidden rounded-2xl bg-white text-left shadow-sm transition hover:-translate-y-1"
            key={item.id}
            onClick={() => setSelected(item)}
            type="button"
          >
            <div className={`h-32 ${visualClasses[item.visual]}`} />
            <div className="p-3">
              <h3 className="truncate text-sm font-bold">{item.title}</h3>
              <p className="truncate text-xs text-slate-500">{item.time}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
