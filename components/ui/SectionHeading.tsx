"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  className?: string;
};

/** Titull seksioni me reveal kinetik fjalë-për-fjalë (mask). */
export default function SectionHeading({ eyebrow, title, align = "left", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const words = ref.current!.querySelectorAll("[data-word]");
      if (reduced) {
        gsap.set(words, { yPercent: 0, opacity: 1 });
        return;
      }
      gsap.from(words, {
        yPercent: 115,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <div
      ref={ref}
      className={`${align === "center" ? "flex flex-col items-center text-center" : ""} ${className}`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-5 text-3xl md:text-5xl">
        {title.split(" ").map((w, i) => (
          <span key={i} className="word-mask mr-[0.25em]">
            <span data-word className="inline-block">
              {w}
            </span>
          </span>
        ))}
      </h2>
    </div>
  );
}
