(() => {
  'use strict';
  const S = window.SHOP;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- icons ---------------- */
  const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICONS = {
    user: P('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
    share: P('<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'),
    home: P('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    list: P('<path d="M9 6h11M9 12h11M9 18h11"/><rect x="3.5" y="4.5" width="3" height="3" rx=".8"/><rect x="3.5" y="10.5" width="3" height="3" rx=".8"/><rect x="3.5" y="16.5" width="3" height="3" rx=".8"/>'),
    clock: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    menu: P('<path d="M4 7h16M4 12h16M4 17h10"/>'),
    scissors: P('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 18M8.6 16.4 20 6"/>'),
    calendarPlus: P('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13.5v4M10 15.5h4"/>'),
    bolt: P('<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>'),
    pin: P('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    nav: P('<path d="m3 11 18-8-8 18-2-8z"/>'),
    chat: P('<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/>'),
    phone: P('<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    camera: P('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
    close: P('<path d="M6 6l12 12M18 6 6 18"/>'),
    arrowL: P('<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>'),
    arrowR: P('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'),
    check: P('<path d="m5 12.5 4.5 4.5L19 7"/>'),
    swap: P('<path d="M4 8h14l-4-4M20 16H6l4 4"/>'),
    info: P('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    logout: P('<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>'),
  };
  const ART = [ // line art for gallery placeholders
    '<svg viewBox="0 0 120 140" fill="none" stroke="#CFC5B8" stroke-width="1.4"><path d="M38 70c0-26 10-44 30-44s28 14 28 34c0 8-2 14-5 19"/><path d="M40 52c8-14 22-18 34-16 10 2 18 8 22 20"/><path d="M38 70c0 18 10 34 24 38 10 3 20-2 26-12"/><path d="M44 60h50" stroke-dasharray="2 4"/><path d="M52 112v18M82 104v26"/><path d="M30 130c8-10 20-14 34-14s28 4 36 14"/></svg>',
    '<svg viewBox="0 0 120 140" fill="none" stroke="#CFC5B8" stroke-width="1.4"><path d="M36 66c-2-24 10-42 30-42 22 0 32 18 30 40"/><path d="M36 50c6-6 12-10 18-8 4-8 14-12 22-6 8-4 16 4 18 14"/><path d="M38 66c2 22 12 40 28 40s26-16 28-40"/><path d="M38 66h56" stroke-dasharray="2 4"/><path d="M54 106v24M80 102v28"/><path d="M28 130c10-10 22-14 38-14s28 4 36 14"/></svg>',
    '<svg viewBox="0 0 120 140" fill="none" stroke="#CFC5B8" stroke-width="1.4"><path d="M36 64c0-24 12-40 32-40 18 0 30 12 30 30"/><path d="M42 40c14-10 40-12 56 4"/><path d="M36 64c0 16 6 28 16 34"/><path d="M98 54c0 16-4 30-12 40"/><path d="M52 98c4 14 14 22 22 20s14-12 12-24c-6 6-14 8-22 6s-10-2-12-2z"/><path d="M28 130c10-10 22-14 38-14s28 4 36 14"/></svg>',
  ];

  function paintIcons(root = document) {
    $$('[data-icon]', root).forEach((el) => {
      if (!el.firstElementChild) el.innerHTML = ICONS[el.dataset.icon] || '';
    });
  }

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
  const DAY_SHORT = ["א'", "ב'", "ג'", "ד'", "ה'", "ו'", "ש'"];
  const MONTHS = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const toHHMM = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };

  function relDay(key) {
    const diff = Math.round((fromKey(key) - startOfToday()) / 864e5);
    if (diff === 0) return 'היום';
    if (diff === 1) return 'מחר';
    const d = fromKey(key);
    return `יום ${DAY_NAMES[d.getDay()]}, ${d.getDate()} ב${MONTHS[d.getMonth()]}`;
  }

  // deterministic pseudo-random for demo busy slots
  function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  const serviceById = (id) => S.services.find((s) => s.id === id);
  const span = (svc) => Math.ceil(svc.minutes / S.slotMinutes);

  /** Taken slot starts (minutes) for a given day key */
  function takenSet(key) {
    const set = new Set();
    const hrs = S.hours[fromKey(key).getDay()];
    if (!hrs) return set;
    if (S.demoBusySlots) {
      for (let m = toMin(hrs[0]); m < toMin(hrs[1]); m += S.slotMinutes) {
        if (seeded(key + m) < 0.38) set.add(m);
      }
    }
    appts.filter((a) => a.date === key && a.status !== 'cancelled').forEach((a) => {
      const svc = serviceById(a.service) || { minutes: S.slotMinutes };
      for (let i = 0; i < span(svc); i++) set.add(toMin(a.time) + i * S.slotMinutes);
    });
    return set;
  }

  /** Available start times for service on day */
  function slotsFor(key, svc) {
    const hrs = S.hours[fromKey(key).getDay()];
    if (!hrs) return [];
    const taken = takenSet(key);
    const open = toMin(hrs[0]); const close = toMin(hrs[1]);
    const isToday = key === dayKey(new Date());
    const out = [];
    for (let m = open; m + svc.minutes <= close; m += S.slotMinutes) {
      let free = !(isToday && m <= nowMin() + 15);
      for (let i = 0; free && i < span(svc); i++) if (taken.has(m + i * S.slotMinutes)) free = false;
      out.push({ time: toHHMM(m), free });
    }
    return out;
  }

  function firstAvailable(svc = S.services[0]) {
    const today = startOfToday();
    for (let i = 0; i < S.bookingDaysAhead; i++) {
      const key = dayKey(addDays(today, i));
      const s = slotsFor(key, svc).find((x) => x.free);
      if (s) return { date: key, time: s.time };
    }
    return null;
  }

  function openState() {
    const d = new Date(); const hrs = S.hours[d.getDay()];
    const m = nowMin();
    if (hrs && m >= toMin(hrs[0]) && m < toMin(hrs[1])) return { open: true, text: `פתוח עכשיו · עד ${hrs[1]}` };
    if (hrs && m < toMin(hrs[0])) return { open: false, text: `סגור · נפתח ב-${hrs[0]}` };
    for (let i = 1; i <= 7; i++) {
      const n = addDays(d, i); const h = S.hours[n.getDay()];
      if (h) return { open: false, text: `סגור · נפתח ${i === 1 ? 'מחר' : 'ביום ' + DAY_NAMES[n.getDay()]} ב-${h[0]}` };
    }
    return { open: false, text: 'סגור' };
  }

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  }

  /* ---------------- sheet ---------------- */
  const sheet = $('#sheet'); const scrim = $('#scrim'); const body = $('#sheetBody');
  let onSheetClose = null;
  function openSheet(html, after) {
    body.innerHTML = html; paintIcons(body);
    if (sheet.hidden) {
      sheet.hidden = false; scrim.hidden = false; document.body.classList.add('is-locked');
      requestAnimationFrame(() => requestAnimationFrame(() => { sheet.classList.add('is-open'); scrim.classList.add('is-open'); }));
    }
    body.scrollTop = 0;
    after && after(body);
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open'); scrim.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { sheet.hidden = true; scrim.hidden = true; body.innerHTML = ''; }, 320);
    setActiveDock('home');
    if (onSheetClose) { const f = onSheetClose; onSheetClose = null; f(); }
  }
  scrim.addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

  // swipe down to close
  (() => {
    let y0 = null, dy = 0;
    sheet.addEventListener('touchstart', (e) => { if (body.scrollTop <= 0) { y0 = e.touches[0].clientY; dy = 0; sheet.style.transition = 'none'; } }, { passive: true });
    sheet.addEventListener('touchmove', (e) => {
      if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0);
      sheet.style.transform = `translate(-50%, ${dy}px)`;
    }, { passive: true });
    sheet.addEventListener('touchend', () => {
      if (y0 === null) return; sheet.style.transition = ''; sheet.style.transform = '';
      if (dy > 110) closeSheet(); y0 = null;
    });
  })();

  const head = (title, back) => `
    <div class="sh-head">
      <div class="sh-title-wrap">${back ? '<button class="sh-back" data-back aria-label="חזרה"><span data-icon="arrowR"></span></button>' : ''}<h3>${title}</h3></div>
      <button class="sh-close" data-close aria-label="סגירה"><span data-icon="close"></span></button>
    </div>`;
  body.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });

  /* ---------------- booking flow ---------------- */
  let bk = null;

  function startBooking(preset = {}) {
    bk = { service: preset.service || null, date: preset.date || null, time: preset.time || null, replacing: preset.replacing || null, step: preset.step || 1 };
    setActiveDock('book');
    renderBooking();
  }

  function renderBooking() {
    const steps = `<div class="steps">${[1, 2, 3].map((i) => `<i class="${i <= bk.step ? 'is-on' : ''}"></i>`).join('')}</div>`;
    const title = bk.replacing ? 'החלפת תור' : 'הזמנת תור';

    if (bk.step === 1) {
      openSheet(`${head(title)}${steps}
        <p class="label">מה עושים היום?</p>
        <div class="opts">${S.services.map((s) => `
          <button class="opt ${bk.service === s.id ? 'is-on' : ''}" data-svc="${s.id}">
            <b>${s.name}</b><small>${s.desc} · ${s.minutes} דק׳</small><span class="opt-end">₪${s.price}</span>
          </button>`).join('')}
        </div>`, (b) => {
        $$('[data-svc]', b).forEach((el) => el.addEventListener('click', () => { bk.service = el.dataset.svc; bk.step = 2; renderBooking(); }));
      });
      return;
    }

    const svc = serviceById(bk.service);
    if (bk.step === 2) {
      const today = startOfToday();
      const days = Array.from({ length: S.bookingDaysAhead }, (_, i) => addDays(today, i));
      if (!bk.date) { const f = days.find((d) => slotsFor(dayKey(d), svc).some((s) => s.free)); bk.date = f ? dayKey(f) : dayKey(today); }
      const slots = slotsFor(bk.date, svc);
      const freeCount = slots.filter((s) => s.free).length;
      const d0 = fromKey(bk.date);
      openSheet(`${head(title, true)}${steps}
        <p class="label">${MONTHS[d0.getMonth()]} ${d0.getFullYear()}</p>
        <div class="days" id="days">${days.map((d) => {
          const k = dayKey(d); const closed = !S.hours[d.getDay()] || !slotsFor(k, svc).some((s) => s.free);
          return `<button class="day ${k === bk.date ? 'is-on' : ''}" data-day="${k}" ${closed ? 'disabled' : ''}><small>${k === dayKey(today) ? 'היום' : DAY_SHORT[d.getDay()]}</small><b>${d.getDate()}</b></button>`;
        }).join('')}</div>
        <p class="label">${relDay(bk.date)} · ${freeCount ? freeCount + ' שעות פנויות' : 'אין שעות פנויות'}</p>
        ${slots.length ? `<div class="times">${slots.map((s) => `<button class="time ${bk.time === s.time ? 'is-on' : ''}" data-time="${s.time}" ${s.free ? '' : 'disabled'}>${s.time}</button>`).join('')}</div>` : '<div class="empty">המספרה סגורה ביום הזה</div>'}
      `, (b) => {
        $('[data-back]', b).addEventListener('click', () => { bk.step = 1; renderBooking(); });
        $$('[data-day]', b).forEach((el) => el.addEventListener('click', () => { bk.date = el.dataset.day; bk.time = null; renderBooking(); }));
        $$('[data-time]', b).forEach((el) => el.addEventListener('click', () => { bk.time = el.dataset.time; bk.step = 3; renderBooking(); }));
        const on = $('.day.is-on', b); on && on.scrollIntoView({ inline: 'center', block: 'nearest' });
      });
      return;
    }

    if (bk.step === 3) {
      const end = toHHMM(toMin(bk.time) + svc.minutes);
      openSheet(`${head(title, true)}${steps}
        <p class="label">סיכום</p>
        <div class="summary">
          <div class="summary-row"><span>שירות</span><b>${svc.name}</b></div>
          <div class="summary-row"><span>מתי</span><b>${relDay(bk.date)}</b></div>
          <div class="summary-row"><span>שעה</span><b dir="ltr">${bk.time}–${end}</b></div>
          <div class="summary-row"><span>מחיר</span><b>₪${svc.price}</b></div>
        </div>
        <p class="label">הפרטים שלך</p>
        <label class="field"><span>שם מלא</span><input id="fName" autocomplete="name" value="${user ? esc(user.name) : ''}" placeholder="איך קוראים לך?"></label>
        <label class="field"><span>טלפון</span><input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:right" value="${user ? esc(user.phone) : ''}" placeholder="050-0000000"></label>
        <label class="field"><span>הערה לאורי (לא חובה)</span><textarea id="fNote" placeholder="למשל: לשמור על האורך למעלה"></textarea></label>
        <div class="sheet-foot"><button class="btn btn-dark btn-block" id="confirmBtn">${bk.replacing ? 'אישור החלפה' : 'קביעת התור'}</button></div>
      `, (b) => {
        $('[data-back]', b).addEventListener('click', () => { bk.step = 2; renderBooking(); });
        const name = $('#fName', b), phone = $('#fPhone', b), btn = $('#confirmBtn', b);
        const valid = () => { btn.disabled = !(name.value.trim().length > 1 && phone.value.replace(/\D/g, '').length >= 9); };
        name.addEventListener('input', valid); phone.addEventListener('input', valid); valid();
        btn.addEventListener('click', () => confirmBooking(name.value.trim(), phone.value.trim(), $('#fNote', b).value.trim()));
      });
    }
  }

  function confirmBooking(name, phone, note) {
    const svc = serviceById(bk.service);
    if (!slotsFor(bk.date, svc).find((s) => s.time === bk.time && s.free)) { toast('השעה נתפסה, בחר שעה אחרת'); bk.step = 2; bk.time = null; renderBooking(); return; }
    user = { name, phone }; store.set('user', user);
    if (bk.replacing) appts = appts.map((a) => (a.id === bk.replacing ? { ...a, status: 'cancelled' } : a));
    const appt = { id: Date.now().toString(36), service: svc.id, date: bk.date, time: bk.time, note, name, phone, status: 'booked', created: Date.now() };
    appts.push(appt); saveAppts();
    renderHome();
    openSheet(`
      <div class="done">
        <div class="done-badge"><span data-icon="check"></span></div>
        <h3>${bk.replacing ? 'התור הוחלף' : 'נתראה בכיסא'}</h3>
        <p>${svc.name} · ${relDay(appt.date)} ב-${appt.time}</p>
        <div class="btn-row">
          <button class="btn btn-dark btn-block" id="icsBtn"><span data-icon="calendarPlus"></span>הוספה ליומן</button>
          <button class="btn btn-light btn-block" data-close>סגירה</button>
        </div>
      </div>`, (b) => { $('#icsBtn', b).addEventListener('click', () => downloadICS(appt)); });
    bk = null;
  }

  function downloadICS(a) {
    const svc = serviceById(a.service);
    const d = fromKey(a.date); const st = toMin(a.time); const en = st + svc.minutes;
    const stamp = (m) => `${dayKey(d).replace(/-/g, '')}T${toHHMM(m).replace(':', '')}00`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//OriZohar//Booking//HE', 'BEGIN:VEVENT',
      `UID:${a.id}@orizohar`, `DTSTART:${stamp(st)}`, `DTEND:${stamp(en)}`,
      `SUMMARY:${svc.name} · ${S.name}`, `LOCATION:${S.address}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: 'ori-zohar.ics' });
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ---------------- my appointments ---------------- */
  const isUpcoming = (a) => a.status === 'booked' && new Date(`${a.date}T${a.time}`) > new Date();
  const upcomingList = () => appts.filter(isUpcoming).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  function dateTile(key) { const d = fromKey(key); return `<div class="date-tile"><b>${d.getDate()}</b><small>${MONTHS[d.getMonth()].slice(0, 3)}׳</small></div>`; }

  function showMine() {
    setActiveDock('mine');
    const up = upcomingList();
    const past = appts.filter((a) => !isUpcoming(a) && a.status === 'booked').sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).slice(0, 5);
    const row = (a, isPast) => {
      const svc = serviceById(a.service) || { name: '—' };
      return `<div class="appt ${isPast ? 'is-past' : ''}">${dateTile(a.date)}
        <div><p class="upcoming-kicker">${relDay(a.date)}</p><p class="upcoming-title">${svc.name}</p><p class="upcoming-time" dir="ltr" style="text-align:right">${a.time}</p></div>
        ${isPast ? '' : `<div class="appt-actions"><button class="btn btn-light" data-swap="${a.id}">החלפת תור</button><button class="btn btn-light" data-cancel="${a.id}">ביטול</button></div>`}
      </div>`;
    };
    openSheet(`${head('התורים שלי')}
      ${up.length ? up.map((a) => row(a)).join('') : `<div class="empty">אין לך תורים קרובים.<br><br><button class="btn btn-dark" data-new>לקביעת תור</button></div>`}
      ${past.length ? `<p class="label">היו פה</p>${past.map((a) => row(a, true)).join('')}` : ''}
    `, (b) => {
      const n = $('[data-new]', b); n && n.addEventListener('click', () => startBooking());
      $$('[data-cancel]', b).forEach((el) => el.addEventListener('click', () => {
        if (el.dataset.confirm) {
          appts = appts.map((a) => (a.id === el.dataset.cancel ? { ...a, status: 'cancelled' } : a)); saveAppts();
          renderHome(); showMine(); toast('התור בוטל');
        } else { el.dataset.confirm = '1'; el.textContent = 'לבטל בטוח?'; el.classList.replace('btn-light', 'btn-dark'); }
      }));
      $$('[data-swap]', b).forEach((el) => el.addEventListener('click', () => {
        const a = appts.find((x) => x.id === el.dataset.swap);
        startBooking({ service: a.service, replacing: a.id, step: 2 });
      }));
    });
  }

  /* ---------------- other sheets ---------------- */
  function hoursHTML() {
    const today = new Date().getDay();
    return [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const h = S.hours[i];
      return `<div class="hours-row ${i === today ? 'is-today' : ''}"><span>יום ${DAY_NAMES[i]}</span><span class="${h ? '' : 'closed'}">${h ? `${h[0]} – ${h[1]}` : 'סגור'}</span></div>`;
    }).join('');
  }
  const aboutHTML = () => `<p class="about-text">${S.about}</p><p class="about-sign">— ${S.name}</p>`;

  function showHours() {
    setActiveDock('hours');
    const st = openState();
    openSheet(`${head('שעות פעילות')}<p class="label">${st.text}</p><div class="summary">${hoursHTML()}</div>
      <div class="sheet-foot"><button class="btn btn-dark btn-block" data-go="book">להזמנת תור</button></div>`, bindGo);
  }

  function showMenu() {
    setActiveDock('menu');
    const items = [
      ['book', 'calendarPlus', 'הזמנת תור', 'בוחרים שירות, יום ושעה'],
      ['fast', 'bolt', 'תור מהיר', 'השעה הפנויה הכי קרובה'],
      ['mine', 'list', 'התורים שלי', 'צפייה, החלפה וביטול'],
      ['hours', 'clock', 'שעות פעילות', ''],
      ['about', 'info', 'על הסטודיו', ''],
      ['waze', 'pin', 'ניווט למספרה', S.address],
      ['wa', 'chat', 'שליחת הודעה', 'וואטסאפ ישיר לאורי'],
    ];
    if (user) items.push(['logout', 'logout', 'התנתקות', user.name]);
    openSheet(`${head('תפריט')}<div class="menu">${items.map(([a, ic, t, s]) => `
      <button class="menu-item" data-go="${a}"><span data-icon="${ic}"></span><span>${t}${s ? `<small>${s}</small>` : ''}</span></button>`).join('')}</div>`, bindGo);
  }

  function showAbout() {
    openSheet(`${head('על הסטודיו')}<div class="summary" style="padding:16px">${aboutHTML()}</div>
      <div class="sheet-foot"><button class="btn btn-dark btn-block" data-go="book">להזמנת תור</button></div>`, bindGo);
  }

  function showLogin() {
    openSheet(`${head(user ? 'הפרופיל שלי' : 'התחברות')}
      <p class="greet-sub" style="margin-bottom:8px">${user ? 'אפשר לעדכן את הפרטים שלך' : 'שם וטלפון, וזהו. ככה לא צריך למלא שוב בכל הזמנה.'}</p>
      <label class="field"><span>שם מלא</span><input id="lName" autocomplete="name" value="${user ? esc(user.name) : ''}"></label>
      <label class="field"><span>טלפון</span><input id="lPhone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" style="text-align:right" value="${user ? esc(user.phone) : ''}"></label>
      <div class="sheet-foot"><button class="btn btn-dark btn-block" id="lSave">שמירה</button>
      ${user ? '<button class="btn btn-light btn-block" style="margin-top:8px" data-go="logout">התנתקות</button>' : ''}</div>
    `, (b) => {
      bindGo(b);
      const n = $('#lName', b), p = $('#lPhone', b), s = $('#lSave', b);
      const v = () => { s.disabled = !(n.value.trim().length > 1 && p.value.replace(/\D/g, '').length >= 9); };
      n.addEventListener('input', v); p.addEventListener('input', v); v();
      s.addEventListener('click', () => { user = { name: n.value.trim(), phone: p.value.trim() }; store.set('user', user); renderHome(); closeSheet(); toast(`היי ${firstName()}, נשמר`); });
    });
  }

  function fastBooking() {
    const svc = S.services[0];
    const f = firstAvailable(svc);
    if (!f) { toast('אין תורים פנויים כרגע'); return; }
    startBooking({ service: svc.id, date: f.date, time: f.time, step: 3 });
  }

  const links = {
    waze: () => `https://waze.com/ul?q=${encodeURIComponent(S.wazeQuery)}&navigate=yes`,
    wa: () => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent('היי אורי, ')}`,
    tel: () => `tel:${S.phone.replace(/\D/g, '')}`,
    ig: () => `https://instagram.com/${S.instagram}`,
  };

  function go(action) {
    switch (action) {
      case 'home': closeSheet(); window.scrollTo({ top: 0, behavior: 'smooth' }); break;
      case 'book': startBooking(); break;
      case 'fast': fastBooking(); break;
      case 'mine': showMine(); break;
      case 'hours': showHours(); break;
      case 'menu': showMenu(); break;
      case 'about': showAbout(); break;
      case 'login': showLogin(); break;
      case 'waze': window.open(links.waze(), '_blank'); break;
      case 'wa': window.open(links.wa(), '_blank'); break;
      case 'logout': user = null; store.set('user', null); renderHome(); closeSheet(); toast('התנתקת'); break;
    }
  }
  function bindGo(root) { $$('[data-go]', root).forEach((el) => el.addEventListener('click', () => go(el.dataset.go))); }

  function setActiveDock(a) { $$('.dock-item').forEach((el) => el.classList.toggle('is-active', el.dataset.action === a)); }

  /* ---------------- home render ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const firstName = () => (user ? user.name.split(' ')[0] : '');

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return 'לילה טוב'; if (h < 12) return 'בוקר טוב'; if (h < 17) return 'צהריים טובים'; if (h < 21) return 'ערב טוב'; return 'לילה טוב';
  }

  function renderHome() {
    const st = openState();
    const os = $('#openStatus'); os.innerHTML = `<i></i>${st.text}`; os.classList.toggle('is-closed', !st.open);

    const f = firstAvailable();
    $('#nextSlotText').textContent = f ? `${relDay(f.date)} · ${f.time}` : 'אין תורים פנויים';

    $('#greetHello').textContent = user ? `${greeting()}, ${firstName()}` : `${greeting()}, אורח`;
    $('#greetSub').textContent = user ? 'מה עושים הפעם?' : 'מתחברים פעם אחת, ומזמינים בשתי לחיצות';
    const lb = $('#loginBtn'); lb.hidden = !!user;

    const pb = $('#profileBtn');
    if (user) { pb.classList.add('is-user'); pb.textContent = user.name.trim()[0]; } else { pb.classList.remove('is-user'); pb.innerHTML = ICONS.user; }

    const up = upcomingList()[0];
    const wrap = $('#upcomingWrap');
    if (up) {
      const svc = serviceById(up.service) || { name: '' };
      wrap.innerHTML = `<button class="upcoming" style="width:100%;text-align:start" data-action="mine">${dateTile(up.date)}
        <div><p class="upcoming-kicker">התור הבא שלך</p><p class="upcoming-title">${svc.name}</p><p class="upcoming-time">${relDay(up.date)} · ${up.time}</p></div>
        <span data-icon="arrowL"></span></button>`;
      paintIcons(wrap);
    } else wrap.innerHTML = '';
  }

  function renderStatic() {
    $('#servicesList').innerHTML = S.services.map((s) => `
      <li class="service"><span class="service-name">${s.name}</span><span class="service-meta">${s.desc} · ${s.minutes} דק׳</span><span class="service-price"><small>₪</small>${s.price}</span></li>`).join('');

    $('#gallery').innerHTML = S.gallery.map((g, i) => `
      <figure class="shot" style="margin:0">
        ${g.src ? `<img src="${g.src}" alt="${g.title}" loading="lazy">` : `<div class="shot-art">${ART[i % ART.length]}</div>`}
        <figcaption class="shot-cap">${g.title}<span>${String(i + 1).padStart(2, '0')}</span></figcaption>
      </figure>`).join('');

    const panel = $('#infoPanel');
    const setTab = (t) => { $$('.info-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === t)); panel.innerHTML = t === 'hours' ? hoursHTML() : aboutHTML(); };
    $$('.info-tab').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
    setTab('hours');

    $('#addressText').textContent = S.address;
    $('#wazeLink').href = links.waze();
    $('#waLink').href = links.wa();
    $('#phoneLink').href = links.tel();
    $('#igLink').href = links.ig();
    $('#shareBtn').innerHTML = ICONS.share;
  }

  /* ---------------- wiring ---------------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (el) go(el.dataset.action);
  });
  $('#loginBtn').addEventListener('click', showLogin);
  $('#profileBtn').addEventListener('click', showLogin);
  $('#nextSlotBtn').addEventListener('click', fastBooking);
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: S.name, text: `${S.name} · ${S.tagline}`, url: location.href };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); toast('הקישור הועתק'); } } catch { /* cancelled */ }
  });

  paintIcons();
  renderStatic();
  renderHome();
  setInterval(renderHome, 60_000);

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
