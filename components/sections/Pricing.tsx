"use client";

import { Check, Star } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import { whatsappLink } from "@/lib/site";

export default function Pricing() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-plan]", y: 48, stagger: 0.12 });

  return (
    <section ref={ref} id="pricing" className="section-pad">
      <div className="shell">
        <div className="max-w-2xl">
          <span data-plan className="eyebrow">
            {t.pricing.eyebrow}
          </span>
          <h2 data-plan className="mt-5 text-3xl md:text-5xl">
            {t.pricing.title}
          </h2>
          <p data-plan className="mt-4 text-sm text-ink-muted">
            {t.pricing.note}
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {t.pricing.plans.map((plan, i) => {
            const featured = i === 1;
            return (
              <div
                key={plan.name}
                data-plan
                className={`relative flex flex-col rounded-2xl p-8 ${
                  featured
                    ? "brand-border bg-bg-raise shadow-[0_40px_100px_-40px_rgba(255,61,139,0.5)] lg:-mt-4 lg:mb-4"
                    : "border border-line bg-bg-soft"
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue to-pink px-4 py-1 text-xs font-medium text-white">
                    <Star size={12} className="fill-white" />
                    {t.pricing.recommended}
                  </span>
                )}
                <h3 className="text-xl">{plan.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{plan.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-serif text-4xl text-ink">{plan.price}</span>
                  <span className="text-sm text-ink-muted">{t.pricing.perProject}</span>
                </div>
                <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check size={15} className={featured ? "mt-0.5 text-pink" : "mt-0.5 text-blue"} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(
                    lang,
                    lang === "en"
                      ? `Hi BlueGrid! I'm interested in the ${plan.name} package.`
                      : `Përshëndetje BlueGrid! Më intereson paketa ${plan.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn mt-8 w-full ${featured ? "btn-brand" : "btn-ghost"}`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
