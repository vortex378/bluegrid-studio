"use client";

import { useLang } from "@/lib/i18n/LanguageProvider";
import Marquee from "@/components/ui/Marquee";

export default function MarqueeBand() {
  const { t } = useLang();
  return <Marquee items={[...t.marquee]} />;
}
