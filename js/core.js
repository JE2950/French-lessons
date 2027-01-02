/* French Lessons: shared helpers (audio, answer checking, pictures, saved results). */
(() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Saved on this device ---------- */
  const KEY = 'french-lessons-v1';
  let db = {};
  try { db = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { db = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const store = {
    get: (k, d) => (k in db ? db[k] : d),
    set: (k, v) => { db[k] = v; save(); },
    results: id => (db['r:' + id] = db['r:' + id] || {}),
    record(id, task, r) { const all = store.results(id), o = all[task] || { tries: 0, best: 0 }; o.tries++; o.best = Math.max(o.best, r.pct); o.last = r.pct; o.help = (o.help || 0) + (r.help || 0); o.wrong = r.wrong || []; o.at = Date.now(); if (r.text != null) o.text = r.text; all[task] = o; save(); },
    clear(id) { delete db['r:' + id]; save(); }
  };

  /* ---------- Checking answers ---------- */
  const noAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const tidy = s => String(s || '').replace(/[’‘`´ʼ]/g, "'").replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/[.!?;:,«»"“”…]/g, ' ').replace(/'\s+/g, "'").replace(/\s+/g, ' ').trim().toLowerCase().normalize('NFC');
  const loose = s => noAccent(tidy(s)).replace(/-/g, ' ').replace(/\s+/g, ' ');
  /* check(typed, [answers]) → { ok, exact, best }. Accents are noted but not penalised unless strict accents is on. */
  function check(typed, answers) {
    const list = [].concat(answers), t = tidy(typed);
    if (!t) return { ok: false, exact: false, best: list[0] };
    const exact = list.find(a => tidy(a) === t);
    if (exact != null) return { ok: true, exact: true, best: exact };
    const near = list.find(a => loose(a) === loose(typed));
    if (near != null) return { ok: !store.get('strict', false), exact: false, best: near };
    return { ok: false, exact: false, best: list[0] };
  }

  /* ---------- Sound: recorded clips first, the device's French voice if a clip is missing ---------- */
  const player = new Audio(); player.preload = 'auto';
  let token = 0, talking = false, queued = null;
  const key = t => String(t).replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const clip = t => (window.AUDIO || {})[key(t)];
  function speakTTS(text, rate) {
    return new Promise(res => {
      if (!window.speechSynthesis) return res();
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = rate < 1 ? 0.6 : 0.9;
      const v = speechSynthesis.getVoices().find(v => /^fr[-_]FR/i.test(v.lang)); if (v) u.voice = v;
      u.onend = u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 1500 + text.length * 120);
    });
  }
  async function say(text, o = {}) {
    const my = ++token; const list = [].concat(text); player.pause(); window.speechSynthesis && speechSynthesis.cancel();
    if (o.quiet && !list.some(clip)) { talking = false; return; }
    talking = true; await fxDone(); if (my === token) await speakList(list, o, my);
    if (my === token) { talking = false; flushFx(); }
  }
  async function speakList(list, o, my) {
    for (const t of list) {
      if (my !== token) return;
      const c = clip(t);
      if (c) await new Promise(res => {
        const end = () => { player.onended = player.onerror = null; res(); };
        player.onended = end; player.onerror = () => { end(); };
        player.src = 'audio/' + c + '.mp3'; player.preservesPitch = player.webkitPreservesPitch = true;
        player.defaultPlaybackRate = player.playbackRate = o.slow ? 0.68 : 1;
        const p = player.play(); if (p) p.catch(() => end());
      });
      else if (!o.quiet) await speakTTS(t, o.slow ? 0.6 : 1);
      if (my === token && list.length > 1) await new Promise(r => setTimeout(r, 450));
    }
  }
  const hush = () => { token++; talking = false; queued = null; player.pause(); window.speechSynthesis && speechSynthesis.cancel(); };
  // iPads only allow sound after a touch: play a silent moment on the first tap so later clips start on their own.
  const unlock = () => { removeEventListener('pointerdown', unlock); if (!player.src) { player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; player.play().catch(() => {}); } };
  addEventListener('pointerdown', unlock);

  /* ---------- Sound effects ---------- */
  // The voice and the effects take turns. An effect asked for while the voice is talking waits for it to finish (or is dropped if it is stale),
  // and the voice waits for a short effect to finish. One player for all effects, so the first tap unlocks it on an iPad.
  // Effects are decoded up front and played through Web Audio, so a tick sounds the moment an answer is given.
  const FXN = ['right', 'wrong', 'pop', 'stamp', 'slot', 'splash', 'treasure', 'wheel', 'win', 'coo', 'lamp', 'mist'], raw = {}, buf = {}, VOL = { wrong: .5, slot: .5 }; let ac = null, nowFx = null;
  if (location.protocol !== 'file:') FXN.forEach(n => fetch('audio/fx-' + n + '.mp3').then(r => r.arrayBuffer()).then(b => { raw[n] = b; if (ac) decode(n); }).catch(() => {}));
  const decode = n => { const b = raw[n]; if (!b || buf[n]) return; raw[n] = null; ac.decodeAudioData(b, d => { buf[n] = d; }, () => {}); };
  const wake = () => { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; if (!ac) { ac = new C(); FXN.forEach(decode); } if (ac.state !== 'running') ac.resume(); };
  addEventListener('pointerdown', wake, true); addEventListener('touchend', wake, true); addEventListener('keydown', wake, true);
  const fxLive = () => !!nowFx && ac.currentTime < nowFx.end;
  const stopFx = () => { if (!nowFx) return; try { nowFx.g.gain.setTargetAtTime(0, ac.currentTime, .03); nowFx.s.stop(ac.currentTime + .15); } catch (e) {} nowFx = null; };
  const playFx = name => { if (!ac || !buf[name]) return; stopFx(); const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[name]; g.gain.value = VOL[name] || .6; s.connect(g); g.connect(ac.destination); s.start(); nowFx = { s, g, from: ac.currentTime, end: ac.currentTime + s.buffer.duration, hold: ['right', 'wrong', 'pop', 'stamp'].includes(name) ? .38 : .9 }; };
  const fx = name => { if (store.get('mute', false)) return; if (talking) { queued = { name, at: Date.now() }; return; } playFx(name); };
  function flushFx() { const q = queued; queued = null; if (q && Date.now() - q.at < 3000) playFx(q.name); }
function fxDone() { return fxLive() ? new Promise(res => { const t = setInterval(() => { if (fxLive() && ac.currentTime - nowFx.from < nowFx.hold) return; clearInterval(t); stopFx(); res(); }, 20); }) : null; }
  const beep = ok => fx(ok ? 'right' : 'wrong');
  const mark = ok => { hush(); beep(ok); };   // an answer has been given: stop reading the question, then mark it
  /* After an answer. Right: wait a second (and for the voice to finish), then carry on. Wrong: wait for Next. */
  function goOn(ok, host, cb, o = {}) {
    let over = false; const go = () => { if (over) return; over = true; if (host.isConnected) cb(); };
    if (ok) { const t0 = Date.now(), t = setInterval(() => { const ms = Date.now() - t0; if (!host.isConnected) return clearInterval(t); if (ms >= (o.min || 1000) && (!talking || ms > 6000)) { clearInterval(t); go(); } }, 50); return; }
    let b = o.button;
    if (!b) { const bar = el('div', 'nextbar', '<button class="btn primary next" type="button">Next</button>'); b = bar.firstChild; (o.after || host)[o.after ? 'after' : 'append'](bar); const was = go; b.onclick = () => { bar.remove(); hush(); was(); }; }
    else b.onclick = () => { hush(); go(); };
    setTimeout(() => b.isConnected && b.focus({ preventScroll: true }), 60);
  }

  /* ---------- Pictures: "cat", "cat*3" (three of them), "#e0475b" (a colour), "12" (a numeral), or an emoji ---------- */
  function pic(p, size = 'm') {
    if (!p) return '';
    const [k, n] = String(p).split('*');
    const one = () => {
      if (/^#[0-9a-f]{3,6}$/i.test(k)) return `<span class="pic swatch" style="background:${k}"></span>`;
      if (/^\d+$/.test(k)) return `<span class="pic numeral">${k}</span>`;
      if ((window.PICS || {})[k]) return `<img class="pic${/^h\d{4}$/.test(k) ? ' clock' : ''}" src="img/pic/${k}.webp" alt="" draggable="false">`;
      const e = (window.EMOJI || {})[k]; if (!e) return '';   // picture not drawn yet: show nothing
     
      return `<span class="pic emoji">${esc(e)}</span>`;
    };
    return `<span class="pics pics-${size} n${n || 1}">${Array.from({ length: +n || 1 }, one).join('')}</span>`;
  }
  const havePic = p => { const k = String(p || '').split('*')[0]; return /^#[0-9a-f]{3,6}$/i.test(k) || /^\d+$/.test(k) || !!(window.PICS || {})[k]; };
  const isPic = a => /^pic:/.test(String(a));
  const ans = a => isPic(a) ? pic(String(a).slice(4), 's') : esc(a);

  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.2" fill="currentColor"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    print: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V4h10v4M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v6H7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  const sayBtn = (label = 'Listen') => `<span class="saybtns"><button class="say" type="button" data-say="1">${ICON.play}<span>${label}</span></button><button class="say slow" type="button" data-say="slow">Slower</button></span>`;

  window.FL = { esc, shuffle, el, $, $$, store, check, tidy, loose, noAccent, say, hush, clip, akey: key, beep, mark, goOn, fx, talking: () => talking, fxLive, pic, isPic, havePic, ans, ICON, sayBtn };

  /* ---------- What the Ludus games expect ---------- */
  window.LB = {
    esc, shuffle: a => { const b = shuffle(a); for (let i = 0; i < a.length; i++) a[i] = b[i]; return a; },
    isImg: isPic, ansHTML: ans,
    qHTML: q => q.html || (q.pic ? pic(q.pic, 'm') : '') + (q.q ? `<div class="qtext">${esc(q.q)}</div>` : ''),
    foldLetter: c => noAccent(String(c || '')).toLowerCase().replace('œ', 'o'), // the o key uncovers œ
    answerShape: a => [...String(a).trim()].map(c => /\p{L}/u.test(c) ? '_' : c)
  };
  window.THEME = { current: 'french', keyLabel: j => String(j + 1) };
})();
