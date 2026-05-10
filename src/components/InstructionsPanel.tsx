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
  onColorAnswer: (color: string) => void;
  onThemeChange: (theme: ThemeName) => void;
  onProfileSubmit: () => void;
  onAccept: () => void;
  onDecline: () => void;
  onContinue: () => void;
};

const randomDelay = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function InstructionsPanel({
  playerName,
  profileReady,
  decision,
  hadDeclined,
  onNameChange,
  onColorAnswer,
  onThemeChange,
  onProfileSubmit,
  onAccept,
  onDecline,
  onContinue,
}: InstructionsPanelProps) {
  const [setupStep, setSetupStep] = useState<'name' | 'color'>('name');
  const [draft, setDraft] = useState('');
  const [visibleIntroCount, setVisibleIntroCount] = useState(0);
  const [visibleColorCount, setVisibleColorCount] = useState(0);
  const [visibleOfficeCount, setVisibleOfficeCount] = useState(0);
  const [colorAnswer, setColorAnswer] = useState('');
  const setupBottomRef = useRef<HTMLDivElement | null>(null);
  const officeBottomRef = useRef<HTMLDivElement | null>(null);

  const introMessages = [
    'Você ainda usa esse número?',
    'Preciso confirmar com quem estou falando antes de mandar os detalhes.',
    'Me confirma seu primeiro nome?',
  ];

  const colorMessages = [
    `Certo, ${playerName}. Seu perfil ainda está ativo no nosso cadastro.`,
    'Pra ter certeza de que é você mesmo: qual era a cor combinada no relatório do caso Mirante?',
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
    {
      id: 'm4',
      from: 'office',
      body:
        'Pagamento aprovado: R$ 480,00 fictícios pela triagem inicial. Se você aceitar, eu libero o contato dela e o espelho remoto do aparelho de Rafael.',
    },
    {
      id: 'm5',
      from: 'office',
      body:
        'O vírus Fantasma já está ativo no aparelho dele. Você alterna entre este chat, Laura e o espelho do celular investigado.',
    },
  ];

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
          {
            id: hadDeclined ? 'm11' : 'm8',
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

  useEffect(() => {
    if (profileReady || visibleIntroCount >= introMessages.length) return;
    const timer = window.setTimeout(
      () => setVisibleIntroCount((current) => current + 1),
      randomDelay(visibleIntroCount === 0 ? 500 : 850, visibleIntroCount === 0 ? 1100 : 1900),
    );
    return () => window.clearTimeout(timer);
  }, [profileReady, visibleIntroCount]);

  useEffect(() => {
    if (profileReady || setupStep !== 'color') return;
    setVisibleColorCount(0);
  }, [profileReady, setupStep, playerName]);

  useEffect(() => {
    if (profileReady || setupStep !== 'color' || visibleColorCount >= colorMessages.length) return;
    const timer = window.setTimeout(
      () => setVisibleColorCount((current) => current + 1),
      randomDelay(700, 2100),
    );
    return () => window.clearTimeout(timer);
  }, [profileReady, setupStep, visibleColorCount, colorMessages.length]);

  useEffect(() => {
    if (!profileReady) return;
    setVisibleOfficeCount(0);
  }, [profileReady]);

  useEffect(() => {
    if (!profileReady || visibleOfficeCount >= officeMessages.length) return;
    const timer = window.setTimeout(
      () => setVisibleOfficeCount((current) => current + 1),
      randomDelay(visibleOfficeCount === 0 ? 500 : 850, visibleOfficeCount === 0 ? 1200 : 2300),
    );
    return () => window.clearTimeout(timer);
  }, [profileReady, visibleOfficeCount, officeMessages.length]);

  const submitSetupMessage = () => {
    const value = draft.trim();
    if (!value) return;

    if (setupStep === 'name') {
      onNameChange(value);
      setDraft('');
      setSetupStep('color');
      return;
    }

    const normalized = value.toLowerCase();
    if (normalized.includes('azul')) onThemeChange('blue');
    else if (normalized.includes('verde')) onThemeChange('green');
    else if (normalized.includes('roxo') || normalized.includes('lilás') || normalized.includes('lilas')) {
      onThemeChange('purple');
    } else if (normalized.includes('amarelo') || normalized.includes('dourado')) {
      onThemeChange('yellow');
    } else if (normalized.includes('preto') || normalized.includes('cinza')) {
      onThemeChange('dark');
    } else {
      onThemeChange('rose');
    }

    setColorAnswer(value);
    onColorAnswer(value);
    setDraft('');
    onProfileSubmit();
  };

  const TypingBubble = () => (
    <div className="max-w-[48%] rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-500">
      Digitando...
    </div>
  );

  const canTypeName = setupStep === 'name' && visibleIntroCount >= introMessages.length;
  const canTypeColor = setupStep === 'color' && visibleColorCount >= colorMessages.length;
  const canUseInput = canTypeName || canTypeColor;
  const showSetupTyping =
    !profileReady &&
    ((setupStep === 'name' && visibleIntroCount < introMessages.length) ||
      (setupStep === 'color' && visibleColorCount < colorMessages.length));
  const showOfficeTyping = profileReady && visibleOfficeCount < officeMessages.length;
  const officeDone = visibleOfficeCount >= officeMessages.length;

  useEffect(() => {
    setupBottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [visibleIntroCount, visibleColorCount, playerName, setupStep]);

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
              {colorMessages.slice(0, visibleColorCount).map((message) => (
                <div
                  className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
                  key={message}
                >
                  {message}
                </div>
              ))}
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
            placeholder={setupStep === 'name' ? 'Digite seu nome' : 'Digite a cor combinada'}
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
        {colorMessages.map((message) => (
          <div
            className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
            key={message}
          >
            {message}
          </div>
        ))}
        <div className="ml-auto max-w-[88%] rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-bold text-white">
          {colorAnswer}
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
