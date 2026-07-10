"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import { ScrollTrigger } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Faq() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-faq]", y: 28, stagger: 0.08 });
  const [open, setOpen] = useState<number | null>(0);

  // Lartësia ndryshon kur hapet një panel → rifresko trigger-at.
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 480);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <section ref={ref} id="faq" className="section-pad border-t border-line">
      <div className="shell max-w-3xl">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
        <div className="mt-12 border-y border-line">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} data-faq className="border-b border-line last:border-b-0">
                <button
                  data-cursor
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-serif text-lg md:text-xl">{item.q}</span>
                  <Plus
                    size={20}
                    className={`shrink-0 text-pink transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div className={`faq-panel ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="pb-6 leading-relaxed text-ink-soft">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
