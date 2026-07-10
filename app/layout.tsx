import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { site } from "@/lib/site";
import Providers from "./providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: dictionaries.sq.meta.title,
  description: dictionaries.sq.meta.description,
  keywords: [
    "web design Tiranë",
    "faqe interneti Shqipëri",
    "dyqan online",
    "web studio Tirana",
    "BlueGrid Studio",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "sq_AL",
    alternateLocale: "en_US",
    siteName: site.name,
    title: dictionaries.sq.meta.title,
    description: dictionaries.sq.meta.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: dictionaries.sq.meta.title,
    description: dictionaries.sq.meta.description,
  },
  alternates: {
    languages: {
      sq: "/",
      en: "/?lang=en",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq" className={`${inter.variable} ${playfair.variable}`}>
      <body className="grain">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
