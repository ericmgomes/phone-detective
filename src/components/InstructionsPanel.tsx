import { useEffect, useRef, useState } from 'react';
import type { Case } from '../types/game';
import type { ThemeName } from './ThemeSelector';

type InstructionsPanelProps = {
  caseData: Case;
  playerName: string;
  theme: ThemeName;
  profileReady: boolean;
  decision: 'none' | 'accepted' | 'declined';
  hadDeclined: boolean;
  onNameChange: (name: string) => void;
  onThemeChange: (theme: ThemeName) => void;
  onProfileSubmit: () => void;
  onAccept: () => void;
  onDecline: () => void;
  onContinue: () => void;
  instantMode?: boolean;
};

const randomDelay = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function InstructionsPanel({
  playerName,
  profileReady,
  decision,
  hadDeclined,
  onNameChange,
  onProfileSubmit,
  onAccept,
  onDecline,
  onContinue,
  instantMode = false,
}: InstructionsPanelProps) {
  const introMessages = [
    'Você ainda usa esse número?',
    'Preciso confirmar com quem estou falando antes de mandar os detalhes.',
    'Me confirma seu primeiro nome?',
  ];

  const baseMessages = [
    {
      id: 'm1',
      from: 'office',
      body: 'Aqui é do Escritório Lúmina. Você está disponível para assumir um serviço agora?',
    },
    { id: 'm2', from: 'player', body: 'Depende do caso.' },
    {
      id: 'm3',
      from: 'office',
      body:
        'Uma cliente chamada Laura pediu análise urgente. Ela acha que o namorado mentiu sobre sexta à noite, mas não quer confrontar ninguém sem entender os fatos.',
    },
  ];

  const ghostReadyMessage = {
    from: 'office',
    body:
      'O AcessoPhone já está ativo no aparelho dele. Você alterna entre este chat, Laura e o celular investigado.',
  };
  const batteryWarningMessage = {
    from: 'office',
    body:
      'A bateria do aparelho dele está baixa. Se descarregar, o acesso cai e você vai ter que concluir com o que já tiver encontrado.',
  };

  const officeMessages =
    decision === 'accepted'
      ? [
          ...baseMessages,
          ...(hadDeclined
            ? [
                { id: 'm6', from: 'player', body: 'Vou recusar desta vez.' },
                {
                  id: 'm7',
                  from: 'office',
                  body:
                    'Não. Você não entendeu o nível desse chamado. Seu nome não caiu aqui por acaso.',
                },
                {
                  id: 'm8',
                  from: 'office',
                  body:
                    'Você é o detetive-espião que a gente chama quando ninguém mais consegue entrar numa história sem ser visto. Alguém com a sua reputação não nega serviço desse tipo.',
                },
                { id: 'm9', from: 'player', body: 'Tá. Eu assumo.' },
              ]
            : [{ id: 'm6', from: 'player', body: 'Tá. Eu assumo.' }]),
          {
            id: hadDeclined ? 'm10' : 'm7',
            from: 'office',
            body:
              'Perfeito. Obrigado por pegar esse serviço. Estou compartilhando o contato da Laura e liberando o acesso ao aparelho de Rafael agora.',
          },
          { id: hadDeclined ? 'm11' : 'm8', ...ghostReadyMessage },
          { id: hadDeclined ? 'm12' : 'm9', ...batteryWarningMessage },
          {
            id: hadDeclined ? 'm13' : 'm10',
            from: 'office',
            body: 'Contato compartilhado: Laura',
            contact: 'laura',
          },
        ]
      : decision === 'declined'
        ? [
            ...baseMessages,
            { id: 'm6', from: 'player', body: 'Vou recusar desta vez.' },
            {
              id: 'm7',
              from: 'office',
              body:
                'Não. Você não entendeu o nível desse chamado. Seu nome não caiu aqui por acaso.',
            },
            {
              id: 'm8',
              from: 'office',
              body:
                'Você é o detetive-espião que a gente chama quando ninguém mais consegue entrar numa história sem ser visto. Alguém com a sua reputação não nega serviço desse tipo.',
            },
          ]
        : baseMessages;

  const [draft, setDraft] = useState('');
  const [visibleIntroCount, setVisibleIntroCount] = useState(
    instantMode && !profileReady ? introMessages.length : 0,
  );
  const [visibleOfficeCount, setVisibleOfficeCount] = useState(
    instantMode && profileReady ? officeMessages.length : 0,
  );
  const setupBottomRef = useRef<HTMLDivElement | null>(null);
  const officeBottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (instantMode) {
      if (!profileReady) setVisibleIntroCount(introMessages.length);
      return;
    }
    if (profileReady || visibleIntroCount >= introMessages.length) return;
    const timer = window.setTimeout(
      () => setVisibleIntroCount((current) => current + 1),
      randomDelay(visibleIntroCount === 0 ? 500 : 850, visibleIntroCount === 0 ? 1100 : 1900),
    );
    return () => window.clearTimeout(timer);
  }, [instantMode, profileReady, visibleIntroCount, introMessages.length]);

  useEffect(() => {
    if (!profileReady) return;
    setVisibleOfficeCount(instantMode ? officeMessages.length : 0);
  }, [instantMode, officeMessages.length, profileReady]);

  useEffect(() => {
    if (instantMode) {
      if (profileReady) setVisibleOfficeCount(officeMessages.length);
      return;
    }
    if (!profileReady || visibleOfficeCount >= officeMessages.length) return;
    const timer = window.setTimeout(
      () => setVisibleOfficeCount((current) => current + 1),
      randomDelay(visibleOfficeCount === 0 ? 500 : 850, visibleOfficeCount === 0 ? 1200 : 2300),
    );
    return () => window.clearTimeout(timer);
  }, [instantMode, profileReady, visibleOfficeCount, officeMessages.length]);

  const submitSetupMessage = () => {
    const value = draft.trim();
    if (!value) return;

    onNameChange(value);
    setDraft('');
    onProfileSubmit();
  };

  const TypingBubble = () => (
    <div className="max-w-[48%] rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-500">
      Digitando...
    </div>
  );

  const canUseInput = visibleIntroCount >= introMessages.length;
  const showSetupTyping =
    !instantMode && !profileReady && visibleIntroCount < introMessages.length;
  const showOfficeTyping =
    !instantMode && profileReady && visibleOfficeCount < officeMessages.length;
  const officeDone = visibleOfficeCount >= officeMessages.length;

  useEffect(() => {
    setupBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [visibleIntroCount, playerName]);

  useEffect(() => {
    officeBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [visibleOfficeCount, decision, profileReady]);

  if (!profileReady) {
    return (
      <section className="flex h-full w-full flex-col bg-slate-950 p-4 text-white">
        <div className="border-b border-white/10 pb-4">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Número desconhecido</p>
          <h1 className="mt-1 text-2xl font-black">...</h1>
        </div>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto py-4 pr-1">
          {introMessages.slice(0, visibleIntroCount).map((message) => (
            <div
              className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
              key={message}
            >
              {message}
            </div>
          ))}

          {playerName ? (
            <>
              <div className="ml-auto max-w-[88%] rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-bold text-white">
                {playerName}
              </div>
            </>
          ) : null}

          {showSetupTyping ? <TypingBubble /> : null}
          <div ref={setupBottomRef} />
        </div>

        <div className="flex gap-2 border-t border-white/10 pt-3">
          <input
            className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white px-4 py-3 text-sm font-semibold text-slate-950 outline-none disabled:opacity-50"
            disabled={!canUseInput}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submitSetupMessage();
            }}
            placeholder="Digite seu nome"
            value={draft}
          />
          <button
            className="rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-black text-white disabled:opacity-40"
            disabled={!draft.trim() || !canUseInput}
            onClick={submitSetupMessage}
            type="button"
          >
            Enviar
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex h-full w-full flex-col bg-slate-950 p-4 text-white">
      <div className="border-b border-white/10 pb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Número desconhecido</p>
        <h1 className="mt-1 text-2xl font-black">...</h1>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto py-4 pr-1">
        {introMessages.map((message) => (
          <div
            className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
            key={message}
          >
            {message}
          </div>
        ))}
        <div className="ml-auto max-w-[88%] rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-bold text-white">
          {playerName}
        </div>
        <div className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950">
          ok {playerName}. então. somos nós. eu precisava garantir que estava falando com você
          mesmo.
        </div>

        {officeMessages.slice(0, visibleOfficeCount).map((message) => {
          const fromOffice = message.from === 'office';
          const contactMessage = 'contact' in message && message.contact === 'laura';
          const BubbleTag = contactMessage ? 'button' : 'div';
          return (
            <BubbleTag
              className={`block max-w-[88%] rounded-2xl px-4 py-3 text-left text-sm leading-relaxed ${
                fromOffice ? 'bg-white text-slate-950' : 'ml-auto bg-cyan-600 text-white'
              } ${contactMessage ? 'transition hover:-translate-y-0.5' : ''}`}
              disabled={contactMessage && !officeDone}
              key={message.id}
              onClick={contactMessage && officeDone ? onContinue : undefined}
              type={contactMessage ? 'button' : undefined}
            >
              {'contact' in message && message.contact === 'laura' ? (
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white">
                    LA
                  </span>
                  <span>
                    <span className="block font-black">Laura</span>
                    <span className="block text-xs text-slate-500">contato compartilhado</span>
                  </span>
                </div>
              ) : (
                message.body
              )}
            </BubbleTag>
          );
        })}
        {showOfficeTyping ? <TypingBubble /> : null}
        {officeDone && decision !== 'accepted' ? (
          <div className="space-y-2">
            {(decision === 'declined'
              ? [{ body: 'Tá. Eu assumo.', action: onAccept }]
              : [
                  { body: 'Tá. Eu assumo.', action: onAccept },
                  { body: 'Vou recusar desta vez.', action: onDecline },
                ]
            ).map((option) => (
              <button
                className="flex w-full items-center gap-2 rounded-2xl bg-white p-2 pl-4 text-left text-sm font-semibold leading-relaxed text-slate-950 shadow-sm transition hover:bg-slate-50"
                key={option.body}
                onClick={option.action}
                type="button"
              >
                <span className="min-w-0 flex-1">{option.body}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-600 text-lg font-black text-white">
                  &gt;
                </span>
              </button>
            ))}
          </div>
        ) : null}
        <div ref={officeBottomRef} />
      </div>
    </section>
  );
}
