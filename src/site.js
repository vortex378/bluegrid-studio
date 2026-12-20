/* ALTUS concept v4.1 — routing, intro, curtain transitions and scroll choreography */
(function () {
  'use strict';
  var d = document, html = d.documentElement, body = d.body;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }
  var FX = !!(G && ST && !RM);
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }
  function GL() { return window.ALTGL || null; }
  function esc(w) { return w.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var cleanups = [];
  function on(el, ev, fn, opt) { el.addEventListener(ev, fn, opt); return function () { el.removeEventListener(ev, fn, opt); }; }
  function norm(p) { p = (p || '/').replace(/\.html$/, '').replace(/\/index$/, '/'); if (p.length > 1) p = p.replace(/\/+$/, ''); return p || '/'; }
  var NAMES = { '/': 'Kreu', '/marketing': 'Marketing', '/travel': 'Travel & Tourism', '/teknologji': 'Teknologji', '/punet': 'Punët', '/paketat': 'Paketat', '/media': 'Media', '/rreth': 'Rreth nesh', '/kontakt': 'Kontakt' };

  /* smooth scroll on desktop only; touch keeps native scrolling */
  var lenis = null;
  if (window.Lenis && FINE && !RM) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    if (G) { G.ticker.add(function (t) { lenis.raf(t * 1000); }); G.ticker.lagSmoothing(0); }
    else { (function loop(t) { lenis.raf(t); requestAnimationFrame(loop); })(0); }
    if (ST) lenis.on('scroll', ST.update);
  }
  function hdH() { return innerWidth >= 900 ? 76 : 64; }
  function goTo(target, instant) {
    var y = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - hdH();
    if (lenis) lenis.scrollTo(y, { immediate: !!instant, duration: 1.2 });
    else window.scrollTo({ top: y, behavior: instant || RM ? 'auto' : 'smooth' });
  }

  /* header and the ribbon follow the scroll */
  var hd = $('#hd'), lastY = window.scrollY, heroEl = null, ctaEl = null, cv = d.getElementById('gl');
  function frameGL() {
    var gl = GL(); if (!gl || !gl.frame) return;
    var ch = (cv && cv.clientHeight) || innerHeight || 1, hi = heroEl && $('.hero-in', heroEl), ci = ctaEl && $('.cta-in', ctaEl);
    gl.frame(heroEl ? heroEl.offsetHeight / ch : 1, hi ? (hi.offsetTop + hi.offsetHeight) / ch : 0.42);
    if (ci && gl.frameEnd) gl.frameEnd((ci.offsetTop + ci.offsetHeight) / ch);
  }
  function onScroll() {
    var y = window.scrollY;
    hd.classList.toggle('sc', y > 24);
    if (!body.classList.contains('mo')) {
      if (y > lastY + 6 && y > 320) hd.classList.add('hide');
      else if (y < lastY - 6 || y < 320) hd.classList.remove('hide');
    }
    lastY = y;
    var gl = GL();
    if (gl) {
      var p = y / ((heroEl && heroEl.offsetHeight) || innerHeight), q = 0;
      if (ctaEl) { var r = ctaEl.getBoundingClientRect(); q = r.bottom < 0 ? 0 : Math.max(0, Math.min(2, (innerHeight - r.top) / innerHeight)); }
      gl.scroll(p); if (gl.end) gl.end(q);
      gl.run((p < 1.25 || q > 0) && !d.hidden);
    }
  }
  on(window, 'scroll', onScroll, { passive: true });

  /* menu */
  var mb = $('#mb'), mn = $('#mn'), mt = mb && $('.hd-mt', mb), mnTimer = 0;
  function menu(open, kb) {
    if (!mn) return;
    clearTimeout(mnTimer);
    if (open) {
      mn.hidden = false; void mn.offsetWidth; mn.classList.add('open'); body.classList.add('mo');
      mb.setAttribute('aria-expanded', 'true'); mt.textContent = 'Mbyll';
      html.style.overflow = 'hidden'; if (lenis) lenis.stop();
      if (kb) { var first = $('.mn-l a', mn); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 350); }
    } else {
      mn.classList.remove('open'); body.classList.remove('mo');
      mb.setAttribute('aria-expanded', 'false'); mt.textContent = 'Menu';
      html.style.overflow = ''; if (lenis) lenis.start();
      mnTimer = setTimeout(function () { mn.hidden = true; }, 800);
    }
  }
  if (mb) mb.addEventListener('click', function (e) { menu(!mn.classList.contains('open'), e.detail === 0); });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mn && mn.classList.contains('open')) { menu(false); mb.focus(); }
    if (e.key === 'Tab' && mn && mn.classList.contains('open')) {
      var f = [mb].concat($$('a', mn)), i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  var dd = $('.dd');
  if (dd) {
    var ddb = $('button', dd);
    ddb.addEventListener('click', function () { var o = !dd.classList.contains('open'); dd.classList.toggle('open', o); ddb.setAttribute('aria-expanded', String(o)); });
    d.addEventListener('click', function (e) { if (!dd.contains(e.target)) { dd.classList.remove('open'); ddb.setAttribute('aria-expanded', 'false'); } });
  }
  function markNav(main) {
    var nk = main.getAttribute('data-nav'), path = norm(location.pathname);
    $$('.hd-nav > a').forEach(function (a) { if (a.getAttribute('data-nav') === nk) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (dd) dd.classList.toggle('cur', nk === 'sherbimet');
    $$('.mn-l a, .dd-p a').forEach(function (a) { if (norm(a.getAttribute('href')) === path) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  /* cursor (mouse only) */
  var cur = $('#cur');
  if (cur && FINE && !RM) {
    var cx = -99, cy = -99, mx = -99, my = -99;
    on(window, 'pointermove', function (e) { mx = e.clientX; my = e.clientY; cur.classList.add('on'); }, { passive: true });
    d.addEventListener('pointerover', function (e) {
      var t = e.target.closest ? e.target : null; if (!t) return;
      var work = t.closest('.wc, .wl a'), act = t.closest('a, button, summary, input, label');
      cur.classList.toggle('lbl', !!work); cur.classList.toggle('big', !!act && !work);
    });
    html.addEventListener('mouseleave', function () { cur.classList.remove('on'); });
    (function loop() { cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
  }

  /* split helpers */
  function splitWords(h) {
    if (!h || h.getAttribute('data-split')) return [];
    h.setAttribute('data-split', '1');
    var t = h.textContent.trim(); h.setAttribute('aria-label', t);
    h.innerHTML = t.split(/\s+/).map(function (w) { return '<span class="wd" aria-hidden="true"><span>' + esc(w) + '</span></span>'; }).join(' ');
    var top = null, line = -1;
    $$('.wd', h).forEach(function (s) { var o = s.offsetTop; if (top === null || o > top + 6) { line++; top = o; } s.style.setProperty('--l', line); });
    return $$('.wd > span', h);
  }

  /* hero headline: words rise once */
  function reveal(main) {
    var hero = $('[data-hero]', main); if (!hero) return;
    var h = $('h1[data-words]', hero);
    if (FX) splitWords(h);
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('in'); if (h) h.classList.add('in'); }); });
  }

  /* scroll choreography */
  function initFx(main) {
    if (!FX) return;
    var H = hdH();
    // headings: words rise from a mask as they arrive
    $$('.sh .d2, .sb-l .d2, .nd-l .d3, .scn-t .d3, .cta-h, .gs-l .d2, .base-g .d2, .ds-t .d2', main).forEach(function (h) {
      var w = splitWords(h); if (!w.length) return;
      G.set(w, { yPercent: 112 });
      ST.create({ trigger: h, start: 'top 90%', once: true, onEnter: function () { G.to(w, { yPercent: 0, duration: 1.15, ease: 'expo.out', stagger: 0.045 }); } });
    });
    // supporting text, lists and cards rise in small batches
    var items = $$('.sh .lead, .sb-l .lead, .sb-l .ticks, .sb-l .acts, .sb-k, .nd li, .why-g li, .steps li, .cap li, .ind-g li, .sb-i li, .ev > li, .tm-l li, .fn li, .chn li, .pk-bar, .pk-g .pc, .pk-pol li, .pk-fn, .wg .wc, .md-c, .ds-t > p, .gs-l .lead, .gs-m, .base-g address, .cta-g, .cta-i, .scn-f, .scn-t p, .note, .vt, .lw li', main)
      .concat($$('.ft-t, .ft-g > div, .ft-b'));
    if (items.length) {
      G.set(items, { opacity: 0, y: 34 });
      ST.batch(items, { start: 'top 94%', once: true, onEnter: function (els) { G.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: Math.min(0.08, 0.56 / els.length), overwrite: true }); } });
    }
    // statement: words fill in with the scroll
    var ws = $('.why-s', main);
    if (ws && !ws.getAttribute('data-split')) {
      ws.setAttribute('data-split', '1');
      var t = ws.textContent.trim(); ws.setAttribute('aria-label', t);
      ws.innerHTML = t.split(/\s+/).map(function (w) { return '<span class="fw" aria-hidden="true">' + esc(w) + '</span>'; }).join(' ');
      ws.classList.add('fill');
      G.fromTo($$('.fw', ws), { opacity: 0.13 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: ws, start: 'top 85%', end: 'bottom 40%', scrub: true } });
    }
    // colour sheets open from a card to the full width
    $$('.pk, .why, .gs', main).forEach(function (s) {
      G.fromTo(s, { clipPath: 'inset(0% 4.5% 0% 4.5% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: s, start: 'top 100%', end: 'top 22%', scrub: true } });
    });
    // hero text drifts up and fades while the ribbon flies away
    if (heroEl) {
      var hi = $('.hero-in', heroEl);
      if (hi) G.to(hi, { yPercent: -16, opacity: 0, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: 'bottom top', scrub: true } });
      var hf = $('.hero-ft', heroEl);
      if (hf) G.to(hf, { opacity: 0, ease: 'none', scrollTrigger: { trigger: heroEl, start: 'top top', end: '25% top', scrub: true } });
    }
    // giant words slide against each other
    $$('.mq', main).forEach(function (m) {
      var r = $$('.mq-r', m);
      G.fromTo(r[0], { xPercent: 0 }, { xPercent: -24, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
      if (r[1]) G.fromTo(r[1], { xPercent: -24 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    });
    // drones fly into the A formation
    $$('.dr', main).forEach(function (svg) {
      G.fromTo($$('circle', svg), { x: function () { return (Math.random() - 0.5) * 240; }, y: function () { return (Math.random() - 0.15) * 230; } },
        { x: 0, y: 0, ease: 'power2.out', stagger: { each: 0.003, from: 'random' }, scrollTrigger: { trigger: svg.parentNode, start: 'top 98%', end: 'top 28%', scrub: 1 } });
    });
    // work images drift inside their frames
    $$('.wg .wc-im img', main).forEach(function (img) {
      G.fromTo(img, { yPercent: -6, scale: 1.13 }, { yPercent: 6, scale: 1.13, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // phones: the three pillars stack like cards
    if (innerWidth < 900) {
      var lis = $$('.pl li', main);
      lis.forEach(function (li, i) {
        li.style.setProperty('--k', i);
        if (i < lis.length - 1) G.fromTo(li.firstElementChild, { scale: 1, filter: 'brightness(1)' }, { scale: 0.9, filter: 'brightness(0.78)', ease: 'none', immediateRender: false, scrollTrigger: { trigger: lis[i + 1], start: 'top bottom', end: 'top ' + (H + 14 + (i + 1) * 10) + 'px', scrub: true } });
      });
    }
    // the next page's name widens as it arrives
    $$('.nx-a b', main).forEach(function (b) { G.fromTo(b, { fontStretch: '76%' }, { fontStretch: '114%', ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom 75%', scrub: true } }); });
  }

  /* segmented toggles (packages, work view) */
  function seg(tg, onPick) {
    var btns = $$('button', tg), ind = $('.tg-i', tg);
    function sel() { return btns.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; }
    function place(b) { if (!b || !ind) return; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + (b.offsetLeft - 4) + 'px)'; ind.style.left = '4px'; }
    function pick(b, first) { btns.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); place(b); onPick(b, first); }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
        e.preventDefault(); var n = btns[(i + k + btns.length) % btns.length]; n.focus(); pick(n);
      });
    });
    pick(sel() || btns[0], true);
    cleanups.push(on(window, 'resize', function () { place(sel()); }));
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { place(sel()); });
  }

  function initPackages(main) {
    $$('.pk', main).forEach(function (pk) {
      var ld = $('.pk-ld', pk), groups = $$('.pk-g', pk), dots = $$('.pk-dots i', pk);
      function vis() { return groups.filter(function (g) { return !g.hidden; })[0]; }
      function upd() {
        var g = vis(); if (!g || !dots.length) return;
        var c = g.children, mid = g.scrollLeft + g.clientWidth / 2, k = 0, best = 1e9;
        for (var i = 0; i < c.length; i++) { var dd2 = Math.abs(c[i].offsetLeft + c[i].offsetWidth / 2 - mid); if (dd2 < best) { best = dd2; k = i; } }
        dots.forEach(function (x, j) { x.classList.toggle('on', j === k); });
      }
      function center(g) {
        if (!g || g.scrollWidth <= g.clientWidth + 4) return;
        var hot = $('.hot', g); if (hot) g.scrollLeft = hot.offsetLeft - (g.clientWidth - hot.offsetWidth) / 2;
      }
      groups.forEach(function (g) { g.addEventListener('scroll', upd, { passive: true }); });
      seg($('.tg', pk), function (b, first) {
        var key = b.getAttribute('data-g');
        groups.forEach(function (g) { g.hidden = g.getAttribute('data-g') !== key; });
        ld.textContent = ld.getAttribute('data-' + key);
        var g = vis(); center(g); upd();
        if (!first && G && !RM) G.fromTo(g.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'opacity,transform' });
        if (!first && ST) ST.refresh();
      });
      cleanups.push(on(window, 'resize', upd));
    });
  }

  function initWork(main) {
    var tg = $('.vt .tg', main);
    if (tg) seg(tg, function (b, first) {
      var v = b.getAttribute('data-v');
      $$('[data-view]', main).forEach(function (x) { x.hidden = x.getAttribute('data-view') !== v; });
      if (!first && ST) ST.refresh();
    });
    // the gallery scrolls sideways while the page scrolls down
    var sec = $('.wk[data-pin]', main);
    if (sec && FX) {
      var tr = $('.wk-tr', sec);
      sec.classList.add('pinned');
      var dist = function () { return Math.max(0, tr.scrollWidth - innerWidth); };
      G.to(tr, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1 } });
    }
    var list = $$('.wl a[data-img]', main);
    if (list.length && FINE) {
      var pv = $('#prev');
      if (!pv) { pv = d.createElement('div'); pv.id = 'prev'; pv.className = 'prev'; pv.setAttribute('aria-hidden', 'true'); pv.innerHTML = '<img alt="">'; body.appendChild(pv); }
      var img = $('img', pv), x = 0, y = 0, px2 = 0, py2 = 0, raf = 0;
      var loop = function () { px2 += (x - px2) * 0.16; py2 += (y - py2) * 0.16; pv.style.transform = 'translate(' + (px2 + 28) + 'px,' + (py2 - 110) + 'px)' + (pv.classList.contains('on') ? '' : ' scale(.9)'); raf = requestAnimationFrame(loop); };
      list.forEach(function (a) {
        a.addEventListener('pointerenter', function () { img.src = a.getAttribute('data-img'); pv.classList.add('on'); });
        a.addEventListener('pointerleave', function () { pv.classList.remove('on'); });
      });
      cleanups.push(on(window, 'pointermove', function (e) { x = e.clientX; y = e.clientY; }));
      raf = requestAnimationFrame(loop);
      cleanups.push(function () { cancelAnimationFrame(raf); pv.classList.remove('on'); });
    }
  }

  function initEvents(main) {
    $$('.ev-b', main).forEach(function (b) {
      b.addEventListener('click', function () {
        var open = b.getAttribute('aria-expanded') === 'true', p = d.getElementById(b.getAttribute('aria-controls'));
        b.setAttribute('aria-expanded', String(!open));
        if (!open) {
          p.hidden = false;
          if (G && !RM) G.fromTo(p, { height: 0, opacity: 0, overflow: 'hidden' }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'height,overflow', onComplete: function () { if (ST) ST.refresh(); } });
        } else if (G && !RM) {
          G.to(p, { height: 0, opacity: 0, overflow: 'hidden', duration: 0.32, ease: 'power2.in', onComplete: function () { p.hidden = true; G.set(p, { clearProps: 'height,opacity,overflow' }); if (ST) ST.refresh(); } });
        } else p.hidden = true;
      });
    });
  }

  function initGrowth(main) {
    var gs = $('[data-gs]', main); if (!gs) return;
    var items = $$('.gs-r li', gs), line = $('.gs-line i', gs);
    if (!FX) { items.forEach(function (li) { li.classList.add('on'); }); if (line) line.style.transform = 'none'; return; }
    G.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: $('.gs-r', gs), start: 'top 62%', end: 'bottom 62%', scrub: true } });
    items.forEach(function (li) { ST.create({ trigger: li, start: 'top 64%', onEnter: function () { li.classList.add('on'); }, onLeaveBack: function () { li.classList.remove('on'); } }); });
  }

  var clockT = 0;
  function initClock() {
    var els = $$('[data-clock]'); clearInterval(clockT); if (!els.length) return;
    var fmt = null; try { fmt = new Intl.DateTimeFormat('sq-AL', { timeZone: 'Europe/Tirane', hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return; }
    var tick = function () { var t = fmt.format(new Date()); els.forEach(function (x) { x.textContent = t; }); };
    tick(); clockT = setInterval(tick, 15000);
  }

  function initPage(main) {
    heroEl = $('[data-hero]', main); ctaEl = $('.cta', main);
    frameGL();
    markNav(main);
    initPackages(main); initWork(main); initEvents(main); initGrowth(main); initClock(); initFx(main);
    if (ST) ST.refresh();
    onScroll();
  }
  function destroyPage() {
    cleanups.forEach(function (f) { try { f(); } catch (e) {} }); cleanups = [];
    if (ST) ST.getAll().forEach(function (t) { t.kill(true); });
  }
  on(window, 'resize', frameGL);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(frameGL);

  /* routing between the nine pages, behind a blue curtain */
  var PAGES = Object.keys(NAMES);
  var cache = {}, busy = false, bar = $('#bar'), trEl = $('#tr'), trT = $('#trT');
  function load(path) {
    if (!cache[path]) cache[path] = fetch(path, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).catch(function (e) { delete cache[path]; throw e; });
    return cache[path];
  }
  function internal(a) {
    if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return null;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return null;
    var p = norm(u.pathname);
    return PAGES.indexOf(p) < 0 ? null : { path: p, hash: u.hash };
  }
  d.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a') : null, t = internal(a); if (!t) return;
    e.preventDefault();
    if (t.path === norm(location.pathname)) {
      var wasOpen = mn && mn.classList.contains('open'); if (wasOpen) menu(false);
      var el = t.hash && d.getElementById(t.hash.slice(1));
      setTimeout(function () { if (el) { history.replaceState(null, '', t.hash); goTo(el); } else goTo(0); }, wasOpen ? 350 : 0);
      return;
    }
    go(t.path, t.hash, true);
  });
  d.addEventListener('pointerover', function (e) { var t = internal(e.target.closest ? e.target.closest('a') : null); if (t && t.path !== norm(location.pathname)) load(t.path).catch(function () {}); }, { passive: true });
  d.addEventListener('touchstart', function (e) { var t = internal(e.target.closest ? e.target.closest('a') : null); if (t && t.path !== norm(location.pathname)) load(t.path).catch(function () {}); }, { passive: true });
  window.addEventListener('popstate', function () { go(norm(location.pathname), location.hash, false); });

  function go(path, hash, push) {
    if (busy) return; busy = true;
    var old = $('main'), menuOpen = mn && mn.classList.contains('open'), curtain = FX && trEl && trT, cover;
    if (curtain) {
      trT.textContent = NAMES[path] || '';
      cover = new Promise(function (res) {
        G.timeline({ onComplete: res })
          .set(trEl, { visibility: 'visible', clipPath: 'inset(100% 0% 0% 0%)' })
          .set(trT, { yPercent: 110 })
          .to(trEl, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.62, ease: 'power3.inOut' })
          .to(trT, { yPercent: 0, duration: 0.6, ease: 'expo.out' }, '-=0.28');
      });
    } else {
      if (G) G.fromTo(bar, { scaleX: 0 }, { scaleX: 0.75, duration: 1.4, ease: 'power2.out' });
      old.classList.add('out');
      cover = new Promise(function (r) { setTimeout(r, RM ? 0 : 300); });
    }
    Promise.all([load(path), cover]).then(function (res) {
      var doc = new DOMParser().parseFromString(res[0], 'text/html'), nm = doc.querySelector('main');
      if (!nm) throw new Error('no main');
      destroyPage();
      if (push) history.pushState(null, '', path + (hash || ''));
      d.title = doc.title;
      var md = doc.querySelector('meta[name="description"]'), cd = $('meta[name="description"]');
      if (md && cd) cd.setAttribute('content', md.getAttribute('content'));
      if (!curtain) nm.classList.add('out');
      old.parentNode.replaceChild(nm, old);
      if (menuOpen) menu(false);
      goTo(0, true); window.scrollTo(0, 0); lastY = 0; hd.classList.remove('hide');
      initPage(nm);
      var gl = GL();
      var h1 = $('h1', nm); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      if (curtain) {
        G.timeline({ onComplete: function () { G.set(trEl, { visibility: 'hidden', clipPath: 'inset(100% 0% 0% 0%)' }); } })
          .to(trT, { yPercent: -110, duration: 0.45, ease: 'power3.in' }, 0.05)
          .add(function () { if (gl) gl.morph(nm.getAttribute('data-shape')); reveal(nm); }, 0.3)
          .to(trEl, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power3.inOut' }, 0.3);
      } else {
        if (gl) gl.morph(nm.getAttribute('data-shape'));
        reveal(nm);
        requestAnimationFrame(function () { nm.classList.remove('out'); });
        if (G) G.to(bar, { scaleX: 1, duration: 0.25, onComplete: function () { G.set(bar, { scaleX: 0 }); } });
      }
      if (hash) { var el = d.getElementById(hash.slice(1)); if (el) setTimeout(function () { goTo(el); }, 900); }
      busy = false;
    }).catch(function () { location.href = path + (hash || ''); });
  }

  /* intro: the 3D logo film on the first visit of a session, then the logo flies into the header */
  var IVK = [[0, '050e2b'], [1, '07173f'], [2, '0b1229'], [3.05, '030b21'], [3.1, '141c31'], [3.2, '444b5d'], [3.3, '818896'], [3.4, 'bbc3cd'], [3.5, 'e4ebf3'], [3.6, 'ecf4fb']];
  function ivColor(t) {
    for (var i = 1; i < IVK.length; i++) {
      if (t > IVK[i][0]) continue;
      var a = IVK[i - 1], b = IVK[i], m = Math.max(0, (t - a[0]) / (b[0] - a[0])), c = [];
      for (var o = 0; o < 6; o += 2) { var x = parseInt(a[1].substr(o, 2), 16), y = parseInt(b[1].substr(o, 2), 16); c.push(Math.round(x + (y - x) * m)); }
      return 'rgb(' + c.join(',') + ')';
    }
    return 'rgb(236,244,251)';
  }
  function drawIn() { if (window.ALTGL && ALTGL.drawIn) ALTGL.drawIn(); }
  function intro() {
    var iv = $('#iv');
    if (!iv) { drawIn(); return Promise.resolve(); }
    if (!html.classList.contains('intro') || RM || !G) { html.classList.remove('intro'); iv.remove(); drawIn(); return Promise.resolve(); }
    try { sessionStorage.setItem('altus-in', '1'); } catch (e) {}
    html.classList.add('ivlock'); if (lenis) lenis.stop();
    // keep the hero heading masked until the hand-over (reveal() lifts it)
    if (FX) splitWords($('main [data-hero] h1[data-words]'));
    var v = $('video', iv), lg = $('.iv-logo', iv), tc = $('meta[name=theme-color]');
    var t0 = performance.now(), done = false, raf = 0;
    return new Promise(function (res) {
      function cleanup() { html.classList.remove('intro'); html.classList.remove('ivlock'); d.removeEventListener('keydown', onKey); iv.remove(); if (lenis) lenis.start(); }
      function go() { if (tc) tc.content = '#f2f4f8'; res(); drawIn(); }
      function finish(flip) {
        if (done) return; done = true; cancelAnimationFrame(raf);
        var hl = $('.hd-logo .logo'), vr = v.getBoundingClientRect();
        if (flip && hl && vr.width) {
          // the film ends on the logo: lay the real logo exactly over it, then fly it to the header
          var k = Math.max(vr.width / 1280, vr.height / 720), ox = vr.left + (vr.width - 1280 * k) / 2, oy = vr.top + (vr.height - 720 * k) / 2;
          G.set(lg, { width: 797.3 * k, x: ox + 243.9 * k, y: oy + 242 * k });
          var hr = hl.getBoundingClientRect();
          G.timeline({ onComplete: cleanup })
            .to(lg, { opacity: 1, duration: 0.2, ease: 'none' })
            .to(v, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 0.2)
            .to(iv, { backgroundColor: 'rgba(242,244,248,0)', duration: 0.7, ease: 'power1.out' }, 0.2)
            .to(lg, { x: hr.left, y: hr.top, width: hr.width, duration: 1.1, ease: 'expo.inOut' }, 0.3)
            .call(go, null, 0.85);
        } else {
          G.to(iv, { opacity: 0, duration: 0.55, ease: 'power1.out', onStart: go, onComplete: cleanup });
        }
      }
      function onKey(e) { if (e.key === 'Escape') finish((v.currentTime || 0) > 4.3); }
      function tick() {
        var t = v.currentTime || 0, el = performance.now() - t0;
        iv.style.backgroundColor = ivColor(t);
        if (t >= 4.62 || v.ended) return finish(true);
        // no autoplay, an error, a stall before the film starts, or a very slow network: go straight to the site
        if (window.__ivFail || v.error || (el > 2600 && t < 0.05) || el > 9500) return finish(t > 4.3);
        raf = requestAnimationFrame(tick);
      }
      d.addEventListener('keydown', onKey);
      if (v.paused && !v.ended && !window.__ivFail) { try { var p = v.play(); if (p && p.catch) p.catch(function () { window.__ivFail = 1; }); } catch (e) { window.__ivFail = 1; } }
      tick();
    });
  }

  /* chat: the HighLevel (LeadConnector) widget already connected on altus.al, loaded only when the visitor asks for it */
  (function () {
    var cfg = window.AltusGHLChat || {};
    if (!/^[a-zA-Z0-9_-]{6,100}$/.test(cfg.widgetId || '') || d.getElementById('altus-ghl-launcher')) return;
    function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    var root = el('aside', 'cb'); root.id = 'altus-ghl-launcher'; root.setAttribute('aria-label', 'Asistenti Altus');
    var panel = el('div', 'cb-p'); panel.id = 'altus-ghl-panel'; panel.hidden = true;
    panel.appendChild(el('p', 'cb-t', 'Bisedo me Altus'));
    panel.appendChild(el('p', 'cb-s', 'Chat-i ngarkohet vetëm kur e hapni.'));
    var status = el('p', 'cb-st'); status.setAttribute('role', 'status'); panel.appendChild(status);
    var row = el('div', 'cb-a'), start = el('button', 'btn sm cb-go', 'Hap chat'), cancel = el('button', 'cb-x', 'Mbyll');
    start.type = 'button'; cancel.type = 'button'; row.appendChild(start); row.appendChild(cancel); panel.appendChild(row);
    if (cfg.privacyUrl && /^https?:\/\//.test(cfg.privacyUrl)) { var pr = el('a', 'cb-pr', 'Politika e privatësisë'); pr.href = cfg.privacyUrl; pr.target = '_blank'; pr.rel = 'noopener noreferrer'; panel.appendChild(pr); }
    var launch = el('button', 'cb-l'); launch.type = 'button';
    launch.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M20 11.5a8 8 0 0 1-8 8H5l-3 2v-10a9 9 0 0 1 18 0Z M7.5 10h9 M7.5 14h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Bisedo me Altus</span>';
    launch.setAttribute('aria-controls', panel.id); launch.setAttribute('aria-expanded', 'false'); launch.setAttribute('aria-label', 'Bisedo me Altus');
    root.appendChild(panel); root.appendChild(launch); body.appendChild(root);
    var loading = false, ready = false;
    function close() { panel.hidden = true; launch.setAttribute('aria-expanded', 'false'); }
    launch.addEventListener('click', function () { panel.hidden = !panel.hidden; launch.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) start.focus(); });
    cancel.addEventListener('click', function () { close(); launch.focus(); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); launch.focus(); } });
    function fail(msg) {
      loading = false; start.disabled = false; status.textContent = msg || 'Chat-i nuk u ngarkua. Provoni përsëri ose përdorni faqen Kontakt.';
      if (!panel.querySelector('.cb-ct')) { var a = el('a', 'cb-ct', 'Hap Kontakt'); a.href = cfg.contactUrl || '/kontakt'; panel.appendChild(a); }
    }
    function openWhenReady() {
      var n = 0, timer = setInterval(function () {
        var api = window.leadConnector && window.leadConnector.chatWidget;
        if (api && typeof api.openWidget === 'function') {
          clearInterval(timer);
          try { api.openWidget(); ready = true; loading = false; close(); root.hidden = true; } catch (e) { fail(); }
        } else if (++n >= 60) {
          clearInterval(timer); loading = false; start.disabled = false;
          status.textContent = 'Kodi i chat-it u ngarkua. Përdorni ikonën e HighLevel që shfaqet në faqe; nëse mungon, përdorni Kontakt.';
        }
      }, 200);
    }
    start.addEventListener('click', function () {
      if (loading || ready) return;
      loading = true; start.disabled = true; status.textContent = 'Duke hapur chat-in...';
      var src = 'https://widgets.leadconnectorhq.com/loader.js', existing = d.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.widgetId && existing.dataset.widgetId !== cfg.widgetId) { fail('U gjet një widget tjetër HighLevel. Administratori duhet të heqë instalimin e dyfishtë.'); return; }
        openWhenReady(); return;
      }
      var mount = d.createElement('div'); mount.setAttribute('data-chat-widget', ''); mount.setAttribute('data-widget-id', cfg.widgetId);
      if (cfg.locationId) mount.setAttribute('data-location-id', cfg.locationId);
      body.appendChild(mount);
      var sc = d.createElement('script'); sc.src = src; sc.async = true;
      sc.setAttribute('data-widget-id', cfg.widgetId);
      sc.setAttribute('data-resources-url', 'https://widgets.leadconnectorhq.com/chat-widget/loader.js');
      sc.onload = openWhenReady;
      sc.onerror = function () { sc.remove(); mount.remove(); fail(); };
      body.appendChild(sc);
    });
  })();

  /* first load */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var main0 = $('main');
  initPage(main0);
  var started = false;
  function start() {
    if (started) return; started = true;
    intro().then(function () {
      reveal(main0);
      var t = location.hash && d.getElementById(location.hash.slice(1));
      if (t) setTimeout(function () { goTo(t, true); }, 60);
    });
  }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(start);
  setTimeout(start, 1200);
})();
