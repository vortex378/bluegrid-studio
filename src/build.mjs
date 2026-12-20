// ALTUS concept v4 — static page generator. Usage: node build.mjs <outDir>
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.argv[2] || 'out';
mkdirSync(OUT, { recursive: true });
const BOOK = '/book-consultation';
const CAL = 'https://api.leadconnectorhq.com/widget/booking/MvrT1pyTzhBhJmzVFoCS';
const legalHtml = (name, lang) => readFileSync(new URL(`./legal/${name}.${lang}.html`, import.meta.url), 'utf8');
const VER = process.env.VER || Date.now().toString(36);
const dots = (s) => s.replace(/ · /g, ', ');
// where the site will live (canonical URLs, schema, sitemap) and where this build is served (share images)
const SITE = (process.env.SITE || 'https://altus.al').replace(/\/+$/, '');
const ORIGIN = (process.env.ORIGIN || SITE).replace(/\/+$/, '');
const INDEX = process.env.INDEX === '1';
const LIVE = process.env.LIVE === '1';
const txt = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const attr = (s) => txt(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const pathOf = (file) => (file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''));
const enOf = (p) => (p === '/' ? '/en' : '/en' + p);
const BUILT = [];
const ensureDir = (file) => { const i = file.lastIndexOf('/'); if (i > 0) mkdirSync(join(OUT, file.slice(0, i)), { recursive: true }); };

/* ---------------- data (all content from altus.al) ---------------- */
const LOGOS = [
  { n: 'Jeclaire', u: 'https://jeclaire.com/', img: 'o-jeclaire.png', w: 1242, h: 362, dh: 40, cat: 'Kujdes për lëkurën' },
  { n: 'Ledismile', u: 'https://ledismile.com/', img: 'o-ledismile.png', w: 170, h: 122, dh: 64, cat: 'Klinikë dentare' },
  { n: 'Lavender Day Hospital', u: 'https://lavender.hospital/', img: 'lavender.png', w: 533, h: 182, dh: 46, cat: 'Kirurgji plastike &amp; estetikë' },
  { n: 'Te Stela Resort', u: 'https://testela.al/', img: 'testela.png', w: 164, h: 69, dh: 50, cat: 'Hotel &amp; resort' },
  { n: 'Flumen Park', u: 'https://flumen.al/', img: 'flumen.png', w: 257, h: 71, dh: 36, cat: 'Park, restorant &amp; evente' },
  { n: 'Hidrosanitare Llaha', u: 'https://hidrosanitarellaha.al/', img: 'o-llaha.png', w: 400, h: 122, dh: 42, cat: 'Showroom hidrosanitare' },
  { n: 'Crystal Clean', u: 'https://crystalclean.com.al/', img: 'crystal.png', w: 236, h: 220, dh: 62, cat: 'Larje tapetash' },
  { n: 'Piceri Selvia', u: 'https://pizzaselvia.com/', wm: 's', bg: '#f8f3e9', cat: 'Piceri' },
  { n: 'Plaza Dental', u: 'https://plazadental.al/', img: 'plaza.png', w: 708, h: 220, dh: 44, cat: 'Klinikë dentare' },
  { n: 'Lov Taxi', u: 'https://lovtaxi.al/', img: 'lovtaxi.png', w: 437, h: 220, dh: 52, cat: 'Taksi' },
  { n: 'Euro Taxi', u: 'https://eurotaxi.al/', img: 'eurotaxi.png', w: 118, h: 51, dh: 46, cat: 'Taksi' },
  { n: 'EVTECH', u: 'https://evtech.group/', img: 'o-evtech.png', crop: [500, 500, 26, 99, 439, 238], dh: 52, cat: 'Makina elektrike &amp; energji diellore' },
  { n: 'Bujtina Portokallja', u: 'https://bujtinaportokallja.al/', wm: 'p', bg: '#0b3428', dk: 1, cat: 'Bujtinë &amp; restorant' },
  { n: 'Mappa Fur', u: 'https://mappafur.com/', img: 'mappa.png', w: 281, h: 220, dh: 60, cat: 'Veshje luksi' },
  { n: 'FIN-AL Consulting', u: 'https://fin-al.al/', wm: 'f', bg: '#111e2c', dk: 1, cat: 'Kontabilitet &amp; konsulencë' },
  { n: 'Tirana News', u: 'https://tirananews.al/', img: 'tirananews.png', w: 236, h: 76, dh: 36, bg: '#111111', dk: 1, cat: 'Media lajmesh' },
];
const PORT_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15.5" fill="#f66e21"/><g stroke="#fff5ea" stroke-width="1.5" stroke-linecap="round"><path d="M16 16V3.7M16 16l9.6-7.7M16 16l12 2.7M16 16l5.3 11.1M16 16l-5.3 11.1M16 16L4 18.7M16 16L6.4 8.3"/></g><circle cx="16" cy="16" r="13" fill="none" stroke="#fff5ea" stroke-width="1.3"/><circle cx="16" cy="16" r="2.2" fill="#fff5ea"/></svg>';
const FIN_SVG = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M2 29h7v13H2zM16 17h7v25h-7zM30 2h7v40h-7z" fill="#c19e7a"/></svg>';
function logoIn(l) {
  if (l.wm === 's') return '<span class="wm wm-s">PICERI SELVIA</span>';
  if (l.wm === 'p') return `<span class="wm wm-p">${PORT_SVG}Portokallja</span>`;
  if (l.wm === 'f') return `<span class="wm wm-f">${FIN_SVG}<span>FIN-AL<small>CONSULTING</small></span></span>`;
  if (l.crop) { const [W, H, x, y, w, h] = l.crop; return `<span class="lgc" role="img" aria-label="${l.n}" style="--h:${l.dh}px;aspect-ratio:${w}/${h};background-image:url(/assets/logos/${l.img});background-size:${(W / w * 100).toFixed(1)}% auto;background-position:${(x / (W - w) * 100).toFixed(1)}% ${(y / (H - h) * 100).toFixed(1)}%"></span>`; }
  return `<img src="/assets/logos/${l.img}" alt="${l.n}" width="${l.w}" height="${l.h}" style="--h:${l.dh}px" loading="lazy">`;
}

const WORKS = [
  ['jeclaire', 'Jeclaire', 'Kujdes premium për lëkurën · E-commerce', 'jeclaire.com', 'https://jeclaire.com/'],
  ['ledismile', 'Ledismile', 'Klinikë dentare · Tiranë', 'ledismile.com', 'https://ledismile.com/'],
  ['lavender', 'Lavender Day Hospital', 'Kirurgji plastike &amp; estetikë · Tiranë', 'lavender.hospital', 'https://lavender.hospital/'],
  ['mappa', 'Mappa Fur', 'Veshje luksi · Dyqan online', 'mappafur.com', 'https://mappafur.com/'],
  ['bujtina', 'Bujtina Portokallja', 'Bujtinë &amp; restorant · Levan, Fier', 'bujtinaportokallja.al', 'https://bujtinaportokallja.al/'],
  ['flumen', 'Flumen Park', 'Park, restorant &amp; evente · Tiranë', 'flumen.al', 'https://flumen.al/'],
  ['selvia', 'Piceri Selvia', 'Piceri · Tiranë', 'pizzaselvia.com', 'https://pizzaselvia.com/'],
  ['final', 'FIN-AL Consulting', 'Kontabilitet &amp; konsulencë · Tiranë', 'fin-al.al', 'https://fin-al.al/'],
  ['plaza', 'Plaza Dental', 'Klinikë dentare · Tiranë', 'plazadental.al', 'https://plazadental.al/'],
  ['evtech', 'EVTECH', 'Makina elektrike &amp; energji diellore', 'evtech.group', 'https://evtech.group/'],
  ['testela', 'Te Stela Resort', 'Hotel &amp; resort · Tiranë', 'testela.al', 'https://testela.al/'],
  ['llaha', 'Hidrosanitare Llaha', 'Showroom hidrosanitare · Elbasan', 'hidrosanitarellaha.al', 'https://hidrosanitarellaha.al/'],
  ['lovtaxi', 'Lov Taxi', 'Taksi · Tiranë', 'lovtaxi.al', 'https://lovtaxi.al/'],
  ['crystal', 'Crystal Clean', 'Larje tapetash', 'crystalclean.com.al', 'https://crystalclean.com.al/'],
  ['eurotaxi', 'Euro Taxi', 'Taksi', 'eurotaxi.al', 'https://eurotaxi.al/'],
  ['tirananews', 'Tirana News', 'Media lajmesh · Tiranë', 'tirananews.al', 'https://tirananews.al/'],
].map(([img, n, d, dom, u]) => ({ img, n, d: dots(d), dom, u }));
const W = Object.fromEntries(WORKS.map((w) => [w.img, w]));

const SERVICES = {
  digital: { t: 'Digital Marketing', lead: 'Bëjeni biznesin tuaj më të njohur dhe ktheni interesin në kërkesa nga klientët.',
    ben: ['Gjeneroni leads të kualifikuar', 'Ndërtoni dukshmëri të qëndrueshme të brand-it', 'Lidhni fushatat me rezultate të matshme biznesi'],
    it: ['Strategji dixhitale', 'Menaxhim social media', 'Content Production', 'Performance Marketing', 'Meta Ads', 'Google Ads', 'Email marketing', 'CRM &amp; Analytics'] },
  web: { t: 'Web &amp; E-commerce', lead: 'Faqe web dhe dyqane online të shpejta, të qarta dhe të lehta për t’u përdorur.',
    ben: ['Përmirësoni eksperiencën e përdoruesit', 'Krijoni rrugë më efektive drejt konvertimit', 'Ndërtoni një platformë të qëndrueshme për rritje'],
    it: ['Dizajn website-i', 'Zhvillim WordPress', 'Zhvillim Elementor', 'Website korporativ', 'Landing pages', 'WooCommerce', 'Ridizajnim website-i', 'Mirëmbajtje &amp; Optimizim'] },
  seo: { t: 'SEO &amp; rritje organike', lead: 'Ndihmojini klientët t’ju gjejnë në Google kur kërkojnë shërbimet tuaja.',
    ben: ['Rritni dukshmërinë relevante në Google', 'Eliminoni barrierat teknike të kërkimit', 'Kthejeni trafikun organik në mundësi biznesi'],
    it: ['Audit SEO', 'Technical SEO', 'Local SEO', 'Google Business Profile', 'On-page SEO', 'SEO për Përmbajtje', 'E-commerce SEO', 'Monitorim SEO'] },
  it: { t: 'Zgjidhje IT', lead: 'Teknologji që e bën më të thjeshtë punën e përditshme.',
    ben: ['Reduktoni pengesat teknologjike', 'Përmirësoni besueshmërinë dhe mbështetjen IT', 'Krijoni infrastrukturë që mund të zgjerohet'],
    it: ['Konsulencë IT', 'Infrastrukturë IT', 'Zgjidhje cloud', 'Teknologji web &amp; Integrime', 'Menaxhim serverësh', 'Microsoft 365', 'Google Workspace', 'Mbështetje IT e Vazhdueshme', 'Backup &amp; Recovery'] },
  cyber: { t: 'Cybersecurity', lead: 'Identifikoni dobësitë dhe përmirësoni sigurinë e sistemeve dhe të dhënave tuaja.',
    ben: ['Identifikoni dobësitë me ndikim real', 'Mbroni asetet kritike dixhitale', 'Rrisni qëndrueshmërinë pa pretendime të pambështetura për compliance'],
    it: ['Cybersecurity Audit', 'Vulnerability Assessment', 'Penetration Testing', 'Website Security', 'Network Security', 'Endpoint Security', 'Security Monitoring', 'Security Awareness'] },
  ai: { t: 'AI &amp; Automation', lead: 'Automatizoni punët e përsëritura dhe përmirësoni komunikimin me klientët.',
    ben: ['Reduktoni punën manuale të përsëritur', 'Përgjigjuni dhe kualifikoni më shpejt', 'Lidhni AI me proceset reale të biznesit'],
    it: ['Konsulencë AI', 'AI për Biznesin', 'AI Chatbots', 'Asistentë për Shërbimin ndaj Klientit', 'Bots për kualifikim leads', 'CRM &amp; Business Automation', 'Workflow Automation', 'Përpunim dokumentesh'] },
};

const SOC_FEAT = ['Kalendar mujor content-i', 'Copywriting &amp; dizajn grafik', 'Editim video bazë', 'Planifikim &amp; publikim', 'Optimizim hashtag / fjalë kyçe', 'Menaxhim bazë i komunitetit', 'Raport mujor i performancës'];
const PK = {
  s: [
    { f: 'Social Media Management', n: 'Social Start', s: 'Qëndroni profesionalisht të dukshëm.', p: '35.000', v: '8 postime / reels / carousels + 12 stories', feat: ['≈ 2 publikime kryesore / javë', ...SOC_FEAT], m: 'Minimum 3 muaj',
      ao: ['+4 Përmbajtje Shtesë / muaj — 10.000 ALL', '+10 Stories — 5.000 ALL', 'Platformë Sociale Shtesë — 8.000–10.000 ALL/muaj', 'Sesion Profesional Fotografie — nga 15.000 ALL', 'Sesion Foto + Përmbajtje Short-Form — nga 20.000 ALL', 'Produksion Premium Reel — 10.000–20.000 ALL/video', 'Produksion me Drone — nga 15.000 ALL', 'Menaxhim Paid Media — sipas nevojës', 'Google Business Profile / Local SEO — sipas nevojës'] },
    { hot: 1, f: 'Social Media Management', n: 'Social Standard', s: 'Ndërtoni vazhdimësi dhe angazhim.', p: '45.000', v: '12 postime / reels / carousels + 20 stories', feat: ['≈ 3 publikime kryesore / javë', ...SOC_FEAT], m: 'Minimum 3 muaj',
      ao: ['+4 Përmbajtje Shtesë / muaj — 10.000 ALL', '+10 Stories — 5.000 ALL', 'Platformë Sociale Shtesë — 8.000–10.000 ALL/muaj', 'Sesion Foto + Përmbajtje Short-Form — nga 20.000 ALL', 'Content Production, gjysmë dite — 30.000–40.000 ALL', 'Produksion Premium Reel — 10.000–15.000 ALL/video', 'Produksion me Drone — nga 15.000 ALL', 'Menaxhim Google / Meta Ads — sipas nevojës', 'Landing Page për fushatë — nga 25.000 ALL'] },
    { f: 'Social Media Management', n: 'Social Advanced', s: 'Qëndroni aktivë. Qëndroni të dukshëm.', p: '60.000', v: '16 postime / reels / carousels + 30 stories', feat: ['≈ 4 publikime kryesore / javë', ...SOC_FEAT], m: 'Minimum 3 muaj',
      ao: ['+4 Përmbajtje Shtesë / muaj — 10.000 ALL', '+10 Stories — 5.000 ALL', 'Platformë Sociale Shtesë — 8.000–10.000 ALL/muaj', 'Content Production, gjysmë dite — 30.000–40.000 ALL', 'Content Production, ditë e plotë — 50.000–65.000 ALL', 'Produksion Premium Reel — 10.000–15.000 ALL/video', 'Produksion me Drone — nga 15.000 ALL', 'Menaxhim Google / Meta Ads — sipas nevojës', 'Menaxhim i Zgjeruar i Komunitetit — sipas nevojës'] },
  ],
  p: [
    { f: 'Altus Growth System', n: 'Premium Start', s: 'Digital Foundation. Ndërtoni bazën e duhur dixhitale.', from: 1, p: '80.000', su: '+ 100.000 ALL implementim', m: 'Angazhim i rekomanduar: 6 muaj',
      feat: ['Diagnostikim dixhital i biznesit', 'Strategji marketingu e personalizuar', 'Plan i fazuar: menjëherë / 30 / 90 ditë / 6–12 muaj', 'Website biznesi ose redesign', 'Bazë SEO + Local SEO', 'GA4 + GTM + Search Console + Conversion Tracking', 'CRM bazë: 1 pipeline kryesor', 'Deri në 8 përmbajtje kryesore + 12 stories / muaj', 'Raport mujor dhe rishikim strategjik'],
      ao: ['Faqe Shtesë Website — 7.000–10.000 ALL', 'E-commerce — nga +60.000 ALL', 'Landing Page — nga 25.000 ALL', 'Content Production Profesional — nga 25.000 ALL/sesion', 'Menaxhim Google Ads — sipas nevojës', 'Menaxhim Meta Ads — sipas nevojës', 'Setup Bazë AI Chatbot — nga 45.000 ALL', 'Implementim i Avancuar CRM — nga 100.000 ALL', 'Rishikim Sigurie / Hardening për Website — nga 25.000 ALL'] },
    { hot: 1, f: 'Altus Growth System', n: 'Premium Standard', s: 'Growth &amp; Acquisition. Ndërtoni sistemin. Gjeneroni kërkesë.', from: 1, p: '120.000', su: '+ 150.000 ALL implementim', m: 'Angazhim i rekomanduar: 6 muaj',
      feat: ['Gjithçka në Premium Start', 'Menaxhim Google Ads &amp; Meta Ads', 'Performance marketing &amp; strategji fushatash', 'Retargeting &amp; zhvillim audiencash', 'Optimizim landing page', 'Conversion tracking i avancuar', 'AI chatbot bazë', 'Nivel bazë cybersecurity', 'Deri në 12 përmbajtje kryesore + 20 stories / muaj'],
      ao: ['Ditë e Dedikuar Content Production — nga 50.000 ALL', 'Video Corporate / Brand — nga 50.000 ALL', 'Landing Page Shtesë — nga 25.000 ALL', 'Funksionalitet E-commerce / Booking — sipas nevojës', 'Workflow Automatizimi CRM — 15.000–35.000 ALL/workflow', 'Automatizim i Ciklit të Klientit me Email / WhatsApp — sipas nevojës', 'AI Chatbot i Avancuar — nga 90.000 ALL', 'Vlerësim Sigurie për Server / Hosting — nga 50.000 ALL', 'Fushatë për Treg / Gjuhë Shtesë — sipas nevojës'] },
    { f: 'Altus Growth System', n: 'Premium Advanced', s: 'Automation &amp; Scale. Marketingu si sistem inteligjent rritjeje.', from: 1, p: '200.000', su: '+ 200.000 ALL implementim', m: 'Angazhim i rekomanduar: 12 muaj',
      feat: ['Gjithçka në Premium Standard', 'Arkitekturë CRM e avancuar &amp; AI CRM automation', 'Kualifikim, scoring &amp; routing i leads', 'Follow-up automatik &amp; rrugëtim i klientit', 'Analytics të avancuara &amp; custom dashboards', 'SEO i avancuar + AI / Answer Search Optimization', 'Cybersecurity i avancuar', 'Deri në 16 përmbajtje kryesore + 30 stories / muaj', 'Raportim ekzekutiv &amp; mbështetje prioritare'],
      ao: ['Ditë Mujore të Dedikuara Content Production — sipas nevojës', 'Tregje / Gjuhë Shtesë — sipas nevojës', 'Zgjerim Multi-channel Paid Media — sipas nevojës'] },
  ],
};
const LD_S = 'Për biznese që duan t’ia delegojnë Altus-it menaxhimin e përditshëm të social media. Standardi i shërbimit mbetet i njëjtë; ndryshimi kryesor është volumi dhe frekuenca e publikimeve.';
const LD_P = 'Për biznese që kanë nevojë për një sistem rritjeje të personalizuar, që kombinon strategji, website, SEO, CRM, reklamim, AI dhe automatizim.';

const EVENTS = [
  ['Dasma — Wedding', 'Produksion kinematik', '120.000 – 380.000 ALL', 'Një histori dashurie, e rrëfyer bukur.', ['Video në Full HD dhe 4K', 'Regjistrim me disa kamera', 'Pamje me kamerë crane', 'Fotograf profesionist', 'Filmime me dron', 'Videoklip i çiftit', 'Trailer kinematik', 'Montazh profesional', 'Album fotografik luksoz', 'Dorëzim në USB']],
  ['Fejesa', 'Fillimi i një kapitulli të ri', 'Nga 40.000 ALL', 'Fillimi i një kapitulli të ri...', ['Fotografim profesional', 'Video e momentit', 'Montazh elegant']],
  ['Pagëzime', 'Një ditë e shenjtë', '40.000 ALL', 'Një ditë e shenjtë, një kujtim i përjetshëm.', ['Fotografim profesional', 'Video gjatë ceremonisë', 'Montazh dhe dorëzim final']],
  ['Ditëlindja e parë', 'Paketa 2: paketa e plotë', '40.000 ALL', 'Mbulim i plotë i festës, nga fillimi deri në fund.', ['Fotografim gjatë gjithë eventit', 'Videografim i eventit', 'Mbulim i plotë i momenteve', 'Atmosfera, të ftuarit dhe familjarët', 'Përpunim profesional i fotove', 'Montazh kinematik i videos', 'Dorëzim digjital i materialeve']],
  ['Ditëlindja e parë', 'Paketa 1: 2 orë e gjysmë', '25.000 ALL', 'Momentet kryesore të ditëlindjes së parë.', ['Fotografim profesional', 'Filmim i momenteve kryesore', 'Fotografi me familjarët', 'Detaje të dekorit dhe tortës', 'Përpunim profesional i fotove', 'Montazh i videos']],
  ['Ditëlindje për të rritur', 'Një festë magjike', '40.000 ALL', 'Një festë magjike, e mbushur me gëzim.', ['Fotografim profesional', 'Video gjatë gjithë festës', 'Montazh kinematik']],
  ['Baby Gender Reveal', 'Një moment i veçantë', 'Nga 15.000 ALL', 'Një moment i veçantë që meriton të ruhet përgjithmonë.', ['Fotografim profesional', 'Video profesionale', 'Filmim dhe montazh']],
];
const GS = [['Diagnose', 'Gjendja aktuale, tregu, kanalet dhe rrugëtimi i klientit.'], ['Strategize', 'Prioritetet, plani i fazuar, kanalet dhe KPI-të.'], ['Build', 'Website, content, tracking, CRM dhe infrastruktura.'], ['Grow', 'Rritje organike, performance marketing dhe gjenerim kërkese.'], ['Measure', 'Leads, konvertime, atribuim dhe performancë.'], ['Optimize', 'Përmirësim i vazhdueshëm bazuar në të dhëna.'], ['Scale', 'Automatizim, mbajtje e klientëve dhe zgjerim i asaj që funksionon.']];
const INDUSTRIES = [['B2B', 'Demand generation, websites, automation and technology for B2B growth.'], ['Construction', 'Corporate positioning, project marketing and technology for construction companies.'], ['Dental Clinics', 'Local SEO, performance marketing, websites and lead generation for dental clinics.'], ['Education', 'Web, recruitment campaigns, content and technology for education organizations.'], ['Healthcare', 'Professional digital presence, search visibility and patient acquisition journeys.'], ['Hospitality', 'Marketing, booking journeys and digital growth for hotels, resorts and hospitality businesses.'], ['NGOs', 'Digital communication, campaigns, websites and secure technology for organizations and projects.'], ['Professional Services', 'Authority, lead generation and digital systems for professional service firms.'], ['Real Estate', 'Digital campaigns, project websites, lead funnels and CRM-ready acquisition.'], ['Restaurants', 'Local discovery, content and acquisition for restaurant brands and groups.'], ['Retail &amp; E-commerce', 'E-commerce, performance media, CRM and conversion optimization for retail growth.'], ['Travel &amp; Tourism', 'Marketing, content, booking funnels and media distribution for tourism businesses.']];

/* ---------------- components ---------------- */
const btn = (href, t, c = '') => `<a class="btn${c ? ' ' + c : ''}" href="${href}">${t}</a>`;
const lnk = (href, t) => `<a class="lnk" href="${href}">${t}</a>`;
const sh = (h, p, cls = '') => `<header class="sh${cls ? ' ' + cls : ''}"><h2 class="d2">${h}</h2>${p ? `<p class="lead">${p}</p>` : ''}</header>`;

const hero = (o) => `<section class="hero${o.home ? ' hero-home' : ''}${o.sm ? ' sm' : ''}" data-hero>
<div class="w hero-in">
${o.crumb ? `<nav class="crumb" aria-label="Ku ndodheni"><a href="/">Kreu</a><span aria-hidden="true">/</span>${o.crumb}</nav>` : ''}
<h1 class="d1" data-words>${o.h}</h1>
<p class="lead hero-lead">${o.lead}</p>
${o.acts ? `<div class="acts">${o.acts}</div>` : ''}
</div>
${o.home ? '<div class="w hero-ft"><span>Agjenci marketingu dhe teknologjie</span><span>Garden Building, Tiranë</span></div>' : ''}
</section>`;

const workCard = (w, i = 0) => `<a class="wc" href="${w.u}" target="_blank" rel="noopener"><span class="wc-im"><img src="/assets/work/${w.img}.webp" alt="Faqja e ${w.n}" width="1600" height="1000"${i > 1 ? ' loading="lazy"' : ''}></span><span class="wc-t"><b>${w.n}</b><span>${w.d}</span></span><span class="wc-u">${w.dom}</span></a>`;

const logoWall = (withCat = true) => `<ul class="lw">${LOGOS.map((l) => `<li${l.dk ? ' class="dk"' : ''}${l.bg ? ` style="background:${l.bg}"` : ''}><a href="${l.u}" target="_blank" rel="noopener" aria-label="${l.n}"><span class="lg">${logoIn(l)}</span>${withCat ? `<small>${l.cat}</small>` : ''}</a></li>`).join('')}</ul>`;

const svBlock = (id, k, extra = '') => {
  const s = SERVICES[k];
  return `<section class="sec sb" id="${id}"><div class="w sb-g">
<div class="sb-l"><h2 class="d2">${s.t}</h2><p class="lead">${s.lead}</p><ul class="ticks">${s.ben.map((b) => `<li>${b}</li>`).join('')}</ul><div class="acts">${btn(BOOK, 'Rezervo konsultën falas')}${extra}</div></div>
<div class="sb-r"><p class="sb-k">Çfarë përfshin</p><ul class="sb-i">${s.it.map((t) => `<li>${t}</li>`).join('')}</ul></div>
</div></section>`;
};

const scanner = `<section class="sec scn-s"><div class="w"><div class="scn">
<div class="scn-t"><h2 class="d3">Skano website-in tënd falas.</h2><p>Zbulo në 30 sekonda çfarë mund të përmirësosh për SEO, siguri, shpejtësi dhe më shumë.</p></div>
<form class="scn-f" action="/scanner"><label class="sr" for="scnU">Adresa e website-it</label><input id="scnU" type="text" name="url" placeholder="emri-yt.al" autocomplete="off" inputmode="url"><button class="btn" type="submit">Skano tani</button></form>
</div></div></section>`;

const cta = (h = 'Çfarë keni në mendje për biznesin tuaj?', p = 'Na tregoni për projektin ose vështirësinë që dëshironi të zgjidhni. Bashkë gjejmë hapin e parë.', bt = 'Rezervo konsultën falas') => `<section class="cta"><div class="w cta-in">
<h2 class="d1 cta-h">${h}</h2>
<div class="cta-g"><p class="lead">${p}</p><div class="acts">${btn(BOOK, bt)}</div></div>
<ul class="cta-i"><li><a href="mailto:info@altus.al">info@altus.al</a></li><li><a href="tel:+355692067636">+355 69 206 7636</a></li><li>Garden Building, Kavaja St, Tiranë 1002</li></ul>
</div></section>`;

const SW = '<svg viewBox="0 0 64 22" aria-hidden="true"><path d="M0 17L64 3l-3 12z" fill="currentColor"/></svg>';
const band = (words) => { const one = words.map((w) => `<span>${w}</span>${SW}`).join(''); return `<section class="mq" aria-hidden="true"><div class="mq-r">${one}${one}${one}</div><div class="mq-r o">${one}${one}${one}</div></section>`; };

const next = (href, t) => `<nav class="nx" aria-label="Faqja tjetër"><a class="w nx-a" href="${href}"><span>Faqja tjetër</span><b>${t}</b></a></nav>`;

// a drone-show formation of the Altus "A": dots on the two legs plus the amber swoosh
function drones(cls) {
  const pts = [];
  const seg = (x1, y1, x2, y2, n, rows, gap, k) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    for (let i = 0; i <= n; i++) for (let r = 0; r < rows; r++) { const t = i / n, o = (r - (rows - 1) / 2) * gap; pts.push([x1 + dx * t + nx * o, y1 + dy * t + ny * o, k]); }
  };
  seg(42, 190, 98, 30, 16, 2, 8, 0);
  seg(104, 30, 160, 190, 16, 2, 8, 1);
  for (let i = 0; i <= 12; i++) { const t = i / 12, x = 8 + 92 * t, y = 134 - 24 * t; pts.push([x, y, 2]); if (t > 0.3) pts.push([x - 1, y + 7 * t, 2]); }
  let s = 11; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return `<svg class="${cls}" viewBox="0 0 200 210" aria-hidden="true">${pts.map(([x, y, k]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${k === 2 ? 1.9 : 1.6}" class="k${k}" style="animation-delay:-${(rnd() * 4).toFixed(2)}s"/>`).join('')}</svg>`;
}

/* packages */
const aoList = (ao) => `<details class="pc-x"><summary>Shërbime shtesë</summary><ul>${ao.map((a) => { const [n, p] = a.split(' — '); return `<li><span>${n}</span><b>${p}</b></li>`; }).join('')}</ul></details>`;
const pcard = (c) => `<article class="pc${c.hot ? ' hot' : ''}">
<div class="pc-h"><p class="pc-f">${c.f}</p>${c.hot ? '<p class="pc-r">Rekomanduar</p>' : ''}</div>
<h3>${c.n}</h3><p class="pc-s">${c.s}</p>
<p class="pc-p">${c.from ? '<small>Nga</small>' : ''}<b>${c.p}</b><span>ALL / muaj</span></p>
${c.su ? `<p class="pc-su">${c.su}</p>` : ''}${c.v ? `<p class="pc-v">${c.v}</p>` : ''}
<ul class="pc-l">${c.feat.map((f) => `<li>${f}</li>`).join('')}</ul>
${aoList(c.ao)}
<a class="btn${c.hot ? '' : ' w'}" href="/book-consultation?paketa=${encodeURIComponent(txt(c.n))}#forma">Kërko këtë paketë<span class="sr"> ${txt(c.n)}</span></a>
<p class="pc-m">${c.m}</p>
</article>`;
const packages = (withHead = true) => `<section class="pk" id="paketat"><div class="w">
${withHead ? sh('Zgjidhni pikënisjen e duhur për biznesin.', 'Konsultë fillestare falas: 20–30 minuta për të kuptuar nevojat, objektivat dhe hapat e ardhshëm.') : ''}
<div class="pk-bar"><div class="tg" role="tablist" aria-label="Lloji i paketave"><span class="tg-i" aria-hidden="true"></span><button type="button" role="tab" aria-selected="true" data-g="s">Menaxhim social media</button><button type="button" role="tab" aria-selected="false" data-g="p">Altus Growth System</button></div>
<p class="pk-ld" data-s="${LD_S}" data-p="${LD_P}">${LD_S}</p></div>
<div class="pk-g" data-g="s">${PK.s.map(pcard).join('')}</div>
<div class="pk-g" data-g="p" hidden>${PK.p.map(pcard).join('')}</div>
<div class="pk-dots" aria-hidden="true"><i></i><i></i><i></i></div>
<ul class="pk-pol">
<li><b>Konsultë fillestare falas</b><span>20–30 minuta për të kuptuar nevojat, objektivat dhe hapat e ardhshëm.</span></li>
<li><b>Diagnostikim dixhital: 30.000 ALL</b><span>Kreditohet 100% në tarifën e implementimit nëse vazhdoni me një angazhim Premium.</span></li>
<li><b>Custom Growth Plan</b><span>Ju duhet një kombinim tjetër? Ndërtojmë një ofertë vetëm me shërbimet që i duhen realisht biznesit tuaj.</span></li>
</ul>
<p class="pk-fn">Buxheti i reklamimit, licencat CRM/software, hosting, domain, përdorimi i WhatsApp/API, mjetet me pagesë të palëve të treta dhe kosto të tjera të jashtme nuk përfshihen, përveç kur specifikohet ndryshe.</p>
</div></section>`;

/* ---------------- shell ---------------- */
const LOGO = '<img class="logo" src="/assets/logos/altus.png" alt="ALTUS" width="719" height="220">';
const NAV = [['/marketing', 'Marketing', 'Digital marketing, web dhe SEO', 'sherbimet'], ['/travel', 'Travel &amp; Tourism', 'Marketing për turizëm dhe hoteleri', 'sherbimet'], ['/teknologji', 'Teknologji', 'IT, cybersecurity dhe AI', 'sherbimet'], ['/punet', 'Punët', '16 projekte për biznese shqiptare', 'punet'], ['/paketat', 'Paketat', 'Çmimet, nga 35.000 ALL në muaj', 'paketat'], ['/media', 'Media', 'Foto, video dhe drone show', 'media'], ['/rreth', 'Rreth nesh', 'Ekipi dhe mënyra si punojmë', 'rreth'], ['/kontakt', 'Kontakt', 'Email, telefon dhe adresa', 'kontakt']];
const header = `<header class="hd" id="hd"><div class="w hd-in">
<a class="hd-logo" href="/" aria-label="ALTUS, faqja kryesore">${LOGO}</a>
<nav class="hd-nav" aria-label="Kryesore">
<div class="dd" data-nav="sherbimet"><button type="button" aria-expanded="false">Shërbimet</button><div class="dd-p">${NAV.slice(0, 3).map(([h, t, d]) => `<a href="${h}"><b>${t}</b><span>${d}</span></a>`).join('')}</div></div>
${NAV.slice(3).map(([h, t, , k]) => `<a href="${h}" data-nav="${k}">${t}</a>`).join('')}
</nav>
<div class="hd-r"><a class="hd-en" href="{{ALT_HREF}}" lang="en" hreflang="en">EN</a>${btn(BOOK, 'Konsultë falas', 'sm')}<button class="hd-mb" id="mb" type="button" aria-expanded="false" aria-controls="mn"><span class="hd-mt">Menu</span><i aria-hidden="true"></i></button></div>
</div></header>
<div class="mn" id="mn" role="dialog" aria-modal="true" aria-label="Menu" hidden><div class="w mn-in">
<nav class="mn-l" aria-label="Menu">${[['/', 'Kreu', 'Faqja kryesore', 'home'], ...NAV].map(([h, t, d, k], i) => `<a href="${h}" data-nav="${k}" style="--i:${i}"><b>${t}</b><span>${d}</span></a>`).join('')}</nav>
<div class="mn-f">${btn(BOOK, 'Rezervo konsultën falas', 'w')}<p><a href="mailto:info@altus.al">info@altus.al</a><a href="tel:+355692067636">+355 69 206 7636</a><a href="https://www.instagram.com/altus.albania/" target="_blank" rel="noopener">Instagram</a><a class="mn-en" href="{{ALT_HREF}}" lang="en" hreflang="en">English</a></p><p class="mn-ad">Garden Building, Rruga e Kavajës, Tiranë</p></div>
</div></div>`;

const footer = `<footer class="ft"><div class="w">
<div class="ft-t"><a class="ft-logo" href="/" aria-label="ALTUS, faqja kryesore">${LOGO}</a><p>Marketing. Teknologji. Rritje. Digital marketing, travel &amp; tourism dhe zgjidhje teknologjike të ndërtuara rreth rritjes së biznesit.</p></div>
<div class="ft-g">
<div><h3>Marketingu dixhital</h3><ul><li><a href="/marketing#digital">Marketingu dixhital</a></li><li><a href="/marketing#web">Web &amp; e-commerce</a></li><li><a href="/marketing#seo">SEO &amp; rritje organike</a></li><li><a href="/paketat">Paketat &amp; çmimet</a></li></ul></div>
<div><h3>Teknologji</h3><ul><li><a href="/teknologji#it">Zgjidhje IT</a></li><li><a href="/teknologji#cyber">Siguria kibernetike</a></li><li><a href="/teknologji#ai">AI &amp; automatizimi</a></li><li><a href="/scanner">Website scanner falas</a></li></ul></div>
<div><h3>Udhëtime &amp; turizëm</h3><ul><li><a href="/travel">Marketing për turizëm</a></li><li><a href="/travel">Hotele &amp; resorte</a></li><li><a href="/travel#media">Rrjeti i medias së udhëtimit</a></li><li><a href="/media">Fotografi &amp; video për evente</a></li></ul></div>
<div><h3>Kompania</h3><ul><li><a href="/punet">Punët tona</a></li><li><a href="/rreth#industrite">Industritë</a></li><li><a href="/rreth">Rreth Altus</a></li><li><a href="/kontakt">Kontakt</a></li><li><a href="https://www.instagram.com/altus.albania/" target="_blank" rel="noopener">Instagram</a></li></ul></div>
</div>
<div class="ft-b"><span>${LIVE ? '© 2026 ALTUS.' : '© 2026 ALTUS. Koncept i ri i faqes.'}</span><nav aria-label="Ligjore"><a href="/legal/privacy-policy">Privatësia</a><a href="/legal/cookie-policy">Cookies</a></nav></div>
</div></footer>`;

const CHANNELS = `<ul class="chn">
<li><a href="mailto:info@altus.al"><span class="md-k">Email</span><b>info@altus.al</b><span>Shkruani kur t’ju përshtatë. I njëjti ekip i përgjigjet, zakonisht brenda pak orësh pune.</span></a></li>
<li><a href="tel:+355692067636"><span class="md-k">Telefon</span><b>+355 69 206 7636</b><span>Biseda e parë është e shkurtër dhe pa pagesë: 15 minuta për situatën dhe objektivin.</span></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&amp;query=Garden+Building+Rruga+e+Kavaj%C3%ABs+Tiran%C3%AB" target="_blank" rel="noopener"><span class="md-k">Në Tiranë</span><b>Garden Building</b><span>Na gjeni në Garden Building, Rruga e Kavajës. Rezervoni një takim para se të vini.</span></a></li>
</ul>`;
const ATTR_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'first_utm_source', 'first_utm_medium', 'first_utm_campaign', 'first_utm_content', 'first_utm_term', 'first_gclid', 'first_gbraid', 'first_wbraid', 'first_fbclid', 'first_landing_page', 'first_referrer', 'landing_page', 'referrer', 'analytics_consent', 'ads_tracking_consent', 'ad_user_data_consent', 'language']
  .map((n) => `<input type="hidden" name="${n}" value="" data-altus-field="${n}">`).join('');
const SVC_OPTS = ['Digital Marketing', 'Web &amp; E-commerce', 'SEO &amp; rritje organike', 'Zgjidhje IT', 'Cybersecurity', 'AI &amp; Automation', 'Travel &amp; Tourism', 'Media', 'Tjetër'];
const BUDGET = [['under-500', 'Nën 50.000 ALL'], ['500-1000', '50.000–100.000 ALL'], ['1000-2500', '100.000–250.000 ALL'], ['2500-5000', '250.000–500.000 ALL'], ['5000-plus', '500.000+ ALL'], ['not-defined', 'Ende i papërcaktuar']];
const field = (label, inner, full = '') => `<label class="fl${full ? ' full' : ''}"><span>${label}</span>${inner}</label>`;
const leadForm = `<form class="lf" method="post" action="/wp-admin/admin-post.php" data-lead-form data-altus-native-form="general">
<input type="hidden" name="action" value="altus_submit_lead"><input type="hidden" name="form_type" value="general"><input type="hidden" name="altus_form_nonce" value="${LIVE ? '{{ALTUS_NONCE}}' : ''}"><input type="hidden" name="_wp_http_referer" value="/book-consultation">
<div class="hp" aria-hidden="true"><label>Kontroll website <input type="text" name="company_website_confirm" tabindex="-1" autocomplete="off"></label></div>
<div class="lf-g">
${field('Emri *', '<input type="text" name="name" required autocomplete="name">')}
${field('Kompania / Organizata', '<input type="text" name="company" autocomplete="organization">')}
${field('Email *', '<input type="email" name="email" required autocomplete="email">')}
${field('Telefon', '<input type="tel" name="phone" autocomplete="tel" placeholder="+355…">')}
${field('Me çfarë mund t’ju ndihmojmë? *', `<select name="service_interest" required><option value="">Zgjidh shërbimin</option>${SVC_OPTS.map((o) => `<option value="${o}">${o}</option>`).join('')}</select>`)}
${field('Buxheti i parashikuar', `<select name="budget_range"><option value="">Zgjidh buxhetin</option>${BUDGET.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`)}
${field('Na tregoni çfarë dëshironi të arrini *', '<textarea name="message" rows="5" required></textarea>', 1)}
</div>
${ATTR_FIELDS}
<label class="ck"><input type="checkbox" name="privacy_consent" value="1" required><span>Kam lexuar <a href="/legal/privacy-policy" target="_blank" rel="noopener">Politikën e Privatësisë</a> dhe kuptoj si përdoren të dhënat për trajtimin e kërkesës sime. *</span></label>
<label class="ck"><input type="checkbox" name="marketing_consent" value="1"><span>Dëshiroj të marr me email lajme dhe oferta nga Altus. Mund të çregjistrohem në çdo kohë. Opsionale.</span></label>
<label class="ck"><input type="checkbox" name="whatsapp_consent" value="1"><span>Dëshiroj të marr lajme dhe oferta nga Altus në WhatsApp. Mund të çregjistrohem në çdo kohë duke shkruar STOP. Opsionale.</span></label>
<div class="lf-a"><button class="btn" type="submit">Dërgo kërkesën</button><p class="lf-n">Mos dërgoni fjalëkalime, kredenciale ose informacione të tjera sensitive aksesi përmes kësaj forme.</p></div>
<div class="lf-msg" role="status" hidden></div>
</form>`;
const scannerApp = `<div class="sc" data-scanner>
<div class="sc-st" data-step="input"><form class="sc-f" data-scan-form><label class="sr" for="scU">Adresa e website-it</label><span class="sc-pre" aria-hidden="true">https://</span><input id="scU" type="text" placeholder="website-juaj.com" autocomplete="url" inputmode="url" data-scan-url><button class="btn" type="submit">Skano tani</button></form>
<p class="sc-h">P.sh.: hotel-juaj.com, klinika-juaj.al, dyqani-juaj.com, pa https://</p></div>
<div class="sc-st" data-step="scanning" hidden><ol class="sc-ps"><li data-ps="1">Aksesojmë faqen</li><li data-ps="2">Analizojmë 20+ tregues</li><li data-ps="3">Kalkulojmë rezultatin</li></ol><div class="sc-bar"><i data-scan-fill></i></div><p class="sc-status" data-scan-status role="status">Po aksesojmë website-in…</p></div>
<div class="sc-st" data-step="lead" hidden><p class="sc-teaser" data-scan-teaser></p><p class="sc-in">Raporti juaj është gati! Fut të dhënat për ta shikuar:</p>
<form class="lf sc-lf" data-scan-lead novalidate><input type="hidden" name="action" value="altus_gated_lead"><input type="hidden" name="lang" value="sq">
<div class="hp" aria-hidden="true"><label>Website <input type="text" name="company_website_confirm" tabindex="-1" autocomplete="off"></label></div>
<div class="lf-g">
${field('Emri *', '<input type="text" name="name" required autocomplete="name" placeholder="Emri juaj i plotë">')}
${field('Email *', '<input type="email" name="email" required autocomplete="email" placeholder="email@shembull.com">')}
${field('Telefon', '<input type="tel" name="phone" autocomplete="tel" placeholder="+355 …">')}
${field('Kompania', '<input type="text" name="company" autocomplete="organization" placeholder="Emri i biznesit tuaj">')}
${field('Çfarë dëshironi të përmirësoni?', '<textarea name="message" rows="2" placeholder="P.sh.: SEO, shpejtësia, dizajni, më shumë klientë…"></textarea>', 1)}
</div>
<label class="ck"><input type="checkbox" name="privacy_consent" value="1" required><span>Kam lexuar <a href="/legal/privacy-policy" target="_blank" rel="noopener">Politikën e Privatësisë</a> dhe pranoj përpunimin e të dhënave. *</span></label>
<label class="ck"><input type="checkbox" name="marketing_consent" value="1"><span>Dëshiroj të marr lajme dhe oferta nga Altus (opsionale).</span></label>
<div class="lf-a"><button class="btn" type="submit">Shiko rezultatin</button></div>
<div class="lf-msg" role="status" hidden></div>
</form></div>
<div class="sc-st" data-step="results" hidden><div class="sc-res" data-scan-results></div><div class="sc-ok"><b>Faleminderit!</b><p>Ekipi ynë do t’ju kontaktojë brenda pak orësh për të diskutuar rezultatet dhe mundësitë e përmirësimit.</p></div></div>
<div class="sc-st" data-step="error" hidden><p class="sc-err" data-scan-error role="alert"></p><button class="btn w" type="button" data-scan-retry>Provo përsëri</button></div>
<div class="lf-msg" data-scan-preview role="status" hidden></div>
</div>`;

/* ---------------- structured data (facts from altus.al and this site's own content) ---------------- */
const ORG_ID = SITE + '/#organization';
const AREA = [{ '@type': 'Country', name: 'Albania' }];
const amount = (v) => Number(String(v).replace(/\./g, '').replace(/[^0-9]/g, ''));
const SV = [
  ['digital', '/marketing#digital'], ['web', '/marketing#web'], ['seo', '/marketing#seo'],
  ['it', '/teknologji#it'], ['cyber', '/teknologji#cyber'], ['ai', '/teknologji#ai'],
].map(([k, href]) => ({ '@type': 'Service', '@id': SITE + href, name: txt(SERVICES[k].t), serviceType: txt(SERVICES[k].t), description: txt(SERVICES[k].lead), url: SITE + href, provider: { '@id': ORG_ID }, areaServed: AREA }));
const SV_TRAVEL = { '@type': 'Service', '@id': SITE + '/travel#service', name: 'Marketing për turizëm', serviceType: 'Travel & Tourism Marketing', description: 'Marketing turizmi për Shqipërinë dhe Ballkanin: hotele, resorte, destinacione dhe operatorë turistikë. Strategji, media dhe teknologji për më shumë rezervime.', url: SITE + '/travel', provider: { '@id': ORG_ID }, areaServed: AREA };
const SV_EVENTS = { '@type': 'Service', '@id': SITE + '/media#evente', name: 'Fotografi & video për evente', serviceType: 'Event photography and videography', description: 'Fotografim profesional, video dhe montazh për dasma, fejesa, pagëzime, ditëlindje dhe gender reveal.', url: SITE + '/media', provider: { '@id': ORG_ID }, areaServed: AREA,
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Evente', itemListElement: EVENTS.map(([n, sub, pr]) => {
    const nums = String(pr).match(/\d{1,3}(?:\.\d{3})+/g) || [];
    const spec = { '@type': 'PriceSpecification', priceCurrency: 'ALL' };
    if (nums.length > 1) { spec.minPrice = amount(nums[0]); spec.maxPrice = amount(nums[1]); } else if (/nga/i.test(pr)) spec.minPrice = amount(nums[0]); else spec.price = amount(nums[0]);
    return { '@type': 'Offer', name: txt(n + ', ' + sub), priceSpecification: spec };
  }) } };
const SV_DRONE = { '@type': 'Service', '@id': SITE + '/media#drone', name: 'Drone Show', serviceType: 'Drone light show', description: 'Shfaqje me 200, 300 ose 500 dronë, deri në 15 minuta.', url: SITE + '/media', provider: { '@id': ORG_ID }, areaServed: AREA,
  offers: { '@type': 'Offer', priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 6000, priceCurrency: 'ALL', unitText: 'dron' } } };
const PACKS = { '@type': 'OfferCatalog', '@id': SITE + '/paketat#paketat', name: 'Paketat & çmimet', url: SITE + '/paketat',
  itemListElement: [...PK.s, ...PK.p].map((k) => ({ '@type': 'Offer', name: txt(k.f + ': ' + k.n), description: txt(k.s), priceCurrency: 'ALL', price: amount(k.p),
    priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'ALL', [k.from ? 'minPrice' : 'price']: amount(k.p), unitText: 'muaj' },
    itemOffered: { '@type': 'Service', name: txt(k.f + ': ' + k.n) }, seller: { '@id': ORG_ID } })) };
const ORG = {
  '@type': ['ProfessionalService', 'Organization'], '@id': ORG_ID,
  name: 'Altus Digital Marketing and IT Solutions', alternateName: ['ALTUS', 'Altus Albania'],
  description: 'ALTUS është një kompani rritjeje me bazë në Tiranë që kombinon Digital Marketing, performance, web, SEO, CRM, automatizim me AI, cybersecurity dhe ekspertizë në Travel & Tourism.',
  url: SITE + '/', logo: { '@type': 'ImageObject', '@id': SITE + '/#logo', url: SITE + '/assets/logos/altus.png', width: 719, height: 220 }, image: SITE + '/assets/og.jpg',
  email: 'info@altus.al', telephone: '+355692067636',
  address: { '@type': 'PostalAddress', streetAddress: 'Garden Building, Kavaja St.', addressLocality: 'Tirana', addressRegion: 'Tirana', postalCode: '1002', addressCountry: 'AL' },
  geo: { '@type': 'GeoCoordinates', latitude: 41.32703776158307, longitude: 19.806062755731936 },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=41.32703776158307,19.806062755731936',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '13:00' }],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+355692067636', email: 'info@altus.al', areaServed: 'AL', availableLanguage: ['sq', 'en'] },
  areaServed: AREA, sameAs: ['https://www.instagram.com/altus.albania/'],
  knowsAbout: ['Marketing dixhital', 'Menaxhim social media', 'Google Ads', 'Meta Ads', 'Faqe web', 'E-commerce', 'SEO', 'Local SEO', 'Zgjidhje IT', 'Cybersecurity', 'AI chatbots', 'CRM', 'Marketing turizmi', 'Fotografi dhe video për evente', 'Drone Show'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Shërbimet e ALTUS', itemListElement: [...SV, SV_TRAVEL, SV_EVENTS, SV_DRONE].map((x) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: x.name, url: x.url } })) },
};
const WEBSITE = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'ALTUS', alternateName: 'Altus Digital Marketing and IT Solutions', inLanguage: 'sq', publisher: { '@id': ORG_ID } };
const PAGE_TYPE = { kontakt: 'ContactPage', rezervo: 'ContactPage', rreth: 'AboutPage', punet: 'CollectionPage' };
const PAGE_LD = {
  home: () => [...SV, SV_TRAVEL, SV_EVENTS, SV_DRONE],
  marketing: () => SV.slice(0, 3),
  travel: () => [SV_TRAVEL],
  teknologji: () => SV.slice(3),
  paketat: () => [PACKS],
  media: () => [SV_EVENTS, SV_DRONE],
  punet: () => [{ '@type': 'ItemList', '@id': SITE + '/punet#projektet', name: 'Punët tona', numberOfItems: WORKS.length, itemListElement: WORKS.map((w, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'WebSite', name: txt(w.n), url: w.u, description: txt(w.d) } })) }],
};
const NAMES = { marketing: 'Marketing', travel: 'Travel & Tourism', teknologji: 'Teknologji', punet: 'Punët', paketat: 'Paketat', media: 'Media', rreth: 'Rreth nesh', kontakt: 'Kontakt', rezervo: 'Rezervo konsultën', skaner: 'Website scanner', privatesia: 'Politika e privatësisë', cookies: 'Politika e cookies' };
function jsonld(key, url, title, desc) {
  const wp = { '@type': PAGE_TYPE[key] || 'WebPage', '@id': url + '#webpage', url, name: txt(title), description: txt(desc), inLanguage: 'sq', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': ORG_ID }, primaryImageOfPage: { '@type': 'ImageObject', url: SITE + '/assets/og.jpg' } };
  const graph = [ORG, WEBSITE, wp];
  if (key !== 'home') {
    wp.breadcrumb = { '@id': url + '#breadcrumb' };
    graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Kreu', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: NAMES[key] || txt(title), item: url }] });
  }
  if (PAGE_LD[key]) graph.push(...PAGE_LD[key]());
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
const SITEMAP = [];

const page = ({ file, title, desc, key, shape, nav = '', body }) => {
  const url = SITE + pathOf(file), enPath = enOf(pathOf(file)), enUrl = SITE + enPath;
  SITEMAP.push({ url, key, enUrl });
  const html = `<!DOCTYPE html>
<html lang="sq">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${LIVE ? '<!--altus:head-->\n' : ''}<meta name="format-detection" content="telephone=no">
<title>${attr(title)}</title>
<meta name="description" content="${attr(desc)}">
<meta name="robots" content="${INDEX ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow'}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="sq" href="${url}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="x-default" href="${url}">
<meta property="og:locale" content="sq_AL">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ALTUS">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORIGIN}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ALTUS, agjenci marketingu dhe teknologjie në Tiranë">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(desc)}">
<meta name="twitter:image" content="${ORIGIN}/assets/og.jpg">
<script type="application/ld+json">${jsonld(key, url, title, desc)}</script>
<meta name="theme-color" content="#f2f4f8">
<link rel="icon" href="/assets/logos/icon.png">
<link rel="preload" href="/assets/fonts/mona.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&amp;family=Young+Serif&amp;display=swap&amp;text=PortokalljaFIN-AL">
<link rel="stylesheet" href="/assets/site.css?v=${VER}">
<script>document.documentElement.classList.add('js');try{if(!sessionStorage.getItem('altus-in')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro')}catch(e){}</script>
</head>
<body>
${LIVE ? '<!--altus:body-->\n' : ''}<a class="skip" href="#main">Kalo te përmbajtja</a>
<div class="iv" id="iv"><video muted playsinline preload="none" disablepictureinpicture disableremoteplayback aria-hidden="true"></video><img class="iv-logo" src="/assets/logos/altus.png" alt="" width="719" height="220"></div>
<script>(function(){var h=document.documentElement,c=navigator.connection;if(!h.classList.contains('intro'))return;if(c&&(c.saveData||/2g/.test(c.effectiveType||''))){h.classList.remove('intro');return}var m=document.querySelector('meta[name=theme-color]');if(m)m.content='#050e2b';var v=document.querySelector('#iv video');v.muted=true;v.src='/assets/intro.mp4?v=${VER}';try{var p=v.play();if(p&&p.catch)p.catch(function(){window.__ivFail=1})}catch(e){window.__ivFail=1}})()</script>
<div class="tr" id="tr" aria-hidden="true"><span class="tr-t"><b id="trT"></b></span></div>
<div class="ptr" id="cur" aria-hidden="true"><span>Vizito</span></div>
<canvas id="gl" aria-hidden="true"></canvas>
<div class="bar" id="bar" aria-hidden="true"></div>
${header.replaceAll('{{ALT_HREF}}', enPath)}
<main id="main" data-page="${key}" data-shape="${shape}" data-nav="${nav}">
${body}
</main>
${footer}
<script>window.AltusGHLChat={"widgetId":"6aa2e576aabe9abc84feda61","locationId":"","privacyUrl":"/legal/privacy-policy","contactUrl":"/kontakt"};</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="/assets/gl.js?v=${VER}"></script>
<script src="/assets/site.js?v=${VER}"></script>
${LIVE ? '<!--altus:foot-->\n' : ''}</body>
</html>
`;
  ensureDir(file); writeFileSync(join(OUT, file), html);
  BUILT.push({ file, key, url, enUrl, enPath, path: pathOf(file), html });
  console.log(file, html.length);
};

/* ---------------- pages ---------------- */
page({
  file: 'index.html', key: 'home', shape: 'a',
  title: 'ALTUS | Agjenci Marketingu & Teknologjie në Tiranë',
  desc: 'ALTUS është agjenci marketingu dhe teknologjie në Tiranë: marketing dixhital, faqe web dhe e-commerce, SEO, zgjidhje IT, cybersecurity dhe AI.',
  body: `${hero({ home: 1, h: 'Marketing dhe teknologji për rritjen e biznesit tuaj.', lead: 'Ju ndihmojmë të gjeni klientë të rinj dhe të thjeshtoni punën e përditshme, me marketing dixhital, faqe web dhe zgjidhje IT që i përshtaten biznesit tuaj.', acts: btn('#paketat', 'Shiko paketat') + lnk(BOOK, 'Rezervo konsultën falas') })}
${packages()}
<section class="sec cl"><div class="w">${sh('16 biznese shqiptare, një partner për rritjen.', 'Nga klinikat dhe resortet te taksitë, mediat dhe e-commerce.')}${logoWall()}</div></section>
${band(['Marketing', 'Teknologji', 'Rritje'])}
<section class="sec wk" data-pin><div class="w">${sh('Disa nga punët për klientët tanë.', 'Faqe web, marketing dhe prezencë dixhitale për biznese shqiptare: klinika, resorte, restorante, taksi, media dhe dyqane online.')}</div>
<div class="wk-v"><div class="wk-tr">${['jeclaire', 'ledismile', 'lavender', 'mappa', 'bujtina', 'flumen', 'selvia', 'final'].map((k, i) => workCard(W[k], i)).join('')}<a class="wk-all" href="/punet"><b>Të gjitha punët</b><span>16 projekte</span></a></div></div></section>
<section class="sec sv"><div class="w">${sh('Shërbime që plotësojnë njëra-tjetrën.', 'Marketingu dixhital është në qendër të punës sonë. E plotësojmë me shërbime për turizmin, zgjidhje IT, siguri kibernetike dhe automatizim me AI.')}
<ul class="pl">
<li><a href="/marketing"><span class="pl-t">Digital Marketing</span><span class="pl-d">Strategji e personalizuar, social media, content, performance marketing, web, SEO, CRM dhe analytics.</span><span class="pl-k">Fokusi kryesor</span></a></li>
<li><a href="/travel"><span class="pl-t">Travel &amp; Tourism</span><span class="pl-d">Marketing për turizëm, rritje për hoteleri, destinacione, shërbime udhëtimi dhe shpërndarje media.</span><span class="pl-k">Tërhiq, konverto, ruaj</span></a></li>
<li><a href="/teknologji"><span class="pl-t">IT, Cybersecurity &amp; AI</span><span class="pl-d">Teknologji web, zgjidhje IT, cybersecurity, chatbots me AI, CRM dhe automatizim.</span><span class="pl-k">Infrastrukturë, siguri, automatizim</span></a></li>
</ul>
<div class="nd-g"><div class="nd-l"><h2 class="d3">Çfarë dëshironi të përmirësoni?</h2><p>Na tregoni çfarë dëshironi të arrini. Ju ndihmojmë të zgjidhni shërbimet që ju duhen.</p></div>
<ul class="nd">
<li><a href="/marketing#digital"><b>Na duhen më shumë klientë</b><span>Strategji, paid media, lead generation</span></a></li>
<li><a href="/marketing#web"><b>Website-i nuk po performon</b><span>Web, UX, konvertim</span></a></li>
<li><a href="/marketing#seo"><b>Duam më shumë dukshmëri në Google</b><span>SEO, local SEO, Google Business Profile</span></a></li>
<li><a href="/teknologji#ai"><b>Humbasim kohë me procese manuale</b><span>AI, CRM, workflow automation</span></a></li>
<li><a href="/teknologji#it"><b>Na duhet infrastrukturë IT më e mirë</b><span>Konsulencë IT, infrastrukturë, mbështetje teknike</span></a></li>
<li><a href="/teknologji#cyber"><b>Duam siguri më të fortë dixhitale</b><span>Assessment, hardening, cybersecurity</span></a></li>
</ul></div>
</div></section>
<section class="sec why"><div class="w">
<p class="why-s"><span>Marketingu dhe teknologjia, në të njëjtin ekip.</span> Nga përmbajtja dhe reklamat te faqja web dhe automatizimi, i koordinojmë shërbimet që të punojnë së bashku për biznesin tuaj.</p>
<ul class="why-g">
<li><h3>I ndërtuar sipas biznesit</h3><p>Fillojmë me diagnostikimin dhe objektivin e biznesit, jo me një listë fikse shërbimesh.</p></li>
<li><h3>Marketing + Technology</h3><p>Strategjia, kreativiteti, reklamimi, web-i, CRM dhe teknologjia trajtohen si një sistem.</p></li>
<li><h3>Matja e integruar</h3><p>Tracking, analytics dhe KPI-të planifikohen që nga fillimi për vendimmarrje më të mirë.</p></li>
<li><h3>Ndërtuar për t’u zgjeruar</h3><p>Proceset dhe infrastruktura mund të evoluojnë drejt automatizimit dhe rritjes së qëndrueshme.</p></li>
</ul></div></section>
<section class="sec md-t"><div class="w">${sh('Fotografi &amp; video për evente.', 'Fotografim profesional, video dhe montazh për gender reveal, ditëlindje, fejesa, pagëzime, dasma dhe Drone Show.')}
<div class="md-g">
<a class="md-c night" href="/media">${drones('dr')}<span class="md-k">Drone Show</span><b>200, 300 ose 500 dronë</b><span>Shfaqje me dronë deri në 15 minuta.</span><span class="md-p">Nga <b>6.000</b> ALL / dron</span></a>
<a class="md-c" href="/media"><span class="md-k">Evente</span><b>Dasma, fejesa, pagëzime, ditëlindje</b><span>Fotografim profesional, video dhe montazh, edhe për Baby Gender Reveal.</span><span class="md-p">Nga <b>15.000</b> ALL</span></a>
</div></div></section>
${scanner}
${cta()}
${next('/marketing', 'Marketing')}`,
});

page({
  file: 'marketing.html', key: 'marketing', shape: 'rise', nav: 'sherbimet',
  title: 'Marketing Dixhital, Faqe Web & SEO në Tiranë | ALTUS',
  desc: 'Strategji marketingu dixhital, social media, Google dhe Meta Ads, faqe web, dyqane online dhe SEO për biznese në Tiranë. Konsultë fillestare falas.',
  body: `${hero({ crumb: '<span>Shërbimet</span><span aria-hidden="true">/</span><span>Marketing</span>', h: 'Bëjeni biznesin tuaj më të njohur.', lead: 'Ktheni interesin në kërkesa nga klientët me Digital Marketing, Web &amp; E&#8209;commerce dhe SEO.', acts: `<ul class="jl"><li>${lnk('#digital', 'Digital Marketing')}</li><li>${lnk('#web', 'Web &amp; E-commerce')}</li><li>${lnk('#seo', 'SEO')}</li></ul>` })}
${svBlock('digital', 'digital')}
${svBlock('web', 'web', lnk('/punet', 'Shiko punët'))}
${svBlock('seo', 'seo', lnk('/scanner', 'Website scanner falas'))}
${band(['Digital Marketing', 'Web &amp; E-commerce', 'SEO'])}
<section class="sec wk-s"><div class="w">${sh('Disa nga punët për klientët tanë.', 'Faqe web, marketing dhe prezencë dixhitale për biznese shqiptare.')}<div class="wg g3">${['jeclaire', 'mappa', 'llaha'].map((k) => workCard(W[k], 3)).join('')}</div></div></section>
${cta()}
${next('/travel', 'Travel &amp; Tourism')}`,
});

page({
  file: 'travel.html', key: 'travel', shape: 'horizon', nav: 'sherbimet',
  title: 'Marketing Turizmi për Hotele & Destinacione | ALTUS',
  desc: 'Marketing turizmi për Shqipërinë dhe Ballkanin: hotele, resorte, destinacione dhe operatorë turistikë. Strategji, media dhe teknologji për më shumë rezervime.',
  body: `${hero({ crumb: '<span>Shërbimet</span><span aria-hidden="true">/</span><span>Travel &amp; Tourism</span>', h: 'Marketing për turizëm.', lead: 'Tërhiqni më shumë turistë dhe shtoni mundësitë për rezervime.', acts: btn(BOOK, 'Kërko strategji turizmi') })}
<section class="sec"><div class="w">${sh('Tërhiq. Konverto. Ruaj.', 'Rrugëtimi i rezervimit.')}
<ol class="fn"><li><b>Tërhiq</b><span>Content, search, social, paid media</span></li><li><b>Konverto</b><span>Website, booking funnel, WhatsApp</span></li><li><b>Ruaj</b><span>CRM, email, remarketing</span></li></ol></div></section>
${band(['Hoteleri', 'Destinacione', 'Rezervime'])}
<section class="sec"><div class="w sb-g">
<div class="sb-l"><h2 class="d2">Çfarë mund të kombinojmë.</h2></div>
<div class="sb-r"><ul class="sb-i">${['Strategji turizmi', 'Social Media', 'Paid Media', 'Content Production për travel', 'SEO', 'Optimizim website &amp; booking', 'Fushata influencer &amp; PR', 'Analytics'].map((t) => `<li>${t}</li>`).join('')}</ul></div>
</div></section>
<section class="sec tm" id="media"><div class="w">${sh('Strategji, content dhe shpërndarje.', 'Fushatat relevante të turizmit mund të shtrihen në ekosistemin Altus Travel Media kur kjo i shton vlerë audiencës dhe objektivit.')}
<ul class="tm-l">
<li><a href="https://www.facebook.com/travel.magazine.balkans" target="_blank" rel="noopener"><b>Travel Magazine Albania &amp; Balkans</b><span>Brand editorial travel media i fokusuar në Shqipëri dhe Ballkan.</span><em>Vizito platformën</em></a></li>
<li><a href="https://www.travelthebalkans.com/" target="_blank" rel="noopener"><b>TravelTheBalkans.com</b><span>Destinacione, eksperienca, hospitality dhe travel stories nga Ballkani.</span><em>Vizito platformën</em></a></li>
<li><a href="https://www.inalbania.net/" target="_blank" rel="noopener"><b>InAlbania.net</b><span>Destinacione, kulturë, gastronomi, eksperienca dhe travel guides nga Shqipëria.</span><em>Vizito platformën</em></a></li>
</ul></div></section>
<section class="sec wk-s"><div class="w">${sh('Disa nga punët për klientët tanë.', '')}<div class="wg g3">${['testela', 'bujtina', 'flumen'].map((k) => workCard(W[k], 3)).join('')}</div></div></section>
${cta('Ndërtoni një plan rritjeje për turizmin rreth rrugëtimit real të rezervimit.', 'Na tregoni destinacionin, llojin e biznesit, kanalet aktuale dhe objektivin kryesor. Nuk përdorim shifra të sajuara për trafik, shtrirje media apo performancë.', 'Kërko strategji turizmi')}
${next('/teknologji', 'Teknologji')}`,
});

page({
  file: 'teknologji.html', key: 'teknologji', shape: 'coil', nav: 'sherbimet',
  title: 'Zgjidhje IT, Cybersecurity & AI për Biznesin | ALTUS',
  desc: 'Konsulencë IT, infrastrukturë dhe cloud, cybersecurity audit, AI chatbots, CRM dhe automatizim procesesh për bizneset në Tiranë.',
  body: `${hero({ crumb: '<span>Shërbimet</span><span aria-hidden="true">/</span><span>Teknologji</span>', h: 'Teknologji që e bën më të thjeshtë punën e përditshme.', lead: 'Teknologji web, zgjidhje IT, cybersecurity, chatbots me AI, CRM dhe automatizim.', acts: `<ul class="jl"><li>${lnk('#it', 'Zgjidhje IT')}</li><li>${lnk('#cyber', 'Cybersecurity')}</li><li>${lnk('#ai', 'AI &amp; Automation')}</li></ul>` })}
${svBlock('it', 'it')}
${svBlock('cyber', 'cyber', lnk('/scanner', 'Website scanner falas'))}
${svBlock('ai', 'ai')}
${band(['Infrastrukturë', 'Siguri', 'Automatizim'])}
${scanner}
${cta()}
${next('/punet', 'Punët')}`,
});

page({
  file: 'punet.html', key: 'punet', shape: 's', nav: 'punet',
  title: 'Punët Tona: Faqe Web & Marketing për 16 Biznese | ALTUS',
  desc: 'Faqe web, marketing dhe prezencë dixhitale për biznese shqiptare: klinika, resorte, restorante, taksi, media dhe dyqane online.',
  body: `${hero({ crumb: '<span>Punët</span>', h: 'Disa nga punët për klientët tanë.', lead: 'Faqe web, marketing dhe prezencë dixhitale për biznese shqiptare: klinika, resorte, restorante, taksi, media dhe dyqane online.' })}
<section class="sec wk-s"><div class="w">
<div class="vt"><div class="tg" role="tablist" aria-label="Pamja"><span class="tg-i" aria-hidden="true"></span><button type="button" role="tab" aria-selected="true" data-v="grid">Galeri</button><button type="button" role="tab" aria-selected="false" data-v="list">Listë</button></div><p>16 projekte. Çdo projekt hapet në faqen e klientit.</p></div>
<div class="wg" data-view="grid">${WORKS.map((w, i) => workCard(w, i)).join('')}</div>
<ul class="wl" data-view="list" hidden>${WORKS.map((w) => `<li><a href="${w.u}" target="_blank" rel="noopener" data-img="/assets/work/${w.img}.webp"><b>${w.n}</b><span>${w.d}</span><em>${w.dom}</em></a></li>`).join('')}</ul>
</div></section>
${band(['Klinika', 'Resorte', 'Restorante', 'E-commerce'])}
<section class="sec cl"><div class="w">${sh('Bizneset që na besojnë.', 'Nga klinikat dhe resortet te taksitë, mediat dhe e-commerce.')}${logoWall()}</div></section>
${cta()}
${next('/paketat', 'Paketat')}`,
});

page({
  file: 'paketat.html', key: 'paketat', shape: 'steps', nav: 'paketat',
  title: 'Paketat & Çmimet e Marketingut Dixhital | ALTUS',
  desc: 'Paketa social media nga 35.000 ALL/muaj dhe Altus Growth System me website, SEO, reklama, CRM dhe AI. Krahasoni çmimet dhe rezervoni konsultë falas.',
  body: `${hero({ sm: 1, crumb: '<span>Paketat</span>', h: 'Zgjidhni pikënisjen e duhur për biznesin.', lead: 'Konsultë fillestare falas: 20–30 minuta për të kuptuar nevojat, objektivat dhe hapat e ardhshëm.' })}
${packages(false)}
${band(['Diagnose', 'Build', 'Grow', 'Scale'])}
${cta()}
${next('/media', 'Media')}`,
});

page({
  file: 'media.html', key: 'media', shape: 'ring', nav: 'media',
  title: 'Fotografi & Video për Dasma, Evente & Drone Show | ALTUS',
  desc: 'Fotografim profesional, video dhe montazh për dasma, fejesa, pagëzime, ditëlindje dhe gender reveal, si dhe Drone Show me 200, 300 ose 500 dronë.',
  body: `${hero({ crumb: '<span>Media</span>', h: 'Fotografi &amp; video për evente.', lead: 'Fotografim profesional, video dhe montazh për gender reveal, ditëlindje, fejesa, pagëzime, dasma dhe Drone Show.', acts: btn('tel:+355692067636', 'Rezervo: 069 206 7636') })}
<section class="sec"><div class="w">
<div class="ds night">${drones('dr')}<div class="ds-t"><p class="md-k">Drone Show</p><h2 class="d2">200, 300 ose 500 dronë.</h2><p>Shfaqje me dronë deri në 15 minuta. Çmimi varion sipas dizajnit dhe kompleksitetit të shfaqjes.</p><p class="md-p">Nga <b>6.000</b> ALL / dron</p></div></div>
${sh('Paketat për evente.', 'Zgjidhni eventin për të parë çfarë përfshin.', 'ev-h')}
<ul class="ev">${EVENTS.map(([n, s, p, q, items], i) => `<li><button class="ev-b" type="button" aria-expanded="false" aria-controls="ev${i}"><span class="ev-n">${n}</span><span class="ev-s">${s}</span><span class="ev-p">${p}</span><span class="ev-x" aria-hidden="true"></span></button><div class="ev-d" id="ev${i}" hidden><p>${q}</p><ul class="ticks">${items.map((t) => `<li>${t}</li>`).join('')}</ul></div></li>`).join('')}</ul>
<p class="note">Çmimet negociohen sipas rastit. Rezervime: <a href="tel:+355692067636">069 206 7636</a>, <a href="tel:+355696887686">069 688 7686</a>, <a href="mailto:info@altus.al">info@altus.al</a></p>
</div></section>
${band(['Foto', 'Video', 'Montazh', 'Dronë'])}
${cta()}
${next('/rreth', 'Rreth nesh')}`,
});

page({
  file: 'rreth.html', key: 'rreth', shape: 'inf', nav: 'rreth',
  title: 'Rreth ALTUS | Ekip Marketingu & Teknologjie në Tiranë',
  desc: 'ALTUS është një kompani rritjeje me bazë në Tiranë që kombinon strategji, marketing, kreativitet, teknologji, AI dhe cybersecurity për bizneset.',
  body: `${hero({ crumb: '<span>Rreth nesh</span>', h: 'Një ekip marketingu dhe teknologjie në Tiranë.', lead: 'Ndihmojmë bizneset të prezantohen më mirë, të gjejnë klientë dhe të përmirësojnë mënyrën si punojnë. Bashkojmë marketingun dixhital, përmbajtjen dhe teknologjinë sipas nevojave të çdo projekti.', acts: btn('/kontakt', 'Nis një bisedë') })}
<section class="sec sv"><div class="w">${sh('Një kompani. Tre shtylla plotësuese.', 'Struktura jonë na lejon të kombinojmë ekspertizën e duhur pa e futur çdo klient në të njëjtën zgjidhje.')}
<ul class="pl">
<li><a href="/marketing"><span class="pl-t">Digital Marketing</span><span class="pl-d">Strategji e personalizuar, social media, përmbajtje, Performance Marketing, web, SEO, CRM dhe analytics.</span><span class="pl-k">Fokusi kryesor</span></a></li>
<li><a href="/travel"><span class="pl-t">Travel &amp; Tourism</span><span class="pl-d">Marketing për turizëm, rritje për hoteleri, destinacione, shërbime udhëtimi dhe kanalet tona media.</span><span class="pl-k">Turizëm &amp; hoteleri</span></a></li>
<li><a href="/teknologji"><span class="pl-t">IT, Cybersecurity &amp; AI</span><span class="pl-d">Teknologji web, zgjidhje IT, Cybersecurity, chatbots me AI, CRM dhe automatizim të proceseve të punës.</span><span class="pl-k">Teknologji</span></a></li>
</ul></div></section>
<section class="sec"><div class="w">${sh('Fillojmë duke njohur biznesin tuaj.', 'Kuptojmë situatën, përcaktojmë prioritetet dhe hartojmë një plan pune të përshtatshëm për ju.')}
<ol class="steps">
<li><b>Diagnostiko para se të propozosh</b><span>Nisemi nga biznesi, tregu, rrugëtimi i klientit dhe gjendja aktuale dixhitale.</span></li>
<li><b>Ndërto planin e rritjes</b><span>Prioritetet e menjëhershme, 30–90 ditore dhe afatgjata përcaktohen para zgjerimit të ekzekutimit.</span></li>
<li><b>Mat atë që ka rëndësi</b><span>Leads, konvertimet, fitimi i klientëve dhe rezultatet e biznesit kanë më shumë rëndësi se metrikat sipërfaqësore.</span></li>
</ol></div></section>
<section class="sec gs" data-gs><div class="w gs-g">
<div class="gs-l"><p class="md-k">Altus Growth System</p><h2 class="d2">Një plan i qartë, nga ideja te zbatimi.</h2><p class="lead">Njohim biznesin tuaj, përcaktojmë prioritetet dhe zbatojmë planin. Më pas ndjekim rezultatet dhe përmirësojmë punën në vazhdimësi.</p><p class="gs-m">Strategji e personalizuar. Matje reale. Përmirësim i vazhdueshëm.</p></div>
<ol class="gs-r"><span class="gs-line" aria-hidden="true"><i></i></span>${GS.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ol>
</div></section>
${band(['Marketing', 'Teknologji', 'Rritje'])}
<section class="sec"><div class="w">${sh('Një ekip i strukturuar rreth punës.', 'Strategjia, komunikimi me klientin, Performance Marketing, teknologjia dhe produksioni koordinohen rreth nevojave të çdo angazhimi.')}
<ul class="cap">
<li><b>Strategji &amp; Teknologji</b><span>Web development, arkitekturë IT, AI, automatizim dhe Cybersecurity.</span></li>
<li><b>Marketing &amp; Marrëdhënie me Klientin</b><span>Marketing në terren, komunikim me klientin, planifikim dhe koordinim.</span></li>
<li><b>Performance &amp; Analytics</b><span>Google Ads, Meta Ads, tracking, optimizim dhe raportim.</span></li>
<li><b>Kreativitet &amp; Produksion</b><span>Dizajn grafik, krijim përmbajtjeje, fotografi, video dhe produksion me drone.</span></li>
</ul></div></section>
<section class="sec ind" id="industrite"><div class="w">${sh('Zgjidhje për industri, të ndërtuara rreth biznesit tuaj.', 'Çdo industri ka mënyrën e vet se si klientët kërkojnë, vendosin, blejnë, rezervojnë dhe ndërveprojnë me teknologjinë. Qasja jonë përshtatet me këtë realitet.')}
<ul class="ind-g" lang="en">${INDUSTRIES.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul></div></section>
<section class="sec base"><div class="w base-g">
<div><h2 class="d2">Na gjeni në Tiranë.</h2><p class="lead">Altus operon nga Garden Building, Rruga e Kavajës, Tiranë, me stacione pune, pajisje produksioni dhe infrastrukturë të dedikuar për ruajtjen e të dhënave.</p></div>
<address><b>Garden Building</b><span>Rruga e Kavajës<br>Tiranë, Shqipëri</span>${lnk('/kontakt', 'Kontakto Altus')}</address>
</div></section>
${cta('Nisemi nga problemi i biznesit.', 'Ju ndihmojmë të përcaktoni nëse pika e duhur e nisjes është marketingu, teknologjia, automatizimi, apo një kombinim i tyre.', 'Konsultë falas')}
${next('/kontakt', 'Kontakt')}`,
});

page({
  file: 'kontakt.html', key: 'kontakt', shape: 'a', nav: 'kontakt',
  title: 'Kontakt | ALTUS, Agjenci Marketingu në Tiranë',
  desc: 'Kontaktoni ALTUS për marketing dixhital, faqe web, SEO, IT ose cybersecurity. Garden Building, Rruga e Kavajës, Tiranë. Tel. +355 69 206 7636.',
  body: `${hero({ crumb: '<span>Kontakt</span>', h: 'Si mund t’ju ndihmojmë?', lead: 'Na tregoni çfarë keni në mendje për biznesin tuaj. Së bashku përcaktojmë çfarë ju duhet dhe nga të fillojmë.', acts: btn(BOOK, 'Rezervoni konsultën') + `<p class="clock">Tiranë, ora tani <b data-clock>--:--</b></p>` })}
<section class="sec"><div class="w">${sh('Zgjidhni mënyrën që i përshtatet bisedës.', 'Të gjitha kanalet të çojnë te i njëjti ekip, pa ndërmjetës dhe pa pritje në radhë.')}
<ul class="chn">
<li><a href="mailto:info@altus.al"><span class="md-k">Email</span><b>info@altus.al</b><span>Shkruani kur t’ju përshtatë. I njëjti ekip i përgjigjet, zakonisht brenda pak orësh pune.</span></a></li>
<li><a href="tel:+355692067636"><span class="md-k">Telefon</span><b>+355 69 206 7636</b><span>Biseda e parë është e shkurtër dhe pa pagesë: 15 minuta për situatën dhe objektivin.</span></a></li>
<li><a href="https://www.google.com/maps/search/?api=1&amp;query=Garden+Building+Rruga+e+Kavaj%C3%ABs+Tiran%C3%AB" target="_blank" rel="noopener"><span class="md-k">Në Tiranë</span><b>Garden Building</b><span>Na gjeni në Garden Building, Rruga e Kavajës. Rezervoni një takim para se të vini.</span></a></li>
</ul></div></section>
<section class="sec"><div class="w">${sh('Nga mesazhi te plani, pa surpriza.', 'E njëjta rrjedhë për email, telefon dhe formular, e qartë që në hapin e parë.')}
<ol class="steps s4">
<li><b>Përgjigja</b><span>Ju kontaktojmë brenda pak orësh pune, me pyetjet e duhura, jo me broshura.</span></li>
<li><b>Biseda e parë</b><span>15–20 minuta pa pagesë: situata, objektivi dhe mundësitë reale.</span></li>
<li><b>Plani</b><span>Hapi i parë konkret, me përmbajtje, përgjegjësi dhe afat.</span></li>
<li><b>Vendimi</b><span>Ritmin dhe nëse do të fillojmë e vendosni ju, pa detyrim.</span></li>
</ol></div></section>
${cta('Çdo projekt niset me një bisedë të qartë.', 'Tregoni situatën dhe objektivin, ju tregojmë hapin e parë më të shpejtë drejt tij.', 'Rezervoni konsultën')}
${next('/', 'Kreu')}`,
});

page({
  file: 'book-consultation.html', key: 'rezervo', shape: 'rise', nav: 'kontakt',
  title: 'Rezervoni një konsultë falas | ALTUS',
  desc: 'Rezervoni një konsultë falas me ALTUS për marketing dixhital, web, SEO ose zgjidhje IT. Zgjidhni orarin në kalendar ose na tregoni për projektin.',
  body: `${hero({ sm: 1, crumb: '<span>Rezervo konsultën</span>', h: 'Rezervoni një konsultë për biznesin tuaj.', lead: 'Na tregoni situatën aktuale dhe rezultatin që kërkoni. Këtë informacion do ta përdorim për ta bërë bisedën e parë sa më konkrete.', acts: btn('#kalendari', 'Shiko oraret') + lnk('#forma', 'Na tregoni për projektin') })}
<section class="sec" id="kalendari"><div class="w bk">
<div class="bk-t">${sh('Rezervo një konsultë', 'Shiko oraret e disponueshme në kalendarin tonë.')}<p class="bk-n">Hapja e kalendarit nuk do të thotë që takimi është rezervuar. Konfirmimi jepet pasi përfundoni rezervimin.</p></div>
<div class="cal" data-cal="${CAL}"><div class="cal-in"><p class="md-k">Kalendari</p><b>Zgjidhni ditën dhe orën që ju përshtatet.</b><div class="acts"><button class="btn" type="button" data-cal-open>Hap kalendarin</button><a class="lnk" href="${CAL}" target="_blank" rel="noopener">Hape në dritare të re</a></div></div></div>
</div></section>
<section class="sec sec-p" id="forma"><div class="w lf-w">${sh('Na tregoni për projektin', 'Plotësoni formularin dhe ju kontaktojmë brenda pak orësh pune.')}${leadForm}</div></section>
<section class="sec"><div class="w">${sh('Zgjidhni mënyrën që i përshtatet bisedës.', 'Të gjitha kanalet të çojnë te i njëjti ekip, pa ndërmjetës dhe pa pritje në radhë.')}${CHANNELS}</div></section>
${next('/kontakt', 'Kontakt')}`,
});

page({
  file: 'scanner.html', key: 'skaner', shape: 'coil', nav: 'sherbimet',
  title: 'Website Scanner Falas: SEO, Siguri & Shpejtësi | ALTUS',
  desc: 'Skanoni falas website-in tuaj dhe zbuloni në 30 sekonda çfarë mund të përmirësoni për SEO, siguri, shpejtësi dhe më shumë.',
  body: `${hero({ sm: 1, crumb: '<span>Website scanner</span>', h: 'Skano website-in tënd falas.', lead: 'Zbulo në 30 sekonda çfarë mund të përmirësosh për SEO, siguri, shpejtësi dhe më shumë.' })}
<section class="sec sec-p" id="skaneri"><div class="w">${scannerApp}</div></section>
${cta()}
${next('/marketing', 'Marketing')}`,
});

for (const [name, key, h] of [['privacy-policy', 'privatesia', 'Politika e Privatësisë'], ['cookie-policy', 'cookies', 'Politika e Cookies']]) {
  page({
    file: `legal/${name}.html`, key, shape: 'inf', nav: '',
    title: `${h} | ALTUS`,
    desc: key === 'privatesia' ? 'Si i mbledh, përdor dhe mbron Altus të dhënat personale të vizitorëve dhe klientëve, dhe si mund t’i ushtroni të drejtat tuaja.' : 'Si përdor altus.al cookies dhe ruajtjen lokale, dhe si mund t’i ndryshoni zgjedhjet tuaja.',
    body: `${hero({ sm: 1, crumb: `<span>${h}</span>`, h, lead: 'Altus, Garden Building, Rruga e Kavajës, Tiranë.' })}
<section class="sec sec-p"><div class="w"><article class="legal" data-legal="${name}">${legalHtml(name, 'sq')}</article></div></section>`,
  });
}

/* ---------------- sitemap and robots ---------------- */
const PRI = { home: '1.0', marketing: '0.9', teknologji: '0.9', travel: '0.8', paketat: '0.8', punet: '0.7', media: '0.7', rreth: '0.6', kontakt: '0.7', rezervo: '0.7', skaner: '0.6', privatesia: '0.2', cookies: '0.2' };
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${SITEMAP.flatMap(({ url, key, enUrl }) => [url, enUrl].map((loc) => `<url><loc>${loc}</loc><xhtml:link rel="alternate" hreflang="sq" href="${url}"/><xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/><priority>${PRI[key] || '0.5'}</priority></url>`)).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), INDEX ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` : 'User-agent: *\nAllow: /\n');

/* ---------------- English version ---------------- */
import('./i18n.mjs').then((m) => m.buildEnglish({ BUILT, OUT, SITE, legalHtml, ensureDir }));
