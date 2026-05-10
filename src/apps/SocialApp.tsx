import type { Case, SocialPost } from '../types/game';

type SocialAppProps = {
  caseData: Case;
  onDiscoverClue: (clueId?: string) => void;
};

const imageStyles: Record<SocialPost['imageTone'], string> = {
  jewelry: 'bg-[radial-gradient(circle_at_55%_45%,#fde68a_0_10%,transparent_11%),linear-gradient(135deg,#0f172a,#581c87,#f59e0b)]',
  dinner: 'bg-[linear-gradient(135deg,#7f1d1d,#f97316_48%,#111827_49%)]',
  street: 'bg-[linear-gradient(135deg,#0f172a,#64748b_50%,#1e293b)]',
};

export function SocialApp({ caseData, onDiscoverClue }: SocialAppProps) {
  return (
    <div className="h-full overflow-y-auto bg-zinc-950 p-4 text-white">
      <h2 className="text-2xl font-black">Loop</h2>
      <p className="text-sm text-zinc-400">Rede social fictícia</p>

      <div className="mt-5 space-y-4">
        {caseData.socialPosts.map((post) => (
          <button
            className="w-full overflow-hidden rounded-3xl bg-zinc-900 text-left shadow-lg ring-1 ring-white/10 transition hover:-translate-y-1"
            key={post.id}
            onClick={() => onDiscoverClue(post.clueId)}
            type="button"
          >
            <div className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-xs font-black">
                {post.author.slice(0, 2).toUpperCase()}
              </span>
              <span>
                <span className="block text-sm font-black">{post.author}</span>
                <span className="block text-xs text-zinc-400">
                  {post.handle} - {post.time}
                </span>
              </span>
            </div>
            <div className={`h-36 ${imageStyles[post.imageTone]}`} />
            <p className="p-4 text-sm leading-relaxed text-zinc-100">{post.body}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
