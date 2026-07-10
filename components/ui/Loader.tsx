"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Logo from "@/components/layout/Logo";

/** Preloader kinematografik — counter 0→100, fjalë reveal, pastaj kurtinë lart. */
export default function Loader() {
  const { t } = useLang();
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      document.body.style.overflow = "hidden";

      const finish = () => {
        document.body.style.overflow = "";
        ScrollTrigger.refresh();
        setDone(true);
      };

      if (reduced) {
        gsap.to(root.current, { opacity: 0, duration: 0.4, delay: 0.35, onComplete: finish });
        return;
      }

      const numEl = root.current!.querySelector("[data-count]") as HTMLElement;
      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });

      tl.from("[data-load-word]", {
        yPercent: 130,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: "power3.out",
      })
        .to(
          counter,
          {
            v: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              numEl.textContent = String(Math.round(counter.v));
            },
          },
          0,
        )
        .to(
          "[data-load-word], [data-load-brand]",
          { yPercent: -120, opacity: 0, stagger: 0.06, duration: 0.5, ease: "power3.in" },
          "+=0.15",
        )
        .to(root.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.25");
    },
    { scope: root, dependencies: [] },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
    >
      <div className="overflow-hidden" data-load-brand>
        <Logo className="text-4xl md:text-6xl" />
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-x-3">
        {t.loader.words.map((w, i) => (
          <span key={i} className="overflow-hidden">
            <span
              data-load-word
              className="inline-block font-serif text-lg italic text-ink-muted md:text-xl"
            >
              {w}
            </span>
          </span>
        ))}
      </div>
      <div className="absolute bottom-8 right-8 font-serif text-6xl leading-none text-ink-faint md:text-8xl">
        <span data-count>0</span>
        <span className="text-pink">%</span>
      </div>
    </div>
  );
}
