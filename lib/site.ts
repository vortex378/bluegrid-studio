/**
 * Konfigurimi qendror i BlueGrid Studio.
 * Ndrysho VETËM këtu të dhënat e kontaktit — përdoren nga çdo CTA në faqe,
 * që asnjë buton të mos jetë "dead-end".
 */

// Numri real (format ndërkombëtar, pa +, pa hapësira).
const WHATSAPP_NUMBER = "355697807864"; // +355 69 780 7864

const DEFAULT_MESSAGE_SQ =
  "Përshëndetje BlueGrid! Dua të ndërtoj një faqe interneti për biznesin tim.";
const DEFAULT_MESSAGE_EN =
  "Hi BlueGrid! I'd like to build a website for my business.";

export const site = {
  name: "BlueGrid Studio",
  brand: { blue: "Blue", pink: "Grid" }, // "Blue" në blu, "Grid" në rozë
  city: "Tiranë, Shqipëri",
  email: "hello@bluegrid.al", // ⚠️ zëvendëso
  phoneDisplay: "+355 69 780 7864",
  whatsapp: WHATSAPP_NUMBER,
  socials: {
    instagram: "https://instagram.com/bluegrid.studio", // ⚠️ zëvendëso
    behance: "https://behance.net/bluegridstudio", // ⚠️ zëvendëso
    linkedin: "https://linkedin.com/company/bluegrid-studio", // ⚠️ zëvendëso
  },
  url: "https://bluegrid.al",
} as const;

/** Ndërton link WhatsApp click-to-chat me mesazh të parambushur. */
export function whatsappLink(lang: "sq" | "en" = "sq", message?: string) {
  const text = message ?? (lang === "en" ? DEFAULT_MESSAGE_EN : DEFAULT_MESSAGE_SQ);
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject = "Projekt i ri") {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
