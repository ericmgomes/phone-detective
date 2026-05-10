export type ThemeName = 'rose' | 'blue' | 'green' | 'purple' | 'yellow' | 'dark';

type ThemeSelectorProps = {
  theme: ThemeName;
  onChange: (theme: ThemeName) => void;
};

const themes: Array<{ id: ThemeName; label: string }> = [
  { id: 'rose', label: 'Rosa' },
  { id: 'blue', label: 'Azul' },
  { id: 'green', label: 'Verde' },
];

export function ThemeSelector({ theme, onChange }: ThemeSelectorProps) {
  return (
    <div className="theme-switcher flex items-center gap-1 rounded-2xl border border-white/20 bg-white/70 p-1 shadow-lg backdrop-blur">
      {themes.map((item) => (
        <button
          className={`rounded-xl px-3 py-2 text-xs font-black transition ${
            theme === item.id ? 'bg-rose-500 text-white' : 'text-slate-600 hover:bg-white'
          }`}
          key={item.id}
          onClick={() => onChange(item.id)}
          type="button"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
