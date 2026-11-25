# BlueGrid Studio

Website for BlueGrid Studio, a freelance web design studio in Tirana. Bilingual (Albanian / English), with pricing packages and WhatsApp contact.

**Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lenis · GSAP / ScrollTrigger

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm run start   # production build
```

## Where to change content

| What | File |
| --- | --- |
| Contact details, WhatsApp, email, social links | `lib/site.ts` |
| Albanian and English copy | `lib/i18n/dictionaries.ts` |
| Pricing and packages | `lib/i18n/dictionaries.ts` (`pricing`) |
| Colors and dark theme | `tailwind.config.ts`, `app/globals.css` |

## Scroll architecture

- Global smooth scrolling with **Lenis** (`components/providers/SmoothScroll.tsx`), synced to **GSAP ScrollTrigger** through `gsap.ticker` and `lenis.on('scroll', ScrollTrigger.update)`.
- `ScrollTrigger.refresh()` runs after fonts and images load and when a modal opens or closes, so trigger positions stay accurate.
- Respects `prefers-reduced-motion`: parallax, tilt and 3D effects are removed and only simple fades remain.
