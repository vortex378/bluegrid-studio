import { Lock, Search, ShoppingBag, Heart } from "lucide-react";

type Props = {
  url: string;
  /** Nëse jepet, korniza luan këtë video si "site live" në vend të mockup-it CSS. */
  videoSrc?: string;
  poster?: string;
};

/**
 * Mockup browser-i vetë-mjaftueshëm. Me `videoSrc` shfaq një demo reale website-i
 * brenda kornizës; përndryshe ndërton një faqe "dyqan online" me div/gradient.
 */
export default function BrowserMockup({ url, videoSrc, poster }: Props) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-bg-raise shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
      {/* Shiriti i browser-it */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-md bg-black/40 px-3 py-1.5">
          <Lock size={11} className="text-ink-muted" />
          <span className="text-xs text-ink-soft">{url}</span>
        </div>
        <Search size={14} className="text-ink-muted" />
      </div>

      {videoSrc ? (
        <video
          className="block w-full"
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Demo website"
        />
      ) : (
        <CssStore />
      )}
    </div>
  );
}

function CssStore() {
  return (
    <div className="relative">
      <div className="flex items-center justify-between px-6 py-4">
        <span className="font-serif text-base font-bold">
          <span className="text-blue">Të</span>
          <span className="text-pink">Bio</span>
        </span>
        <div className="hidden items-center gap-5 text-[11px] text-ink-soft sm:flex">
          <span>Kryesore</span>
          <span>Produkte</span>
          <span>Rreth Nesh</span>
        </div>
        <div className="flex items-center gap-3 text-ink-soft">
          <Heart size={14} />
          <ShoppingBag size={14} />
        </div>
      </div>
      <div className="relative mx-6 overflow-hidden rounded-xl border border-white/5 bg-gradient-to-br from-blue/20 via-bg-raise to-pink/20 px-6 py-8">
        <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full glow-pink blur-2xl" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-ink-muted">Koleksioni i ri</p>
        <p className="mt-2 max-w-[16rem] font-serif text-xl leading-tight">
          Produkte bio, direkt te dera jote
        </p>
        <span className="mt-4 inline-flex rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-bg">
          Bli tani
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 px-6 py-6">
        {[
          { from: "from-blue/30", to: "to-blue/5", price: "1.200 L" },
          { from: "from-pink/30", to: "to-pink/5", price: "890 L" },
          { from: "from-blue/20", to: "to-pink/20", price: "2.400 L" },
        ].map((p, i) => (
          <div key={i} className="group">
            <div className={`relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br ${p.from} ${p.to}`}>
              <span className="absolute right-1.5 top-1.5 rounded-full bg-black/40 p-1 text-ink-soft">
                <Heart size={9} />
              </span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-1/3 rounded-full bg-white/10" />
                <span className="text-[10px] font-medium text-ink">{p.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
