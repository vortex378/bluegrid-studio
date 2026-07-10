"use client";

import { useEffect } from "react";

/** Glow radial që ndjek kursorin — jetë shtesë në sfond (vetëm desktop me mouse). */
export default function Spotlight() {
  useEffect(() => {
    // Vetëm për pajisje me mouse të saktë (jo prekje) dhe pa reduced-motion.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const el = document.createElement("div");
    el.className = "spotlight";
    document.body.appendChild(el);

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("mousemove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      el.remove();
    };
  }, []);

  return null;
}
