"use client";

import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Spotlight from "@/components/ui/Spotlight";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Loader from "@/components/ui/Loader";
import WhatsAppFab from "@/components/ui/WhatsAppFab";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <SmoothScroll>
        <Loader />
        <Cursor />
        <ScrollProgress />
        <Spotlight />
        {children}
        <WhatsAppFab />
      </SmoothScroll>
    </LanguageProvider>
  );
}
