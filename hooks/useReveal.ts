"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

type RevealOptions = {
  /** Selektor i fëmijëve që do animohen me stagger (p.sh. ".reveal-item"). */
  selector?: string;
  y?: number;
  scale?: number;
  duration?: number;
  start?: string;
  /** Sekonda totale staggeri (ndahet automatikisht mes elementeve). */
  stagger?: number;
};

/**
 * Reveal standard për seksionet pas hero-it:
 * opacity 0→1, translateY, (scale opsional), me ScrollTrigger + stagger.
 * Respekton prefers-reduced-motion (fade i thjeshtë, pa lëvizje).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
) {
  const {
    selector = "[data-reveal]",
    y = 48,
    scale,
    duration = 0.85,
    start = "top 85%",
    stagger = 0.12,
  } = options;

  const ref = useRef<T>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const targets = root.querySelectorAll<HTMLElement>(selector);
      if (targets.length === 0) return;

      if (reduced) {
        // Reduced motion: fade i butë, pa lëvizje/blur.
        gsap.set(targets, { opacity: 0 });
        gsap.to(targets, {
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          scrollTrigger: { trigger: root, start, toggleActions: "play none none none" },
        });
        return;
      }

      const from: gsap.TweenVars = {
        opacity: 0,
        y,
        filter: "blur(10px)",
        force3D: true,
      };
      if (scale) from.scale = scale;

      gsap.from(targets, {
        ...from,
        duration,
        ease: "power3.out",
        stagger: targets.length > 1 ? stagger : 0,
        scrollTrigger: {
          trigger: root,
          start,
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return ref;
}
