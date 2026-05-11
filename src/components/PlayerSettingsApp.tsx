import { useState } from 'react';
import type { ThemeName } from './ThemeSelector';

type PlayerSettingsAppProps = {
  playerName: string;
  theme: ThemeName;
  onNameChange: (name: string) => void;
  onThemeChange: (theme: ThemeName) => void;
};

const colors: Array<{ id: ThemeName; label: string; className: string }> = [
  { id: 'rose', label: 'Rosa', className: 'bg-rose-400' },
  { id: 'blue', label: 'Azul', className: 'bg-sky-400' },
  { id: 'green', label: 'Verde', className: 'bg-emerald-400' },
  { id: 'purple', label: 'Roxo', className: 'bg-purple-400' },
  { id: 'yellow', label: 'Amarelo', className: 'bg-yellow-300' },
  { id: 'dark', label: 'Preto', className: 'bg-slate-800' },
];

export function PlayerSettingsApp({
  playerName,
  theme,
  onNameChange,
  onThemeChange,
}: PlayerSettingsAppProps) {
  const [draftName, setDraftName] = useState(playerName);

  return (
    <section className="player-settings flex h-full flex-col bg-slate-950 p-4 text-white">
      <div className="border-b border-white/10 pb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Ajustes</p>
        <h1 className="mt-1 text-2xl font-black">Meu perfil</h1>
      </div>

      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto py-4">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Nome
          </span>
          <input
            className="mt-2 w-full rounded-2xl border border-white/10 bg-white px-4 py-4 text-base font-bold text-slate-950 outline-none"
            onBlur={() => {
              if (draftName.trim()) onNameChange(draftName.trim());
            }}
            onChange={(event) => setDraftName(event.target.value)}
            value={draftName}
          />
        </label>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
            Cor do celular
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {colors.map((color) => (
              <button
                className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm font-black transition ${
                  theme === color.id
                    ? 'border-white bg-white text-slate-950'
                    : 'border-white/10 bg-white/10 text-white'
                }`}
                key={color.id}
                onClick={() => onThemeChange(color.id)}
                type="button"
              >
                <span className={`h-6 w-6 rounded-full ${color.className}`} />
                {color.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
