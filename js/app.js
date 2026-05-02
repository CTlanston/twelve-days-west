// Twelve Days West · App engine
(function () {
  'use strict';

  // ─────────── i18n ───────────
  const STORAGE_KEY = 'tdw.lang';
  const DEFAULT_LANG = (() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    const url = new URLSearchParams(location.search).get('lang');
    if (url === 'en' || url === 'zh') return url;
    return navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  })();

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'zh') lang = 'en';
    document.body.setAttribute('lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    // Update toggle visual
    document.querySelectorAll('.lang button').forEach(b => {
      b.classList.toggle('is-active', b.dataset.lang === lang);
    });
    // Re-render any [data-i18n] nodes
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      const val = lookup(key, lang);
      if (val !== undefined) node.textContent = val;
    });
    // Trigger custom event for charts/etc
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function lookup(path, lang) {
    const dict = window.I18N && window.I18N[lang];
    if (!dict) return undefined;
    return path.split('.').reduce((o, k) => (o ? o[k] : undefined), dict);
  }

  function t(path, lang) {
    return lookup(path, lang || document.body.getAttribute('lang') || 'en');
  }
  window.t = t;

  // ─────────── Nav ───────────
  function initNav() {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.nav__toggle');
    const links = document.querySelector('.nav__links');
    if (!nav) return;

    // Show after hero
    const hero = document.querySelector('.hero');
    const heroH = hero ? hero.offsetHeight : 0;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const past = heroH ? y > heroH * 0.6 : y > 200;
      nav.classList.toggle('is-visible', past || !hero);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile toggle
    if (toggle && links) {
      toggle.addEventListener('click', () => links.classList.toggle('is-open'));
    }

    // Lang toggle
    document.querySelectorAll('.lang button').forEach(b => {
      b.addEventListener('click', () => setLang(b.dataset.lang));
    });
  }

  // ─────────── Chapter render ───────────
  function renderChapters() {
    const root = document.querySelector('#chapters');
    if (!root || !window.CHAPTERS) return;

    root.innerHTML = window.CHAPTERS.map((c, i) => {
      const cls = 'chapter' + (c.placeholder ? ' chapter--placeholder' : '');
      const bgBlock = c.placeholder
        ? `
          <div class="chapter__placeholder-hero">
            <div class="pl-place" data-en="${escAttr(c.place.en)}" data-zh="${escAttr(c.place.zh)}">${c.place.en}</div>
            <div class="pl-rule"></div>
            <div class="pl-cap" data-en="Photo en route." data-zh="照片在途中。">Photo en route.</div>
          </div>`
        : `
          <div class="chapter__bg">
            <img src="${c.image.src}" alt="${c.headline.en}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
          </div>`;
      return `
        <section class="${cls}" id="chapter-${c.num}" data-idx="${i}" data-overlay="${c.overlay || 'arrival'}">
          ${bgBlock}
          <div class="chapter__day serif">${c.day.en}</div>
          <div class="chapter__num">${c.num} · ${c.date} · ${c.dow.en}</div>
          <div class="chapter__inner" style="${c.pos === 'right' ? 'justify-self: end; text-align: right;' : ''}">
            <div class="mono" style="margin-bottom: 1rem; opacity: 0.85; letter-spacing: 0.32em;">${c.place.en.toUpperCase()}</div>
            <h2 class="chapter__headline" data-en="${escAttr(c.headline.en)}" data-zh="${escAttr(c.headline.zh)}">${c.headline.en}</h2>
            <p class="chapter__prose" data-en="${escAttr(c.prose.en[0])}" data-zh="${escAttr(c.prose.zh[0])}">${c.prose.en[0]}</p>
            <p class="chapter__prose" data-en="${escAttr(c.prose.en[1])}" data-zh="${escAttr(c.prose.zh[1])}">${c.prose.en[1]}</p>
            <div class="chapter__card">
              <div class="chapter__card-item">
                <span class="label">HOTEL</span>
                <span class="value" data-en="${escAttr(c.card.hotel.en)}" data-zh="${escAttr(c.card.hotel.zh)}">${c.card.hotel.en}</span>
              </div>
              <div class="chapter__card-item">
                <span class="label">TABLE</span>
                <span class="value" data-en="${escAttr(c.card.meal.en)}" data-zh="${escAttr(c.card.meal.zh)}">${c.card.meal.en}</span>
              </div>
              <div class="chapter__card-item">
                <span class="label">MOMENT</span>
                <span class="value" data-en="${escAttr(c.card.moment.en)}" data-zh="${escAttr(c.card.moment.zh)}">${c.card.moment.en}</span>
              </div>
              ${c.card.url && c.card.url !== '#' ? `<div class="chapter__card-item"><span class="label">RESERVE</span><a class="value" href="${c.card.url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline;">↗</a></div>` : ''}
            </div>
          </div>
        </section>
      `;
    }).join('');

    // Translate dynamic content based on current lang
    applyDynamicTranslation();

    // Intersection observer for chapter enter
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('is-in');
      });
    }, { threshold: 0.25 });
    document.querySelectorAll('.chapter').forEach(ch => io.observe(ch));

    // Subtle parallax on bg
    const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (motionOK) {
      let raf = 0;
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          document.querySelectorAll('.chapter:not(.chapter--placeholder)').forEach(ch => {
            const r = ch.getBoundingClientRect();
            const winH = window.innerHeight;
            if (r.bottom < 0 || r.top > winH) return;
            const ratio = (r.top + r.height / 2 - winH / 2) / winH;
            const img = ch.querySelector('.chapter__bg img');
            if (img) img.style.transform = `translateY(${ratio * 8}%) scale(1.04)`;
          });
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  function applyDynamicTranslation() {
    const lang = document.body.getAttribute('lang') || 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(node => {
      const v = node.dataset[lang];
      if (v != null) {
        if (node.tagName === 'A' && node.dataset.href) {
          node.textContent = v;
        } else {
          node.textContent = v;
        }
      }
    });
    // Re-translate chapter UPPERCASE place / day
    document.querySelectorAll('.chapter').forEach((ch, i) => {
      const c = window.CHAPTERS && window.CHAPTERS[i];
      if (!c) return;
      const placeEl = ch.querySelector('.mono');
      if (placeEl) placeEl.textContent = (c.place[lang] || c.place.en).toUpperCase();
      const dayEl = ch.querySelector('.chapter__day');
      if (dayEl) dayEl.textContent = c.day[lang] || c.day.en;
      const numEl = ch.querySelector('.chapter__num');
      if (numEl) numEl.textContent = `${c.num} · ${c.date} · ${(c.dow[lang] || c.dow.en).toUpperCase()}`;
    });
  }

  function escAttr(s) {
    return String(s || '').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  // ─────────── v10 trip countdown ───────────
  function initCountdown() {
    const el = document.getElementById('cd-days');
    if (!el) return;
    // Trip starts June 8, 2026 at 21:00 PT (SJC arrival)
    const TRIP = new Date('2026-06-08T21:00:00-07:00').getTime();
    function tick() {
      const now = Date.now();
      const diffMs = TRIP - now;
      const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (days > 0) {
        el.textContent = days;
      } else if (days >= -7) {
        el.textContent = 'NOW';
        const lbl = document.querySelector('.hero__countdown-lbl span');
        if (lbl) {
          lbl.dataset.en = 'YOU\'RE IN IT';
          lbl.dataset.zh = '你正在路上';
          lbl.textContent = document.body.getAttribute('lang') === 'zh' ? '你正在路上' : "YOU'RE IN IT";
        }
      } else {
        el.textContent = '∞';
      }
    }
    tick();
    setInterval(tick, 60000); // refresh each minute (covers cross-midnight)
  }

  // ─────────── Title card magic moment ───────────
  function initTitleCard() {
    const tc = document.querySelector('.title-card');
    if (!tc) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    io.observe(tc);
  }

  // ─────────── Generic fade-up observer ───────────
  function initFadeUps() {
    const els = document.querySelectorAll('.fade-up');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
  }

  // ─────────── Apply i18n to nav and labelled nodes on page load ───────────
  function initStaticI18n() {
    const lang = document.body.getAttribute('lang') || 'en';
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.dataset.i18n;
      const val = lookup(key, lang);
      if (val !== undefined) node.textContent = val;
    });
    applyDynamicTranslation();
  }

  // ─────────── Konami easter egg ───────────
  function initKonami() {
    const sequence = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let pos = 0;
    window.addEventListener('keydown', (e) => {
      const expected = sequence[pos];
      if (e.key === expected) { pos++; if (pos === sequence.length) { revealEasterEgg(); pos = 0; } }
      else { pos = 0; }
    });
  }

  // ─────────── Boot ───────────
  function boot() {
    initNav();
    renderChapters();
    initFadeUps();
    initTitleCard();
    initCountdown();
    initKonami();

    // Re-apply i18n when lang changes (page-level nodes only)
    document.addEventListener('langchange', () => {
      initStaticI18n();
    });

    // Single source of truth for initial language — dispatches langchange,
    // so any page-level scripts that registered a listener will re-render.
    setLang(DEFAULT_LANG);
  }

  function revealEasterEgg() {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; inset:0; z-index:9999; background:#0a0f0a; color:#0f0;
      font-family:'JetBrains Mono', monospace; padding:3rem; overflow:auto;
      font-size:0.85rem; line-height:1.7; white-space:pre-wrap;
    `;
    el.innerHTML = `
<span style="color:#7f7">┌─ TWELVE DAYS WEST · BUILD LOG ──────────────────┐</span>
<span style="color:#7f7">│  v1.0.0 · 2026.04.30                            │</span>
<span style="color:#7f7">└─────────────────────────────────────────────────┘</span>

[CEO] Locked palette: warm-bone, ink, sun-fade, pacific.
[Design] Signature gesture: chapter bg parallax + fade-up on enter.
[Code] Stack: zero-build static HTML + Tailwind CDN + GSAP CDN.
[QA] All 12 chapters render. Bilingual swap clean.
[CEO] Ship.

press ESC to exit
    `;
    el.addEventListener('click', () => el.remove());
    window.addEventListener('keydown', function f(e) {
      if (e.key === 'Escape') { el.remove(); window.removeEventListener('keydown', f); }
    });
    document.body.appendChild(el);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
