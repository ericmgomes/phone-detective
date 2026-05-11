import { useEffect, useRef, useState } from 'react';
import { CallsApp } from './apps/CallsApp';
import { ContactsApp } from './apps/ContactsApp';
import { FilesApp } from './apps/FilesApp';
import { GalleryApp } from './apps/GalleryApp';
import { MailApp } from './apps/MailApp';
import { MessagesApp } from './apps/MessagesApp';
import { NotesApp } from './apps/NotesApp';
import { SettingsApp } from './apps/SettingsApp';
import { SocialApp } from './apps/SocialApp';
import { HomeScreen } from './components/HomeScreen';
import { InstructionsPanel } from './components/InstructionsPanel';
import { PlayerSettingsApp } from './components/PlayerSettingsApp';
import { PhoneFrame } from './components/PhoneFrame';
import type { ThemeName } from './components/ThemeSelector';
import { useCurrentTime } from './hooks/useCurrentTime';
import { useGameState } from './hooks/useGameState';
import type { AppName } from './types/game';

const randomDelay = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const BATTERY_DRAIN_INTERVAL_MS = 60000;

function BatteryBar({ level = 74 }: { level?: number }) {
  const fillColor = level <= 18 ? 'bg-amber-300' : level <= 34 ? 'bg-yellow-200' : 'bg-emerald-300';

  return (
    <span className="flex items-center gap-1">
      <span className="h-3 w-7 rounded-[0.25rem] border border-white/60 p-[2px]">
        <span
          className={`block h-full rounded-[0.15rem] ${fillColor}`}
          style={{ width: `${Math.max(0, Math.min(100, level))}%` }}
        />
      </span>
      <span className="h-1.5 w-[2px] rounded-r bg-white/60" />
    </span>
  );
}

const appTitles: Record<AppName, string> = {
  home: 'Início',
  messages: 'Mensagens',
  gallery: 'Fotos',
  calls: 'Chamadas',
  notes: 'Notas',
  contacts: 'Contatos',
  files: 'Arquivos',
  mail: 'E-mails',
  social: 'Rede',
  settings: 'Ajustes',
};

type PlayerView =
  | 'office'
  | 'hub'
  | 'chat'
  | 'target'
  | 'settings'
  | 'player-notes'
  | 'player-photos'
  | 'player-files';
type Decision = 'none' | 'accepted' | 'declined';
type ChatThread = 'office' | 'laura';
type LauraClueMessage = {
  player: string;
  laura: string;
};
type Stage =
  | 'intro'
  | 'office'
  | 'laura'
  | 'laura-ready'
  | 'home'
  | 'settings'
  | 'mirror'
  | 'rafael-chat'
  | 'rafael-gallery'
  | 'rafael-mail'
  | 'rafael-social'
  | 'rafael-files';

const stages: Stage[] = [
  'intro',
  'office',
  'laura',
  'laura-ready',
  'home',
  'settings',
  'mirror',
  'rafael-chat',
  'rafael-gallery',
  'rafael-mail',
  'rafael-social',
  'rafael-files',
];

const themes: ThemeName[] = ['rose', 'blue', 'green', 'purple', 'yellow', 'dark'];

const appByStage: Partial<Record<Stage, AppName>> = {
  'rafael-chat': 'messages',
  'rafael-gallery': 'gallery',
  'rafael-mail': 'mail',
  'rafael-social': 'social',
  'rafael-files': 'files',
};

const lauraClueMessages: Record<string, LauraClueMessage> = {
  'bruno-time-contradiction': {
    player:
      'Laura, achei uma conversa com Bruno. O horário que ele menciona não bate com a versão do Rafael.',
    laura:
      'Eu sabia que tinha alguma coisa errada nesse horário. Mas isso ainda não prova com quem ele estava.',
  },
  'nina-ambiguous-meet': {
    player:
      'Nina agradeceu Rafael por ter ido com ela e pediu para não comentar com você ainda.',
    laura:
      'Isso dói de ler. Mas o jeito que ela fala parece mais segredo do que romance, né?',
  },
  'deleted-message': {
    player:
      'Tem uma mensagem apagada falando de um encontro às 21h40. O contexto sumiu.',
    laura:
      'Apagar mensagem sempre parece pior do que talvez seja. Guarda isso, mas continua olhando.',
  },
  'clinic-context': {
    player:
      'A Clínica Aurora confirmou Rafael como acompanhante às 22h13. Isso muda bastante o sentido da noite.',
    laura:
      'Clínica? Então talvez ele estivesse escondendo uma coisa de outra pessoa, não uma traição.',
  },
  'transport-receipt': {
    player:
      'O trajeto do motorista 428 termina na Rua Aurora, perto da clínica, não em um hotel ou apartamento.',
    laura:
      'Então a história do bar era mentira, mas o destino não parece encontro secreto. Continua.',
  },
  'metadata-location': {
    player:
      'Os detalhes de uma foto colocam Rafael na Rua Aurora às 22h18.',
    laura:
      'Isso encaixa com a clínica. Ele mentiu sobre onde estava, mas talvez o motivo seja outro.',
  },
  'folder-code': {
    player:
      'Achei uma anotação com o código 4281 para uma pasta Aurora.',
    laura:
      '4281. Parece importante. Se existir uma pasta com esse nome, abre antes de concluir qualquer coisa.',
  },
  'dont-tell-yet': {
    player:
      'Tem uma nota dizendo “não contar ainda”, junto de tarefas médicas e um pedido de sábado.',
    laura:
      'Pedido de sábado? Agora eu estou mais confusa do que brava. Que pedido?',
  },
  'aurora-appointment': {
    player:
      'O agendamento da Aurora mostra Nina como paciente e Rafael como acompanhante.',
    laura:
      'Então era a Nina, mas não do jeito que eu imaginei. Isso explica muita coisa.',
  },
  'locked-folder-proof': {
    player:
      'Desbloqueei a pasta Aurora. Tem documentos da clínica e um rascunho escrito “Laura, casa comigo?”.',
    laura:
      'Eu... não esperava isso. Então ele mentiu, mas estava protegendo a Nina e tentando preparar uma surpresa.',
  },
  'ring-invoice': {
    player:
      'Achei um e-mail da Ourivesaria Lumen: uma aliança reservada com gravação L + R.',
    laura:
      'L + R. Isso parece comigo e com ele. A joia não era para outra pessoa.',
  },
  'dinner-reservation': {
    player:
      'A reserva de sábado era para duas pessoas, e o nome da convidada aparece como Laura.',
    laura:
      'Então a reserva era comigo. Ele escondeu muita coisa, mas talvez não fosse traição.',
  },
  'nina-social-alibi': {
    player:
      'Nina postou sobre uma noite difícil e agradeceu quem ficou até tudo se acalmar.',
    laura:
      'Isso combina com a clínica. Ela também parecia tentando não expor nada publicamente.',
  },
  'jewelry-social-tease': {
    player:
      'Tem uma postagem local mostrando Rafael perto da Ourivesaria Lumen.',
    laura:
      'A ourivesaria com o e-mail da aliança... está ficando claro que a surpresa era para mim.',
  },
};

const getBoot = () => {
  const params = new URLSearchParams(window.location.search);
  const stageParam = params.get('stage');
  const themeParam = params.get('theme');
  const stage = stages.includes(stageParam as Stage) ? (stageParam as Stage) : 'intro';
  const theme = themes.includes(themeParam as ThemeName) ? (themeParam as ThemeName) : 'rose';
  const name = params.get('name')?.trim() || 'Carlos';
  const batteryParam = Number(params.get('battery'));
  const rafaelBattery = Number.isFinite(batteryParam)
    ? Math.max(1, Math.min(100, batteryParam))
    : 72;
  const instantMode =
    params.get('instant') === '1' ||
    params.get('instant') === 'true' ||
    params.get('noTyping') === '1' ||
    params.get('noTyping') === 'true';
  const onboarded = stage !== 'intro';
  const started = ['laura', 'laura-ready', 'home', 'settings', 'mirror'].includes(stage) || stage.startsWith('rafael-');

  return { instantMode, name, onboarded, rafaelBattery, stage, started, theme };
};

function App() {
  const game = useGameState();
  const { state, caseData } = game;
  const time = useCurrentTime();
  const [boot] = useState(getBoot);
  const [started, setStarted] = useState(boot.started);
  const [profileReady, setProfileReady] = useState(boot.onboarded);
  const [decision, setDecision] = useState<Decision>(boot.onboarded ? 'accepted' : 'none');
  const [playerName, setPlayerName] = useState(boot.onboarded ? boot.name : '');
  const [hadDeclined, setHadDeclined] = useState(false);
  const [theme, setTheme] = useState<ThemeName>(boot.theme);
  const [playerView, setPlayerView] = useState<PlayerView>(() => {
    if (boot.stage === 'office') return 'office';
    if (boot.stage === 'settings') return 'settings';
    if (boot.stage === 'mirror' || boot.stage.startsWith('rafael-')) return 'target';
    if (boot.stage === 'home') return 'hub';
    if (boot.stage === 'laura' || boot.stage === 'laura-ready') return 'chat';
    return 'office';
  });
  const [chatThread, setChatThread] = useState<ChatThread>(
    boot.stage === 'laura' || boot.stage === 'laura-ready' ? 'laura' : 'office',
  );
  const [lauraStarted, setLauraStarted] = useState(boot.stage === 'laura' || boot.stage === 'laura-ready');
  const [lauraHelpOffered, setLauraHelpOffered] = useState(boot.stage === 'laura-ready');
  const [lauraAccessConfirmed, setLauraAccessConfirmed] = useState(
    ['home', 'settings', 'mirror'].includes(boot.stage) || boot.stage.startsWith('rafael-'),
  );
  const [visibleLauraCount, setVisibleLauraCount] = useState(boot.stage === 'laura-ready' ? 4 : boot.stage === 'laura' ? 1 : 0);
  const [reportedClueIds, setReportedClueIds] = useState<string[]>([]);
  const [rafaelBattery, setRafaelBattery] = useState(boot.rafaelBattery);
  const [accessPhoneAlert, setAccessPhoneAlert] = useState(false);
  const [officeBatteryWarningSent, setOfficeBatteryWarningSent] = useState(false);
  const [chatBadgeDismissed, setChatBadgeDismissed] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement | null>(null);
  const minutesLeft = Math.max(1, Math.ceil((rafaelBattery * BATTERY_DRAIN_INTERVAL_MS) / 60000));

  const renderApp = () => {
    switch (state.activeApp) {
      case 'messages':
        return <MessagesApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'gallery':
        return <GalleryApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'calls':
        return <CallsApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'notes':
        return <NotesApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'contacts':
        return <ContactsApp caseData={caseData} />;
      case 'files':
        return (
          <FilesApp
            caseData={caseData}
            onDiscoverClue={game.discoverClue}
            onUnlockFile={game.unlockFile}
            unlockedFileIds={state.unlockedFileIds}
          />
        );
      case 'mail':
        return <MailApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'social':
        return <SocialApp caseData={caseData} onDiscoverClue={game.discoverClue} />;
      case 'settings':
        return <SettingsApp />;
      case 'home':
      default:
        return <HomeScreen caseData={caseData} onOpen={game.openApp} />;
    }
  };

  const playerTitles: Record<PlayerView, string> = {
    office: profileReady ? 'Escritório Lúmina' : 'Número desconhecido',
    hub: '',
    chat: 'Chat',
    target: state.activeApp === 'home' ? 'AcessoPhone' : appTitles[state.activeApp],
    settings: 'Ajustes',
    'player-notes': 'Notas',
    'player-photos': 'Fotos',
    'player-files': 'Arquivos',
  };

  const goPlayerHome = () => {
    setPlayerView(started ? 'hub' : 'office');
  };

  const goPlayerBack = () => {
    if (playerView === 'target' && state.activeApp !== 'home') {
      game.goHome();
      return;
    }
    goPlayerHome();
  };

  useEffect(() => {
    const app = appByStage[boot.stage];
    if (app) game.openApp(app);
  }, [boot.stage]);

  useEffect(() => {
    if (!started || !lauraAccessConfirmed || state.finished || rafaelBattery <= 0) return;
    const timer = window.setInterval(() => {
      setRafaelBattery((current) => Math.max(0, current - 1));
    }, BATTERY_DRAIN_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [lauraAccessConfirmed, rafaelBattery, started, state.finished]);

  useEffect(() => {
    if (!started || !lauraAccessConfirmed || state.finished || rafaelBattery <= 0) return;
    const timer = window.setInterval(() => {
      setAccessPhoneAlert(true);
    }, 60000);
    return () => window.clearInterval(timer);
  }, [lauraAccessConfirmed, rafaelBattery, started, state.finished]);

  const hasPendingLauraClue = game.discoveredClues.some(
    (clue) => lauraClueMessages[clue.id] && !reportedClueIds.includes(clue.id),
  );
  const hasUnreadLauraIntro =
    !chatBadgeDismissed &&
    lauraStarted &&
    ((!lauraHelpOffered && visibleLauraCount >= 1) ||
      (!lauraAccessConfirmed && lauraHelpOffered && visibleLauraCount >= 4));
  const chatBadge = hasPendingLauraClue || hasUnreadLauraIntro ? 1 : undefined;

  useEffect(() => {
    if (!started || !lauraAccessConfirmed || officeBatteryWarningSent || rafaelBattery > 18) return;
    setOfficeBatteryWarningSent(true);
    setChatThread('office');
    setPlayerView('chat');
  }, [lauraAccessConfirmed, officeBatteryWarningSent, rafaelBattery, started]);

  const renderHub = () => (
    <div
      className={`flex h-full flex-col p-6 text-slate-950 ${
        theme === 'rose'
          ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(251,113,133,0.22),transparent_34%),linear-gradient(145deg,#fff7ed,#fdf2f8_70%)]'
          : theme === 'blue'
            ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.22),transparent_34%),linear-gradient(145deg,#eff6ff,#e0f2fe_70%)]'
            : theme === 'green'
              ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(52,211,153,0.22),transparent_34%),linear-gradient(145deg,#f0fdf4,#d1fae5_70%)]'
              : theme === 'purple'
                ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(168,85,247,0.22),transparent_34%),linear-gradient(145deg,#faf5ff,#f3e8ff_70%)]'
                : theme === 'yellow'
                  ? 'bg-[radial-gradient(circle_at_20%_10%,rgba(250,204,21,0.24),transparent_34%),linear-gradient(145deg,#fefce8,#fef3c7_70%)]'
                  : 'bg-[radial-gradient(circle_at_20%_10%,rgba(148,163,184,0.22),transparent_34%),linear-gradient(145deg,#0f172a,#111827_70%)] text-white'
      }`}
    >
      <div className="mt-16 grid grid-cols-3 gap-4">
        {[
          {
            label: 'Chat',
            mark: 'CH',
            tone: 'bg-cyan-500',
            badge: chatBadge,
            action: () => setPlayerView('chat'),
          },
          {
            label: 'AcessoPhone',
            mark: 'AP',
            tone: 'bg-slate-900 text-cyan-100',
            badge: accessPhoneAlert ? minutesLeft : undefined,
            action: () => {
              setAccessPhoneAlert(false);
              game.goHome();
              setPlayerView('target');
            },
          },
          {
            label: 'Notas',
            mark: 'NT',
            tone: 'bg-amber-400',
            action: () => setPlayerView('player-notes'),
          },
          {
            label: 'Fotos',
            mark: 'FT',
            tone: 'bg-fuchsia-500',
            action: () => setPlayerView('player-photos'),
          },
          {
            label: 'Arquivos',
            mark: 'AR',
            tone: 'bg-indigo-500',
            action: () => setPlayerView('player-files'),
          },
          {
            label: 'Ajustes',
            mark: 'AJ',
            tone: 'bg-zinc-500',
            action: () => setPlayerView('settings'),
          },
        ].map((app) => (
          <button
            className="group flex flex-col items-center gap-2 text-center text-xs font-black"
            key={app.label}
            onClick={app.action}
            type="button"
          >
            <span
              className={`relative flex h-16 w-16 items-center justify-center rounded-[1.3rem] ${app.tone} text-lg text-white shadow-sm transition group-hover:-translate-y-1`}
            >
              {app.mark}
              {app.badge ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] text-white">
                  {app.badge}
                </span>
              ) : null}
            </span>
            {app.label}
          </button>
        ))}
      </div>
    </div>
  );

  const renderTargetMirror = () => (
    <div className="h-full bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_32%),#020617] p-3">
      <div className="mb-2 flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">
        <span>AcessoPhone</span>
        <span>{rafaelBattery <= 18 || accessPhoneAlert ? `Restam ${minutesLeft} min` : 'Celular de Rafael'}</span>
      </div>
      <div className="relative mx-auto flex h-[calc(100%-3.25rem)] max-w-[310px] flex-col overflow-hidden rounded-[2rem] border-[6px] border-slate-800 bg-slate-950 shadow-2xl ring-2 ring-cyan-300/25">
        {accessPhoneAlert && rafaelBattery > 0 ? (
          <button
            className="absolute left-3 right-3 top-16 z-20 rounded-2xl border border-amber-200/40 bg-slate-950/95 px-3 py-2 text-left text-xs font-bold leading-relaxed text-amber-100 shadow-xl backdrop-blur"
            onClick={() => setAccessPhoneAlert(false)}
            type="button"
          >
            Bateria do celular de Rafael acabando. Restam cerca de {minutesLeft} min.
          </button>
        ) : null}
        <div className="border-b border-white/10 bg-slate-950 px-4 pb-2 pt-2 text-slate-300">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-slate-200">{time}</span>
            <span className="flex items-center gap-2">
              <span className="text-[10px] text-slate-300">{rafaelBattery}%</span>
              <BatteryBar level={rafaelBattery} />
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="truncate text-[11px] font-black text-white">Rafael</span>
            <span className="max-w-28 truncate rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-cyan-100">
              {appTitles[state.activeApp]}
            </span>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          {rafaelBattery > 0 ? (
            renderApp()
          ) : (
            <div className="flex h-full flex-col items-center justify-center bg-slate-950 p-6 text-center text-white">
              <div className="mb-4 h-12 w-7 rounded-md border-2 border-white/40 p-1">
                <div className="h-full rounded-sm bg-white/10" />
              </div>
              <h2 className="text-xl font-black">Acesso perdido</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                O celular de Rafael descarregou. Agora só resta conversar com Laura usando o que
                você já encontrou.
              </p>
            </div>
          )}
        </div>
        <div className="flex h-12 items-center justify-center border-t border-white/10 bg-slate-950">
          <button
            aria-label="Inicio do aparelho de Rafael"
            className="h-7 w-7 rounded-full border-2 border-slate-300 transition hover:scale-105 hover:border-white"
            onClick={game.goHome}
            type="button"
          />
        </div>
      </div>
    </div>
  );

  const renderPlayerNotes = () => (
    <section className="h-full overflow-y-auto bg-amber-50 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Notas</h2>
      <div className="mt-5 space-y-3">
        {[
          {
            title: 'Caso Laura',
            body: 'Não fechar conclusão só pela primeira suspeita. Montar linha do tempo.',
          },
          {
            title: 'Rotina de campo',
            body: 'Horário, deslocamento, motivo, contradição. Se uma peça não encaixa, procurar contexto.',
          },
          {
            title: 'AcessoPhone',
            body: `Bateria inicial observada: ${rafaelBattery}%. Resolver antes do acesso cair.`,
          },
        ].map((note) => (
          <article className="rounded-2xl bg-yellow-100 p-4 shadow-sm ring-1 ring-amber-200" key={note.title}>
            <h3 className="font-black">{note.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{note.body}</p>
          </article>
        ))}
      </div>
    </section>
  );

  const renderPlayerPhotos = () => (
    <section className="h-full overflow-y-auto bg-slate-100 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Fotos</h2>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {[
          ['Mesa limpa', 'bg-[linear-gradient(135deg,#f8fafc,#bae6fd)]'],
          ['Mapa salvo', 'bg-[linear-gradient(135deg,#dcfce7,#0f766e)]'],
          ['Print antigo', 'bg-[linear-gradient(135deg,#fef3c7,#f97316)]'],
          ['Fundo de tela', 'bg-[linear-gradient(135deg,#fce7f3,#8b5cf6)]'],
        ].map(([label, tone]) => (
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm" key={label}>
            <div className={`h-28 ${tone}`} />
            <p className="p-3 text-sm font-bold">{label}</p>
          </article>
        ))}
      </div>
    </section>
  );

  const renderPlayerFiles = () => (
    <section className="h-full overflow-y-auto bg-slate-100 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Arquivos</h2>
      <div className="mt-5 space-y-3">
        {['contrato-laura.txt', 'rascunho-relatorio.md', 'recibos-casos/', 'modelos-conclusao/'].map(
          (file) => (
            <article className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200" key={file}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-xs font-black text-white">
                {file.endsWith('/') ? 'DIR' : 'DOC'}
              </span>
              <span className="truncate text-sm font-bold">{file}</span>
            </article>
          ),
        )}
      </div>
    </section>
  );

  const renderChat = () => {
    const officeMessages = [
      { from: 'office', body: 'Você ainda usa esse número?' },
      {
        from: 'office',
        body: 'Preciso confirmar com quem estou falando antes de mandar os detalhes.',
      },
      { from: 'office', body: 'Me confirma seu primeiro nome?' },
      { from: 'player', body: playerName },
      { from: 'office', body: `Certo, ${playerName}. Seu perfil ainda está ativo no nosso cadastro.` },
      {
        from: 'office',
        body:
          `ok ${playerName}. então. somos nós. eu precisava garantir que estava falando com você mesmo.`,
      },
      {
        from: 'office',
        body: 'Aqui é do Escritório Lúmina. Você está disponível para assumir um serviço agora?',
      },
      { from: 'player', body: 'Depende do caso.' },
      {
        from: 'office',
        body:
          'Uma cliente chamada Laura pediu análise urgente. Ela acha que o namorado mentiu sobre sexta à noite, mas não quer confrontar ninguém sem entender os fatos.',
      },
      ...(hadDeclined
        ? [
            { from: 'player', body: 'Vou recusar desta vez.' },
            {
              from: 'office',
              body:
                'Não. Você não entendeu o nível desse chamado. Seu nome não caiu aqui por acaso.',
            },
            {
              from: 'office',
              body:
                'Você é o detetive-espião que a gente chama quando ninguém mais consegue entrar numa história sem ser visto. Alguém com a sua reputação não nega serviço desse tipo.',
            },
          ]
        : []),
      { from: 'player', body: 'Tá. Eu assumo.' },
      {
        from: 'office',
        body:
          'Perfeito. Obrigado por pegar esse serviço. Estou compartilhando o contato da Laura e liberando o acesso ao aparelho de Rafael agora.',
      },
      {
        from: 'office',
        body:
          'O AcessoPhone já está ativo no aparelho dele. Você alterna entre este chat, Laura e o celular investigado.',
      },
      {
        from: 'office',
        body:
          'A bateria do aparelho dele está baixa. Se descarregar, o acesso cai e você vai ter que concluir com o que já tiver encontrado.',
      },
      { from: 'office', body: 'Laura\ncontato compartilhado' },
      ...(officeBatteryWarningSent
        ? [
            {
              from: 'office',
              body: `A bateria do celular de Rafael entrou em nível crítico. Restam cerca de ${minutesLeft} min antes do AcessoPhone cair.`,
            },
          ]
        : []),
    ];

    const lauraIntro = {
      from: 'laura',
      body:
        'Oi. Sou a Laura. Me passaram seu contato agora. Eu estou um pouco nervosa, então desculpa se eu escrever rápido demais.',
    };
    const lauraFollowups = [
      {
        from: 'laura',
        body:
          'Obrigada. Eu não quero fazer uma acusação injusta. Só preciso entender por que o Rafael mentiu sobre sexta à noite.',
      },
      {
        from: 'laura',
        body:
          'Ele disse que ficou no Bar Prisma até tarde, mas Bruno mudou o horário, Nina apareceu na história e tem um comprovante estranho no meio disso.',
      },
      {
        from: 'laura',
        body:
          'Se for traição, eu preciso saber. Se eu estiver errada, eu preciso saber também.',
      },
    ];

    const visibleLauraFollowups = lauraFollowups.slice(
      0,
      Math.max(0, visibleLauraCount - 1),
    );
    const reportedClueMessages = reportedClueIds
      .map((clueId) => lauraClueMessages[clueId])
      .filter((message): message is LauraClueMessage => Boolean(message))
      .flatMap((message) => [
        { from: 'player', body: message.player },
        { from: 'laura', body: message.laura },
      ]);
    const pendingClue = game.discoveredClues.find(
      (clue) => lauraClueMessages[clue.id] && !reportedClueIds.includes(clue.id),
    );
    const pendingClueMessage = pendingClue ? lauraClueMessages[pendingClue.id] : undefined;
    const lauraMessages = lauraStarted
      ? [
          { from: 'player', body: 'Oi, Laura.' },
          ...(visibleLauraCount >= 1 ? [lauraIntro] : []),
          ...(lauraHelpOffered
            ? [{ from: 'player', body: 'Vou te ajudar a solucionar isso.' }, ...visibleLauraFollowups]
            : []),
          ...(lauraAccessConfirmed ? [{ from: 'player', body: 'Ok. Vou olhar agora.' }] : []),
          ...reportedClueMessages,
        ]
      : [];

    const activeMessages = chatThread === 'office' ? officeMessages : lauraMessages;
    const showLauraTyping =
      !boot.instantMode &&
      chatThread === 'laura' &&
      lauraStarted &&
      visibleLauraCount < (lauraHelpOffered ? 4 : 1);

    return (
      <section className="grid h-full w-full min-h-0 grid-cols-[116px_1fr] overflow-hidden bg-slate-950 text-white">
        <aside className="min-h-0 overflow-y-auto overscroll-contain border-r border-white/10 bg-slate-950 p-2">
          <p className="px-2 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
            Conversas
          </p>
          <div className="space-y-2">
            {[
              { id: 'office', label: 'Escritório de Investigação', initials: 'EI' },
              { id: 'laura', label: 'Laura / Contratante', initials: 'LA' },
            ].map((thread) => (
              <button
                className={`w-full rounded-2xl p-2 text-left text-xs font-black transition ${
                  chatThread === thread.id ? 'bg-white text-slate-950' : 'bg-white/10 text-white'
                }`}
                key={thread.id}
                onClick={() => setChatThread(thread.id as ChatThread)}
                type="button"
              >
                <span
                  className={`mb-2 flex h-8 w-8 items-center justify-center rounded-full text-[10px] ${
                    chatThread === thread.id ? 'bg-slate-950 text-white' : 'bg-white text-slate-950'
                  }`}
                >
                  {thread.initials}
                </span>
                <span className="block leading-tight">{thread.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-col overflow-hidden">
          <div className="border-b border-white/10 px-4 py-3">
            <h2 className="truncate text-sm font-black">
              {chatThread === 'office' ? 'Escritório de Investigação' : 'Laura'}
            </h2>
            <p className="text-[11px] text-slate-400">
              {chatThread === 'office' ? 'linha operacional' : 'contratante'}
            </p>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-scroll overscroll-contain p-3 pb-6">
            {activeMessages.map((message, index) => {
              const own = message.from === 'player';
              return (
                <div
                  className={`max-w-[92%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    own ? 'ml-auto bg-cyan-600 text-white' : 'bg-white text-slate-950'
                  }`}
                  key={`${message.from}-${index}`}
                >
                  {message.body.split('\n').map((line) => (
                    <span className="block" key={line}>
                      {line}
                    </span>
                  ))}
                </div>
              );
            })}
            {showLauraTyping ? (
              <div className="max-w-[56%] rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-slate-500">
                Digitando...
              </div>
            ) : null}
            {chatThread === 'laura' && !lauraStarted ? (
              <button
                className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 pl-4 text-left text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
                onClick={() => {
                  setLauraStarted(true);
                  setVisibleLauraCount(0);
                }}
                type="button"
              >
                <span className="min-w-0 flex-1">Oi, Laura.</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-lg font-black text-white">
                  &gt;
                </span>
              </button>
            ) : null}
            {chatThread === 'laura' &&
            lauraStarted &&
            !lauraHelpOffered &&
            visibleLauraCount >= 1 ? (
              <button
                className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 pl-4 text-left text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
                onClick={() => setLauraHelpOffered(true)}
                type="button"
              >
                <span className="min-w-0 flex-1">Vou te ajudar a solucionar isso.</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-lg font-black text-white">
                  &gt;
                </span>
              </button>
            ) : null}
            {chatThread === 'laura' &&
            lauraStarted &&
            lauraHelpOffered &&
            !lauraAccessConfirmed &&
            visibleLauraCount >= 4 ? (
              <button
                className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 pl-4 text-left text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
                onClick={() => {
                  setLauraAccessConfirmed(true);
                  setPlayerView('hub');
                }}
                type="button"
              >
                <span className="min-w-0 flex-1">Ok. Vou olhar agora.</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-lg font-black text-white">
                  &gt;
                </span>
              </button>
            ) : null}
            {chatThread === 'laura' &&
            lauraStarted &&
            lauraAccessConfirmed &&
            pendingClueMessage ? (
              <button
                className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 pl-4 text-left text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50"
                onClick={() => {
                  if (!pendingClue) return;
                  setReportedClueIds((current) =>
                    current.includes(pendingClue.id) ? current : [...current, pendingClue.id],
                  );
                  setChatThread('laura');
                }}
                type="button"
              >
                <span className="min-w-0 flex-1">{pendingClueMessage.player}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-lg font-black text-white">
                  &gt;
                </span>
              </button>
            ) : null}
            <div ref={chatBottomRef} />
          </div>
        </div>
      </section>
    );
  };

  useEffect(() => {
    if (playerView !== 'chat') return;
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [
    playerView,
    chatThread,
    lauraStarted,
    lauraHelpOffered,
    lauraAccessConfirmed,
    reportedClueIds,
    visibleLauraCount,
  ]);

  useEffect(() => {
    if (playerView === 'chat' && chatThread === 'laura') {
      setChatBadgeDismissed(true);
    }
  }, [chatThread, playerView, reportedClueIds]);

  useEffect(() => {
    if (!lauraStarted || chatThread !== 'laura') return;
    const total = lauraHelpOffered ? 4 : 1;
    if (boot.instantMode) {
      setVisibleLauraCount(total);
      return;
    }
    if (visibleLauraCount >= total) return;
    const timer = window.setTimeout(
      () => setVisibleLauraCount((current) => Math.min(current + 1, total)),
      randomDelay(700, 2200),
    );
    return () => window.clearTimeout(timer);
  }, [boot.instantMode, chatThread, lauraHelpOffered, lauraStarted, visibleLauraCount]);

  const renderPlayerScreen = () => {
    if (!started) {
      return (
        <InstructionsPanel
          caseData={caseData}
          decision={decision}
          hadDeclined={hadDeclined}
          instantMode={boot.instantMode}
          onAccept={() => {
            setDecision('accepted');
          }}
          onContinue={() => {
            setStarted(true);
            setPlayerView('chat');
            setChatThread('laura');
          }}
          onDecline={() => {
            setHadDeclined(true);
            setDecision('declined');
          }}
          onNameChange={setPlayerName}
          onProfileSubmit={() => setProfileReady(true)}
          onThemeChange={setTheme}
          playerName={playerName}
          profileReady={profileReady}
          theme={theme}
        />
      );
    }

    switch (playerView) {
      case 'chat':
        return renderChat();
      case 'target':
        return renderTargetMirror();
      case 'settings':
        return (
          <PlayerSettingsApp
            onNameChange={setPlayerName}
            onThemeChange={setTheme}
            playerName={playerName}
            theme={theme}
          />
        );
      case 'player-notes':
        return renderPlayerNotes();
      case 'player-photos':
        return renderPlayerPhotos();
      case 'player-files':
        return renderPlayerFiles();
      case 'hub':
      default:
        return renderHub();
    }
  };

  return (
    <div
      className={`min-h-screen px-4 py-6 text-white ${
        theme === 'rose'
          ? 'theme-rose bg-[radial-gradient(circle_at_top,#fff1f5,transparent_35%),linear-gradient(160deg,#fff7ed,#fdf2f8_54%,#ffe4e6)]'
          : theme === 'blue'
            ? 'theme-blue bg-[radial-gradient(circle_at_top,#dbeafe,transparent_35%),linear-gradient(160deg,#eff6ff,#e0f2fe_54%,#dbeafe)]'
            : theme === 'green'
              ? 'theme-green bg-[radial-gradient(circle_at_top,#dcfce7,transparent_35%),linear-gradient(160deg,#f0fdf4,#d1fae5_54%,#ccfbf1)]'
              : theme === 'purple'
                ? 'theme-purple bg-[radial-gradient(circle_at_top,#f3e8ff,transparent_35%),linear-gradient(160deg,#faf5ff,#f3e8ff_54%,#ede9fe)]'
                : theme === 'yellow'
                  ? 'theme-yellow bg-[radial-gradient(circle_at_top,#fef9c3,transparent_35%),linear-gradient(160deg,#fff7ed,#fef3c7_54%,#fde68a)]'
                  : 'theme-dark bg-[radial-gradient(circle_at_top,#1e293b,transparent_34%),linear-gradient(160deg,#020617,#050816_56%,#111827)]'
      }`}
    >
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-4xl flex-col gap-5">
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <PhoneFrame
            activeApp={started && playerView === 'target' ? state.activeApp : 'home'}
            onBack={goPlayerBack}
            onHome={goPlayerHome}
            theme={theme}
            title={playerTitles[started ? playerView : 'office']}
          >
            {renderPlayerScreen()}
          </PhoneFrame>
        </div>

        <footer className="pb-1 text-center text-[11px] leading-relaxed text-slate-500">
          {caseData.fictionNotice}
        </footer>
      </div>
    </div>
  );
}

export default App;
