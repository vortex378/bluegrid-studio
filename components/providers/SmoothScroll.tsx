"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Instancë singleton që Navbar-i e përdor për scroll të butë te seksionet.
let lenisInstance: Lenis | null = null;

/** Scroll i butë te një ankorë (#id) ose pozicion; fallback te native scroll. */
export function scrollToSection(target: string, offset = 0) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.1 });
    return;
  }
  const el = document.querySelector(target);
  el?.scrollIntoView({ behavior: "smooth" });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    // Reduced motion: pa smooth scroll, por rifresko trigger-at pas ngarkimit.
    if (reduced) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => window.clearTimeout(id);
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });
    lenisInstance = lenis;

    // 1) Çdo skroll i Lenis-it përditëson ScrollTrigger-in...
    lenis.on("scroll", ScrollTrigger.update);

    // 2) ...dhe Lenis drejtohet nga ticker-i i GSAP (një loop i vetëm rAF).
    //    KY është hapi që zakonisht harrohet dhe që bën scroll-in vërtet smooth.
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // ScrollTrigger.refresh() pas fonteve/imazheve që lartësia të llogaritet saktë.
    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("load", refresh);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [reduced]);

  return <>{children}</>;
}
