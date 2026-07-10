export type Lang = "sq" | "en";

/**
 * I gjithë teksti i faqes në SQ + EN.
 * Toggle-i i gjuhës ndërron mes `sq` dhe `en` pa ringarkim.
 */
export const dictionaries = {
  sq: {
    meta: {
      title: "BlueGrid Studio — Faqe interneti që sjellin klientë",
      description:
        "Studio freelance web-dizajni në Tiranë. Ndërtojmë faqe të shpejta, moderne, me pagesa online për biznese lokale — restorante, kafe, dyqane, palestra e sallone.",
    },
    nav: {
      work: "Punët",
      process: "Procesi",
      pricing: "Çmimet",
      contact: "Kontakt",
      cta: "Fillo Projektin",
    },
    hero: {
      badge: "LIVE",
      demoLabel: "Demo faqeje",
      fakeUrl: "dyqani-yt.al",
      scrollHint: "Scroll për efektin 3D",
      eyebrow: "Web Studio · Tiranë",
      title: ["Faqe interneti që sjellin", "klientë,", "jo thjesht dizajn i bukur."],
      subtitle:
        "Ndërtojmë faqe të shpejta, moderne dhe me pagesa online për biznese lokale — të gatshme brenda ditësh, jo muajsh.",
      ctaPrimary: "Fillo Projektin",
      ctaSecondary: "Shiko Punët",
    },
    mission: {
      eyebrow: "Filozofia jonë",
      body: "Ne nuk shesim dizajn. Shesim rezultate. Një faqe e bukur që ngarkohet ngadalë dhe nuk shndërron vizitorë në klientë është thjesht art — jo biznes. Ne ndërtojmë të dyja: shpejtësi dhe estetikë që punojnë për ty.",
    },
    marquee: [
      "Faqe të shpejta",
      "Dyqane online",
      "Pagesa online",
      "SEO që sjell klientë",
      "Dizajn premium",
      "Mirëmbajtje mujore",
    ],
    loader: {
      words: ["Dizajn.", "Kod.", "Rezultate."],
    },
    manifesto: {
      eyebrow: "Manifesti",
      body: "Ne ndërtojmë faqe që ngarkohen në çast, duken si vepra arti dhe kthejnë vizitorë në klientë. Çdo piksel ka qëllim. Çdo animacion ka arsye. Kjo është BlueGrid.",
    },
    stats: {
      eyebrow: "Numrat flasin",
      items: [
        { value: 40, suffix: "+", label: "Projekte të dorëzuara" },
        { value: 98, suffix: "%", label: "Klientë të kënaqur" },
        { value: 7, suffix: " ditë", label: "Kohë mesatare dorëzimi" },
        { value: 1.2, suffix: "s", label: "Ngarkim mesatar faqeje", decimals: 1 },
      ],
    },
    services: {
      eyebrow: "Çfarë ofrojmë",
      title: "Tre mënyra si të ndihmojmë",
      items: [
        {
          num: "01",
          title: "Faqe Interneti",
          desc: "Faqe prezantuese që ndërton besim në 10 sekondat e para — e shpejtë, responsive dhe e optimizuar për Google.",
          points: ["Dizajn i personalizuar", "SEO bazë", "Responsive 100%"],
        },
        {
          num: "02",
          title: "Dyqan Online",
          desc: "E-commerce me pagesa online, menaxhim produktesh dhe checkout që nuk humbet klientë në hapin e fundit.",
          points: ["Pagesa online", "Menaxhim produktesh", "Checkout i shpejtë"],
        },
        {
          num: "03",
          title: "Mirëmbajtje Mujore",
          desc: "Ne e mbajmë faqen të përditësuar, të sigurt dhe të shpejtë, që ti të merresh me biznesin, jo me kodin.",
          points: ["Përditësime", "Backup & siguri", "Ndryshime të vazhdueshme"],
        },
      ],
    },
    models: {
      eyebrow: "Modele sipas industrisë",
      title: "Ndërtuar për biznesin tënd",
      hint: "Kliko një model për detaje",
      items: [
        {
          key: "cafe",
          name: "Kafe",
          tagline: "Menu dixhitale & atmosferë",
          desc: "Menu që përditësohet vetë, orare, galeri dhe rezervim tavoline — gjithçka që i duhet një kafeneje moderne.",
          features: ["Menu dixhitale", "Rezervim tavoline", "Galeri & Instagram"],
        },
        {
          key: "restaurant",
          name: "Restorant",
          tagline: "Rezervime & porosi online",
          desc: "Prezantim elegant i pjatave, rezervime online dhe porosi për në shtëpi, të lidhura direkt me WhatsApp.",
          features: ["Rezervime online", "Menu me foto", "Porosi WhatsApp"],
        },
        {
          key: "gym",
          name: "Palestër",
          tagline: "Anëtarësime & orare",
          desc: "Orare klasash, plane anëtarësimi dhe regjistrim online që mbush palestrën edhe kur je i zënë.",
          features: ["Orare klasash", "Plane anëtarësimi", "Regjistrim online"],
        },
        {
          key: "salon",
          name: "Sallon",
          tagline: "Rezervim takimesh 24/7",
          desc: "Klientët rezervojnë takime vetë, ditë e natë, ndërsa ti fokusohesh te puna — pa telefonata të humbura.",
          features: ["Rezervim 24/7", "Galeri punësh", "Njoftime SMS"],
        },
        {
          key: "shop",
          name: "Dyqan Online",
          tagline: "Shites 24 orë",
          desc: "Katalog produktesh, shportë dhe pagesa online — dyqani yt që shet edhe kur ti fle.",
          features: ["Katalog produktesh", "Pagesa online", "Menaxhim porosish"],
        },
      ],
    },
    process: {
      eyebrow: "Si punojmë",
      title: "Nga ideja te lançimi në 4 hapa",
      steps: [
        {
          num: "01",
          title: "Konsultim",
          desc: "Kuptojmë biznesin, klientët dhe qëllimet e tua. Pa zhargon — vetëm pyetjet e duhura.",
        },
        {
          num: "02",
          title: "Dizajn",
          desc: "Krijojmë pamjen dhe strukturën, i miratojmë bashkë para se të shkruajmë një rresht kod.",
        },
        {
          num: "03",
          title: "Zhvillim",
          desc: "E ndërtojmë të shpejtë, responsive dhe të optimizuar, me përmbajtjen tënde reale.",
        },
        {
          num: "04",
          title: "Lançim & Mirëmbajtje",
          desc: "E publikojmë, e monitorojmë dhe e mbajmë të freskët — ti fillon të marrësh klientë.",
        },
      ],
    },
    pricing: {
      eyebrow: "Çmimet",
      title: "Paketa transparente, pa surpriza",
      note: "Çmimet janë orientuese. Çdo projekt merr një ofertë të personalizuar.",
      perProject: "/ projekt",
      recommended: "E rekomanduar",
      plans: [
        {
          name: "Bazë",
          price: "$80",
          tagline: "Për të nisur me profesionalizëm",
          features: [
            "Faqe një-fletëshe (one-page)",
            "Dizajn responsive",
            "Formular kontakti + WhatsApp",
            "SEO bazë",
            "Dorëzim brenda 7 ditësh",
          ],
          cta: "Zgjidh Bazë",
        },
        {
          name: "Standard",
          price: "$150–200",
          tagline: "Zgjedhja e shumicës së bizneseve",
          features: [
            "Deri në 5 faqe",
            "Dizajn i personalizuar premium",
            "Animacione & scroll effects",
            "SEO i avancuar + Google Maps",
            "Integrim social & analytics",
            "Dorëzim brenda 10 ditësh",
          ],
          cta: "Zgjidh Standard",
        },
        {
          name: "Premium",
          price: "$300–400",
          tagline: "Dyqan online me pagesa",
          features: [
            "Dyqan online / e-commerce",
            "Pagesa online & checkout",
            "Menaxhim produktesh",
            "Panel administrimi",
            "1 muaj mirëmbajtje falas",
            "Prioritet në mbështetje",
          ],
          cta: "Zgjidh Premium",
        },
      ],
    },
    work: {
      eyebrow: "Punët tona",
      title: "Projekte që flasin vetë",
      subtitle: "Disa nga faqet që kemi ndërtuar për biznese si i yti.",
      drag: "Tërhiq ose scroll",
      view: "Shiko",
      projects: [
        {
          name: "Spark District",
          industry: "shop",
          url: "spark-district.al",
          result: "Dyqan bizhuterish · +180% shitje online",
          tags: ["E-commerce", "Pagesa online"],
          video: true,
        },
        {
          name: "TëBio Market",
          industry: "shop",
          url: "tebio.al",
          result: "Market bio · ngarkim 1.1s",
          tags: ["Dyqan online", "SEO"],
          video: false,
        },
        {
          name: "Aroma Café",
          industry: "cafe",
          url: "aroma-cafe.al",
          result: "Kafe në Bllok · menu dixhitale",
          tags: ["Menu", "Rezervime"],
          video: false,
        },
        {
          name: "Forca Gym",
          industry: "gym",
          url: "forcagym.al",
          result: "Palestër · +240 anëtarë online",
          tags: ["Anëtarësime", "Orare"],
          video: false,
        },
        {
          name: "Bella Salon",
          industry: "salon",
          url: "bellasalon.al",
          result: "Sallon · rezervime 24/7",
          tags: ["Booking", "Galeri"],
          video: false,
        },
        {
          name: "Trattoria Roma",
          industry: "restaurant",
          url: "trattoriaroma.al",
          result: "Restorant · porosi online",
          tags: ["Rezervime", "Menu"],
          video: false,
        },
      ],
    },
    testimonials: {
      eyebrow: "Çfarë thonë klientët",
      title: "Besim i fituar, projekt pas projekti",
      items: [
        {
          quote:
            "Brenda dy javësh kishim një faqe që dukej më mirë se konkurrentët tanë ndërkombëtarë. Porositë online filluan menjëherë.",
          author: "Arben K.",
          role: "Pronar · Dyqan Online",
        },
        {
          quote:
            "Të shpejtë, profesionistë dhe me sy për detajin. Faqja jonë ngarkohet në çast dhe klientët e vërejnë.",
          author: "Elsa M.",
          role: "Menaxhere · Restorant",
        },
        {
          quote:
            "Nuk e dija që një faqe mund të sillte kaq shumë klientë. BlueGrid e ktheu biznesin tim online realisht.",
          author: "Gentian P.",
          role: "Themelues · Palestër",
        },
      ],
    },
    faq: {
      eyebrow: "Pyetje të shpeshta",
      title: "Gjithçka që të duhet të dish",
      items: [
        {
          q: "Sa kohë merr të ndërtohet një faqe?",
          a: "Zakonisht 7–14 ditë, sipas kompleksitetit. Dyqanet online marrin pak më shumë.",
        },
        {
          q: "A mund të bëj vetë ndryshime më vonë?",
          a: "Po. Ndërtojmë një panel të thjeshtë ose ofrojmë mirëmbajtje mujore ku i bëjmë ne ndryshimet.",
        },
        {
          q: "A përfshihen pagesat online?",
          a: "Po, në paketën Premium integrojmë pagesa online dhe checkout të plotë.",
        },
        {
          q: "A do dalë faqja në Google?",
          a: "Çdo faqe vjen me SEO bazë; në paketat më të larta shtojmë SEO të avancuar dhe Google Maps.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Hapi tjetër",
      title: "Gati për faqen tënde?",
      subtitle:
        "Na shkruaj në WhatsApp dhe merr një ofertë falas brenda 24 orëve. Pa detyrime, pa presion.",
      whatsapp: "Shkruaj në WhatsApp",
      email: "Na dërgo email",
    },
    footer: {
      tagline: "Faqe interneti që sjellin klientë, jo thjesht dizajn i bukur.",
      nav: "Navigim",
      contact: "Kontakt",
      social: "Rrjete sociale",
      rights: "Të gjitha të drejtat e rezervuara.",
      builtIn: "Ndërtuar në Tiranë",
    },
  },

  en: {
    meta: {
      title: "BlueGrid Studio — Websites that bring customers",
      description:
        "Freelance web design studio in Tirana. We build fast, modern websites with online payments for local businesses — restaurants, cafés, shops, gyms and salons.",
    },
    nav: {
      work: "Work",
      process: "Process",
      pricing: "Pricing",
      contact: "Contact",
      cta: "Start Project",
    },
    hero: {
      badge: "LIVE",
      demoLabel: "Website demo",
      fakeUrl: "your-shop.al",
      scrollHint: "Scroll for the 3D effect",
      eyebrow: "Web Studio · Tirana",
      title: ["Websites that bring", "customers,", "not just pretty design."],
      subtitle:
        "We build fast, modern websites with online payments for local businesses — ready in days, not months.",
      ctaPrimary: "Start Project",
      ctaSecondary: "See the Work",
    },
    mission: {
      eyebrow: "Our philosophy",
      body: "We don't sell design. We sell results. A beautiful site that loads slowly and doesn't turn visitors into customers is just art — not business. We build both: speed and aesthetics that actually work for you.",
    },
    marquee: [
      "Fast websites",
      "Online stores",
      "Online payments",
      "SEO that converts",
      "Premium design",
      "Monthly maintenance",
    ],
    loader: {
      words: ["Design.", "Code.", "Results."],
    },
    manifesto: {
      eyebrow: "Manifesto",
      body: "We build websites that load instantly, look like works of art and turn visitors into customers. Every pixel has a purpose. Every animation has a reason. This is BlueGrid.",
    },
    stats: {
      eyebrow: "The numbers speak",
      items: [
        { value: 40, suffix: "+", label: "Projects delivered" },
        { value: 98, suffix: "%", label: "Happy clients" },
        { value: 7, suffix: " days", label: "Average delivery time" },
        { value: 1.2, suffix: "s", label: "Average load time", decimals: 1 },
      ],
    },
    services: {
      eyebrow: "What we offer",
      title: "Three ways we help",
      items: [
        {
          num: "01",
          title: "Websites",
          desc: "A presence that builds trust in the first 10 seconds — fast, responsive and optimized for Google.",
          points: ["Custom design", "Basic SEO", "100% responsive"],
        },
        {
          num: "02",
          title: "Online Store",
          desc: "E-commerce with online payments, product management and a checkout that doesn't lose customers at the last step.",
          points: ["Online payments", "Product management", "Fast checkout"],
        },
        {
          num: "03",
          title: "Monthly Maintenance",
          desc: "We keep your site updated, secure and fast, so you focus on business, not code.",
          points: ["Updates", "Backup & security", "Ongoing changes"],
        },
      ],
    },
    models: {
      eyebrow: "Models by industry",
      title: "Built for your business",
      hint: "Click a model for details",
      items: [
        {
          key: "cafe",
          name: "Café",
          tagline: "Digital menu & atmosphere",
          desc: "A self-updating menu, hours, gallery and table booking — everything a modern café needs.",
          features: ["Digital menu", "Table booking", "Gallery & Instagram"],
        },
        {
          key: "restaurant",
          name: "Restaurant",
          tagline: "Reservations & online orders",
          desc: "Elegant dish presentation, online reservations and takeaway orders wired straight to WhatsApp.",
          features: ["Online reservations", "Menu with photos", "WhatsApp orders"],
        },
        {
          key: "gym",
          name: "Gym",
          tagline: "Memberships & schedules",
          desc: "Class schedules, membership plans and online sign-up that fills the gym even when you're busy.",
          features: ["Class schedules", "Membership plans", "Online sign-up"],
        },
        {
          key: "salon",
          name: "Salon",
          tagline: "24/7 appointment booking",
          desc: "Clients book their own appointments, day or night, while you focus on the work — no missed calls.",
          features: ["24/7 booking", "Work gallery", "SMS reminders"],
        },
        {
          key: "shop",
          name: "Online Shop",
          tagline: "Sells around the clock",
          desc: "Product catalog, cart and online payments — your shop that sells even while you sleep.",
          features: ["Product catalog", "Online payments", "Order management"],
        },
      ],
    },
    process: {
      eyebrow: "How we work",
      title: "From idea to launch in 4 steps",
      steps: [
        {
          num: "01",
          title: "Consultation",
          desc: "We understand your business, your customers and your goals. No jargon — just the right questions.",
        },
        {
          num: "02",
          title: "Design",
          desc: "We craft the look and structure, and approve it together before writing a single line of code.",
        },
        {
          num: "03",
          title: "Development",
          desc: "We build it fast, responsive and optimized, with your real content.",
        },
        {
          num: "04",
          title: "Launch & Maintenance",
          desc: "We publish it, monitor it and keep it fresh — you start getting customers.",
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Transparent packages, no surprises",
      note: "Prices are indicative. Every project gets a custom quote.",
      perProject: "/ project",
      recommended: "Recommended",
      plans: [
        {
          name: "Basic",
          price: "$80",
          tagline: "Start with a professional look",
          features: [
            "One-page website",
            "Responsive design",
            "Contact form + WhatsApp",
            "Basic SEO",
            "Delivered within 7 days",
          ],
          cta: "Choose Basic",
        },
        {
          name: "Standard",
          price: "$150–200",
          tagline: "The choice of most businesses",
          features: [
            "Up to 5 pages",
            "Premium custom design",
            "Animations & scroll effects",
            "Advanced SEO + Google Maps",
            "Social & analytics integration",
            "Delivered within 10 days",
          ],
          cta: "Choose Standard",
        },
        {
          name: "Premium",
          price: "$300–400",
          tagline: "Online store with payments",
          features: [
            "Online store / e-commerce",
            "Online payments & checkout",
            "Product management",
            "Admin dashboard",
            "1 month free maintenance",
            "Priority support",
          ],
          cta: "Choose Premium",
        },
      ],
    },
    work: {
      eyebrow: "Our work",
      title: "Projects that speak for themselves",
      subtitle: "A few of the sites we've built for businesses like yours.",
      drag: "Drag or scroll",
      view: "View",
      projects: [
        {
          name: "Spark District",
          industry: "shop",
          url: "spark-district.al",
          result: "Jewelry store · +180% online sales",
          tags: ["E-commerce", "Online payments"],
          video: true,
        },
        {
          name: "TëBio Market",
          industry: "shop",
          url: "tebio.al",
          result: "Organic market · 1.1s load",
          tags: ["Online store", "SEO"],
          video: false,
        },
        {
          name: "Aroma Café",
          industry: "cafe",
          url: "aroma-cafe.al",
          result: "City café · digital menu",
          tags: ["Menu", "Reservations"],
          video: false,
        },
        {
          name: "Forca Gym",
          industry: "gym",
          url: "forcagym.al",
          result: "Gym · +240 online members",
          tags: ["Memberships", "Schedules"],
          video: false,
        },
        {
          name: "Bella Salon",
          industry: "salon",
          url: "bellasalon.al",
          result: "Salon · 24/7 booking",
          tags: ["Booking", "Gallery"],
          video: false,
        },
        {
          name: "Trattoria Roma",
          industry: "restaurant",
          url: "trattoriaroma.al",
          result: "Restaurant · online orders",
          tags: ["Reservations", "Menu"],
          video: false,
        },
      ],
    },
    testimonials: {
      eyebrow: "What clients say",
      title: "Trust earned, project after project",
      items: [
        {
          quote:
            "Within two weeks we had a site that looked better than our international competitors. Online orders started immediately.",
          author: "Arben K.",
          role: "Owner · Online Store",
        },
        {
          quote:
            "Fast, professional and with an eye for detail. Our site loads instantly and customers notice.",
          author: "Elsa M.",
          role: "Manager · Restaurant",
        },
        {
          quote:
            "I didn't know a website could bring so many customers. BlueGrid truly moved my business online.",
          author: "Gentian P.",
          role: "Founder · Gym",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked",
      title: "Everything you need to know",
      items: [
        {
          q: "How long does a website take?",
          a: "Usually 7–14 days, depending on complexity. Online stores take a little longer.",
        },
        {
          q: "Can I make changes myself later?",
          a: "Yes. We build a simple dashboard or offer monthly maintenance where we handle changes for you.",
        },
        {
          q: "Are online payments included?",
          a: "Yes, the Premium package includes online payments and a full checkout.",
        },
        {
          q: "Will my site show up on Google?",
          a: "Every site comes with basic SEO; higher packages add advanced SEO and Google Maps.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Next step",
      title: "Ready for your website?",
      subtitle:
        "Message us on WhatsApp and get a free quote within 24 hours. No commitment, no pressure.",
      whatsapp: "Message on WhatsApp",
      email: "Send us an email",
    },
    footer: {
      tagline: "Websites that bring customers, not just pretty design.",
      nav: "Navigation",
      contact: "Contact",
      social: "Social",
      rights: "All rights reserved.",
      builtIn: "Built in Tirana",
    },
  },
} as const;

// Union i të dyja gjuhëve, që `dictionaries[lang]` të jetë i caktueshëm te `t`.
export type Dictionary = (typeof dictionaries)[Lang];
