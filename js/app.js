(() => {
  const S = window.SITE, P = window.PROJECTS, V = window.VISUALS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = (x) => (typeof x === 'string' ? { src: x } : x);
  // light copies of the pictures and videos, made by tools/make-media.py and listed in js/media.js;
  // a file that has no copy yet is shown from the original
  const MEDIA = window.MEDIA || {};
  const copy = (s) => MEDIA[String(s).split('?')[0]] || {};
  const light = (s) => copy(s).src || s;
  // a picture that lets the browser fetch the smaller copy on phones (sizes: how wide it shows)
  const pic = (s, sizes, attrs) => {
    const m = copy(s);
    const set = m.sm && m.sw ? ` srcset="${esc(m.sm)} ${m.sw}w, ${esc(m.src)} ${m.w}w" sizes="${sizes}"` : '';
    return `<img src="${esc(light(s))}"${set}${m.w ? ` width="${m.w}" height="${m.h}"` : ''} ${attrs}>`;
  };
  // phones, including ones with the browser's "Desktop site" setting on (same rule as in style.css)
  const PHONE = '(max-width: 640px), (min-width: 641px) and (max-width: 1200px) and (max-aspect-ratio: 3/5) and (pointer: coarse)';
  const isMobile = () => matchMedia('(max-width: 1200px)').matches; // the sidebar is a drawer (same width as in style.css)
  const view = $('#view');
  let teardown = null;

  const ICONS = {
    resume: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M3.5 1.5h6l3 3v10h-9z"/><path d="M9.5 1.5v3h3M5.8 8h4.4M5.8 10.6h4.4"/></svg>',
    linkedin: '<svg viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" d="M2.2 1.2h11.6c.55 0 1 .45 1 1v11.6c0 .55-.45 1-1 1H2.2c-.55 0-1-.45-1-1V2.2c0-.55.45-1 1-1zM3.9 6.3V12h1.8V6.3zm.9-2.9a1.05 1.05 0 1 0 0 2.1 1.05 1.05 0 0 0 0-2.1zM7.1 6.3V12h1.8V9.1c0-.8.3-1.4 1.1-1.4.8 0 1 .6 1 1.4V12h1.8V8.7c0-1.7-.9-2.5-2.2-2.5-1 0-1.5.5-1.8 1V6.3z"/></svg>',
    instagram: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.7" y="1.7" width="12.6" height="12.6" rx="3.6"/><circle cx="8" cy="8" r="3"/><circle cx="11.7" cy="4.3" r=".6" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="1.7" y="3.2" width="12.6" height="9.6" rx="1.6"/><path d="M2.2 4l5.8 4.6L13.8 4"/></svg>',
    x: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.2 1.5h2.2L9.6 7l5.6 7.5h-4.4L7.4 10l-4 4.5H1.2l5.2-5.9L1 1.5h4.5l3.1 4.1zm-.8 11.7h1.2L4.7 2.7H3.4z"/></svg>',
  };

  /* ------------------------------------------------------------------------
     Chrome: top bar + sidebar
     ------------------------------------------------------------------------ */
  function initChrome() {
    $('#meName').textContent = S.name;
    $('#meRole').textContent = S.role;
    $('#meNote').textContent = S.note || '';

    // "ak" logo: hop the letters on hover / keyboard focus, and let each hop run to the end
    const brand = $('.brand');
    const hop = () => brand.classList.add('hop');
    brand.addEventListener('mouseenter', hop);
    brand.addEventListener('focus', hop);
    brand.lastElementChild.addEventListener('animationend', () => brand.classList.remove('hop'));
    if (!S.note) $('#meNote').remove();
    $('#links').innerHTML = S.links.map((l) => {
      const ext = /^https?:/.test(l.url);
      return `<a class="sb-btn" href="${esc(l.url)}"${ext ? ' target="_blank" rel="noopener"' : ''}>
        <span class="ic">${ICONS[l.icon] || ''}</span><span>${esc(l.label)}</span>
      </a>`;
    }).join('');

    // Contact button (top right): index.html already links to the email; S.email, if set, overrides it
    if (S.email) $('#contact').href = `mailto:${S.email}`;

    initTimingBoard();

    // sidebar toggle
    if (localStorage.getItem('sb-collapsed') === '1') document.body.classList.add('sb-collapsed');
    $('#sidebarToggle').addEventListener('click', () => {
      if (isMobile()) document.body.classList.toggle('sb-open');
      else {
        const c = document.body.classList.toggle('sb-collapsed');
        localStorage.setItem('sb-collapsed', c ? '1' : '0');
      }
    });
    $('#scrim').addEventListener('click', () => document.body.classList.remove('sb-open'));

    // keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
      if (game.isOpen) { e.stopImmediatePropagation(); game.key(e); return; }
      if (lb.isOpen) { e.stopImmediatePropagation(); lb.key(e); return; }
      const k = e.key.toLowerCase();
      if (k === 'p') go('/');
      else if (k === 'b') go('/brand');
      else if (k === 'v') go('/visuals');
    });
  }

  /* ------------------------------------------------------------------------
     Timing board: my time, and the visitor's best Mini GP lap
     ------------------------------------------------------------------------ */
  function showYourTime(ms) {
    if (!ms) return;
    const el = $('#yourTime');
    el.textContent = MiniGP.format(ms);
    el.classList.remove('b-empty');
    el.setAttribute('aria-label', `Your time: ${MiniGP.format(ms)}. Open the Mini GP game to beat it`);
  }
  function initTimingBoard() {
    const clock = (zone) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: zone });
    const myClock = clock(S.timezone);
    // "Your time" is the visitor's best lap in the Mini GP game, or "Set your time" until they have one
    showYourTime(MiniGP.best());
    const myDate = new Intl.DateTimeFormat('en-US', { timeZone: S.timezone, year: 'numeric', month: 'numeric', day: 'numeric' });
    const tick = () => {
      const now = new Date();
      $('#myTime').textContent = myClock.format(now);

      // lap = day of the year so far, in my time zone
      const p = Object.fromEntries(myDate.formatToParts(now).map((x) => [x.type, +x.value]));
      const day = Math.round((Date.UTC(p.year, p.month - 1, p.day) - Date.UTC(p.year, 0, 0)) / 864e5);
      const total = (p.year % 4 === 0 && p.year % 100 !== 0) || p.year % 400 === 0 ? 366 : 365;
      $('#lap').textContent = `${day}/${total}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     Router
     ------------------------------------------------------------------------ */
  function route() {
    const parts = path().split('/').filter(Boolean);
    const known = !parts.length || (parts.length === 1 && ['brand', 'visuals'].includes(parts[0])) || (parts.length === 2 && parts[0] === 'work');
    if (!known) { go('/', true); return; } // any other address shows the homepage
    if (teardown) { teardown(); teardown = null; }
    lb.close();
    game.close();
    document.body.classList.remove('sb-open');

    // which tab is lit: a project lights the page it's listed on
    const slug = parts[0] === 'work' ? parts[1] : null;
    const page = slug ? pageOf(P.find((p) => p.slug === slug)) : parts[0] || 'product';
    document.body.dataset.page = page;
    $$('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === page));

    window.scrollTo(0, 0); // every page opens at its top
    if (page === 'visuals') renderVisuals();
    else if (slug) renderProject(slug);
    else renderWork(page);
    window.scrollTo(0, 0);
  }

  function setCrumb(parts) {
    $('#crumb').innerHTML = parts.map((p) => `<span class="sep">/</span>${esc(p)}`).join('');
    document.title = S.name; // the browser tab only ever shows the name
  }

  /* ------------------------------------------------------------------------
     Product and Brand: the same page, each with its own projects
     ------------------------------------------------------------------------ */
  const pageOf = (p) => (p && p.page === 'brand' ? 'brand' : 'product');
  function renderWork(page) {
    setCrumb([]);
    // one picture, filling its box edge to edge
    const box = (x, cls, sizes, lazy) => {
      const s = src(x);
      return `<div class="pbox${cls}">${pic(s.src, sizes, `alt="" decoding="async"${s.at ? ` style="object-position:${esc(s.at)}"` : ''}${lazy ? ' loading="lazy"' : ''}`)}</div>`;
    };
    view.innerHTML = `
      <section class="work">
        <h1 class="sr-only">${page === 'brand' ? 'Brand' : 'Product'} Design</h1>
        ${P.filter((p) => pageOf(p) === page).map((p, i) => `
          <article class="proj" style="--i:${i}">
            <div class="proj-text">
              <h2 class="proj-name">${esc(p.brand)}</h2>
              <p class="proj-type">${esc(p.title)}</p>
              <p class="proj-intro">${esc(p.intro)}</p>
              <dl class="proj-facts">
                ${p.card.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}
              </dl>
              <a class="proj-link" href="/work/${esc(p.slug)}"><span>View<span class="pl-more"> case study</span><span class="sr-only">: ${esc(p.brand)}</span></span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="3"/><path d="M5.8 10.2l4.4-4.4M6.4 5.8h3.8v3.8"/></svg>
              </a>
            </div>
            <div class="proj-pics"><div class="proj-grid">
              ${box(p.card.logo, ' wide', '(max-width: 1200px) 100vw, 60vw', i > 0)}
              ${p.card.photos.map((x) => box(x, '', '(max-width: 1200px) 50vw, 30vw', i > 0)).join('')}
            </div></div>
          </article>`).join('')}
        <footer class="foot">
          <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
        </footer>
        <nav class="dots" aria-label="Projects">
          ${P.filter((p) => pageOf(p) === page).map((p) => `<button type="button" aria-label="${esc(p.brand)}"></button>`).join('')}
        </nav>
      </section>`;
    teardown = pager($$('.proj', view), $$('.dots button', view));
  }

  /* One scroll moves one project, and the dots on the right show which one you're on. Only where
     every project fits the screen (computers and most tablets); phones scroll as usual. */
  function pager(projs, dots) {
    const root = document.documentElement, off = new AbortController();
    const on = (el, type, fn, opts) => el.addEventListener(type, fn, { ...opts, signal: off.signal });
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const phone = matchMedia(PHONE);
    const top = () => $('.topbar').offsetHeight;
    const stop = (i) => Math.round(projs[i].getBoundingClientRect().top + scrollY - top());
    let paged = false, at = 0, busyUntil = 0, deltas = [], lastWheel = 0, settle;

    const mark = () => dots.forEach((d, i) => (i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    const nearest = () => projs.reduce((best, _, i) => (Math.abs(stop(i) - scrollY) < Math.abs(stop(best) - scrollY) ? i : best), 0);
    const show = (i, jump) => {
      at = i;
      mark();
      busyUntil = performance.now() + 700;
      window.scrollTo({ top: stop(i), behavior: jump || calm.matches ? 'instant' : 'smooth' });
    };
    const step = (dir) => {
      const i = at + dir;
      if (projs[i] && performance.now() > busyUntil) show(i);
    };

    // turn this on or off to suit the window
    const fit = () => {
      const was = paged ? at : nearest();
      root.classList.add('paged'); // measured the way it will look
      paged = projs.length > 1 && !phone.matches && projs.every((p) => p.offsetHeight <= innerHeight - top() + 2);
      root.classList.toggle('paged', paged);
      if (paged) show(was, true);
    };

    // A trackpad keeps sending smaller and smaller scrolls after the fingers lift. Those are ignored:
    // the next project comes only with a new push, when the scrolls aren't fading any more.
    const mean = (a) => a.reduce((n, x) => n + x, 0) / a.length;
    on(window, 'wheel', (e) => {
      if (!paged || e.ctrlKey || lb.isOpen || game.isOpen || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > 200) deltas = [];
      lastWheel = now;
      deltas = [...deltas, Math.abs(e.deltaY)].slice(-40);
      if (Math.abs(e.deltaY) >= 4 && mean(deltas.slice(-8)) >= mean(deltas)) step(Math.sign(e.deltaY)); // under 4 is the very end of a fade
    }, { passive: false });

    on(document, 'keydown', (e) => {
      if (!paged || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === ' ' && e.target.closest('a, button')) return;
      const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
      const end = { Home: 0, End: projs.length - 1 }[e.key];
      if (dir) step(dir);
      else if (end !== undefined) show(end);
      else return;
      e.preventDefault();
    });

    // The dots always end up on the project you can see, whatever moved the page: this code, touch,
    // the scrollbar, tabbing through links, or the browser going back to an old position on reload.
    const sync = () => { const i = nearest(); if (paged && i !== at) { at = i; mark(); } };
    on(window, 'scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(sync, 150);
      if (performance.now() > busyUntil) sync();
    }, { passive: true });
    dots.forEach((d, i) => on(d, 'click', () => show(i)));
    on(window, 'resize', fit);
    mark();
    fit();
    return () => { off.abort(); clearTimeout(settle); root.classList.remove('paged'); };
  }

  // "Halo Pay" + "Brand identity" → "Halo Pay brand identity project" (unless the project sets its own heading)
  const heading = (p) => p.heading || `${p.brand} ${/^.[a-z]/.test(p.title) ? p.title[0].toLowerCase() + p.title.slice(1) : p.title} project`;

  function renderProject(slug) {
    const i = P.findIndex((p) => p.slug === slug);
    if (i < 0) { go('/', true); return; }
    const p = P[i];
    setCrumb([p.brand, p.title]);

    // every image and video on the page, in order, so the lightbox can step through them
    const all = [];
    let first = true; // the big picture at the top loads straight away; the rest as you scroll to them
    const fig = (x) => {
      const s = src(x);
      const n = all.push(s.src) - 1;
      const v = isVideo(s.src);
      // videos: silent, looping, inline, with a cover image (poster) until they play
      const body = v
        ? `<video src="${esc(light(s.src))}"${s.poster ? ` poster="${esc(light(s.poster))}"` : ''} muted loop playsinline preload="metadata"${s.caption ? ` aria-label="${esc(s.caption)}"` : ''}></video>
           <button class="shot-play" type="button" aria-label="Play video" hidden><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path class="i-play" d="M5 3.5v11l9-5.5z" fill="currentColor"/><g class="i-pause" fill="currentColor"><rect x="4" y="3.5" width="3.4" height="11" rx="1"/><rect x="10.6" y="3.5" width="3.4" height="11" rx="1"/></g></svg></button>`
        : pic(s.src, s.half ? '(max-width: 420px) 100vw, (max-width: 900px) 50vw, 33vw' : first ? '(max-width: 1300px) 100vw, 1240px' : '(max-width: 900px) 100vw, 66vw',
          `alt="" decoding="async" ${first ? 'fetchpriority="high"' : 'loading="lazy"'}`);
      first = false;
      return `<figure class="shot${s.half ? ' half' : ''}${v ? ' is-video' : ''}" data-n="${n}">
        ${body}
        ${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ''}
      </figure>`;
    };

    const hero = fig(p.cover);
    // a section's images: beside its title, or across the whole page when it's "wide" in data.js
    const shots = (s) => (s.images && s.images.length ? `<div class="shots${s.wide ? ' cs-wide' : ''}${s.columns === 3 ? ' cols-3' : ''}${s.screens ? ` screens n${s.images.length}` : ''}">${s.images.map(fig).join('')}</div>` : '');
    const sections = (p.sections || []).map((s, k) => `
      <section class="cs-sec">
        <header><div><span class="cs-num">${String(k + 1).padStart(2, '0')}</span><h2>${esc(s.title)}</h2></div></header>
        <div class="cs-body">
          ${s.lead ? `<p class="cs-lead">${esc(s.lead)}</p>` : ''}
          ${[].concat(s.text || []).map((t) => `<p>${esc(t)}</p>`).join('')}
          ${s.source ? `<p class="cs-source"><a href="${esc(s.source.url)}" target="_blank" rel="noopener">${esc(s.source.text)} ↗</a></p>` : ''}
          ${s.list ? `<ol class="cs-list">${s.list.map((li) => `<li><span>${typeof li === 'string' ? esc(li) : `<b>${esc(li.title)}</b>: ${esc(li.text)}`}</span></li>`).join('')}</ol>` : ''}
          ${s.quote ? `<blockquote class="cs-quote">“${esc(s.quote.text)}”${s.quote.by ? `<cite>${esc(s.quote.by)}</cite>` : ''}</blockquote>` : ''}
          ${s.results ? `<div class="cs-results">${s.results.map((r) => `<div><strong>${esc(r.value)}</strong><span>${esc(r.label)}</span></div>`).join('')}</div>` : ''}
          ${s.wide ? '' : shots(s)}
        </div>
        ${s.wide ? shots(s) : ''}
      </section>`).join('');
    const gallery = p.images && p.images.length ? `<div class="shots" style="margin-top:40px">${p.images.map(fig).join('')}</div>` : '';

    view.innerHTML = `
      <article class="project">
        <a class="back" href="${pageOf(p) === 'brand' ? '/brand' : '/'}" aria-label="Back to ${pageOf(p)} work">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 3L4.5 7l4 4"/></svg>
          <span>Back</span>
        </a>
        <header class="p-head">
          <h1 class="p-title">${esc(heading(p))}</h1>
          <div class="p-summary">
            ${p.intro ? `<p>${esc(p.intro)}</p>` : ''}
            ${p.link ? `<a class="p-live" href="${esc(p.link)}" target="_blank" rel="noopener">Visit live site ↗</a>` : ''}
          </div>
        </header>
        <div class="shots cs-hero">${hero}</div>
        ${p.facts && p.facts.length ? `<dl class="p-facts">${p.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc([].concat(f.value).join(', '))}</dd></div>`).join('')}</dl>` : ''}
        ${sections}
        ${gallery}
      </article>`;

    $$('.shot', view).forEach((f) => f.addEventListener('click', () => lb.open(all, +f.dataset.n)));

    // Videos play by themselves while they're on screen and pause when they leave.
    // With "reduce motion" switched on they don't: the cover image shows with a play button instead.
    const vids = $$('.shot video', view);
    if (!vids.length) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setBtn = (vd) => {
      const b = vd.nextElementSibling;
      b.classList.toggle('playing', !vd.paused);
      b.setAttribute('aria-label', vd.paused ? 'Play video' : 'Pause video');
    };
    vids.forEach((vd) => {
      vd.muted = true;
      const b = vd.nextElementSibling;
      if (still) b.hidden = false;
      b.addEventListener('click', (e) => {
        e.stopPropagation(); // the button plays/pauses here; clicking the rest of the video opens it large
        if (vd.paused) vd.play().catch(() => {}); else vd.pause();
      });
      vd.addEventListener('play', () => setBtn(vd));
      vd.addEventListener('pause', () => setBtn(vd));
    });
    const io = !still && 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !lb.isOpen) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.35 }) : null;
    if (io) vids.forEach((vd) => io.observe(vd));
    teardown = () => { if (io) io.disconnect(); vids.forEach((vd) => vd.pause()); };
  }

  // Visuals can be images or videos (.mp4 / .webm / .mov); videos play silently on a loop
  const isVideo = (src) => /\.(mp4|webm|mov)(\?|#|$)/i.test(src);
  // (the small tiles play a small copy of each video; the big column and the viewer play the full one)
  const media = (src, lazy) => isVideo(src)
    ? `<video src="${esc(lazy ? light(src) : copy(src).sm || light(src))}" muted loop playsinline preload="${lazy ? 'none' : 'auto'}" aria-hidden="true"></video>`
    : pic(src, '(max-width: 900px) 100vw, 50vw', 'alt="" decoding="async"');

  /* Sound: videos marked "sound: true" in data.js get a mute button and a volume slider, on the video
     in the scrolling column and in the full-screen viewer.
     - Sound is on by default, at 15% on a first visit; after that the browser remembers the visitor's
       level. If the browser won't play sound yet (it blocks sound until the visitor has clicked
       something on the site), the video plays muted and the button shows muted.
     - Muting with the button lasts for this visit. A video is only heard while it's the piece
       in the middle of the column (the one highlighted in the minimap) or the one in the full-screen
       viewer: scrolling past it goes quiet, scrolling back brings the sound back at the same level. */
  const DEFAULT_VOLUME = 0.15;
  const readVolume = () => { try { const v = parseFloat(localStorage.getItem('visualsVolume')); return v > 0 && v <= 1 ? v : DEFAULT_VOLUME; } catch { return DEFAULT_VOLUME; } };
  const sound = { on: true, vol: readVolume(), hook: null };
  // touch screens (phones, tablets) get only the mute button: the device's own volume buttons set the
  // loudness, so the video plays at full volume and follows them
  const touchScreen = matchMedia('(pointer: coarse)');
  const outVolume = () => (touchScreen.matches ? 1 : sound.vol);
  const hasSound = (src) => V.some((v) => v.src === src && v.sound && isVideo(src));
  // play a video; if the browser refuses because it has sound, play it muted and show sound as off
  const playVideo = (vd) => vd.play().catch((err) => {
    if (err && err.name === 'NotAllowedError' && !vd.muted) { vd.muted = true; vd.play().catch(() => {}); setSound(false); }
  });
  const soundUI = () => `<div class="snd" data-snd>
      <button class="snd-btn" type="button" aria-label="Turn sound on" aria-pressed="false">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6h2.5L8.5 3v10L5 10H2.5z" fill="currentColor"/><path class="ic-on" d="M11 5.5a3.5 3.5 0 0 1 0 5M13 3.5a6.5 6.5 0 0 1 0 9"/><path class="ic-off" d="M11 6l4 4M15 6l-4 4"/></svg>
      </button>
      <span class="snd-track"><input class="snd-vol" type="range" min="0" max="1" step="0.05" value="${sound.vol}" aria-label="Volume" aria-orientation="vertical"></span>
    </div>`;
  function setSound(on, vol) {
    if (vol > 0) { sound.vol = vol; try { localStorage.setItem('visualsVolume', vol); } catch { /* storage blocked */ } }
    sound.on = on;
    $$('[data-snd]').forEach((el) => {
      el.classList.toggle('on', sound.on);
      const b = $('.snd-btn', el);
      b.setAttribute('aria-pressed', sound.on); b.setAttribute('aria-label', sound.on ? 'Mute' : 'Turn sound on');
      const r = $('.snd-vol', el);
      r.value = sound.on ? sound.vol : 0;
      r.style.setProperty('--fill', `${(sound.on ? sound.vol : 0) * 100}%`);
    });
    if (sound.hook) sound.hook();
    lb.syncSound();
  }
  // Dragging the volume slider and letting go outside it makes the browser send a click to whatever
  // is underneath (the video, or the viewer's background), which would open or close the viewer.
  // Remember where the press started, and ignore that click.
  let pressedOnSound = false;
  document.addEventListener('pointerdown', (e) => { pressedOnSound = !!e.target.closest('[data-snd]'); }, true);
  const fromSoundControls = () => { const was = pressedOnSound; pressedOnSound = false; return was; };
  function wireSound(root) {
    $$('[data-snd]', root).forEach((el) => {
      el.addEventListener('click', (e) => e.stopPropagation()); // don't open or close anything underneath
      $('.snd-btn', el).addEventListener('click', () => setSound(!sound.on));
      $('.snd-vol', el).addEventListener('input', (e) => setSound(+e.target.value > 0, +e.target.value));
    });
  }

  /* ------------------------------------------------------------------------
     Visuals: scattered index  <->  scroll stack with minimap
     ------------------------------------------------------------------------ */
  const shapeCache = {}; // Visuals: width / height of each piece, measured once per visit to the site
  function renderVisuals() {
    setCrumb(['Visuals']);
    const n = V.length;
    view.innerHTML = `
      <section class="vis" data-mode="index">
        <div class="vis-stack">
          ${V.map((v, i) => `<figure class="vs-item" data-i="${i}">${media(v.src, true)}${hasSound(v.src) ? soundUI() : ''}</figure>`).join('')}
        </div>
        <div class="vis-stage">
          ${V.map((v, i) => `<button class="vt" data-i="${i}" aria-label="Open visual ${i + 1}">${media(v.src)}</button>`).join('')}
        </div>
        <div class="vis-hud top">
          <h1 class="sr-only">Visuals</h1>
          <button class="vis-back" tabindex="-1" aria-label="All visuals"><span aria-hidden="true"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2.5L4 6l3.5 3.5"/></svg></span><span class="vb-label">All visuals</span></button>
        </div>
        <div class="vis-hud bottom">
          <span class="vis-counter">01 / ${String(n).padStart(2, '0')}</span>
          <span class="vis-hint">Click any piece to open</span>
        </div>
      </section>`;

    const sec = $('.vis', view), stage = $('.vis-stage', sec), stack = $('.vis-stack', sec);
    const thumbs = $$('.vt', stage), figs = $$('.vs-item', stack);
    const counter = $('.vis-counter', sec), hint = $('.vis-hint', sec);
    const backBtn = $('.vis-back', sec);
    let mode = 'index', active = 0, ratios = V.map(() => 1), scatter = [], mini = [], ready = false, alive = true;
    const timers = [];

    // each thumbnail's picture fades in when it has loaded (the tile shows grey until then)
    thumbs.forEach((t) => {
      const m = t.firstElementChild, on = () => m.classList.add('loaded');
      if (m.tagName === 'VIDEO') { if (m.readyState >= 2) on(); else { m.addEventListener('loadeddata', on, { once: true }); m.addEventListener('error', on, { once: true }); } }
      else if (m.complete) on(); else { m.addEventListener('load', on, { once: true }); m.addEventListener('error', on, { once: true }); }
    });

    // measure every image and video so layout respects real aspect ratios.
    // Images report their size as soon as the first bytes arrive, so we don't wait for the
    // whole file; sizes are remembered, so coming back to Visuals lays out instantly.
    Promise.all(V.map((v) => new Promise((res) => {
      if (v.ratio) return res(v.ratio); // given in data.js: no need to wait for the file
      if (shapeCache[v.src]) return res(shapeCache[v.src]);
      const done = (w, h) => res(shapeCache[v.src] = w && h ? w / h : 1);
      if (isVideo(v.src)) {
        const vd = document.createElement('video');
        vd.preload = 'metadata'; vd.muted = true;
        vd.onloadedmetadata = () => done(vd.videoWidth, vd.videoHeight);
        vd.onerror = () => res(1);
        vd.src = light(v.src);
        return;
      }
      const im = new Image();
      let settled = false;
      const finish = () => { if (!settled) { settled = true; done(im.naturalWidth, im.naturalHeight); } };
      im.onload = finish;
      im.onerror = () => { settled = true; res(1); };
      im.src = light(v.src);
      const peek = () => { if (settled) return; if (im.naturalWidth) finish(); else requestAnimationFrame(peek); };
      peek();
    }))).then((rs) => {
      if (!alive) return;
      ratios = rs;
      figs.forEach((f, i) => { f.style.setProperty('--r', rs[i]); f.classList.toggle('wide', rs[i] > 1.2); });
      sec.classList.add('no-anim');
      layout(); apply();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        sec.classList.remove('no-anim');
        // entrance: the pieces fade in one by one like a string of lights coming on, in a new random
        // order every visit. Pieces marked "first: true" in data.js (the big, slow video) go first.
        const order = V.map((v, i) => i).filter((i) => !V[i].first);
        for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
        V.forEach((v, i) => { if (v.first) order.unshift(i); });
        // each piece starts only when the one before it has finished fading in
        const FADE = 320; // ms per piece
        order.forEach((i, k) => { thumbs[i].dataset.at = k * FADE; });
        thumbs.forEach((t) => {
          t.style.animationDuration = `${FADE}ms`;
          t.style.animationDelay = `${t.dataset.at}ms`;
          delete t.dataset.at;
          t.classList.add('vt-in');
          t.addEventListener('animationend', () => { t.classList.remove('vt-in'); t.style.animationDelay = ''; t.style.animationDuration = ''; }, { once: true });
        });
        sec.classList.add('ready');
        ready = true;
      }));
    });

    // videos: play only while on screen; the big column's videos only once it's showing
    const seen = new Set();
    const vids = $$('video', sec);
    const syncVideos = () => vids.forEach((vd) => {
      const inStack = !!vd.closest('.vs-item');
      if (inStack && mode === 'scroll' && vd.preload === 'none') vd.preload = 'auto';
      const go = seen.has(vd) && (!inStack || mode === 'scroll') && !lb.isOpen;
      const fig = vd.closest('.vs-item');
      // heard only while it's the piece in the middle (highlighted in the minimap); thumbnails stay silent
      const audible = !!fig && sound.on && mode === 'scroll' && +fig.dataset.i === active && hasSound(V[+fig.dataset.i].src);
      if (go) { vd.muted = !audible; vd.volume = outVolume(); playVideo(vd); } else vd.pause();
    });
    wireSound(stack);
    // turning sound on for a video that isn't the one in the middle brings it to the middle first,
    // so it doesn't get muted again by the next scroll
    figs.forEach((f, i) => { const b = $('.snd-btn', f); if (b) b.addEventListener('click', () => { if (sound.on && i !== active) scrollToItem(i, false); }); });
    setSound(sound.on);
    sound.hook = syncVideos;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      syncVideos();
    }) : null;
    vids.forEach((vd) => (io ? io.observe(vd) : seen.add(vd)));
    if (!io) syncVideos();

    function rand(seed) { let s = seed; return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); }

    /* Fixed arrangement for wide screens, traced from Aditya's sketch. Each slot is a box in
       fractions of the free area (x, y = top-left corner, w, h = size). Videos go in the "video"
       slots and images in the "image" slots. Every piece keeps its own shape: it gets the same
       area as its box, centred on the box. If there are more videos or images than slots, or
       the screen is tall (phones), the random scatter is used instead. */
    const COMPOSITION = {
      video: [
        { name: 'top left',      x: .016, y: .123, w: .175, h: .181 },
        { name: 'bottom middle', x: .407, y: .671, w: .237, h: .191 },
        { name: 'right',         x: .780, y: .420, w: .180, h: .360 }, // sits lower than the top row
        { name: 'bottom right',  x: .689, y: .652, w: .097, h: .382 }, // left of the bottom-right piece
      ],
      image: [
        { name: 'tall',        x: .248, y: .039, w: .129, h: .442 }, // top, left of centre
        { name: 'top',         x: .550, y: .091, w: .133, h: .338 }, // top, right of centre
        { name: 'bottom left', x: .173, y: .606, w: .125, h: .336 },
        { name: 'top right',   x: .830, y: .030, w: .120, h: .300 },
      ],
    };

    function compose(W, H, vid, dist) {
      const vids = [], imgs = [];
      vid.forEach((v, i) => (v ? vids : imgs).push(i));
      if (n > COMPOSITION.video.length + COMPOSITION.image.length) return null;
      const padX = Math.max(24, W * .03), top = 30, bottom = 64;
      const iw = W - padX * 2, ih = H - top - bottom;
      const GAP = Math.max(18, Math.min(W, H) * .03);
      const out = new Array(n);
      const shape = (sl) => (sl.w * iw) / (sl.h * ih);
      const used = new Set();
      const put = (i, sl) => {
        used.add(sl);
        const area = sl.w * iw * sl.h * ih;
        const w = Math.sqrt(area * ratios[i]), h = Math.sqrt(area / ratios[i]);
        const cx = padX + (sl.x + sl.w / 2) * iw, cy = top + (sl.y + sl.h / 2) * ih;
        out[i] = { x: cx - w / 2, y: cy - h / 2, w, h };
      };
      // 1) pieces that name a slot in data.js take it (any slot, video or image)
      const all = [...COMPOSITION.video, ...COMPOSITION.image];
      const named = new Set();
      V.forEach((v, i) => {
        const sl = v.slot && all.find((f) => f.name === v.slot && !used.has(f));
        if (sl) { put(i, sl); named.add(i); }
      });
      // 2) the rest fill the free slots of their own kind: widest piece into the widest box
      const fill = (pieces, slots) => {
        const ps = pieces.filter((i) => !named.has(i)).sort((a, b) => ratios[b] - ratios[a]);
        const free = slots.filter((f) => !used.has(f));
        if (ps.length > free.length) return false;
        const ss = free.slice(0, ps.length).sort((a, b) => shape(b) - shape(a));
        ps.forEach((i, k) => put(i, ss[k]));
        return true;
      };
      if (!fill(vids, COMPOSITION.video) || !fill(imgs, COMPOSITION.image)) return null;
      // per-piece tweaks from data.js:
      //   sameAs: 'visual-003' -> same size as that piece;  size: 1.2 -> 20% bigger (of sameAs, if set)
      //   up / right: move by a fraction of the area's height / width
      const target = (v) => v.sameAs ? V.findIndex((o) => o !== v && o.src.includes(v.sameAs)) : -1;
      const base = out.map((p) => ({ ...p }));
      out.forEach((p, i) => {
        const v = V[i], j = target(v), k = +v.size || 1;
        const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
        let area = p.w * p.h;
        if (j >= 0) area = base[j].w * base[j].h;
        area *= k * k;
        p.w = Math.sqrt(area * ratios[i]); p.h = Math.sqrt(area / ratios[i]);
        p.x = cx - p.w / 2 + (+v.right || 0) * iw;
        p.y = cy - p.h / 2 - (+v.up || 0) * ih;
      });
      // swap: 'visual-003' -> the two pieces trade places (each keeps its own size)
      out.forEach((p, i) => {
        const o = V[i].swap ? V.findIndex((x, k) => k !== i && x.src.includes(V[i].swap)) : -1;
        if (o < 0) return;
        const q = out[o];
        const pc = [p.x + p.w / 2, p.y + p.h / 2], qc = [q.x + q.w / 2, q.y + q.h / 2];
        p.x = qc[0] - p.w / 2; p.y = qc[1] - p.h / 2;
        q.x = pc[0] - q.w / 2; q.y = pc[1] - q.h / 2;
      });
      // pieces that were sized on purpose (and the pieces they copy) hold their size when space is tight
      const keep = V.map((v) => (+v.size || 1) !== 1 || !!v.sameAs);
      V.forEach((v) => { const j = target(v); if (j >= 0) keep[j] = true; });
      const clamp = (p) => {
        p.x = Math.min(Math.max(p.x, padX), W - padX - p.w);
        p.y = Math.min(Math.max(p.y, top), H - bottom - p.h);
      };
      const shrink = (p, f) => { const cx = p.x + p.w / 2, cy = p.y + p.h / 2; p.w *= f; p.h *= f; p.x = cx - p.w / 2; p.y = cy - p.h / 2; };
      out.forEach((p) => { if (p.w > W - padX * 2 || p.h > ih) shrink(p, Math.min((W - padX * 2) / p.w, ih / p.h)); clamp(p); });
      // keep the gaps: two pieces that come too close shrink a little (the unpinned one first)
      for (let pass = 0; pass < 80; pass++) {
        let tight = false;
        for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
          if (dist(out[a], out[b]) < GAP) {
            const both = keep[a] === keep[b];
            if (both || !keep[a]) { shrink(out[a], .96); clamp(out[a]); }
            if (both || !keep[b]) { shrink(out[b], .96); clamp(out[b]); }
            tight = true;
          }
        }
        if (!tight) break;
      }
      return out;
    }

    function layout() {
      const fullW = stage.clientWidth, H = stage.clientHeight;
      // ultrawide monitors: the pieces are arranged in a centred frame at most twice as wide as it
      // is tall, so they don't drift far apart (phones in landscape keep the whole width)
      const W = fullW >= 1600 ? Math.min(fullW, H * 2) : fullW, ox = (fullW - W) / 2;
      const r = rand(11);
      // scattered index: pieces laid out loosely and unevenly, like prints spread on a table,
      // but never touching: every piece keeps at least GAP of clear space around it.
      // Bigger pieces go down first; each one tries many random spots and takes a roomy
      // one (with some randomness, so it doesn't look like a grid). If nothing fits, the
      // piece shrinks a little and tries again.
      const padX = Math.max(24, W * .05), padY = Math.max(76, H * .11);
      const iw = W - padX * 2, ih = H - padY * 2;
      const GAP = Math.max(18, Math.min(W, H) * .035);
      const s0 = Math.sqrt((iw * ih * .36) / n); // typical piece size: ~36% of the frame covered
      const dist = (a, b) => {                   // clear space between two rectangles
        const dx = Math.max(0, Math.max(a.x, b.x) - Math.min(a.x + a.w, b.x + b.w));
        const dy = Math.max(0, Math.max(a.y, b.y) - Math.min(a.y + a.h, b.y + b.h));
        return Math.hypot(dx, dy);
      };
      const sizes = ratios.map((ratio) => {
        const s = s0 * (.7 + r() * .75);
        let w = s * Math.sqrt(ratio), h = s / Math.sqrt(ratio);
        const fit = Math.min(1, (iw * .3) / w, (ih * .42) / h);
        return { w: w * fit, h: h * fit };
      });
      const vid = V.map((v) => isVideo(v.src));
      // wide screens: use the hand-drawn arrangement (COMPOSITION, below) when the pieces fit it
      const comp = W / H >= 1.15 ? compose(W, H, vid, dist) : null;
      if (comp) scatter = comp;
      else {
        // otherwise a random scatter: pieces marked "top: true" in data.js go down first, along
        // the top edge; then videos, each as far as possible from the others so they spread out;
        // then the images fill in, biggest first
        const top = V.map((v) => !!v.top);
        const order = [...Array(n).keys()].sort((a, b) => (top[b] - top[a]) || (vid[b] - vid[a]) || (sizes[b].w * sizes[b].h - sizes[a].w * sizes[a].h));
        const placed = [];
        scatter = new Array(n);
        order.forEach((i) => {
          let { w, h } = sizes[i], best = null;
          for (let shrink = 0; shrink < 8 && !best; shrink++) {
            let bestScore = -1;
            for (let t = 0; t < 160; t++) {
              const p = { x: padX + r() * (iw - w), y: padY + r() * (ih - h) * (top[i] ? .06 : 1), w, h };
              const room = placed.reduce((m, q) => Math.min(m, dist(p, q)), Infinity);
              if (room < GAP) continue;
              const score = Math.min(room, iw) * (vid[i] ? 1 : .55 + r() * .45);
              if (score > bestScore) { bestScore = score; best = p; }
            }
            if (!best) { w *= .9; h *= .9; }
          }
          // last resort (very small screens): place it anyway rather than drop it
          best = best || { x: padX + r() * (iw - w), y: padY + r() * (ih - h), w, h };
          placed.push(best);
          scatter[i] = best;
        });
      }
      if (ox) scatter = scatter.map((p) => p && { ...p, x: p.x + ox });
      // minimap: one tidy column on the left
      const gap = 6, avail = H - 150;
      const mh = Math.max(10, Math.min(40, (avail - gap * (n - 1)) / n));
      const total = n * mh + (n - 1) * gap;
      const y0 = Math.max(70, (H - total) / 2);
      const x0 = W < 720 ? 14 : 26;
      // on narrow screens the column starts 64px in, so thumbnails (plus the 8px nudge for the
      // active one) must stay narrower than that gap
      const maxW = W < 720 ? 64 - x0 - 8 - 6 : mh * 1.7;
      mini = ratios.map((ratio, i) => ({ x: x0, y: y0 + i * (mh + gap), w: Math.min(mh * ratio, maxW), h: mh }));
    }

    function apply() {
      thumbs.forEach((t, i) => {
        const p = mode === 'index' ? scatter[i] : mini[i];
        if (!p) return;
        const shift = mode === 'scroll' && i === active ? 8 : 0;
        t.style.width = `${p.w}px`;
        t.style.height = `${p.h}px`;
        t.style.transform = `translate3d(${p.x + shift}px, ${p.y}px, 0)`;
        t.classList.toggle('is-active', mode === 'scroll' && i === active);
      });
    }

    function stagger(from) {
      thumbs.forEach((t, i) => t.style.setProperty('--d', `${Math.abs(i - from) * 22}ms`));
      timers.push(setTimeout(() => thumbs.forEach((t) => t.style.setProperty('--d', '0s')), 1400));
    }

    function setMode(m) {
      mode = m;
      sec.dataset.mode = m;
      backBtn.tabIndex = m === 'scroll' ? 0 : -1;
      hint.style.opacity = m === 'index' ? '1' : '0';
      syncVideos();
    }

    function centerTop(i) {
      const f = figs[i];
      return f.offsetTop + f.offsetHeight / 2 - stack.clientHeight / 2;
    }

    function setActive(i) {
      if (i === active && mode === 'scroll' && thumbs[i].classList.contains('is-active')) return;
      active = i;
      syncVideos(); // scrolling past a video quiets it; scrolling back brings its sound back
      counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
      if (mode === 'scroll') apply();
    }

    // images fly as an image; videos fly as a snapshot of the frame they're on
    function fly(srcEl, from, to, done) {
      let el;
      if (srcEl.tagName === 'VIDEO') {
        el = document.createElement('canvas');
        el.width = srcEl.videoWidth || 16; el.height = srcEl.videoHeight || 9;
        try { if (srcEl.readyState >= 2) el.getContext('2d').drawImage(srcEl, 0, 0, el.width, el.height); } catch (_) { /* no frame yet */ }
      } else {
        el = document.createElement('img');
        el.src = srcEl.currentSrc || srcEl.src;
      }
      el.className = 'fly';
      Object.assign(el.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
      document.body.appendChild(el);
      const a = el.animate([
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` },
        { transform: 'none' },
      ], { duration: 900, easing: 'cubic-bezier(.77,0,.18,1)' });
      a.onfinish = () => { done && done(); requestAnimationFrame(() => el.remove()); };
    }

    function openAt(i) {
      if (!ready) return;
      if (mode === 'scroll') { scrollToItem(i); return; }
      const from = thumbs[i].getBoundingClientRect();
      stack.scrollTop = centerTop(i);
      const to = figs[i].getBoundingClientRect();
      figs[i].classList.add('landing');
      setMode('scroll');
      active = -1; setActive(i);
      stagger(i); apply();
      fly(thumbs[i].firstElementChild, from, to, () => figs[i].classList.remove('landing'));
    }

    function backToIndex() {
      if (mode === 'index' || !ready) return;
      const i = active;
      const from = figs[i].getBoundingClientRect();
      const sr = stage.getBoundingClientRect(), p = scatter[i];
      const z = sr.width / stage.clientWidth; // 1, except where style.css scales the page up (phones in "Desktop site" mode)
      const to = { left: sr.left + p.x * z, top: sr.top + p.y * z, width: p.w * z, height: p.h * z };
      thumbs[i].classList.add('ghost');
      setMode('index');
      stagger(i); thumbs[i].style.setProperty('--d', '0s');
      apply();
      fly(figs[i].firstElementChild, from, to, () => thumbs[i].classList.remove('ghost'));
    }

    function scrollToItem(i, smooth = true) {
      i = Math.max(0, Math.min(n - 1, i));
      stack.scrollTo({ top: centerTop(i), behavior: smooth ? 'smooth' : 'auto' });
      setActive(i);
    }

    // which piece sits closest to the middle of the viewport
    let raf = 0;
    stack.addEventListener('scroll', () => {
      if (raf || mode !== 'scroll') return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const mid = stack.scrollTop + stack.clientHeight / 2;
        let best = 0, bd = Infinity;
        figs.forEach((f, i) => { const d = Math.abs(f.offsetTop + f.offsetHeight / 2 - mid); if (d < bd) { bd = d; best = i; } });
        // at the very top or bottom the first / last piece can't reach the middle, so pick it outright
        if (stack.scrollTop <= 2) best = 0;
        else if (stack.scrollTop + stack.clientHeight >= stack.scrollHeight - 2) best = n - 1;
        setActive(best);
      });
    }, { passive: true });

    thumbs.forEach((t, i) => t.addEventListener('click', () => openAt(i)));
    figs.forEach((f, i) => f.addEventListener('click', () => {
      if (fromSoundControls()) return;
      lb.open(V.map((v) => v.src), i, (j) => scrollToItem(j, false), syncVideos);
      syncVideos(); // pause the page's videos while the lightbox is up
    }));
    backBtn.addEventListener('click', backToIndex);

    const onKey = (e) => {
      if (lb.isOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Escape') backToIndex();
      else if (mode === 'scroll' && (e.key === 'ArrowDown' || e.key === 'j')) { e.preventDefault(); scrollToItem(active + 1); }
      else if (mode === 'scroll' && (e.key === 'ArrowUp' || e.key === 'k')) { e.preventDefault(); scrollToItem(active - 1); }
      else if (mode === 'index' && (e.key === 'Enter' || e.key === 'ArrowDown')) { e.preventDefault(); openAt(active); }
    };
    document.addEventListener('keydown', onKey);

    const ro = new ResizeObserver(() => {
      if (!ready) return;
      sec.classList.add('no-anim');
      layout(); apply();
      if (mode === 'scroll') stack.scrollTop = centerTop(active);
      requestAnimationFrame(() => sec.classList.remove('no-anim'));
    });
    ro.observe(stage);

    teardown = () => {
      sound.hook = null;
      alive = false;
      ro.disconnect();
      io && io.disconnect();
      document.removeEventListener('keydown', onKey);
      timers.forEach(clearTimeout);
      $$('.fly').forEach((el) => el.remove());
    };
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  const lb = (() => {
    const el = $('#lb'), img = $('img.lb-img', el), vid = $('video.lb-img', el), count = $('.lb-count', el);
    let snd = $('.snd', el);
    let list = [], idx = 0, onChange = null, onClose = null;
    const api = {
      isOpen: false,
      open(srcs, i, cb, closed) {
        list = srcs; idx = i; onChange = cb || null; onClose = closed || null;
        el.classList.toggle('single', list.length < 2);
        show();
        el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
        api.isOpen = true;
        api.syncSound();
      },
      close() {
        if (!api.isOpen) return;
        el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
        api.isOpen = false;
        vid.pause();
        onClose && onClose();
      },
      // sound on/off and volume for the video showing (only videos marked "sound: true")
      syncSound() {
        const on = api.isOpen && !vid.hidden && sound.on && hasSound(list[idx]);
        vid.muted = !on; vid.volume = outVolume();
      },
      key(e) {
        if (e.key === 'Escape') api.close();
        else if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
      },
    };
    function show() {
      const v = isVideo(list[idx]);
      img.hidden = v; vid.hidden = !v;
      snd.hidden = !(v && hasSound(list[idx]));
      if (v) { vid.src = light(list[idx]); vid.muted = true; api.syncSound(); playVideo(vid); }
      else { vid.pause(); vid.removeAttribute('src'); img.src = light(list[idx]); }
      count.textContent = `${idx + 1} / ${list.length}`;
    }
    function go(d) {
      if (list.length < 2) return;
      idx = (idx + d + list.length) % list.length;
      show();
      onChange && onChange(idx);
    }
    $('.lb-close', el).addEventListener('click', api.close);
    $('.lb-prev', el).addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
    $('.lb-next', el).addEventListener('click', (e) => { e.stopPropagation(); go(1); });
    el.addEventListener('click', (e) => { if (e.target === el && !fromSoundControls()) api.close(); });
    snd.outerHTML = soundUI();
    snd = $('.snd', el);
    snd.hidden = true;
    wireSound(el);
    return api;
  })();

  /* ------------------------------------------------------------------------
     Mini GP: easter egg. Click anywhere around the billboard and car 5 times
     in a row (no more than 2 seconds between clicks) to open the game window.
     On a touch screen one tap is enough.
     A "Spam click me!!" box follows the pointer over that area. The game itself
     is js/game.js; this part opens the window and passes on the steering:
     A / D, the arrow keys, or holding the left / right side of the screen.
     ------------------------------------------------------------------------ */
  const CLICKS_TO_OPEN = 5;
  const game = (() => {
    const el = $('#game'), win = $('.g-win', el), closeBtn = $('.g-close', el);
    const keys = Object.fromEntries($$('.g-keys kbd', el).map((k) => [k.dataset.k, k]));
    const mini = MiniGP.mount(win, { onLap: showYourTime });
    let back = null, openedAt = 0, lastClick = 0;
    const press = (e, on) => {
      const side = { a: 'a', arrowleft: 'a', d: 'd', arrowright: 'd' }[e.key.toLowerCase()];
      if (!side) return;
      e.preventDefault();
      keys[side].classList.toggle('on', on);
      if (on) mini.hold(e.code, side === 'a' ? -1 : 1); else mini.letGo(e.code);
    };
    const onKeyUp = (e) => press(e, false);
    const release = () => { Object.values(keys).forEach((k) => k.classList.remove('on')); mini.letGo(); };
    // fingers (or the mouse): the pad under them, or else which half of the window is being held
    const point = (e) => {
      const at = document.elementFromPoint(e.clientX, e.clientY), pad = at && at.closest('.g-side'), r = win.getBoundingClientRect();
      const left = pad ? pad.classList.contains('left') : e.clientX < r.left + r.width / 2;
      mini.hold(e.pointerId, left ? -1 : 1);
    };
    const fingers = new Set();
    el.addEventListener('pointerdown', (e) => {
      if (!mini.busy || e.button || e.target.closest('button')) return;
      e.preventDefault(); fingers.add(e.pointerId); point(e);
    });
    window.addEventListener('pointermove', (e) => { if (fingers.has(e.pointerId)) point(e); });
    ['pointerup', 'pointercancel'].forEach((n) => window.addEventListener(n, (e) => { if (fingers.delete(e.pointerId)) mini.letGo(e.pointerId); }));
    el.addEventListener('contextmenu', (e) => e.preventDefault()); // a long press shouldn't open a menu
    const api = {
      isOpen: false,
      open() {
        if (api.isOpen) return;
        back = document.activeElement;
        el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
        api.isOpen = true;
        openedAt = lastClick = performance.now();
        document.addEventListener('keyup', onKeyUp);
        window.addEventListener('blur', release);
        win.focus({ preventScroll: true }); // Tab then reaches the buttons
        mini.open();
      },
      close() {
        if (!api.isOpen) return;
        el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
        api.isOpen = false;
        document.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('blur', release);
        release();
        mini.stop();
        if (back && back.focus) back.focus({ preventScroll: true });
      },
      key(e) {
        if (e.key === 'Escape') api.close();
        else if (e.key === 'Tab') { // move between the window's own buttons only
          e.preventDefault();
          const all = $$('button', el).filter((b) => b.offsetParent), i = all.indexOf(document.activeElement);
          all[i < 0 ? (e.shiftKey ? all.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
        } else if (/^( |Enter)$/.test(e.key)) {
          if (e.target.closest && e.target.closest('button')) return; // the button handles it
          e.preventDefault();
          if (!e.repeat) mini.start();
        } else press(e, true);
      },
    };
    // Clicking outside the window (or on ✕) closes it, but not while someone is still
    // spam-clicking from opening it: those clicks are ignored for the first second, and
    // after that until there's a pause of a second between clicks.
    el.addEventListener('click', (e) => {
      const now = performance.now(), gap = now - lastClick;
      lastClick = now;
      const onClose = !!e.target.closest('.g-close, .g-done');
      if (e.target !== el && !onClose) return;
      if (now - openedAt < 1000 || (gap < 1000 && !onClose) || (mini.busy && !onClose)) return;
      api.close();
    });

    // count clicks anywhere in the pit-lane zone; each one revs the car forward
    const zone = $('.side-foot'), car = $('.car', zone), tip = $('#tip');
    let clicks = 0, last = 0, finger = false;
    zone.addEventListener('pointerdown', (e) => { finger = e.pointerType !== 'mouse'; });
    zone.addEventListener('click', () => {
      const now = performance.now();
      clicks = now - last < 2000 ? clicks + 1 : 1;
      last = now;
      car.classList.remove('rev'); void car.offsetWidth; car.classList.add('rev');
      if (finger || clicks >= CLICKS_TO_OPEN) { clicks = 0; hideTip(); api.open(); }
    });
    // clicking "Your time" on the timing board opens the game straight away (one click, no spamming)
    $('#yourTime').addEventListener('click', (e) => { e.stopPropagation(); clicks = 0; hideTip(); api.open(); });
    car.addEventListener('animationend', (e) => { if (e.animationName === 'rev') car.classList.remove('rev'); });

    // pit-lane speed: hovering the track speeds up the wheels, kerb and speed lines.
    // Changing the playback rate (not the CSS duration) keeps them moving smoothly, with no jump.
    const HOVER_SPEED = 1.8; // how many times faster than normal on hover
    const track = $('.track', zone);
    const setSpeed = (r) => track.getAnimations({ subtree: true })
      .filter((a) => a.animationName !== 'rev')
      .forEach((a) => { a.playbackRate = r; });
    track.addEventListener('mouseenter', () => setSpeed(HOVER_SPEED));
    track.addEventListener('mouseleave', () => setSpeed(1));

    // "Spam click me!!" hover box (it says "Do not click this" over "Set your time"), mouse only:
    // touch screens have no hover
    let tipTimer = 0;
    const placeTip = (e) => {
      const text = e.target.closest && e.target.closest('#yourTime') ? 'Do not click this' : 'Spam click me!!';
      if (tip.textContent !== text) tip.textContent = text;
      const w = tip.offsetWidth, h = tip.offsetHeight;
      const x = Math.min(e.clientX + 12, innerWidth - w - 8);
      const y = Math.max(e.clientY - h - 12, 8);
      tip.style.left = `${x}px`; tip.style.top = `${y}px`;
    };
    function hideTip() { clearTimeout(tipTimer); tip.classList.remove('show'); }
    zone.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      placeTip(e);
      tipTimer = setTimeout(() => { if (!api.isOpen) tip.classList.add('show'); }, 250);
    });
    zone.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') placeTip(e); });
    zone.addEventListener('pointerleave', hideTip);
    return api;
  })();

  /* Addresses: / (Product), /brand, /visuals and /work/<slug>. Clicking a link changes the address
     without reloading the page. So that reloading or opening a shared link works too, GitHub Pages
     needs a real page at each address: tools/make-pages.js makes them (brand.html, visuals.html, work/<slug>.html),
     and 404.html, a copy of index.html, catches any address that doesn't have one yet. */
  const path = () => location.pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/';
  function go(url, replace) {
    if (url !== path() || location.search || location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', url);
    navigate();
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/"]');
    if (!a || a.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(a.getAttribute('href'));
  });
  // only re-render when the page really changed
  let shown = null;
  function navigate() {
    const key = path();
    if (key === shown) return;
    shown = key;
    route();
  }
  // links from the old addresses (adityakaushik.xyz/#/work/sp3nd) still open the right page
  const fromHash = () => { if (/^#\//.test(location.hash)) history.replaceState(null, '', location.hash.slice(1).replace(/\/+$/, '') || '/'); };
  fromHash();
  if (location.pathname !== path()) history.replaceState(null, '', path() + location.search); // tidy /visuals.html or a trailing /

  initChrome();
  window.addEventListener('hashchange', () => { fromHash(); navigate(); });
  window.addEventListener('popstate', navigate);
  navigate();
})();
