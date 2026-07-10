"use client";

import { useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import IndustryPreview from "@/components/ui/IndustryPreview";

/**
 * Showcase i punëve — scroll horizontal i pinned. Karta e parë luan demo-n video.
 * Nën reduced-motion: kthehet në scroll horizontal native (overflow-x).
 */
export default function Work() {
  const { t } = useLang();
  const reduced = usePrefersReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (reduced) return;
      const el = track.current!;
      const distance = () => Math.max(el.scrollWidth - window.innerWidth, 0);

      gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: section, dependencies: [reduced] },
  );

  return (
    <section ref={section} id="work" className="relative overflow-hidden py-24 md:py-[120px]">
      <div className="shell flex items-end justify-between gap-4">
        <div>
          <span className="eyebrow">{t.work.eyebrow}</span>
          <h2 className="mt-5 text-3xl md:text-5xl">{t.work.title}</h2>
        </div>
        <p className="hidden items-center gap-2 text-sm text-ink-muted md:flex">
          {t.work.drag} <span className="text-pink">→</span>
        </p>
      </div>

      <div className={`mt-12 ${reduced ? "overflow-x-auto" : ""}`}>
        <div ref={track} className="flex w-max gap-6 px-6 will-change-transform md:px-10">
          {t.work.projects.map((p) => (
            <article
              key={p.name}
              data-cursor
              data-cursor-label={t.work.view}
              className="group relative w-[82vw] max-w-[540px] shrink-0 overflow-hidden rounded-2xl border border-line bg-bg-raise p-5 transition-colors hover:border-white/20"
            >
              <div className="overflow-hidden rounded-xl border border-white/10">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <div className="ml-1 flex items-center gap-1 rounded bg-black/40 px-2 py-1">
                    <Lock size={8} className="text-ink-muted" />
                    <span className="text-[9px] text-ink-muted">{p.url}</span>
                  </div>
                </div>
                {p.video ? (
                  <video
                    className="block w-full"
                    src="/demo.mp4"
                    poster="/demo-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <IndustryPreview industry={p.industry} url={p.url} large />
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{p.result}</p>
                </div>
                <ArrowUpRight
                  size={22}
                  className="shrink-0 text-ink-faint transition-colors group-hover:text-pink"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
