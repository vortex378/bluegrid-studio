"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import { useReveal } from "@/hooks/useReveal";

export default function Mission() {
  const { t } = useLang();
  const ref = useReveal<HTMLElement>({ y: 40 });

  return (
    <section ref={ref} id="mission" className="section-pad">
      <div className="shell max-w-4xl">
        <span data-reveal className="eyebrow">
          {t.mission.eyebrow}
        </span>
        <p
          data-reveal
          className="mt-8 font-serif text-2xl leading-snug text-ink-soft sm:text-3xl md:text-4xl md:leading-[1.25]"
        >
          {t.mission.body.split(". ").map((sentence, i, arr) => (
            <span key={i}>
              {i === 0 ? (
                <span className="text-ink">{sentence}. </span>
              ) : (
                <>{sentence}{i < arr.length - 1 ? ". " : ""}</>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
