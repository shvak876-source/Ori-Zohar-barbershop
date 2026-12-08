(() => {
  'use strict';
  const S = window.SHOP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- splash ---------------- */
  (() => {
    const sp = $('#splash'); if (!sp) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const imgs = $$('img', sp);
    const ready = Promise.race([
      Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))),
      new Promise((r) => setTimeout(r, 1500)),
    ]);
    let ended = false;
    const end = () => { if (ended) return; ended = true; sp.classList.add('is-done'); setTimeout(() => { sp.hidden = true; }, 600); };
    ready.then(() => {
      sp.classList.add('go');
      const pageLoaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true }));
      Promise.all([pageLoaded, new Promise((r) => setTimeout(r, reduce ? 700 : 2400))]).then(end);
    });
    sp.addEventListener('click', end);
    setTimeout(end, 6000);
  })();

  /* ---------------- icons ---------------- */
  const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICONS = {
    list: P('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h1M4 12h1M4 18h1" stroke-width="2.4"/>'),
    close: P('<path d="M6 6l12 12M18 6 6 18"/>'),
    arrowL: P('<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>'),
    arrowR: P('<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>'),
    arrowUpL: P('<path d="M18 18 6 6"/><path d="M6 15V6h9"/>'),
    check: P('<path d="m5 12.5 4.5 4.5L19 7"/>'),
    scissors: P('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 18M8.6 16.4 20 6"/>'),
    calendar: P('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    menu: P('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    clock: P('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/>'),
    user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4.2"/><path d="M4 20.5c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5z"/></svg>',
    barber: P('<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5c.6-4 3.4-6.5 7-6.5s6.4 2.5 7 6.5"/><path d="M9.5 4.6c1.6-1 3.4-1 5 0"/>'),
    ig: P('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01" stroke-width="2.4"/>'),
    wa: P('<path d="M4.5 19.5l1.2-3.8A8 8 0 1 1 8.6 18.6z"/><path d="M9.2 8.8c.2 2.8 2.6 5.4 5.8 6l1-1.4-1.8-1-.9.8c-1-.4-2-1.4-2.4-2.4l.8-.9-1-1.8z" stroke-width="1.2"/>'),
    phone: P('<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>'),
    sound: P('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'),
    mute: P('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>'),
    pin: P('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
  };
  const ART = [
    '<svg viewBox="0 0 120 140" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M38 70c0-26 10-44 30-44s28 14 28 34c0 8-2 14-5 19"/><path d="M40 52c8-14 22-18 34-16 10 2 18 8 22 20"/><path d="M38 70c0 18 10 34 24 38 10 3 20-2 26-12"/><path d="M44 60h50" stroke-dasharray="2 4"/><path d="M52 112v18M82 104v26"/><path d="M30 130c8-10 20-14 34-14s28 4 36 14"/></svg>',
    '<svg viewBox="0 0 120 140" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M36 66c-2-24 10-42 30-42 22 0 32 18 30 40"/><path d="M36 50c6-6 12-10 18-8 4-8 14-12 22-6 8-4 16 4 18 14"/><path d="M38 66c2 22 12 40 28 40s26-16 28-40"/><path d="M38 66h56" stroke-dasharray="2 4"/><path d="M54 106v24M80 102v28"/><path d="M28 130c10-10 22-14 38-14s28 4 36 14"/></svg>',
    '<svg viewBox="0 0 120 140" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M36 64c0-24 12-40 32-40 18 0 30 12 30 30"/><path d="M42 40c14-10 40-12 56 4"/><path d="M36 64c0 16 6 28 16 34"/><path d="M98 54c0 16-4 30-12 40"/><path d="M52 98c4 14 14 22 22 20s14-12 12-24c-6 6-14 8-22 6s-10-2-12-2z"/><path d="M28 130c10-10 22-14 38-14s28 4 36 14"/></svg>',
  ];
  const paintIcons = (root = document) => $$('[data-icon]', root).forEach((el) => { if (!el.firstElementChild) el.innerHTML = ICONS[el.dataset.icon] || ''; });

  /* ---------------- storage ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('oz.' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('oz.' + k, JSON.stringify(v)); } catch { /* ignore */ } },
  };
  let user = store.get('user', null);
  let appts = store.get('appts', []);
  const saveAppts = () => store.set('appts', appts);

  /* ---------------- dates ---------------- */
  const DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const DAY_LETTER = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const toHHMM = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
  const todayKey = () => dayKey(new Date());

  function relDay(key) {
    const diff = Math.round((fromKey(key) - startOfToday()) / 864e5);
    if (diff === 0) return 'היום';
    if (diff === 1) return 'מחר';
    const d = fromKey(key);
    return `יום ${DAY_NAMES[d.getDay()]}, ${d.getDate()} ב${MONTHS[d.getMonth()]}`;
  }
  const shortDay = (key) => { const r = relDay(key); return r.startsWith('יום') ? `${DAY_LETTER[fromKey(key).getDay()]}׳ ${fromKey(key).getDate()}/${fromKey(key).getMonth() + 1}` : r; };

  function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  const serviceById = (id) => S.services.find((s) => s.id === id);
  const priceText = (s) => `<span dir="ltr">₪${s.price}${s.from ? '+' : ''}</span>`;
  const span = (svc) => Math.ceil(svc.minutes / S.slotMinutes);

  function takenSet(key) {
    const set = new Set();
    const hrs = S.hours[fromKey(key).getDay()];
    if (!hrs) return set;
    if (S.demoBusySlots) for (let m = toMin(hrs[0]); m < toMin(hrs[1]); m += S.slotMinutes) if (seeded(key + m) < 0.38) set.add(m);
    const skip = bk && bk.replacing;
    appts.filter((a) => a.date === key && a.status !== 'cancelled' && a.id !== skip).forEach((a) => {
      const svc = serviceById(a.service) || { minutes: S.slotMinutes };
      for (let i = 0; i < span(svc); i++) set.add(toMin(a.time) + i * S.slotMinutes);
    });
    return set;
  }

  function slotsFor(key, svc) {
    const hrs = S.hours[fromKey(key).getDay()];
    if (!hrs) return [];
    const taken = takenSet(key);
    const open = toMin(hrs[0]), close = toMin(hrs[1]);
    const isToday = key === todayKey();
    const out = [];
    for (let m = open; m + svc.minutes <= close; m += S.slotMinutes) {
      let free = !(isToday && m <= nowMin() + 15);
      for (let i = 0; free && i < span(svc); i++) if (taken.has(m + i * S.slotMinutes)) free = false;
      out.push({ time: toHHMM(m), min: m, free });
    }
    return out;
  }
  const hasFree = (key, svc) => slotsFor(key, svc).some((s) => s.free);

  // today plus S.bookingDaysAhead days
  const bookDays = () => Array.from({ length: S.bookingDaysAhead + 1 }, (_, i) => addDays(startOfToday(), i));

  function firstAvailable(svc = S.services[0]) {
    for (const d of bookDays()) {
      const key = dayKey(d);
      const s = slotsFor(key, svc).find((x) => x.free);
      if (s) return { date: key, time: s.time };
    }
    return null;
  }

  function openState() {
    const d = new Date(); const hrs = S.hours[d.getDay()]; const m = nowMin();
    if (hrs && m >= toMin(hrs[0]) && m < toMin(hrs[1])) return { open: true, text: `פתוח עד ${hrs[1]}` };
    const hm = (t) => t.replace(/^0/, '');
    if (hrs && m < toMin(hrs[0])) return { open: false, text: `סגור · נפתח היום ב-${hm(hrs[0])}` };
    for (let i = 1; i <= 7; i++) {
      const n = addDays(d, i); const h = S.hours[n.getDay()];
      if (h) return { open: false, text: `סגור · נפתח ${i === 1 ? 'מחר' : 'ביום ' + DAY_NAMES[n.getDay()]} ב-${hm(h[0])}` };
    }
    return { open: false, text: 'סגור' };
  }

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const firstName = () => (user ? user.name.trim().split(/\s+/)[0] : '');
  const validPhone = (v) => v.replace(/\D/g, '').length >= 9;
  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'לילה טוב'; if (h < 12) return 'בוקר טוב'; if (h < 17) return 'צהריים טובים'; if (h < 21) return 'ערב טוב'; return 'לילה טוב';
  }
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* ---------------- side page ---------------- */
  const page = $('#page');
  let backFn = null;
  let pageCloseT = 0;
  function openPage({ kicker = '', title, progress = null, back = null, body, foot = '', after }) {
    $('#pageKicker').textContent = kicker;
    $('#pageTitle').textContent = title;
    const pr = $('#pageProgress'); pr.hidden = progress === null; if (progress !== null) $('i', pr).style.width = `${progress * 100}%`;
    backFn = back; $('#pageBack').classList.toggle('is-ghost', !back);
    const b = $('#pageBody'); b.innerHTML = body; b.scrollTop = 0;
    const f = $('#pageFoot'); f.innerHTML = foot;
    paintIcons(page);
    clearTimeout(pageCloseT);
    document.body.classList.add('is-locked');
    if (page.hidden) {
      page.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add('is-open')));
    } else page.classList.add('is-open');
    after && after(b, f);
  }
  function closePage() {
    if (page.hidden || !page.classList.contains('is-open')) return;
    page.classList.remove('is-open');
    if (menu.hidden) document.body.classList.remove('is-locked');
    clearTimeout(pageCloseT);
    pageCloseT = setTimeout(() => { page.hidden = true; $('#pageBody').innerHTML = ''; $('#pageFoot').innerHTML = ''; }, 420);
  }
  $('#pageClose').addEventListener('click', closePage);
  $('#pageBack').addEventListener('click', () => backFn && backFn());
  page.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closePage(); });

  /* ---------------- menu ---------------- */
  const menu = $('#menu');
  let menuCloseT = 0;
  function openMenu() {
    const links = [
      ['book', 'הזמנת תור'], ['fast', 'תור מהיר'], ['mine', 'התורים שלך'], ['mine', 'החלפת תור'],
      ['prices', 'מחירון'], ['hours', 'שעות פעילות'], ['contact', 'כתובת ויצירת קשר'], ['about', 'על אורי'],
    ];
    $('#menuLinks').innerHTML = links.map(([a, t], i) => `<button class="menu-link" data-m="${a}" style="transition-delay:${60 + i * 35}ms">${t}</button>`).join('');
    $('#menuFoot').innerHTML = `
      <a href="${links_.wa()}" target="_blank" rel="noopener">וואטסאפ</a>
      <a href="${links_.tel()}">חיוג</a>
      <a href="${links_.ig()}" target="_blank" rel="noopener">אינסטגרם</a>
      <button data-m="${user ? 'logout' : 'login'}">${user ? 'התנתקות' : 'התחברות'}</button>`;
    clearTimeout(menuCloseT);
    menu.hidden = false; document.body.classList.add('is-locked');
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
  }
  function closeMenu(cb) {
    if (menu.hidden) { cb && cb(); return; }
    menu.classList.remove('is-open');
    if (page.hidden) document.body.classList.remove('is-locked');
    clearTimeout(menuCloseT);
    menuCloseT = setTimeout(() => { menu.hidden = true; cb && cb(); }, 220);
  }
  menu.addEventListener('click', (e) => {
    const el = e.target.closest('[data-m]'); if (!el) return;
    const a = el.dataset.m;
    if (a.startsWith('#')) closeMenu(() => $(a).scrollIntoView({ behavior: 'smooth' }));
    else { go(a); closeMenu(); }
  });

  /* ---------------- booking ---------------- */
  let bk = null;
  function startBooking(preset = {}) {
    bk = { service: null, date: null, time: null, replacing: null, step: 1, ...preset };
    renderBooking();
  }

  function renderBooking() {
    const kicker = `שלב ${bk.step} מתוך 3`;
    const title = bk.replacing ? 'החלפת תור' : 'קביעת תור';

    if (bk.step === 1) {
      openPage({
        kicker, title, progress: 1 / 3,
        body: `<h3 class="h-step">מה עושים הפעם?</h3>
          ${S.services.map((s) => `
            <button class="choice ${bk.service === s.id ? 'is-on' : ''}" data-svc="${s.id}">
              <span class="choice-radio"></span><b>${s.name}</b><small>${s.desc}</small><span class="choice-end">${priceText(s)}</span>
            </button>`).join('')}`,
        after: (b) => $$('[data-svc]', b).forEach((el) => el.addEventListener('click', () => {
          el.classList.add('is-on'); bk.service = el.dataset.svc; bk.step = 2; bk.pickTime = false;
          setTimeout(renderBooking, 140);
        })),
      });
      return;
    }

    const svc = serviceById(bk.service);
    if (bk.step === 2 && !bk.pickTime) {
      const t0 = startOfToday();
      const days = bookDays();
      const last = days[days.length - 1];
      const view = store.get('dayView', 'list');
      const pick = (k) => { bk.date = k; bk.time = null; bk.pickTime = true; renderBooking(); };
      const dm = (d) => `${d.getDate()}/${d.getMonth() + 1}`;

      let inner;
      if (view === 'list') {
        // group the bookable days by week (Sunday to Saturday)
        const weeks = [];
        days.forEach((d) => {
          const ws = addDays(d, -d.getDay());
          let w = weeks.find((x) => +x.start === +ws);
          if (!w) { w = { start: ws, days: [] }; weeks.push(w); }
          w.days.push(d);
        });
        const thisWeek = addDays(t0, -t0.getDay());
        inner = weeks.map((w) => {
          const idx = Math.round((w.start - thisWeek) / (7 * 864e5));
          const name = idx === 0 ? 'השבוע' : idx === 1 ? 'שבוע הבא' : `בעוד ${idx} שבועות`;
          const end = addDays(w.start, 6);
          return `<fieldset class="wk">
            <legend><b>${name}</b><span>${w.start.getDate()}.${w.start.getMonth() + 1} – ${end.getDate()}.${end.getMonth() + 1}</span></legend>
            ${w.days.map((d) => {
              const k = dayKey(d);
              const closed = !S.hours[d.getDay()];
              const free = closed ? 0 : slotsFor(k, svc).filter((x) => x.free).length;
              const diff = Math.round((d - t0) / 864e5);
              const over = diff === 0 && !closed && nowMin() + 15 >= toMin(S.hours[d.getDay()][1]) - svc.minutes;
              const tag = closed ? 'סגור' : over ? 'הסתיים להיום' : !free ? 'מלא' : diff === 0 ? 'היום' : diff === 1 ? 'מחר' : '';
              return `<button class="dayrow ${k === bk.date ? 'is-on' : ''}" data-day="${k}" ${free ? '' : 'disabled'}>
                <b>יום ${DAY_NAMES[d.getDay()]}</b><span class="dayrow-date">${dm(d)}</span>
                <span class="dayrow-end">${free ? `<small>${free === 1 ? 'שעה פנויה אחת' : `${free} שעות פנויות`}</small>` : ''}${tag ? `<em>${tag}</em>` : ''}</span>
              </button>`;
            }).join('')}
          </fieldset>`;
        }).join('');
      } else {
        const gStart = addDays(t0, -t0.getDay());
        const gEnd = addDays(last, 6 - last.getDay());
        const cells = [];
        for (let d = new Date(gStart); d <= gEnd; d = addDays(d, 1)) {
          const k = dayKey(d);
          if (d < t0 || d > last) { cells.push(`<span class="cal-d is-off">${d.getDate()}</span>`); continue; }
          const ok = hasFree(k, svc);
          cells.push(`<button class="cal-d ${ok ? '' : 'is-off'} ${k === bk.date ? 'is-on' : ''} ${k === todayKey() ? 'is-today' : ''}" data-day="${k}" ${ok ? '' : 'disabled'}>${d.getDate()}</button>`);
        }
        const m1 = MONTHS[t0.getMonth()], m2 = MONTHS[last.getMonth()];
        inner = `<p class="cal-month">${m1 === m2 ? `${m1} ${t0.getFullYear()}` : `${m1} – ${m2} ${last.getFullYear()}`}</p>
          <div class="cal">${DAY_LETTER.map((l) => `<span class="cal-dow">${l}׳</span>`).join('')}${cells.join('')}</div>`;
      }

      openPage({
        kicker, title, progress: 2 / 3, back: () => { bk.step = 1; renderBooking(); },
        body: `<h3 class="h-step">בחירת יום</h3>
          <div class="seg" role="tablist" aria-label="תצוגה">
            <button class="seg-b ${view === 'list' ? 'is-on' : ''}" data-view="list" role="tab" aria-selected="${view === 'list'}"><span data-icon="list"></span>ימים</button>
            <button class="seg-b ${view === 'cal' ? 'is-on' : ''}" data-view="cal" role="tab" aria-selected="${view === 'cal'}"><span data-icon="calendar"></span>תאריכון</button>
          </div>
          <p class="seg-note">הבחירה נשמרת לפעם הבאה · אפשר לקבוע עד ${S.bookingDaysAhead} ימים קדימה</p>
          ${inner}`,
        after: (b) => {
          $$('[data-view]', b).forEach((el) => el.addEventListener('click', () => { store.set('dayView', el.dataset.view); renderBooking(); }));
          $$('[data-day]', b).forEach((el) => el.addEventListener('click', () => pick(el.dataset.day)));
        },
      });
      return;
    }

    if (bk.step === 2) {
      const d = fromKey(bk.date);
      const free = slotsFor(bk.date, svc).filter((s) => s.free);
      const groups = [['בוקר', (m) => m < 720], ['צהריים', (m) => m >= 720 && m < 960], ['ערב', (m) => m >= 960]];
      const slotsHTML = free.length ? groups.map(([g, f]) => {
        const list = free.filter((s) => f(s.min)); if (!list.length) return '';
        return `<p class="slot-group">${g}</p><div class="slots">${list.map((s) => `<button class="slot ${bk.time === s.time ? 'is-on' : ''}" data-time="${s.time}">${s.time}</button>`).join('')}</div>`;
      }).join('') : '<div class="empty">אין שעות פנויות ביום הזה</div>';
      const rel = relDay(bk.date);

      openPage({
        kicker, title, progress: 2 / 3, back: () => { bk.pickTime = false; renderBooking(); },
        body: `<h3 class="h-step">בחירת שעה</h3>
          <button class="day-chip" data-change><b>${rel.startsWith('יום') ? `יום ${DAY_NAMES[d.getDay()]}` : rel}</b><span>${d.getDate()}/${d.getMonth() + 1}</span><small>החלפת יום</small></button>
          ${slotsHTML}`,
        after: (b) => {
          $('[data-change]', b).addEventListener('click', () => { bk.pickTime = false; renderBooking(); });
          $$('[data-time]', b).forEach((el) => el.addEventListener('click', () => { bk.time = el.dataset.time; bk.step = 3; renderBooking(); }));
        },
      });
      return;
    }

    if (bk.step === 3) {
      const end = toHHMM(toMin(bk.time) + svc.minutes);
      openPage({
        kicker, title, progress: 1, back: () => { bk.step = 2; bk.pickTime = true; renderBooking(); },
        body: `<h3 class="h-step">כמעט שם.</h3>
          <div class="receipt">
            <div class="receipt-row"><span>שירות</span><b>${svc.name}</b></div>
            <div class="receipt-row"><span>יום</span><b>${relDay(bk.date)}</b></div>
            <div class="receipt-row"><span>שעה</span><b dir="ltr">${bk.time} – ${end}</b></div>
            <div class="receipt-row receipt-total"><span>לתשלום במקום</span><b>${priceText(svc)}</b></div>
          </div>
          <p class="lbl">הפרטים שלך</p>
          <label class="field"><span>שם מלא</span><input id="fName" autocomplete="name" value="${user ? esc(user.name) : ''}" placeholder="איך קוראים לך?"></label>
          <label class="field"><span>טלפון</span><input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" value="${user ? esc(user.phone) : ''}" placeholder="050-0000000"></label>
          <label class="field"><span>משהו שאורי צריך לדעת? (לא חובה)</span><textarea id="fNote" placeholder="למשל: לשמור על האורך למעלה"></textarea></label>`,
        foot: `<button class="btn btn-dark" id="confirmBtn">${bk.replacing ? 'אישור החלפה' : 'קביעת התור'}</button>`,
        after: (b, f) => {
          const name = $('#fName', b), phone = $('#fPhone', b), btn = $('#confirmBtn', f);
          const valid = () => { btn.disabled = !(name.value.trim().length > 1 && validPhone(phone.value)); };
          name.addEventListener('input', valid); phone.addEventListener('input', valid); valid();
          btn.addEventListener('click', () => confirmBooking(name.value.trim(), phone.value.trim(), $('#fNote', b).value.trim()));
        },
      });
    }
  }

  function confirmBooking(name, phone, note) {
    if (!bk) return;
    const svc = serviceById(bk.service);
    if (!slotsFor(bk.date, svc).find((s) => s.time === bk.time && s.free)) { toast('השעה כבר לא פנויה, בחר שעה אחרת'); bk.step = 2; bk.pickTime = true; bk.time = null; renderBooking(); return; }
    user = { name, phone }; store.set('user', user);
    if (bk.replacing) appts = appts.map((a) => (a.id === bk.replacing ? { ...a, status: 'cancelled' } : a));
    const appt = { id: Date.now().toString(36), service: svc.id, date: bk.date, time: bk.time, note, name, phone, status: 'booked', created: Date.now() };
    appts.push(appt); saveAppts();
    const replaced = !!bk.replacing; bk = null;
    renderHome();
    openPage({
      title: replaced ? 'התור הוחלף' : 'התור נקבע',
      body: `<div class="done">
          <div class="done-stamp"><span data-icon="check"></span></div>
          <h3>נתראה<br>${relDay(appt.date)}, ${appt.time}.</h3>
          <p>${svc.name} אצל ${S.name}. אם משהו משתנה, אפשר להחליף או לבטל ב"התורים שלי".</p>
        </div>`,
      foot: `<button class="btn btn-dark" id="icsBtn"><span data-icon="calendar"></span>הוספה ליומן</button><button class="btn btn-line" data-close>חזרה לדף הבית</button>`,
      after: (b, f) => $('#icsBtn', f).addEventListener('click', () => downloadICS(appt)),
    });
  }

  function downloadICS(a) {
    const svc = serviceById(a.service);
    const st = toMin(a.time), en = st + svc.minutes;
    const stamp = (m) => `${a.date.replace(/-/g, '')}T${toHHMM(m).replace(':', '')}00`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//OriZohar//Booking//HE', 'BEGIN:VEVENT',
      `UID:${a.id}@orizohar`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')}`, `DTSTART:${stamp(st)}`, `DTEND:${stamp(en)}`,
      `SUMMARY:${svc.name} · ${S.name}`, `LOCATION:${S.address}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (iOS) { location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`; return; }
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: 'ori-zohar.ics' });
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------------- my appointments ---------------- */
  const apptStart = (a) => { const d = fromKey(a.date); d.setMinutes(toMin(a.time)); return d; };
  const isUpcoming = (a) => a.status === 'booked' && apptStart(a) > new Date();
  const upcomingList = () => appts.filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  function showMine() {
    const up = upcomingList();
    const past = appts.filter((a) => a.status === 'booked' && !isUpcoming(a)).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).slice(0, 5);
    const row = (a, isPast) => {
      const svc = serviceById(a.service) || { name: '—' }; const d = fromKey(a.date);
      return `<div class="appt ${isPast ? 'is-past' : ''}">
        <div class="appt-top">
          <div class="appt-date"><b>${d.getDate()}</b><small>${MONTHS[d.getMonth()]}</small></div>
          <div class="appt-info"><b>${svc.name}</b><span>${relDay(a.date)} · ${a.time}</span></div>
        </div>
        ${isPast ? '' : `<div class="appt-actions"><button class="btn btn-line btn-sm" data-swap="${a.id}">החלפה</button><button class="btn btn-line btn-sm" data-cancel="${a.id}">ביטול</button></div>`}
      </div>`;
    };
    openPage({
      title: 'התורים שלי',
      body: up.length ? up.map((a) => row(a)).join('') + (past.length ? `<p class="lbl">היו פה</p>${past.map((a) => row(a, true)).join('')}` : '')
        : `<h3 class="h-step">אין תורים קרובים.</h3><p class="sec-hint" style="margin:-8px 0 0">כשתקבע תור, הוא יופיע כאן ותוכל להחליף או לבטל אותו.</p>${past.length ? `<p class="lbl">היו פה</p>${past.map((a) => row(a, true)).join('')}` : ''}`,
      foot: up.length ? '' : '<button class="btn btn-dark" data-go="book">קביעת תור</button>',
      after: (b, f) => {
        bindGo(f);
        $$('[data-cancel]', b).forEach((el) => el.addEventListener('click', () => {
          if (el.dataset.confirm) {
            appts = appts.map((a) => (a.id === el.dataset.cancel ? { ...a, status: 'cancelled' } : a)); saveAppts();
            renderHome(); showMine(); toast('התור בוטל');
          } else { el.dataset.confirm = '1'; el.textContent = 'לבטל בטוח?'; el.classList.replace('btn-line', 'btn-dark'); }
        }));
        $$('[data-swap]', b).forEach((el) => el.addEventListener('click', () => {
          const a = appts.find((x) => x.id === el.dataset.swap);
          startBooking({ service: a.service, replacing: a.id, step: 2 });
        }));
      },
    });
  }

  /* ---------------- profile ---------------- */
  function showLogin() {
    openPage({
      title: user ? 'הפרופיל שלי' : 'התחברות',
      body: `<h3 class="h-step">${user ? `היי ${esc(firstName())}.` : 'שם וטלפון,<br>וזהו.'}</h3>
        <p class="sec-hint" style="margin:-6px 0 8px">${user ? 'אפשר לעדכן את הפרטים כאן.' : 'ככה לא צריך למלא אותם שוב בכל הזמנה.'}</p>
        <label class="field"><span>שם מלא</span><input id="lName" autocomplete="name" value="${user ? esc(user.name) : ''}"></label>
        <label class="field"><span>טלפון</span><input id="lPhone" type="tel" inputmode="tel" autocomplete="tel" value="${user ? esc(user.phone) : ''}"></label>`,
      foot: `<button class="btn btn-dark" id="lSave">שמירה</button>${user ? '<button class="btn btn-line" data-go="logout">התנתקות</button>' : ''}`,
      after: (b, f) => {
        bindGo(f);
        const n = $('#lName', b), p = $('#lPhone', b), s = $('#lSave', f);
        const v = () => { s.disabled = !(n.value.trim().length > 1 && validPhone(p.value)); };
        n.addEventListener('input', v); p.addEventListener('input', v); v();
        s.addEventListener('click', () => { user = { name: n.value.trim(), phone: p.value.trim() }; store.set('user', user); renderHome(); closePage(); toast(`נשמר. היי ${firstName()}`); });
      },
    });
  }

  function fastBooking() {
    const svc = S.services[0]; const f = firstAvailable(svc);
    if (!f) { toast('אין תורים פנויים כרגע'); return; }
    startBooking({ service: svc.id, date: f.date, time: f.time, step: 3 });
  }

  const links_ = {
    waze: () => (S.mapLat != null && S.mapLng != null
      ? `https://waze.com/ul?ll=${S.mapLat},${S.mapLng}&navigate=yes`
      : `https://waze.com/ul?q=${encodeURIComponent(`${S.wazeQuery}${S.city ? ` ${S.city}` : ''}`)}&navigate=yes`),
    wa: () => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent('היי אורי, ')}`,
    tel: () => `tel:${S.phone.replace(/\D/g, '')}`,
    ig: () => `https://instagram.com/${S.instagram}`,
  };

  function showPrices() {
    openPage({
      title: 'מחירון',
      body: `${S.services.map((s) => `<button class="price" data-svc="${s.id}">
          <span class="price-name">${esc(s.name)}</span><span class="price-meta">${esc(s.desc)}</span><span class="price-num">${priceText(s)}</span>
        </button>`).join('')}<p class="sec-hint">לחיצה על שירות ממשיכה ישר לבחירת יום ושעה. התשלום במקום.</p>`,
      after: (b) => $$('[data-svc]', b).forEach((el) => el.addEventListener('click', () => startBooking({ service: el.dataset.svc, step: 2 }))),
    });
  }
  function showHours() {
    const today = new Date().getDay(); const st = openState();
    openPage({
      title: 'שעות פעילות',
      body: `<p class="hello-status" style="margin-bottom:14px"><i class="dot ${st.open ? '' : 'off'}"></i><b>${st.text}</b></p>
        <div class="box">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const h = S.hours[i];
          return `<div class="hours-row ${i === today ? 'is-today' : ''} ${h ? '' : 'is-closed'}"><span>יום ${DAY_NAMES[i]}${i === today ? ' · היום' : ''}</span><span>${h ? `${h[0]} – ${h[1]}` : 'סגור'}</span></div>`; }).join('')}</div>`,
      foot: '<button class="btn btn-dark" data-go="book">קביעת תור</button>',
      after: (b, f) => bindGo(f),
    });
  }
  function showContact() {
    openPage({
      title: 'כתובת ויצירת קשר',
      body: `<h3 class="h-step">${esc(S.address)}</h3>
        <div class="box">
          <a class="row" href="${links_.waze()}" target="_blank" rel="noopener"><span>ניווט ב-Waze</span><span data-icon="pin"></span></a>
          <a class="row" href="${links_.wa()}" target="_blank" rel="noopener"><span>הודעה בוואטסאפ</span><span data-icon="wa"></span></a>
          <a class="row" href="${links_.tel()}"><span>חיוג · <span dir="ltr">${esc(S.phone)}</span></span><span data-icon="phone"></span></a>
          <a class="row" href="${links_.ig()}" target="_blank" rel="noopener"><span dir="ltr">@${esc(S.instagram)}</span><span data-icon="ig"></span></a>
        </div>`,
    });
  }
  function showAbout() {
    openPage({
      title: 'על אורי',
      body: `<div class="box" style="padding:20px"><p class="quote">${esc(S.about)}</p></div>`,
      foot: '<button class="btn btn-dark" data-go="book">קביעת תור</button>',
      after: (b, f) => bindGo(f),
    });
  }

  function go(action) {
    switch (action) {
      case 'home': closePage(); closeMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'book': startBooking(); break;
      case 'fast': fastBooking(); break;
      case 'mine': showMine(); break;
      case 'menu': openMenu(); break;
      case 'menu-close': closeMenu(); break;
      case 'login': showLogin(); break;
      case 'prices': showPrices(); break;
      case 'hours': showHours(); break;
      case 'contact': showContact(); break;
      case 'about': showAbout(); break;
      case 'logout': user = null; store.set('user', null); renderHome(); closePage(); toast('התנתקת'); break;
    }
  }
  function bindGo(root) { $$('[data-go]', root).forEach((el) => el.addEventListener('click', () => go(el.dataset.go))); }

  /* ---------------- home ---------------- */
  function renderHome() {
    const st = openState();
    const f = firstAvailable();
    const pb = $('#profileBtn');
    if (user) { pb.classList.add('is-user'); pb.textContent = user.name.trim()[0]; pb.setAttribute('aria-label', 'הפרופיל שלי'); }
    else { pb.classList.remove('is-user'); pb.innerHTML = '<span data-icon="user"></span>'; pb.setAttribute('aria-label', 'התחברות'); paintIcons(pb); }

    const ups = upcomingList(); const up = ups[0];
    const badge = $('#mineBadge'); badge.hidden = !ups.length; badge.textContent = ups.length;

    $('#shopStatus').innerHTML = `<i class="dot ${st.open ? '' : 'off'}"></i>${st.text}`;
    $('#hello').innerHTML = `
      <h1>${user ? `${greeting()} ${esc(firstName())}, ברוך שובך!` : 'שלום אורח, ברוך הבא!'}</h1>
      <p>${f ? `התור הפנוי הקרוב: ${relDay(f.date)} ב-${f.time.replace(/^0/, '')}` : 'אין כרגע תורים פנויים'}</p>
      ${user ? '' : '<button class="hello-login" data-action="login">להתחברות או הרשמה ›</button>'}`;

    const t = $('#ticket');
    t.hidden = !up;
    if (up) {
      const svc = serviceById(up.service) || { name: '' }; const d = fromKey(up.date);
      t.innerHTML = `<button style="display:contents" data-action="mine">
        <span class="ticket-date"><b>${d.getDate()}</b><small>${MONTHS[d.getMonth()]}</small></span>
        <span><span class="ticket-kicker">התור הבא שלך</span><br><span class="ticket-title">${esc(svc.name)} · ${relDay(up.date)} ${up.time}</span></span></button>`;
    }
  }

  function renderStatic() {
    $('#servicesList').innerHTML = S.services.map((s) => `
      <button class="menu-row" data-svc="${s.id}">
        <div><b>${esc(s.name)}</b><small>${esc(s.desc)}</small></div>
        <strong>${priceText(s)}</strong><span data-icon="arrowL"></span>
      </button>`).join('');
    $$('#servicesList [data-svc]').forEach((el) => el.addEventListener('click', () => startBooking({ service: el.dataset.svc, step: 2 })));
    const gal = $('#gallery');
    const limit = S.galleryVisible || 5;
    const many = S.gallery.length > limit;
    const shown = many ? limit - 1 : S.gallery.length; // keep the last spot for the plus tile
    const fig = (g, i, extra = '') => `
      <figure class="work${extra}">
        ${g.src ? `<img src="${esc(g.src)}" alt="${esc(g.title || 'עבודה של אורי')}" loading="lazy">` : `<div class="work-art">${ART[i % ART.length]}</div>`}
      </figure>`;
    gal.innerHTML = S.gallery.map((g, i) => fig(g, i, i >= shown ? ' is-more' : '')).join('')
      + (many ? `<button class="work work-plus" id="galleryMore" aria-label="עוד ${S.gallery.length - shown} תמונות">
          ${S.gallery[shown].src ? `<img src="${esc(S.gallery[shown].src)}" alt="" loading="lazy">` : ''}
          <span dir="ltr">+${S.gallery.length - shown}</span></button>` : '');
    if (many) $('#galleryMore').addEventListener('click', (e) => { gal.classList.add('is-open'); e.currentTarget.remove(); });

    const place = `${S.mapQuery || S.address}${S.city ? `, ${S.city}` : ''}`;
    const hasCoords = S.mapLat != null && S.mapLng != null;
    const mq = encodeURIComponent(hasCoords ? `${S.mapLat},${S.mapLng}` : place);
    if (hasCoords || S.city) {
      const fr = $('#mapFrame');
      fr.src = `https://maps.google.com/maps?q=${mq}&z=${hasCoords ? 17 : 16}&hl=iw&ie=UTF8&iwloc=B&output=embed`;
      fr.hidden = false;
    } else {
      const fb = $('#mapFallback');
      fb.href = `https://www.google.com/maps/search/?api=1&query=${mq}`;
      $('#mapFallbackAddr').textContent = S.address;
      fb.hidden = false; paintIcons(fb);
    }
    $('#mapAddr').textContent = S.address;
    if (S.directions) { $('#mapText').textContent = S.directions; $('#mapText').hidden = false; }
    $('#mapWaze').href = links_.waze();
    $('#mapGoogle').href = `https://www.google.com/maps/dir/?api=1&destination=${mq}`;
    $('#shopAddr').textContent = S.address;
    $('#wazeLink').href = links_.waze();
    $('#waLink').href = links_.wa();
    $('#phoneLink').href = links_.tel();
    $('#igLink').href = links_.ig();
  }

  /* ---------------- stories ---------------- */
  const SV = { i: 0, muted: false, raf: 0, closeT: 0, held: false, blobs: {}, pending: {} };
  const saveData = () => !!(navigator.connection && navigator.connection.saveData);
  // download a story video in the background so it starts instantly when its turn comes
  function prefetchStory(i) {
    const s = (S.stories || [])[i];
    if (!s || SV.blobs[s.src] || SV.pending[s.src] || saveData()) return;
    if (s.cover) new Image().src = s.cover;
    SV.pending[s.src] = fetch(s.src)
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => { SV.blobs[s.src] = URL.createObjectURL(b); })
      .catch(() => {})
      .finally(() => { delete SV.pending[s.src]; });
  }
  function renderStories() {
    const row = $('#storiesRow'); const list = S.stories || [];
    if (!list.length) {
      row.innerHTML = [0, 1, 2, 3].map(() => `<button class="story-dot is-soon" data-soon><span class="story-ring"><span class="story-face"><span class="oz-badge">OZ</span></span></span><small>בקרוב</small></button>`).join('');
      $$('[data-soon]', row).forEach((b) => b.addEventListener('click', () => toast('הסרטונים יעלו בקרוב')));
      return;
    }
    row.innerHTML = list.map((v, i) => `<button class="story-dot" data-story="${i}" aria-label="${esc(v.title || `סרטון ${i + 1}`)}">
        <span class="story-ring"><span class="story-face">${v.poster ? `<img src="${esc(v.poster)}" alt="" loading="lazy">` : `<video src="${esc(v.src)}#t=0.5" muted playsinline preload="metadata"></video>`}</span></span>
        <small>${esc(v.title || '')}</small></button>`).join('');
    $$('[data-story]', row).forEach((b) => {
      b.addEventListener('click', () => openStory(+b.dataset.story));
      b.addEventListener('pointerdown', () => prefetchStory(+b.dataset.story), { passive: true });
    });
    // start downloading the first stories once the row is on screen
    const warm = () => { prefetchStory(0); prefetchStory(1); };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); warm(); } }, { rootMargin: '200px' });
      io.observe(row);
    } else setTimeout(warm, 3000);
  }
  function openStory(i) {
    const sv = $('#sv'); const list = S.stories;
    $('#svBars').innerHTML = list.map(() => '<i><b></b></i>').join('');
    clearTimeout(SV.closeT);
    sv.hidden = false; document.body.classList.add('is-locked');
    requestAnimationFrame(() => sv.classList.add('is-open'));
    showStory(i);
  }
  function showStory(i) {
    const list = S.stories; const v = $('#svVideo');
    if (i < 0) i = 0;
    if (i >= list.length) { closeStory(); return; }
    SV.i = i;
    $$('#svBars i').forEach((bar, k) => { $('b', bar).style.width = k < i ? '100%' : '0%'; });
    $('#svTitle').textContent = list[i].title || '';
    $$('.story-dot')[i]?.classList.add('is-seen');
    const cover = list[i].cover || list[i].poster || '';
    const sv = $('#sv');
    sv.style.backgroundImage = cover ? `url("${cover}")` : '';
    sv.classList.add('is-loading');
    v.poster = cover;
    v.src = SV.blobs[list[i].src] || list[i].src; v.muted = SV.muted;
    prefetchStory(i + 1); prefetchStory(i + 2);
    v.play().catch(() => { v.muted = SV.muted = true; paintMute(); v.play().catch(() => {}); });
    paintMute();
    cancelAnimationFrame(SV.raf);
    const tick = () => { const bar = $$('#svBars i b')[SV.i]; if (bar && v.duration) bar.style.width = `${(v.currentTime / v.duration) * 100}%`; SV.raf = requestAnimationFrame(tick); };
    tick();
  }
  function closeStory() {
    const sv = $('#sv'); const v = $('#svVideo');
    if (sv.hidden) return;
    cancelAnimationFrame(SV.raf); v.pause(); sv.classList.remove('is-open');
    if (page.hidden && menu.hidden) document.body.classList.remove('is-locked');
    clearTimeout(SV.closeT);
    SV.closeT = setTimeout(() => { sv.hidden = true; sv.classList.remove('is-loading'); v.removeAttribute('src'); v.removeAttribute('poster'); v.load(); }, 250);
  }
  function paintMute() { const b = $('#svMute'); b.innerHTML = `<span data-icon="${SV.muted ? 'mute' : 'sound'}"></span>`; paintIcons(b); }
  {
    const v = $('#svVideo');
    v.addEventListener('ended', () => showStory(SV.i + 1));
    v.addEventListener('playing', () => $('#sv').classList.remove('is-loading'));
    v.addEventListener('waiting', () => $('#sv').classList.add('is-loading'));
    v.addEventListener('error', () => $('#sv').classList.remove('is-loading'));
    $('#svNext').addEventListener('click', () => { if (SV.held) { SV.held = false; return; } showStory(SV.i + 1); });
    $('#svPrev').addEventListener('click', () => { if (SV.held) { SV.held = false; return; } showStory(SV.i - 1); });
    $('#svClose').addEventListener('click', closeStory);
    $('#svMute').addEventListener('click', () => { SV.muted = !SV.muted; v.muted = SV.muted; paintMute(); });
    $('#svBook').addEventListener('click', () => { closeStory(); startBooking(); });
    // hold to pause
    let holdT; const hold = (on) => {
      if (on) { SV.held = false; holdT = setTimeout(() => { SV.held = true; v.pause(); }, 180); }
      else { clearTimeout(holdT); if (SV.held && !$('#sv').hidden) v.play().catch(() => {}); }
    };
    $$('.sv-tap').forEach((el) => { el.addEventListener('pointerdown', () => hold(true)); el.addEventListener('pointerup', () => hold(false)); el.addEventListener('pointercancel', () => hold(false)); });
    // swipe down to close
    let y0 = null; const sv = $('#sv');
    sv.addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
    sv.addEventListener('touchend', (e) => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 90) closeStory(); y0 = null; });
    document.addEventListener('keydown', (e) => {
      if ($('#sv').hidden) return;
      if (e.key === 'Escape') closeStory();
      if (e.key === 'ArrowLeft') showStory(SV.i + 1);
      if (e.key === 'ArrowRight') showStory(SV.i - 1);
    });
  }

  /* ---------------- wiring ---------------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (el) { e.preventDefault(); go(el.dataset.action); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); closePage(); } });
  $('#profileBtn').addEventListener('click', showLogin);

  renderStatic();
  renderStories();
  renderHome();
  paintIcons();
  setInterval(renderHome, 60_000);

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
