"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import { whatsappLink, site } from "@/lib/site";

/**
 * Buton WhatsApp që noton (fixed, poshtë-djathtas) — pulse i vazhdueshëm dhe
 * zgjerohet në hover për të treguar numrin real. Kliko → çel bisedën.
 */
export default function WhatsAppFab() {
  const { t, lang } = useLang();

  return (
    <a
      href={whatsappLink(lang)}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      aria-label={`WhatsApp ${site.phoneDisplay}`}
      className="wa-fab group fixed bottom-5 right-5 z-30 flex items-center md:bottom-7 md:right-7"
    >
      {/* Etiketa që rrëshqet nga pas butonit në hover */}
      <span className="pointer-events-none -mr-8 flex max-w-0 items-center overflow-hidden rounded-full border border-line bg-bg-raise/95 py-2 pl-4 pr-11 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-500 ease-out-expo group-hover:mr-3 group-hover:max-w-xs group-hover:opacity-100">
        <span className="whitespace-nowrap">
          <span className="block text-sm font-medium leading-tight text-ink">
            {t.finalCta.whatsapp}
          </span>
          <span className="block text-xs leading-tight text-ink-muted">
            {site.phoneDisplay}
          </span>
        </span>
      </span>

      {/* Butoni rrethor */}
      <span
        className="wa-fab-icon relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_12px_34px_-8px_rgba(37,211,102,0.75)] transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundImage: "linear-gradient(145deg, #25D366, #128C7E)" }}
      >
        <span className="wa-ping absolute inset-0 rounded-full border-2 border-[#25D366]" />
        <svg viewBox="0 0 24 24" fill="currentColor" className="relative h-7 w-7" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.695.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a12.062 12.062 0 005.71 1.447h.006c6.585 0 11.946-5.335 11.949-11.893a11.821 11.821 0 00-3.487-8.413z" />
        </svg>
      </span>
    </a>
  );
}
