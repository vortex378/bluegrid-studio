"use client";

import { useEffect, useState } from "react";
import { X, ArrowUpRight, Check } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import { ScrollTrigger } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";
import IndustryPreview from "@/components/ui/IndustryPreview";

export default function Models() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-model]", y: 40, stagger: 0.1 });
  const [active, setActive] = useState<number | null>(null);

  const items = t.models.items;
  const activeItem = active !== null ? items[active] : null;

  useEffect(() => {
    const open = active !== null;
    document.body.style.overflow = open ? "hidden" : "";
    // Lartësia/overlay ndryshon → rifresko trigger-at që pozicionet të mos çalojnë.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section ref={ref} id="models" className="section-pad">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span data-model className="eyebrow">
              {t.models.eyebrow}
            </span>
            <h2 data-model className="mt-5 text-3xl md:text-5xl">
              {t.models.title}
            </h2>
          </div>
          <p data-model className="text-sm text-ink-muted">
            {t.models.hint}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((m, i) => (
            <button
              key={m.key}
              data-model
              onClick={() => setActive(i)}
              className="group text-left transition-transform duration-300 ease-out-expo hover:-translate-y-1.5"
            >
              <div className="overflow-hidden rounded-2xl border border-line bg-bg-raise p-4 shadow-none transition-shadow duration-300 group-hover:shadow-[0_30px_80px_-40px_rgba(61,99,255,0.55)]">
                <IndustryPreview industry={m.key} url={`${m.key}.al`} />
                <div className="flex items-center justify-between px-1 pt-5">
                  <div>
                    <h3 className="font-serif text-xl">{m.name}</h3>
                    <p className="mt-1 text-xs text-ink-muted">{m.tagline}</p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-ink-faint transition-colors group-hover:text-pink"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal detajesh */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.name}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            style={{ animation: "modalFade 0.3s ease" }}
            onClick={() => setActive(null)}
          />
          <div
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-bg-soft"
            style={{ animation: "modalPop 0.4s cubic-bezier(0.16,1,0.3,1)" }}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Mbyll"
              className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg/60 text-ink-soft transition-colors hover:text-ink"
            >
              <X size={16} />
            </button>
            <div className="grid gap-0 md:grid-cols-2">
              <div className="bg-bg-raise p-6 md:p-8">
                <IndustryPreview industry={activeItem.key} url={`${activeItem.key}.al`} large />
              </div>
              <div className="p-6 md:p-8">
                <span className="eyebrow">{activeItem.tagline}</span>
                <h3 className="mt-4 font-serif text-3xl">{activeItem.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {activeItem.desc}
                </p>
                <ul className="mt-6 space-y-2">
                  {activeItem.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink-soft">
                      <Check size={14} className="text-pink" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(
                    lang,
                    lang === "en"
                      ? `Hi BlueGrid! I'm interested in a website for my ${activeItem.name}.`
                      : `Përshëndetje BlueGrid! Më intereson një faqe për ${activeItem.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-brand mt-8 w-full"
                >
                  {t.nav.cta}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
