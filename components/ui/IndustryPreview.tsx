import { Lock } from "lucide-react";

const THEMES: Record<string, { from: string; via: string; accent: string; label: string }> = {
  cafe: { from: "from-amber-500/25", via: "via-bg-raise", accent: "bg-amber-400/70", label: "☕" },
  restaurant: { from: "from-pink/25", via: "via-bg-raise", accent: "bg-pink/70", label: "🍽" },
  gym: { from: "from-blue/25", via: "via-bg-raise", accent: "bg-blue/70", label: "🏋" },
  salon: { from: "from-fuchsia-500/25", via: "via-bg-raise", accent: "bg-fuchsia-400/70", label: "✂" },
  shop: { from: "from-emerald-500/25", via: "via-bg-raise", accent: "bg-emerald-400/70", label: "🛍" },
};

/** Preview stilizuar i një faqeje sipas industrisë (pa imazhe). */
export default function IndustryPreview({
  industry,
  url,
  large = false,
}: {
  industry: string;
  url: string;
  large?: boolean;
}) {
  const theme = THEMES[industry] ?? THEMES.shop;

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-bg-raise">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <div className="ml-1 flex flex-1 items-center gap-1 rounded bg-black/40 px-2 py-1">
          <Lock size={8} className="text-ink-muted" />
          <span className="text-[9px] text-ink-muted">{url}</span>
        </div>
      </div>
      <div className={`relative bg-gradient-to-br ${theme.from} ${theme.via} to-transparent ${large ? "p-6" : "p-4"}`}>
        <div className="flex items-center justify-between">
          <span className={large ? "text-2xl" : "text-lg"}>{theme.label}</span>
          <div className="flex gap-1">
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
            <span className="h-1.5 w-6 rounded-full bg-white/15" />
          </div>
        </div>
        <div className={`mt-4 rounded-lg ${theme.accent} ${large ? "h-16" : "h-10"} opacity-80`} />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`rounded ${large ? "h-12" : "h-8"} bg-white/[0.06]`} />
          ))}
        </div>
      </div>
    </div>
  );
}
