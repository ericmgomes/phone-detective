import type { Case } from '../types/game';

type ContactsAppProps = {
  caseData: Case;
};

const savedContactLabels: Record<string, string> = {
  laura: 'Laura ❤️',
  rafael: 'Meu número',
  nina: 'Nina Arquitetura',
  bruno: 'Bruno Prisma',
  clinica: 'Aurora Recepção',
  motorista: '428 Corrida',
};

const savedContactNotes: Record<string, string> = {
  laura: 'favorita',
  rafael: 'Nebula Pocket',
  nina: 'trabalho',
  bruno: 'amigos',
  clinica: 'clínica',
  motorista: 'transporte',
};

export function ContactsApp({ caseData }: ContactsAppProps) {
  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-4 text-slate-950">
      <h2 className="text-2xl font-black">Contatos</h2>
      <p className="text-sm text-slate-500">Salvos neste aparelho</p>
      <div className="mt-5 space-y-3">
        {caseData.characters.map((character) => (
          <article
            className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200"
            key={character.id}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-sm font-black text-white">
              {character.initials}
            </span>
            <span>
              <h3 className="font-black">{savedContactLabels[character.id] ?? character.name}</h3>
              <p className="text-sm text-slate-500">
                {savedContactNotes[character.id] ?? 'contato'}
              </p>
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
