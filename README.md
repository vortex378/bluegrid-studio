# BlueGrid Studio

Faqja zyrtare e BlueGrid Studio — studio freelance web-dizajni në Tiranë.
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lenis · GSAP/ScrollTrigger.

## Zhvillim

```bash
npm install
npm run dev
```

Hap http://localhost:3000

## Ndërtim për prodhim

```bash
npm run build
npm run start
```

## Ku i ndryshon të dhënat

- **Kontakte / WhatsApp / email / social:** `lib/site.ts`
- **Tekste SQ/EN:** `lib/i18n/dictionaries.ts`
- **Çmime & paketa:** `lib/i18n/dictionaries.ts` (`pricing`)
- **Ngjyra / dark theme:** `tailwind.config.ts` + `app/globals.css`

## Arkitektura e scroll-it

- Smooth scroll global me **Lenis** (`components/providers/SmoothScroll.tsx`),
  i sinkronizuar me **GSAP ScrollTrigger** përmes `gsap.ticker` +
  `lenis.on('scroll', ScrollTrigger.update)` (metoda zyrtare aktuale).
- `ScrollTrigger.refresh()` thirret pas ngarkimit të fonteve/imazheve dhe kur
  hapet/mbyllet modal-i, që pozicionet e trigger-ave të mos "çalojnë".
- Respekton `prefers-reduced-motion`: heq parallax/tilt/3D, mban fade të thjeshtë.
