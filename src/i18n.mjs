// English version: built from the Albanian pages with a phrase dictionary (i18n/en.json)
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DICT = new URL('./i18n/en.json', import.meta.url);
const TEXT_ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'data-s', 'data-p'];
const LETTER = /[A-Za-zÀ-ɏ]/;
const norm = (t) => t.replace(/\s+/g, ' ').trim();
const enOf = (p) => (p === '/' ? '/en' : '/en' + p);

export function buildEnglish({ BUILT, OUT, SITE, legalHtml, ensureDir }) {
  const dict = existsSync(DICT) ? JSON.parse(readFileSync(DICT, 'utf8')) : {};
  const missing = new Map();
  const tr = (t, where) => {
    const k = norm(t);
    if (!k || !LETTER.test(k)) return t;
    if (Object.prototype.hasOwnProperty.call(dict, k)) return t.match(/^\s*/)[0] + dict[k] + t.match(/\s*$/)[0];
    if (!missing.has(k)) missing.set(k, where);
    return t;
  };
  const enHref = (h) => {
    if (!h || h[0] !== '/' || h.startsWith('//') || h.startsWith('/assets') || h.startsWith('/wp-') || h === '/en' || h.startsWith('/en/') || h.startsWith('/en?') || h.startsWith('/en#')) return h;
    const m = h.match(/^([^?#]*)(.*)$/);
    return enOf(m[1] || '/') + m[2];
  };
  const enUrlOf = (u) => {
    if (typeof u !== 'string' || !u.startsWith(SITE + '/') || u.includes('/assets/') || u.startsWith(SITE + '/#')) return u;
    return SITE + enHref(u.slice(SITE.length));
  };
  const mapLd = (v, key) => {
    if (Array.isArray(v)) return v.map((x) => mapLd(x, key));
    if (v && typeof v === 'object') { const site = /#(organization|website|logo)$/.test(v['@id'] || ''); const o = {}; for (const k of Object.keys(v)) o[k] = k === '@type' || k === '@context' || (site && k === 'url') ? v[k] : mapLd(v[k], k); return o; }
    if (typeof v !== 'string') return v;
    if (key === 'inLanguage') return 'en';
    if (/^https?:\/\//.test(v) || /^[+\d]/.test(v) || /@/.test(v)) return enUrlOf(v);
    return tr(v, 'json-ld');
  };

  for (const b of BUILT) {
    let h = b.html;
    const keep = [];
    const hold = (x) => `\u0000${keep.push(x) - 1}\u0000`;
    // legal text: swap in the published English version
    h = h.replace(/(<article class="legal" data-legal="([^"]+)">)[\s\S]*?(<\/article>)/, (m, open, name, close) => open + hold(legalHtml(name, 'en')) + close);
    // structured data
    h = h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => hold(`<script type="application/ld+json">${JSON.stringify(mapLd(JSON.parse(j))).replace(/</g, '\\u003c')}</script>`));
    // chat settings point to the English pages
    h = h.replace('"privacyUrl":"/legal/privacy-policy","contactUrl":"/kontakt"', '"privacyUrl":"/en/legal/privacy-policy","contactUrl":"/en/kontakt"');
    // language switch: back to the Albanian page
    h = h.replace(`<a class="hd-en" href="${b.enPath}" lang="en" hreflang="en">EN</a>`, hold(`<a class="hd-en" href="${b.path}" lang="sq" hreflang="sq">SQ</a>`));
    h = h.replace(`<a class="mn-en" href="${b.enPath}" lang="en" hreflang="en">English</a>`, hold(`<a class="mn-en" href="${b.path}" lang="sq" hreflang="sq">Shqip</a>`));
    const parts = h.split(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>|\u0000\d+\u0000)/);
    for (let i = 0; i < parts.length; i++) {
      const t = parts[i];
      if (!t) continue;
      if (t[0] === '\u0000' || t.startsWith('<!--') || /^<(script|style)\b/i.test(t)) continue;
      if (t[0] !== '<') { parts[i] = tr(t, b.file); continue; }
      let tag = t;
      if (/^<html\b/.test(tag)) tag = tag.replace('lang="sq"', 'lang="en"');
      for (const a of TEXT_ATTRS) tag = tag.replace(new RegExp(`(\\s${a}=")([^"]*)(")`), (m, p1, v, p3) => p1 + tr(v, b.file + ' @' + a) + p3);
      if (/^<meta\b/.test(tag)) {
        if (/name="description"|name="twitter:(title|description)"|property="og:(title|description|image:alt)"/.test(tag)) tag = tag.replace(/(\scontent=")([^"]*)(")/, (m, p1, v, p3) => p1 + tr(v, b.file + ' meta') + p3);
        if (/property="og:url"/.test(tag)) tag = tag.replace(b.url + '"', b.enUrl + '"');
        if (/property="og:locale"/.test(tag)) tag = tag.replace('sq_AL', 'en_US');
      }
      if (/^<link\b[^>]*rel="canonical"/.test(tag)) tag = tag.replace(b.url + '"', b.enUrl + '"');
      if (/^<option\b/.test(tag)) tag = tag.replace(/(\svalue=")([^"]+)(")/, (m, p1, v, p3) => p1 + tr(v, b.file + ' @value') + p3);
      if (/^<(a|form)\b/.test(tag)) tag = tag.replace(/(\s(?:href|action)=")([^"]*)(")/, (m, p1, v, p3) => p1 + enHref(v) + p3);
      if (/name="_wp_http_referer"/.test(tag)) tag = tag.replace('value="/book-consultation/"', 'value="/en/book-consultation/"');
      if (/name="lang" value="sq"/.test(tag)) tag = tag.replace('value="sq"', 'value="en"');
      parts[i] = tag;
    }
    h = parts.join('').replace(/\u0000(\d+)\u0000/g, (m, n) => keep[+n]);
    const file = b.file === 'index.html' ? 'en/index.html' : 'en/' + b.file;
    ensureDir(file);
    writeFileSync(join(OUT, file), h);
  }
  if (missing.size) {
    console.log(`i18n: ${missing.size} phrases without an English version`);
    if (process.env.I18N_MISSING) writeFileSync(process.env.I18N_MISSING, JSON.stringify(Object.fromEntries(missing), null, 1));
  }
}
