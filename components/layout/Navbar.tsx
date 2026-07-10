"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { whatsappLink, site } from "@/lib/site";
import Logo from "./Logo";

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bllokim skrolli kur menuja mobile është hapur.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { label: t.nav.work, target: "#work" },
    { label: t.nav.process, target: "#process" },
    { label: t.nav.pricing, target: "#pricing" },
    { label: t.nav.contact, target: "#contact" },
  ];

  const go = (target: string) => {
    setOpen(false);
    scrollToSection(target, -80);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
          scrolled
            ? "border-b border-line bg-bg/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="shell flex h-16 items-center justify-between md:h-20">
          <button onClick={() => go("#hero")} aria-label={site.name}>
            <Logo />
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <button
                key={l.target}
                onClick={() => go(l.target)}
                className="text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              aria-label="Ndrysho gjuhën / Switch language"
              className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-white/25 hover:text-ink"
            >
              <span className={lang === "sq" ? "text-ink" : ""}>SQ</span>
              <span className="mx-1 text-ink-faint">/</span>
              <span className={lang === "en" ? "text-ink" : ""}>EN</span>
            </button>

            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-brand hidden md:inline-flex"
            >
              {t.nav.cta}
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
              aria-label={open ? "Mbyll menunë" : "Hap menunë"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile — fade + slide, jo instant */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-2xl transition-all duration-500 ease-out-expo md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div className="pointer-events-none absolute -right-16 top-24 h-72 w-72 rounded-full glow-pink blur-2xl" />
        <div className="pointer-events-none absolute -left-16 bottom-24 h-72 w-72 rounded-full glow-blue blur-2xl" />
        <ul className="relative flex flex-col gap-2">
          {links.map((l, i) => (
            <li
              key={l.target}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              className={`transition-all duration-500 ease-out-expo ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <button
                onClick={() => go(l.target)}
                className="font-serif text-4xl text-ink"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink(lang)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className={`btn btn-brand relative mt-10 w-full transition-all duration-500 ease-out-expo ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
        >
          {t.nav.cta}
        </a>
      </div>
    </>
  );
}
