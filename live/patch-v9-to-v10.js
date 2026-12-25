// altus.al v9 -> v10 (25 Dec 2026): every package group is visible, all events are listed on the home page.
// Works on the raw page files (with the PHP guard and placeholders) and on the rendered HTML alike.
function altusV10(files) {
  const need = (ok, what) => { if (!ok) throw new Error('v10: ' + what); };
  const one = (s, a, b, what) => { need(s.split(a).length === 2, what + ' x' + (s.split(a).length - 1)); return s.replace(a, () => b); };
  const between = (s, a, b, what) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); need(i >= 0 && j > i, what); return [i, j]; };
  const T = {
    sq: { aria: 'Paketat', nav: [['paketat-social', 'Social media', 'nga 35.000 ALL / muaj'], ['paketat-rritja', 'Rritja e biznesit', 'nga 80.000 ALL / muaj'], ['media-paketat', 'Evente &amp; dronë', 'nga 15.000 ALL']], social: 'Menaxhim social media', growth: 'Paketat për rritjen e biznesit' },
    en: { aria: 'Packages', nav: [['paketat-social', 'Social media', 'from 35.000 ALL / month'], ['paketat-rritja', 'Business growth', 'from 80.000 ALL / month'], ['media-paketat', 'Events &amp; drones', 'from 15.000 ALL']], social: 'Social media management', growth: 'Business growth packages' },
  };
  const packages = (s, L) => {
    const t = T[L];
    const [i, j] = between(s, '<div class="pk-bar">', '<div class="pk-g" data-g="s">', 'package bar');
    const lead = s.slice(i, j).match(/data-s="([^"]*)" data-p="([^"]*)"/);
    need(lead, 'package intro texts');
    const [k, m] = between(s, '<div class="pk-g" data-g="p" hidden>', '<div class="pk-dots" aria-hidden="true"><i></i><i></i><i></i></div>', 'growth cards');
    const dots = '<div class="pk-dots" aria-hidden="true"><i></i><i></i><i></i></div>';
    const group = (id, h, p, cards) => `<div class="pk-gr" id="${id}"><div class="pk-gh"><h2 class="pk-gt">${h}</h2><p class="pk-ld">${p}</p></div>\n${cards.trim()}\n${dots}</div>\n`;
    const nav = `<nav class="pk-j" aria-label="${t.aria}">${t.nav.map(([id, b, p]) => `<a href="#${id}"><b>${b}</b><span>${p}</span></a>`).join('')}</nav>\n`;
    return s.slice(0, i) + nav + group('paketat-social', t.social, lead[1], s.slice(j, k)) + group('paketat-rritja', t.growth, lead[2], s.slice(k, m).replace(' hidden>', '>')) + s.slice(m + dots.length).replace(/^\n/, '');
  };
  const events = (home, pk) => {
    const [a, b] = between(pk, '<section class="sec pk-md" id="media-paketat">', '</section>', 'media packages');
    const media = pk.slice(a, b);
    const lead = media.match(/<p class="lead">[\s\S]*?<\/p>/)[0];
    const list = media.slice(media.indexOf('<ul class="ev">'));
    need((list.match(/class="ev-b"/g) || []).length === 7, 'seven event packages');
    const [i, j] = between(home, '<section class="sec md-t">', '</section>', 'home events');
    const title = home.slice(i, j).match(/<h2 class="d2">[\s\S]*?<\/h2>/)[0];
    return home.slice(0, i) + `<section class="sec md-t pk-md" id="media-paketat"><div class="w">\n<header class="sh ev-h">${title}${lead}</header>\n${list}` + home.slice(j);
  };
  const out = {};
  for (const [p, s] of Object.entries(files)) {
    if (/\.html/.test(p)) { need(s.includes('?v=v9'), p + ' is not v9'); out[p] = s.split('?v=v9').join('?v=v10'); }
    else out[p] = s;
  }
  const key = (re) => Object.keys(out).find((p) => re.test(p));
  for (const L of ['sq', 'en']) {
    const pre = L === 'en' ? '(^|/)en/' : '^(?!.*(^|/)en/).*';
    const h = key(new RegExp(pre + 'index\\.html')), k = key(new RegExp(pre + 'paketat\\.html'));
    need(h && k, L + ' pages');
    out[h] = packages(events(out[h], out[k]), L);
    out[k] = packages(out[k], L);
  }
  const js = key(/site\.js$/), css = key(/site\.css$/);
  const [x, y] = between(out[js], 'function(e){l(".pk",e).forEach(function(e){', 'h.push(p(window,"resize",d))})}(t)', 'package script');
  out[js] = out[js].slice(0, x) + 'function(e){l(".pk-gr",e).forEach(function(e){var t=c(".pk-g",e),n=l(".pk-dots i",e);function r(){if(n.length){for(var e=t.children,a=t.scrollLeft+t.clientWidth/2,i=0,o=1e9,s=0;s<e.length;s++){var d=Math.abs(e[s].offsetLeft+e[s].offsetWidth/2-a);d<o&&(o=d,i=s)}n.forEach(function(e,t){e.classList.toggle("on",t===i)})}}t.addEventListener("scroll",r,{passive:!0});var u=c(".hot",t);u&&t.scrollWidth>t.clientWidth+4&&(t.scrollLeft=u.offsetLeft-(t.clientWidth-u.offsetWidth)/2),r(),h.push(p(window,"resize",r))})}(t)' + out[js].slice(y + 'h.push(p(window,"resize",d))})}(t)'.length);
  need(!out[css].includes('.pk-gr'), 'styles already patched');
  out[css] = out[css].replace(/\s*$/, '\n') + `
/* 2026-12-25 every package group is visible; quick links to the three families */
.pk-j{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:clamp(40px,5vw,76px)}
.pk-j a{display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-height:76px;padding:12px;border-radius:16px;background:rgba(255,255,255,.14);line-height:1.2;transition:background .3s}
.pk-j b{font-size:14px;font-weight:650}
.pk-j span{font-size:12.5px;color:rgba(255,255,255,.82)}
@media (hover:hover){.pk-j a:hover{background:rgba(255,255,255,.26)}}
@media (min-width:700px){.pk-j{gap:14px}.pk-j a{min-height:0;padding:18px 22px;border-radius:20px}.pk-j b{font-size:18px}.pk-j span{font-size:15px}}
.pk-gr+.pk-gr{margin-top:clamp(60px,8vw,130px)}
.pk-gh{display:grid;gap:12px;margin-bottom:clamp(20px,3.4vw,56px)}
.pk-gt{max-width:14em;font-weight:600;font-stretch:107%;font-size:clamp(28px,3.6vw,54px);line-height:1.04;letter-spacing:-.03em}
.pk-gh .pk-ld{min-height:0}
@media (min-width:1000px){.pk-gh{grid-template-columns:7fr 5fr;align-items:end;gap:48px}}
`;
  return out;
}
if (typeof module !== 'undefined') module.exports = altusV10;
