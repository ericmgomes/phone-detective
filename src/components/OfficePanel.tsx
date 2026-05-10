type OfficePanelProps = {
  playerName: string;
};

export function OfficePanel({ playerName }: OfficePanelProps) {
  const messages = [
    `Caso assumido, ${playerName}. Estou abrindo a mesa agora.`,
    'Contato da contratante compartilhado: Laura. Ela vai te explicar o que sabe, mas trate a versão dela como ponto de partida.',
    'Acesso Fantasma ativo. O espelho do aparelho de Rafael aparece como um app separado no seu celular.',
    'Seu pagamento fictício de triagem fica retido até você enviar uma conclusão. Bônus se a conclusão encaixar todas as evidências.',
  ];

  return (
    <section className="flex h-full w-full flex-col bg-slate-950 p-4 text-white">
      <div className="border-b border-white/10 pb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">Linha segura</p>
        <h1 className="mt-1 text-2xl font-black">Escritório Lúmina</h1>
        <p className="mt-1 text-xs text-slate-300">Operação em andamento</p>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto py-4 pr-1">
        {messages.map((message) => (
          <div
            className="max-w-[88%] rounded-2xl bg-white px-4 py-3 text-sm leading-relaxed text-slate-950"
            key={message}
          >
            {message}
          </div>
        ))}
      </div>
    </section>
  );
}
