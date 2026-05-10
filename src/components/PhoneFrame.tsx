import type { ReactNode } from 'react';
import type { AppName } from '../types/game';
import type { ThemeName } from './ThemeSelector';

type PhoneFrameProps = {
  activeApp: AppName;
  title: string;
  children: ReactNode;
  onBack: () => void;
  onHome: () => void;
  theme?: ThemeName;
};

const shellByTheme: Record<ThemeName, string> = {
  rose: 'border-rose-200 bg-rose-100',
  blue: 'border-sky-200 bg-sky-100',
  green: 'border-emerald-200 bg-emerald-100',
  purple: 'border-purple-200 bg-purple-100',
  yellow: 'border-yellow-200 bg-yellow-100',
  dark: 'border-slate-700 bg-slate-950',
};

export function PhoneFrame({
  children,
  onHome,
  theme = 'dark',
}: PhoneFrameProps) {
  return (
    <section
      className={`relative mx-auto flex h-[760px] max-h-[92vh] w-full max-w-[390px] flex-col rounded-[2.6rem] border p-3 shadow-phone transition-colors ${shellByTheme[theme]}`}
    >
      <div className="pointer-events-none absolute left-1/2 top-2 z-20 h-7 w-28 -translate-x-1/2 rounded-b-2xl bg-slate-950" />
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2rem] bg-slate-900 ring-1 ring-white/10">
        <header className="z-10 flex h-14 items-end justify-between bg-slate-950/70 px-5 pb-2 text-white backdrop-blur">
          <span className="text-xs font-semibold">22:18</span>
          <span className="h-1.5 w-16 rounded-full bg-white/25" />
          <span className="text-xs font-semibold">74%</span>
        </header>

        <main className="min-h-0 flex-1 overflow-hidden">{children}</main>

        <nav className="flex h-16 items-center justify-center border-t border-white/10 bg-slate-950/85">
          <button
            aria-label="Ir para inicio"
            className="h-8 w-8 rounded-full border-2 border-slate-300 transition hover:scale-105 hover:border-white"
            onClick={onHome}
            type="button"
          />
        </nav>
      </div>
    </section>
  );
}
