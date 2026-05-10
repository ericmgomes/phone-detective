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
  { app: 'messages', label: 'Chatly', mark: 'CH', tone: 'bg-cyan-500', notification: 3 },
  { app: 'mail', label: 'Mailbox', mark: 'MB', tone: 'bg-sky-500', notification: 2 },
  { app: 'social', label: 'Loop', mark: 'LP', tone: 'bg-violet-500' },
  { app: 'gallery', label: 'PicBox', mark: 'PX', tone: 'bg-fuchsia-500' },
  { app: 'calls', label: 'CallLog', mark: 'CL', tone: 'bg-emerald-500', notification: 1 },
  { app: 'notes', label: 'Notes', mark: 'NO', tone: 'bg-amber-500' },
  { app: 'contacts', label: 'Contacts', mark: 'CO', tone: 'bg-indigo-500' },
  { app: 'files', label: 'Vault', mark: 'VA', tone: 'bg-slate-600' },
  { app: 'settings', label: 'Ajustes', mark: 'AJ', tone: 'bg-zinc-500' },
];

export function HomeScreen({ caseData, onOpen }: HomeScreenProps) {
  return (
    <div className="flex h-full flex-col bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,0.28),transparent_34%),linear-gradient(145deg,#111827,#020617_70%)] p-5 text-white">
      <div className="pt-8">
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/80">LumenOS</p>
        <h1 className="mt-1 text-3xl font-black leading-tight">{caseData.target.name}</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">
          Espelho remoto ativo
        </p>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-3">
        {apps.map((item) => (
          <AppIcon key={item.app} onOpen={onOpen} {...item} />
        ))}
      </div>
    </div>
  );
}
