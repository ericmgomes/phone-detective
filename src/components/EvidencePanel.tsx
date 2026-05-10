import type { Case, CaseConclusion, Clue } from '../types/game';
import { ProgressBar } from './ProgressBar';

type EvidencePanelProps = {
  caseData: Case;
  clues: Clue[];
  progress: number;
  finished: boolean;
  selectedConclusionId?: CaseConclusion['id'];
  onFinish: (id: CaseConclusion['id']) => void;
  onRestart: () => void;
};

const weightLabels = {
  suspect: 'Suspeita',
  context: 'Contexto',
  exonerating: 'Esclarece',
};

const weightStyles = {
  suspect: 'border-rose-400/40 bg-rose-500/10 text-rose-100',
  context: 'border-amber-300/40 bg-amber-400/10 text-amber-100',
  exonerating: 'border-emerald-300/40 bg-emerald-400/10 text-emerald-100',
};

export function EvidencePanel({
  caseData,
  clues,
  progress,
  finished,
  selectedConclusionId,
  onFinish,
  onRestart,
}: EvidencePanelProps) {
  const selectedConclusion = caseData.conclusions.find((item) => item.id === selectedConclusionId);
  const canConclude = clues.length >= Math.ceil(caseData.clues.length * 0.65);

  return (
    <aside className="flex h-full min-h-0 flex-col bg-slate-950 p-4 text-white">
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Painel</p>
        <h2 className="text-xl font-bold">Evidências coletadas</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          Organize as pistas do celular antes de enviar uma conclusão para {caseData.client.name}.
        </p>
      </div>

      <ProgressBar value={progress} discovered={clues.length} total={caseData.clues.length} />

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-1">
        {clues.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-slate-300">
            Toque em conversas, e-mails, posts, fotos, chamadas, notas e arquivos para coletar pistas.
          </div>
        ) : (
          <div className="space-y-3">
            {clues.map((clue) => (
              <article
                className={`rounded-2xl border p-3 text-sm ${weightStyles[clue.weight]}`}
                key={clue.id}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h3 className="font-semibold">{clue.title}</h3>
                  <span className="rounded-full bg-black/20 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                    {weightLabels[clue.weight]}
                  </span>
                </div>
                <p className="leading-relaxed opacity-90">{clue.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        {finished && selectedConclusion ? (
          <div className="rounded-2xl bg-white p-4 text-slate-950">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Resultado
            </p>
            <h3 className="mt-1 text-lg font-black">{selectedConclusion.resultTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {selectedConclusion.resultBody}
            </p>
            <button
              className="mt-4 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              onClick={onRestart}
              type="button"
            >
              Reiniciar caso
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-slate-300">
              {canConclude
                ? 'Você já tem pistas suficientes para concluir.'
                : 'Colete mais pistas antes de finalizar.'}
            </p>
            {caseData.conclusions.map((conclusion) => (
              <button
                className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-left text-sm font-semibold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={!canConclude}
                key={conclusion.id}
                onClick={() => onFinish(conclusion.id)}
                type="button"
              >
                {conclusion.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
