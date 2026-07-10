"use client";

import { Check } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import TiltCard from "@/components/ui/TiltCard";

export default function Services() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-card]", y: 56, stagger: 0.12 });

  return (
    <section ref={ref} id="services" className="section-pad">
      <div className="shell">
        <div className="max-w-2xl">
          <span data-card className="eyebrow">
            {t.services.eyebrow}
          </span>
          <h2 data-card className="mt-5 text-3xl md:text-5xl">
            {t.services.title}
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.services.items.map((s) => (
            <div key={s.num} data-card className="h-full">
              <TiltCard className="h-full">
                <div className="brand-border group flex h-full flex-col rounded-2xl bg-bg-raise p-8">
                <span className="font-serif text-5xl text-ink-faint transition-colors group-hover:text-pink">
                  {s.num}
                </span>
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-ink-soft">
                        <Check size={14} className="text-blue" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
