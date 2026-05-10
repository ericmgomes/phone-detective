import type { AppName } from '../types/game';

type AppIconProps = {
  app: AppName;
  label: string;
  mark: string;
  tone: string;
  notification?: number;
  onOpen: (app: AppName) => void;
};

export function AppIcon({ app, label, mark, tone, notification, onOpen }: AppIconProps) {
  return (
    <button
      className="group relative flex min-h-24 flex-col items-center justify-start gap-2 rounded-2xl p-2 text-center text-white transition duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-white/70"
      onClick={() => onOpen(app)}
      type="button"
    >
      <span
        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${tone} text-lg font-black shadow-lg shadow-black/25 ring-1 ring-white/20`}
      >
        {mark}
        {notification ? (
          <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-slate-700 px-1.5 text-xs font-bold text-white ring-2 ring-slate-950">
            {notification}
          </span>
        ) : null}
      </span>
      <span className="w-full text-xs font-medium leading-tight text-slate-100">{label}</span>
    </button>
  );
}
