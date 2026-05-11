import type { AppName, Case } from '../types/game';
import { AppIcon } from './AppIcon';

type HomeScreenProps = {
  caseData: Case;
  onOpen: (app: AppName) => void;
};

const apps: Array<{
  app: AppName;
  label: string;
  mark: string;
  tone: string;
  notification?: number;
}> = [
  { app: 'messages', label: 'Mensagens', mark: 'MS', tone: 'bg-cyan-500', notification: 3 },
  { app: 'mail', label: 'E-mails', mark: 'EM', tone: 'bg-sky-500', notification: 2 },
  { app: 'social', label: 'Rede', mark: 'RD', tone: 'bg-violet-500' },
  { app: 'gallery', label: 'Fotos', mark: 'FT', tone: 'bg-fuchsia-500' },
  { app: 'calls', label: 'Chamadas', mark: 'CH', tone: 'bg-emerald-500', notification: 1 },
  { app: 'notes', label: 'Notas', mark: 'NT', tone: 'bg-amber-500' },
  { app: 'contacts', label: 'Contatos', mark: 'CT', tone: 'bg-indigo-500' },
  { app: 'files', label: 'Arquivos', mark: 'AR', tone: 'bg-slate-600' },
  { app: 'settings', label: 'Ajustes', mark: 'AJ', tone: 'bg-zinc-500' },
];

export function HomeScreen({ caseData, onOpen }: HomeScreenProps) {
  return (
    <div className="flex h-full flex-col bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.24),transparent_34%),linear-gradient(145deg,#111827,#020617_70%)] p-4 text-white">
      <div className="pt-3">
        <h1 className="text-2xl font-black leading-tight">{caseData.target.name}</h1>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {apps.map((item) => (
          <AppIcon key={item.app} onOpen={onOpen} {...item} />
        ))}
      </div>
    </div>
  );
}
