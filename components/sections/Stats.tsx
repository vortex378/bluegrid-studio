"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import CountUp from "@/components/ui/CountUp";

export default function Stats() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-stat]", y: 40, stagger: 0.12 });

  return (
    <section ref={ref} className="section-pad border-y border-line bg-bg-soft">
      <div className="shell">
        <span className="eyebrow">{t.stats.eyebrow}</span>
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {t.stats.items.map((item) => (
            <div key={item.label} data-stat>
              <div className="font-serif text-5xl tracking-tightest text-ink md:text-6xl">
                <span className="text-gradient-brand">
                  <CountUp
                    value={item.value}
                    suffix={item.suffix}
                    decimals={"decimals" in item ? (item.decimals as number) : 0}
                  />
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
