"use client";

import { MessageCircle, Mail } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";
import { whatsappLink, mailtoLink, site } from "@/lib/site";

export default function FinalCta() {
  const { t, lang } = useLang();
  const ref = useReveal<HTMLElement>({ selector: "[data-cta]", y: 40, stagger: 0.1 });

  return (
    <section ref={ref} id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full glow-blue blur-[90px] opacity-60" />
      <div className="pointer-events-none absolute bottom-0 right-[10%] -z-10 h-[360px] w-[360px] rounded-full glow-pink blur-[80px] opacity-50" />

      <div className="shell flex flex-col items-center text-center">
        <span data-cta className="eyebrow">
          {t.finalCta.eyebrow}
        </span>
        <h2 data-cta className="mt-6 max-w-3xl text-4xl italic sm:text-5xl md:text-6xl">
          {t.finalCta.title}
        </h2>
        <p data-cta className="mt-6 max-w-xl text-base text-ink-soft md:text-lg">
          {t.finalCta.subtitle}
        </p>

        <div data-cta className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <a
            href={whatsappLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-brand group w-full sm:w-auto"
          >
            <MessageCircle size={16} />
            {t.finalCta.whatsapp}
          </a>
          <a href={mailtoLink()} className="btn btn-ghost w-full sm:w-auto">
            <Mail size={16} />
            {t.finalCta.email}
          </a>
        </div>

        <p data-cta className="mt-8 text-sm text-ink-muted">
          {site.email} · {site.phoneDisplay}
        </p>
      </div>
    </section>
  );
}
