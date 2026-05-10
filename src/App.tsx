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
import { useGameState } from './hooks/useGameState';
import type { AppName } from './types/game';

const randomDelay = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const appTitles: Record<AppName, string> = {
  home: 'LumenOS',
  messages: 'Chatly',
  gallery: 'PicBox',
  calls: 'CallLog',
  notes: 'Notes',
  contacts: 'Contacts',
  files: 'Vault',
  mail: 'Mailbox',
  social: 'Loop',
  settings: 'Ajustes',
};

type PlayerView = 'office' | 'hub' | 'chat' | 'target' | 'settings';
type Decision = 'none' | 'accepted' | 'declined';
type ChatThread = 'office' | 'laura';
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

const getBoot = () => {
  const params = new URLSearchParams(window.location.search);
  const stageParam = params.get('stage');
  const themeParam = params.get('theme');
  const stage = stages.includes(stageParam as Stage) ? (stageParam as Stage) : 'intro';
  const theme = themes.includes(themeParam as ThemeName) ? (themeParam as ThemeName) : 'rose';
  const name = params.get('name')?.trim() || 'Carlos';
  const color = params.get('color')?.trim() || 'rosa';
  const onboarded = stage !== 'intro';
  const started = ['laura', 'laura-ready', 'home', 'settings', 'mirror'].includes(stage) || stage.startsWith('rafael-');

  return { color, name, onboarded, stage, started, theme };
};

function App() {
  const game = useGameState();
  const { state, caseData } = game;
  const [boot] = useState(getBoot);
  const [started, setStarted] = useState(boot.started);
  const [profileReady, setProfileReady] = useState(boot.onboarded);
  const [decision, setDecision] = useState<Decision>(boot.onboarded ? 'accepted' : 'none');
  const [playerName, setPlayerName] = useState(boot.onboarded ? boot.name : '');
  const [playerColorAnswer, setPlayerColorAnswer] = useState(boot.onboarded ? boot.color : '');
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
  const chatBottomRef = useRef<HTMLDivElement | null>(null);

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
    target: state.activeApp === 'home' ? 'Ghost Mirror' : appTitles[state.activeApp],
    settings: 'Ajustes',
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
      <div className="pt-20">
        <h1 className="text-3xl font-black leading-tight">{playerName}</h1>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <button
          className="group flex flex-col items-center gap-2 text-center text-xs font-black"
          onClick={() => setPlayerView('chat')}
          type="button"
        >
          <span className="relative flex h-16 w-16 items-center justify-center rounded-[1.3rem] bg-cyan-500 text-lg text-white shadow-sm transition group-hover:-translate-y-1">
            CH
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] text-white">
              2
            </span>
          </span>
          Chat
        </button>
        <button
          className="group flex flex-col items-center gap-2 text-center text-xs font-black"
          onClick={() => {
            game.goHome();
            setPlayerView('target');
          }}
          type="button"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-[1.3rem] bg-slate-900 text-lg text-cyan-100 shadow-sm transition group-hover:-translate-y-1">
            GM
          </span>
          Ghost Mirror
        </button>
        <button
          className="group flex flex-col items-center gap-2 text-center text-xs font-black"
          onClick={() => setPlayerView('settings')}
          type="button"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-[1.3rem] bg-zinc-500 text-lg text-white shadow-sm transition group-hover:-translate-y-1">
            AJ
          </span>
          Ajustes
        </button>
      </div>
    </div>
  );

  const renderTargetMirror = () => (
    <div className="h-full bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.16),transparent_32%),#020617] p-3">
      <div className="mb-2 flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-100">
        <span>Ghost Mirror</span>
        <span>Rafael</span>
      </div>
      <div className="mx-auto flex h-[calc(100%-3.25rem)] max-w-[310px] flex-col overflow-hidden rounded-[2rem] border-[6px] border-slate-800 bg-slate-950 shadow-2xl ring-2 ring-cyan-300/25">
        <div className="flex h-11 items-end justify-between border-b border-white/10 bg-slate-950 px-4 pb-2 text-[10px] font-bold text-slate-300">
          <span>22:18</span>
          <span className="max-w-28 truncate text-center">{appTitles[state.activeApp]}</span>
          <span>RA</span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">{renderApp()}</div>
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
          'Pra ter certeza de que é você mesmo: qual era a cor combinada no relatório do caso Mirante?',
      },
      { from: 'player', body: playerColorAnswer },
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
      {
        from: 'office',
        body:
          'Pagamento aprovado: R$ 480,00 fictícios pela triagem inicial. Se você aceitar, eu libero o contato dela e o espelho remoto do aparelho de Rafael.',
      },
      {
        from: 'office',
        body:
          'O vírus Fantasma já está ativo no aparelho dele. Você alterna entre este chat, Laura e o espelho do celular investigado.',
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
      { from: 'office', body: 'Laura\ncontato compartilhado' },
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
    const lauraMessages = lauraStarted
      ? [
          { from: 'player', body: 'Oi, Laura.' },
          ...(visibleLauraCount >= 1 ? [lauraIntro] : []),
          ...(lauraHelpOffered
            ? [{ from: 'player', body: 'Vou te ajudar a solucionar isso.' }, ...visibleLauraFollowups]
            : []),
          ...(lauraAccessConfirmed ? [{ from: 'player', body: 'Ok. Vou olhar agora.' }] : []),
        ]
      : [];

    const activeMessages = chatThread === 'office' ? officeMessages : lauraMessages;
    const showLauraTyping =
      chatThread === 'laura' &&
      lauraStarted &&
      visibleLauraCount < (lauraHelpOffered ? 4 : 1);

    return (
      <section className="grid h-full w-full grid-cols-[116px_1fr] bg-slate-950 text-white">
        <aside className="min-h-0 border-r border-white/10 bg-slate-950 p-2">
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

        <div className="flex min-w-0 flex-col">
          <div className="border-b border-white/10 px-4 py-3">
            <h2 className="truncate text-sm font-black">
              {chatThread === 'office' ? 'Escritório de Investigação' : 'Laura'}
            </h2>
            <p className="text-[11px] text-slate-400">
              {chatThread === 'office' ? 'linha operacional' : 'contratante'}
            </p>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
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
    visibleLauraCount,
  ]);

  useEffect(() => {
    if (!lauraStarted || chatThread !== 'laura') return;
    const total = lauraHelpOffered ? 4 : 1;
    if (visibleLauraCount >= total) return;
    const timer = window.setTimeout(
      () => setVisibleLauraCount((current) => Math.min(current + 1, total)),
      randomDelay(700, 2200),
    );
    return () => window.clearTimeout(timer);
  }, [chatThread, lauraHelpOffered, lauraStarted, visibleLauraCount]);

  const renderPlayerScreen = () => {
    if (!started) {
      return (
        <InstructionsPanel
          caseData={caseData}
          decision={decision}
          hadDeclined={hadDeclined}
          onAccept={() => {
            setDecision('accepted');
          }}
          onColorAnswer={setPlayerColorAnswer}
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
