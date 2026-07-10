"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";

export default function Process() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-step]", y: 44, stagger: 0.14 });

  return (
    <section ref={ref} id="process" className="section-pad border-y border-line bg-bg-soft">
      <div className="shell">
        <div className="max-w-2xl">
          <span data-step className="eyebrow">
            {t.process.eyebrow}
          </span>
          <h2 data-step className="mt-5 text-3xl md:text-5xl">
            {t.process.title}
          </h2>
        </div>

        <div className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Vija lidhëse (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-blue/40 via-pink/40 to-transparent md:block" />

          {t.process.steps.map((step) => (
            <div key={step.num} data-step className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-raise font-serif text-lg text-gradient-brand">
                {step.num}
              </div>
              <h3 className="mt-6 text-xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
