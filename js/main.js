/* Teiana Photo — website v2. Everything editable (photos, prices, sessions, contacts) lives in js/content.js. */
(function () {
  const C = window.TEIANA_CONTENT || {};
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const money = n => '$' + Number(n).toLocaleString('en-CA');

  /* ---------- Aperture ring (logo mark) — replaces the letter O in big words ---------- */
  // Six blades, each running from the rim until it meets the next blade — the pinwheel of the logo's shutter.
  function ringSVG(birds) {
    const r = 46, c = 50, SPAN = 140, pt = a => [c + r * Math.cos(a * Math.PI / 180), c + r * Math.sin(a * Math.PI / 180)];
    // With birds: the rim opens at the upper right (−55°…−21°), exactly where the birds fly out in the logo
    const G1 = -21, G2 = -55, g1 = pt(G1), g2 = pt(G2);
    const rim = birds
      ? `<path class="rim" d="M${g1[0].toFixed(2)} ${g1[1].toFixed(2)} A${r} ${r} 0 1 1 ${g2[0].toFixed(2)} ${g2[1].toFixed(2)}"/>`
      : `<circle cx="50" cy="50" r="${r}"/>`;
    const L = [];
    for (let k = 0; k < 6; k++) { const a = k * 60 - 90; L.push([pt(a), pt(a + SPAN)]); }
    const cross = (m, n) => {
      const [[x1, y1], [x2, y2]] = m, [[x3, y3], [x4, y4]] = n;
      const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4), t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
      return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
    };
    let l = '';
    for (let k = 0; k < 6; k++) { const s = L[k][0], e = cross(L[k], L[(k + 1) % 6]); l += `<line x1="${s[0].toFixed(2)}" y1="${s[1].toFixed(2)}" x2="${e[0].toFixed(2)}" y2="${e[1].toFixed(2)}"/>`; }
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${rim}${l}</svg>`
      + (birds ? `<img class="ring-birds" src="images/brand/${birds === 'white' ? 'birds-white' : 'birds'}.png" alt="" width="911" height="452">` : '');
  }
  $$('.ring').forEach(el => { el.innerHTML = ringSVG(el.classList.contains('has-birds') && (el.classList.contains('white') ? 'white' : true)); });

  /* ---------- Giant words: split into letters (for the rise) ---------- */
  $$('.hero-word').forEach(w => {
    let i = 0;
    Array.from(w.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const ch of n.textContent) {
          const s = document.createElement('span');
          s.className = 'ch'; s.style.setProperty('--i', i++);
          s.textContent = ch === ' ' ? ' ' : ch;
          s.setAttribute('aria-hidden', 'true');
          frag.appendChild(s);
        }
        n.replaceWith(frag);
      } else if (n.nodeType === 1) { n.classList.add('ch'); n.style.setProperty('--i', i++); }
    });
  });

  /* ---------- Fit giant words to the full width ---------- */
  const fits = $$('[data-fit]');
  function fit() {
    fits.forEach(el => {
      const box = el.parentElement, cs = getComputedStyle(box);
      const target = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = '100px';
      const w = el.scrollWidth;
      if (w) el.style.fontSize = (100 * target / w * (parseFloat(el.dataset.fit) || 1)).toFixed(2) + 'px';
    });
  }
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 100); });

  /* ---------- Header: becomes a solid bar after scrolling ---------- */
  const header = $('.site-header');
  const hero = $('.hero');
  function onScroll() {
    if (!header) return;
    const limit = hero && !header.classList.contains('solid') ? hero.offsetHeight * 0.75 : 160;
    header.classList.toggle('stuck', window.scrollY > limit);
  }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), nav = $('.main-nav');
  if (burger && nav) {
    const menu = document.createElement('div');
    menu.className = 'mobile-menu'; menu.id = 'mobile-menu';
    menu.innerHTML = $$('a', nav).map(a => `<a class="m-link" href="${a.getAttribute('href')}"${a.hasAttribute('aria-current') ? ' aria-current="page"' : ''}>${a.textContent}</a>`).join('') +
      `<div class="m-foot"><a href="contact.html">Book a session →</a><a href="mailto:${esc(C.SITE_EMAIL)}">${esc(C.SITE_EMAIL)}</a><a href="tel:+1${String(C.PHONE || '').replace(/\D/g, '')}">${esc(C.PHONE)}</a>` +
      (C.SOCIAL || []).filter(s => s.url).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('') + `</div>`;
    document.body.appendChild(menu);
    burger.setAttribute('aria-controls', 'mobile-menu');
    const set = open => { document.body.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
    burger.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* ---------- Social links, year, simple fills ---------- */
  const ICONS = {
    Instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>'
  };
  const social = (C.SOCIAL || []).filter(s => s.url);
  $$('[data-social]').forEach(el => {
    const text = el.dataset.social === 'text';   // "text" = words (hero rail), otherwise icons
    el.innerHTML = social.map(s => text
      ? `<a href="${esc(s.url)}" target="_blank" rel="noopener"><span class="ico">${ICONS[s.label] || ''}</span><span>${esc(s.label)}</span></a>`
      : `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${ICONS[s.label] || esc(s.label)}</a>`).join('');
  });
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  $$('[data-content]').forEach(el => { const v = C[el.dataset.content]; if (v != null) el.textContent = v; });

  /* ---------- Prices ---------- */
  const showPrices = C.SHOW_PRICES !== false;
  const priceOf = id => {
    const p = (C.PRICES || {})[id];
    if (!p) return null;
    if (p.from != null) return { now: p.from, was: null, unit: p.unit };
    return { now: C.LAUNCH_PRICES ? p.launch : p.regular, was: C.LAUNCH_PRICES ? p.regular : null };
  };
  const per = p => p.unit ? ' / ' + p.unit : '';
  const addonText = key => {
    const a = (C.ADDONS || {})[key];
    if (!a) return '';
    return a.amount == null ? 'Quoted separately' : (a.prefix ? a.prefix + ' ' : '') + money(a.amount);
  };
  $$('[data-price]').forEach(el => {
    const p = priceOf(el.dataset.price);
    el.textContent = p && showPrices ? 'from ' + money(p.now) + per(p) : 'Price on request';
  });
  $$('[data-price-num]').forEach(el => {
    const p = priceOf(el.dataset.priceNum);
    el.textContent = p && showPrices ? money(p.now) : '—';
  });
  if (C.LAUNCH_PRICES && showPrices) $$('[data-launch-only]').forEach(el => { el.hidden = false; });

  /* ---------- Contact: preselect ?service= ---------- */
  const svcParam = new URLSearchParams(location.search).get('service');
  if (svcParam) { const o = $(`option[data-service="${svcParam}"]`); if (o) o.selected = true; }

  /* ---------- Contact form: send in the background (Web3Forms), stay on the page ---------- */
  $$('form[data-web3]').forEach(form => {
    const status = form.querySelector('.form-status'), btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      delete data.redirect;
      if (data.botcheck) return;
      if (/@/.test(data.contact || '')) data.email = data.contact.trim();   // lets her press Reply in Gmail
      btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = ''; status.className = 'form-status';
      try {
        const r = await fetch(form.action, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify(data)});
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.success === false) throw new Error(j.message || r.status);
        form.reset();
        status.classList.add('ok');
        status.textContent = 'Thank you! Your message is on its way — I reply within 48 hours.';
        btn.textContent = 'Sent';
      } catch (err) {
        status.classList.add('err');
        status.innerHTML = 'Sorry, the message didn’t go through. Please try again, or text me at <a href="sms:+12042950515">204-295-0515</a>.';
        btn.disabled = false; btn.textContent = 'Send';
      }
    });
  });

  /* ---------- Session icons ---------- */
  const SICON = {
    'fashion': '<svg viewBox="0 0 48 48"><path d="M20.5 11a3.5 3.5 0 1 1 3.5 3.5v4"/><path d="M24 18.5 5.8 32.3c-1 .8-.5 2.2.8 2.2h34.8c1.3 0 1.8-1.4.8-2.2L24 18.5Z"/></svg>',
    'personal-brand': '<svg viewBox="0 0 48 48"><path d="M17 15.5 19.5 11h9l2.5 4.5"/><rect x="6" y="15.5" width="36" height="23" rx="2.5"/><circle cx="24" cy="27" r="7"/></svg>',
    'muse': '<svg viewBox="0 0 48 48"><path d="M39 7C25 8.5 13.5 19.5 13 35c15.5-.5 26.5-12 26-28Z"/><path d="M7 41 31 17"/></svg>',
    'red-dress': '<svg viewBox="0 0 48 48"><path d="M19 6.5 20.5 14 18 20.5 9.5 42h29L30 20.5 27.5 14 29 6.5"/><path d="M18 20.5h12"/></svg>',
    'all': '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="5"/></svg>'
  };
  $$('[data-icon]').forEach(el => { el.innerHTML = SICON[el.dataset.icon] || ''; });
  const CLOCK = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  /* ---------- Sessions page: tabs + offer grid + detail pop-up ---------- */
  const tabsEl = $('#tabs'), offersEl = $('#offers'), catHead = $('#cat-head');
  const SESSIONS = C.SESSIONS || [];
  const modal = $('#modal');

  /* ---------- Session pages: add-ons list (moved here from the old sessions page) ---------- */
  $$('[data-addons]').forEach(el => {
    const s = SESSIONS.find(x => x.id === el.dataset.addons);
    if (!s) return;
    el.innerHTML = (s.addons || []).map(k => {
      const info = (C.ADDON_INFO || {})[k] || { name: k, note: '' };
      return `<li><span class="ad-name">${esc(info.name)}</span><span class="ad-price">${showPrices ? esc(addonText(k)) : 'Price on request'}</span>${info.note ? `<small>${esc(info.note)}</small>` : ''}</li>`;
    }).join('');
  });

  function priceHTML(id) {
    const p = priceOf(id);
    if (!p || !showPrices) return '<span>Price on request</span>';
    return `<span>${p.unit ? 'from ' : ''}${money(p.now)}${per(p)}</span>${p.was ? `<s>${money(p.was)}</s>` : ''}`;
  }
  const PIN = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>';
  function sessionCard(s, i) {
    return `<article class="offer main fade" style="--i:${i}">
      <div class="kind">${s.signature ? 'Signature session' : 'Session'}</div>
      <h3>${esc(s.name)}</h3>
      <div class="price">${priceHTML(s.id)}</div>
      <p>${esc(s.short)}</p>
      ${s.location ? `<p class="loc">${PIN}${esc(s.location)}</p>` : ''}
      ${s.extras && s.extras.length ? `<p class="extra">+ ${esc(s.extras.join(', '))} — extra</p>` : ''}
      <div class="meta"><span class="dur">${CLOCK}${esc(s.duration)}</span>
        <span class="acts"><a class="btn" href="${C.BOOK_URL || 'contact.html?service=' + s.id}" target="_blank" rel="noopener">Book now</a><button class="more" type="button" data-open="${s.id}">Learn more</button></span></div>
    </article>`;
  }
  function addonCard(key, i) {
    const info = (C.ADDON_INFO || {})[key] || { name: key, note: '' };
    return `<article class="offer fade" style="--i:${i}">
      <div class="kind">Add-on</div>
      <h3>${esc(info.name)}</h3>
      <div class="price"><span>${showPrices ? esc(addonText(key)) : 'Price on request'}</span></div>
      <p>${esc(info.note)}</p>
      <div class="meta"><span></span><span class="acts"><a class="btn" href="contact.html">Ask me</a></span></div>
    </article>`;
  }
  function renderCat(id) {
    const all = id === 'all';
    const list = all ? SESSIONS : SESSIONS.filter(s => s.id === id);
    if (!list.length) return renderCat('all');
    $$('.tab', tabsEl).forEach(t => t.setAttribute('aria-selected', t.dataset.cat === id));
    const s0 = list[0];
    catHead.innerHTML = all
      ? `<h2>All sessions</h2><div class="txt"><p>Every session starts with a consultation: we plan the mood, the looks and the shot list together, so the day itself feels easy.</p><p>No hidden fees. Choose a session, then add what you need.</p></div>`
      : `<h2>${esc(s0.name)}</h2><div class="txt">${s0.intro.map(t => `<p>${esc(t)}</p>`).join('')}<a class="ulink" href="${s0.page}">See the ${esc(s0.name)} portfolio</a></div>`;
    const addonKeys = all ? Object.keys(C.ADDON_INFO || {}) : (s0.addons || []);
    const cards = list.map(sessionCard).concat(addonKeys.map((k, j) => addonCard(k, list.length + j)));
    // big photo tile: session's own `wide` photo if set, else its pop-up photo
    const img = all ? 'images/brand/beach-golden-hour.jpg' : (s0.wide ? s0.wide.src : s0.images[1]);
    const imgPos = !all && s0.wide ? s0.wide.pos : '50% 50%';
    const imgTile = `<div class="offer-img fade" style="--i:3"><img src="${img}" alt="" loading="lazy" style="object-position:${imgPos}"></div>`;
    const brk = `<div class="offer-brk fade" style="--i:4"><i></i><span>${all ? 'Our sessions' : esc(s0.name)}</span></div>`;
    const before = cards.slice(0, 4), after = cards.slice(4);
    offersEl.innerHTML = before.join('') + imgTile + brk + after.join('');
    if (!all && history.replaceState) history.replaceState(null, '', '#' + id);
    else if (all && location.hash && history.replaceState) history.replaceState(null, '', location.pathname);
  }
  if (tabsEl && offersEl) {
    tabsEl.innerHTML = [{ id: 'all', name: 'All', count: SESSIONS.length + ' sessions', img: 'images/brand/beach-golden-hour.jpg', pos: '50% 40%' }]
      .concat(SESSIONS.map(s => ({ id: s.id, name: s.name, count: s.duration, img: s.tab ? s.tab.src : s.images[0], pos: s.tab ? s.tab.pos : '50% 20%' })))
      .map(t => `<button class="tab" type="button" role="tab" data-cat="${t.id}" aria-selected="false">
          <span class="bg" aria-hidden="true"><img src="${t.img}" alt="" loading="lazy" style="object-position:${t.pos}"></span>
          <span><h3>${esc(t.name)}</h3><small>${esc(t.count)}</small></span>
          <span class="ico">${SICON[t.id] || ''}</span></button>`).join('');
    tabsEl.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) renderCat(t.dataset.cat); });
    renderCat((location.hash || '#all').slice(1));
  }

  // Pop-up with the full session details
  let modalReturn = null;
  function openModal(id, from) {
    const s = SESSIONS.find(x => x.id === id);
    if (!s || !modal) return;
    const p = priceOf(s.id);
    $('.modal-panel', modal).innerHTML = `
      <button class="modal-close" type="button" aria-label="Close">✕</button>
      <div class="modal-imgs"><img src="${s.images[1]}" alt=""></div>
      <div class="modal-body">
        <div class="kind">${s.signature ? 'Signature session' : 'Session'} · ${esc(s.duration)}</div>
        <h2 id="modal-title">${esc(s.name)}</h2>
        <div class="pm">${p && showPrices ? `<b>${p.unit ? 'from ' : ''}${money(p.now)}${per(p)}</b>${p.was ? `<s>${money(p.was)}</s>` : ''}` : '<b>Price on request</b>'}<span>${esc(C.CURRENCY_NOTE || '')}</span></div>
        <p>${esc(s.intro[0])}</p>
        ${s.location ? `<h4>Location</h4><p>${esc(s.location)}</p>` : ''}
        <h4>Ideal for</h4><p>${esc(s.idealFor)}</p>
        <h4>What's included</h4><ul>${s.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        ${s.extras && s.extras.length ? `<h4>Not included — extra</h4><ul>${s.extras.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        <div class="btns"><a class="btn" href="${C.BOOK_URL || 'contact.html?service=' + s.id}" target="_blank" rel="noopener">Book now</a><a class="btn btn--line" href="${s.page}">See portfolio</a></div>
      </div>`;
    modalReturn = from;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal-close', modal).focus();
  }
  function closeModal() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalReturn) modalReturn.focus();
  }
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.modal-close')) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openModal(b.dataset.open, b); });

  /* ---------- Galleries + lightbox ---------- */
  const lb = $('#lightbox');
  let lbList = [], lbIndex = 0, lbReturn = null;
  function showLb(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    const it = lbList[lbIndex], img = $('img', lb);
    img.src = it.file || it.thumb; img.alt = it.alt || '';
    $('.lb-cap', lb).textContent = it.alt || '';
  }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lbReturn) lbReturn.focus(); }
  if (lb) {
    lb.innerHTML = '<img alt=""><p class="lb-cap"></p><button class="lb-close" type="button" aria-label="Close">✕</button><button class="lb-prev" type="button" aria-label="Previous photo">←</button><button class="lb-next" type="button" aria-label="Next photo">→</button>';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    $('.lb-close', lb).addEventListener('click', closeLb);
    $('.lb-prev', lb).addEventListener('click', () => showLb(lbIndex - 1));
    $('.lb-next', lb).addEventListener('click', () => showLb(lbIndex + 1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowLeft') showLb(lbIndex - 1); if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  /* Justified gallery with no gaps: split the photos into rows that ALL fill the full width
     (balanced partition), each row one height, whole photos (width follows each photo's ratio). */
  function justify(el) {
    const items = [...el.children], n = items.length;
    if (!n) return;
    const W = el.clientWidth, cs = getComputedStyle(el);
    const g = parseFloat(cs.columnGap) || 12, target = parseFloat(cs.getPropertyValue('--rowh')) || 360;
    const rs = items.map(b => parseFloat(b.style.getPropertyValue('--r')) || 0.667);
    const total = rs.reduce((a, b) => a + b, 0);
    const k = Math.min(n, Math.max(1, Math.round(total * target / W)));
    // DP: contiguous split into k rows with row ratio sums as equal as possible
    const pre = [0]; rs.forEach(r => pre.push(pre[pre.length - 1] + r));
    const ideal = total / k, cost = (i, j) => (pre[j] - pre[i] - ideal) ** 2;
    const D = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity)), P = D.map(r => r.map(() => 0));
    D[0][0] = 0;
    for (let r = 1; r <= k; r++) for (let j = r; j <= n; j++) for (let i = r - 1; i < j; i++) {
      const v = D[r - 1][i] + cost(i, j); if (v < D[r][j]) { D[r][j] = v; P[r][j] = i; }
    }
    const cuts = []; for (let r = k, j = n; r > 0; r--) { cuts.unshift([P[r][j], j]); j = P[r][j]; }
    el.classList.add('justified');
    cuts.forEach(([a, b]) => {
      const rowW = W - g * (b - a - 1) - 0.5, h = rowW / (pre[b] - pre[a]);
      let used = 0;
      for (let i = a; i < b; i++) {
        const w = i === b - 1 ? rowW - used : Math.floor(rs[i] * h);
        used += w; items[i].style.width = w + 'px'; items[i].style.height = h + 'px';
      }
    });
  }
  const justifyAll = () => $$('.masonry[data-gallery]').forEach(justify);
  let jT; window.addEventListener('resize', () => { clearTimeout(jT); jT = setTimeout(justifyAll, 120); });

  $$('[data-gallery]').forEach(el => {
    const list = ((C.GALLERIES || {})[el.dataset.gallery] || []).slice(0, el.dataset.limit ? +el.dataset.limit : undefined);
    el.innerHTML = list.map((it, i) =>
      `<button class="g-item reveal" type="button" style="--d:${(i % 3) * 0.1}s${it.w ? `;--r:${(it.w / it.h).toFixed(4)}` : ''}" data-i="${i}"><img src="${esc(it.thumb)}" ${it.w ? `width="${it.w}" height="${it.h}"` : ''} alt="${esc(it.alt)}" loading="lazy" decoding="async"></button>`
    ).join('');
    el.addEventListener('click', e => {
      const b = e.target.closest('.g-item');
      if (!b || !lb) return;
      lbList = list; lbReturn = b; showLb(+b.dataset.i);
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
      $('.lb-close', lb).focus();
    });
  });
  justifyAll();

  /* ---------- Reveal + bracket tags opening ---------- */
  const watch = $$('.reveal, .statement, [data-open-tags]');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains('reveal')) el.classList.add('in');
      if (el.matches('.statement, [data-open-tags]')) setTimeout(() => el.classList.add('open'), 500);
      io.unobserve(el);
    }), { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    watch.forEach(el => io.observe(el));
  } else {
    watch.forEach(el => el.classList.add('in', 'open'));
  }
})();
