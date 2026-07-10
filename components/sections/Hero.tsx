"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowDown, Play } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { whatsappLink } from "@/lib/site";
import BrowserMockup from "@/components/ui/BrowserMockup";
import Aurora from "@/components/ui/Aurora";
import MagneticButton from "@/components/ui/MagneticButton";

const WireGlobe = dynamic(() => import("@/components/ui/WireGlobe"), { ssr: false });

/** Ndan një tekst në fjalë të mbështjella për mask-reveal. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className="word-mask mr-[0.25em]">
          <span data-word className={className}>
            {word}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const reduced = usePrefersReducedMotion();

  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const mockup = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      // Hyrja e opening-ut (mbi fold → luan në ngarkim).
      if (intro.current) {
        const items = intro.current.querySelectorAll("[data-intro]");
        if (reduced) {
          gsap.set(items, { opacity: 1, y: 0 });
        } else {
          gsap.from(items, {
            opacity: 0,
            y: 40,
            filter: "blur(8px)",
            duration: 1,
            ease: "power3.out",
            stagger: 0.14,
            delay: 0.15,
          });
        }
      }

      // Titulli — mask reveal fjalë-për-fjalë.
      if (title.current) {
        const words = title.current.querySelectorAll("[data-word]");
        if (reduced) {
          gsap.set(words, { yPercent: 0, opacity: 1 });
        } else {
          gsap.from(words, {
            yPercent: 118,
            duration: 0.9,
            ease: "power4.out",
            stagger: 0.055,
            scrollTrigger: {
              trigger: title.current,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          });
        }
      }

      // Subtitle + CTA reveal.
      if (root.current) {
        const rest = root.current.querySelectorAll("[data-hero-reveal]");
        if (reduced) {
          gsap.set(rest, { opacity: 1, y: 0 });
        } else {
          gsap.from(rest, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: rest[0],
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
        }
      }

      if (reduced) return;

      // Mockup 3D i lidhur DIREKT me scroll-in (scrub — ndjek dorën 1:1).
      if (mockup.current) {
        gsap.fromTo(
          mockup.current,
          { rotateX: 28, rotateY: -16, scale: 0.88, y: 30 },
          {
            rotateX: -4,
            rotateY: 0,
            scale: 1,
            y: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        );
      }

      // Parallax i sfondit (aurora/globe) — më ngadalë se përmbajtja.
      if (bg.current) {
        gsap.to(bg.current, {
          yPercent: 24,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} id="hero" className="relative overflow-hidden">
      {/* Sfondi dekorativ me parallax */}
      <div ref={bg} className="pointer-events-none absolute inset-0 -z-10">
        <Aurora className="opacity-70" />
        <div className="absolute inset-0 opacity-50">
          <WireGlobe />
        </div>
      </div>

      {/* OPENING — demo live e website-it */}
      <div className="perspective flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24">
        <div ref={intro} className="flex w-full flex-col items-center">
          <span data-intro className="eyebrow mb-6">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-pink animate-pulse-dot" />
            {t.hero.eyebrow}
          </span>

          <div data-intro className="relative w-full max-w-3xl preserve-3d">
            {/* Badge LIVE + etiketë demo */}
            <div className="absolute -top-3 left-4 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-bg/80 px-3 py-1 text-[11px] font-medium backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#28c840] animate-pulse-dot" />
              {t.hero.badge}
            </div>
            <div className="absolute -top-3 right-4 z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-bg/80 px-3 py-1 text-[11px] font-medium text-ink-soft backdrop-blur">
              <Play size={10} className="fill-pink text-pink" />
              {t.hero.demoLabel}
            </div>

            <div ref={mockup} className="will-change-transform">
              <BrowserMockup
                url={t.hero.fakeUrl}
                videoSrc="/demo.mp4"
                poster="/demo-poster.jpg"
              />
            </div>

            {/* Reflektim nën mockup */}
            <div className="pointer-events-none absolute inset-x-8 top-full h-32 bg-gradient-to-b from-white/[0.06] to-transparent blur-md [mask-image:linear-gradient(#000,transparent)]" />
          </div>

          <div data-intro className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-ink-muted">
            <ArrowDown size={14} className="animate-bounce" />
            {t.hero.scrollHint}
          </div>
        </div>
      </div>

      {/* TITULLI KRYESOR + subtitle + CTA */}
      <div className="shell relative flex min-h-[80svh] flex-col items-center justify-center py-24 text-center">
        <h1
          ref={title}
          className="max-w-4xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <Words text={t.hero.title[0]} />
          <Words text={t.hero.title[1]} className="italic text-gradient-brand animate-gradient" />
          <Words text={t.hero.title[2]} className="text-ink-soft" />
        </h1>
        <p data-hero-reveal className="mt-8 max-w-xl text-base text-ink-soft md:text-lg">
          {t.hero.subtitle}
        </p>
        <div data-hero-reveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <MagneticButton
            href={whatsappLink(lang)}
            external
            className="btn btn-brand group w-full sm:w-auto"
          >
            {t.hero.ctaPrimary}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollToSection("#models", -80)}
            className="btn btn-ghost w-full sm:w-auto"
          >
            {t.hero.ctaSecondary}
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
