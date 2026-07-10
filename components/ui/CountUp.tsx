"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type CountUpProps = {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
};

/** Numër që rritet nga 0 te vlera finale kur hyn në viewport. */
export default function CountUp({
  value,
  suffix = "",
  decimals = 0,
  duration = 1.6,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const format = (n: number) =>
        `${n.toLocaleString("sq-AL", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}${suffix}`;

      if (reduced) {
        el.textContent = format(value);
        return;
      }

      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = format(counter.n);
        },
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  );
}
