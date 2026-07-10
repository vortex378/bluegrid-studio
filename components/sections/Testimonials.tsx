"use client";

import { Quote } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";

export default function Testimonials() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-tst]", y: 44, stagger: 0.12 });

  return (
    <section ref={ref} id="testimonials" className="section-pad">
      <div className="shell">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <div key={i} data-tst className="h-full">
              <TiltCard max={6} className="h-full">
                <div className="brand-border flex h-full flex-col rounded-2xl bg-bg-raise p-8">
                  <Quote size={28} className="fill-pink/20 text-pink" />
                  <p className="mt-6 flex-1 text-lg leading-relaxed text-ink">
                    “{item.quote}”
                  </p>
                  <div className="mt-8 border-t border-line pt-6">
                    <p className="font-serif text-lg">{item.author}</p>
                    <p className="text-sm text-ink-muted">{item.role}</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
