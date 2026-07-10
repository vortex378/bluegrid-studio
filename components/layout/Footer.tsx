"use client";

import { Instagram, Linkedin, Dribbble } from "lucide-react";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { site, mailtoLink } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useLang();

  const links = [
    { label: t.nav.work, target: "#work" },
    { label: t.nav.process, target: "#process" },
    { label: t.nav.pricing, target: "#pricing" },
    { label: t.nav.contact, target: "#contact" },
  ];

  return (
    <footer className="relative border-t border-line bg-bg-soft">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <Logo className="text-2xl" />
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {t.footer.tagline}
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ink-faint">
            {t.footer.builtIn} · {site.city}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {t.footer.nav}
          </h4>
          <ul className="mt-4 space-y-3">
            {links.map((l) => (
              <li key={l.target}>
                <button
                  onClick={() => scrollToSection(l.target, -80)}
                  className="text-sm text-ink-soft transition-colors hover:text-ink"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
            {t.footer.contact}
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={mailtoLink()} className="text-ink-soft transition-colors hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}
                className="text-ink-soft transition-colors hover:text-ink"
              >
                {site.phoneDisplay}
              </a>
            </li>
          </ul>

          <div className="mt-6 flex gap-3">
            <SocialLink href={site.socials.instagram} label="Instagram">
              <Instagram size={16} />
            </SocialLink>
            <SocialLink href={site.socials.behance} label="Behance">
              <Dribbble size={16} />
            </SocialLink>
            <SocialLink href={site.socials.linkedin} label="LinkedIn">
              <Linkedin size={16} />
            </SocialLink>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-faint md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <p>Next.js · GSAP · Lenis</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-ink"
    >
      {children}
    </a>
  );
}
