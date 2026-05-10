export function SettingsApp() {
  return (
    <div className="h-full overflow-y-auto bg-zinc-100 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Ajustes</h2>
      <div className="mt-5 space-y-3">
        <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Aparelho</p>
          <h3 className="mt-1 text-lg font-black">Nebula Pocket</h3>
          <p className="mt-2 text-sm text-zinc-600">Sistema fictício LumenOS 4.2</p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Perfil</p>
          <h3 className="mt-1 text-lg font-black">Rafael</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Backup automático desativado. Localização recente disponível nos apps.
          </p>
        </article>
      </div>
    </div>
  );
}
