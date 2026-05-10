type ProgressBarProps = {
  value: number;
  discovered: number;
  total: number;
};

export function ProgressBar({ value, discovered, total }: ProgressBarProps) {
  return (
    <div className="rounded-2xl bg-slate-950/60 p-3 ring-1 ring-white/10">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
        <span>Progresso do caso</span>
        <span>
          {discovered}/{total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
