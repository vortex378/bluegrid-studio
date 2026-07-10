"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Deklaratë "art" — seksioni pin-ohet dhe fjalët ndriçohen një-nga-një
 * ndërsa scroll-on (scrub). Nën reduced-motion: pa pin, tekst i plotë.
 */
export default function Manifesto() {
  const { t } = useLang();
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = root.current!.querySelectorAll("[data-mf]");
      if (reduced) {
        gsap.set(words, { color: "#f4f4f6" });
        return;
      }
      gsap.to(words, {
        color: "#f4f4f6",
        ease: "none",
        stagger: 0.4,
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=140%",
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="manifesto"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="pointer-events-none absolute right-[-8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full glow-pink blur-[100px] opacity-40" />
      <div className="shell">
        <span className="eyebrow mb-8 block">{t.manifesto.eyebrow}</span>
        <p className="max-w-5xl font-serif text-[1.9rem] leading-[1.28] sm:text-4xl md:text-5xl md:leading-[1.22]">
          {t.manifesto.body.split(" ").map((w, i) => (
            <span key={i} data-mf className="mf-word">
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
