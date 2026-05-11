import { useState } from 'react';
import type { Case } from '../types/game';

type MessagesAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

export function MessagesApp({ caseData, onDiscoverClue }: MessagesAppProps) {
  const [threadId, setThreadId] = useState(caseData.messages[0]?.id);
  const [readThreadIds, setReadThreadIds] = useState<string[]>([]);
  const selectedThread = caseData.messages.find((thread) => thread.id === threadId);

  const contactName = (id: string) =>
    caseData.characters.find((character) => character.id === id)?.name ?? id;

  const openThread = (id: string) => {
    setThreadId(id);
    setReadThreadIds((current) => (current.includes(id) ? current : [...current, id]));
  };

  const unreadTotal = caseData.messages.reduce(
    (total, thread) =>
      total + (readThreadIds.includes(thread.id) ? 0 : (thread.unread ?? 0)),
    0,
  );

  return (
    <div className="grid h-full min-h-0 grid-cols-[126px_1fr] overflow-hidden bg-slate-100 text-slate-950">
      <div className="min-h-0 overflow-y-auto overscroll-contain border-r border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-black">Mensagens</h2>
            {unreadTotal ? (
              <span className="rounded-full bg-cyan-600 px-2 py-0.5 text-[10px] font-black text-white">
                {unreadTotal}
              </span>
            ) : null}
          </div>
          <p className="text-[11px] text-slate-500">Conversas recentes</p>
        </div>
        <div className="space-y-1 p-2">
          {caseData.messages.map((thread) => {
            const unread = readThreadIds.includes(thread.id) ? 0 : (thread.unread ?? 0);
            return (
              <button
                className={`w-full rounded-xl p-2 text-left transition ${
                  thread.id === threadId ? 'bg-cyan-100 text-cyan-950' : 'hover:bg-slate-100'
                }`}
                key={thread.id}
                onClick={() => openThread(thread.id)}
                type="button"
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white">
                    {caseData.characters.find((item) => item.id === thread.contactId)?.initials}
                    {unread ? (
                      <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-cyan-600 px-1 text-[9px] text-white ring-2 ring-white">
                        {unread}
                      </span>
                    ) : null}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold">
                      {contactName(thread.contactId)}
                    </span>
                    <span className="block truncate text-[10px] text-slate-500">
                      {thread.preview}
                    </span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col overflow-hidden">
        {selectedThread ? (
          <>
            <div className="border-b border-slate-200 bg-white p-3">
              <h3 className="truncate text-sm font-black">{contactName(selectedThread.contactId)}</h3>
              <p className="text-[11px] text-slate-500">Toque nas mensagens para investigar</p>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-scroll overscroll-contain bg-slate-100 p-3 pb-6">
              {selectedThread.messages.map((message) => {
                const own = message.from === 'rafael';
                return (
                  <button
                    className={`block max-w-[92%] rounded-2xl px-3 py-2 text-left text-sm shadow-sm transition hover:scale-[1.01] ${
                      own
                        ? 'ml-auto bg-cyan-600 text-white'
                        : 'bg-white text-slate-900'
                    }`}
                    key={message.id}
                    onClick={() => onDiscoverClue(message.clueId)}
                    type="button"
                  >
                    <p className={message.deleted ? 'italic' : ''}>{message.body}</p>
                    <span className={`mt-1 block text-[10px] ${own ? 'text-cyan-100' : 'text-slate-500'}`}>
                      {message.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
