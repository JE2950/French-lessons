/* French Lessons: pages, help sheet, teacher mode and printing. Lesson content lives in js/data-*.js, one file for each term. */
(() => {
  'use strict';
  const F = window.FL, { esc, el, $, $$, store, pic, ans, say, shuffle, ICON, clip, fx } = F;
  const keep = s => esc(s).replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');   // French punctuation stays on the line of its word
  const app = $('#app'), TEACHER_WORD = 'teacher';
  /* Every group is one term (or a starter week) for one year. Group ids start with the year: y5l is Year 5 Lent. */
  const YEARS = { 2: ['#ffb340', '#ea6a12'], 3: ['#2fc18c', '#0b7a63'], 4: ['#3cc3e6', '#1c6fd0'], 5: ['#e0475b', '#9b1c3a'], 6: ['#4f8bff', '#2343c4'], 7: ['#a07bff', '#5b35c9'], 8: ['#f2719b', '#a0285c'] }, TERMS = { '': ['Starter week', 'La première semaine'], m: ['Michaelmas', 'L’automne'], l: ['Lent', 'L’hiver'], s: ['Summer', 'L’été'], x: ['Extra topics', 'En plus'] };
  const GROUPS = {}; for (const y in YEARS) for (const t of ['', 'm', 'l', 's', 'x']) GROUPS['y' + y + t] = { year: y, term: TERMS[t][0], name: t ? `Year ${y} ${TERMS[t][0]}` : `Year ${y}`, fr: TERMS[t][1], c1: YEARS[y][0], c2: YEARS[y][1], young: y === '2', pics: y === '2' || y === '3' };
  const young = g => GROUPS[g].young;
  /* A picture that is not drawn yet is left out, and a question that needs it shows the English word instead. */
  const meaning = {}; Object.values(window.LESSONS).forEach(l => l.words.forEach(w => { if (w[2]) meaning[w[2]] ??= w[1]; }));
  const swapPics = o => { if (Array.isArray(o)) o.forEach((x, i) => { if (typeof x === 'string') { if (x.startsWith('pic:') && !F.havePic(x.slice(4)) && meaning[x.slice(4)]) o[i] = meaning[x.slice(4)]; } else swapPics(x); }); else if (o && typeof o === 'object') Object.values(o).forEach(swapPics); };
  Object.values(window.LESSONS).forEach(l => { l.words.forEach(w => { if (w[2] && !F.havePic(w[2])) w[2] = undefined; }); ['quiz', 'match', 'arcade', 'gym', 'memory', 'extra'].forEach(k => swapPics(l[k])); });
  const READY = window.READY || {};   // how many lessons are live in each group
  const L = id => { const l = window.LESSONS[id]; return l && l.n <= (READY[l.group] ?? (window.READY ? 0 : 99)) ? l : null; };
  const list = g => Object.values(window.LESSONS).filter(l => l.group === g && l.n <= (READY[g] ?? (window.READY ? 0 : 99))).sort((a, b) => a.n - b.n);
  let live = null, teacher = false, board = false; try { teacher = sessionStorage.getItem('fl-teacher') === '1'; } catch (e) {}

  const TITLE = { cards: 'New words', learn: 'How it works', match: 'Quick match', pairs: 'Matching pairs', find: 'Find the match', maze: 'Maze chase', plane: 'Balloon flight', mole: 'Whack-a-mole', anagram: 'Anagrams', hangman: 'Hangman', sort: 'Sort it', fish: 'La Pêche', wheel: 'Spin the wheel', mcq: 'Choose the answer', type: 'Write it', dict: 'Dictation', gap: 'Fill the gap', echo: 'Faulty echo', swap: 'Catch it, swap it', intruder: 'Spot the intruder', fix: 'Correct the mistake', vowels: 'Missing vowels', flow: 'Break the flow', puzzle: 'Sentence puzzle', sylla: 'Sylla-bees', spell: 'Spell it', speak: 'Say it', table: 'Verb table', tangled: 'Tangled translation', write: 'Write your own', vite: 'Vrai ou faux', morpion: 'Beat Gaston', bingo: 'Loto', slot: 'Verb machine', reveal: 'Clear the mist', boxes: 'Mystery boxes', race: 'Race to the line', simon: 'Follow the echo' };
  const INS = { cards: 'Listen to each word and say it aloud.', learn: 'Read this together before you start.', match: 'Tap two that go together.', pairs: 'Turn over two cards. Find the French and its meaning.', find: 'Tap the French that matches.', maze: 'Run to the corner with the right answer.', plane: 'Fly into the right answer.', mole: 'Tap the mole with the right answer.', anagram: 'Put the letters in order.', hangman: 'Guess the word one letter at a time.', sort: 'Tap the box where it belongs.', fish: 'Answer correctly to pull up a treasure.', wheel: 'Spin, then say the word in French.', mcq: 'Tap the right answer.', type: 'Translate into French.', dict: 'Listen, then write what you hear.', gap: 'Complete the sentence.', echo: 'One word is different from what you hear. Tap it.', swap: 'Tap the word that is different, then write what you hear.', intruder: 'One extra word is on the screen. Tap the word you do not hear.', fix: 'Each sentence has one mistake. Tap it, then write it correctly.', vowels: 'Listen and write the missing vowels.', flow: 'Tap between the letters to split the words.', puzzle: 'Tap the words in the right order.', sylla: 'Tap the syllables in the right order.', spell: 'Tap the letters in the right order.', speak: 'Answer aloud in French.', table: 'Complete the whole verb.', tangled: 'Change the English parts into French.', write: 'Write in French. The list ticks itself as you go.', vite: 'True or false? Answer as many as you can in a minute.', morpion: 'Noughts and crosses. Answer correctly to win a square.', bingo: 'Listen, then stamp the right square. Fill the whole card.', slot: 'Pull the lever, then write the verb for that person.', reveal: 'Each right answer clears part of the picture.', boxes: 'Open a box and do what it says.', race: 'Each right answer moves your car. Beat Gaston to the line.', simon: 'Listen, then tap them in the same order.' };
  const SKILL = { echo: 'Listening', swap: 'Listening', intruder: 'Listening', vowels: 'Listening and spelling', dict: 'Listening and spelling', flow: 'Reading', fix: 'Grammar', gap: 'Grammar', puzzle: 'Reading', sylla: 'Spelling', spell: 'Spelling', type: 'Writing', tangled: 'Writing', write: 'Writing', speak: 'Speaking', table: 'Grammar', mcq: 'Comprehension', slot: 'Grammar', bingo: 'Listening', simon: 'Listening', boxes: 'Mixed skills' };

  /* ---------- The stages of a lesson ---------- */
  const cache = {}, more = l => (window.MORE || {})[l.id] || { n: [], s: [] };   // words used in the activities but not in the lesson’s own list
  function stages(l) {
    if (cache[l.id]) return cache[l.id];
    const y2 = young(l.group), pics = GROUPS[l.group].pics, prev = list(l.group).filter(x => x.n < l.n), T = (x, more = {}) => { const o = typeof x === 'string' ? { type: x } : { ...x }; if (['cards', 'match', 'pairs', 'find', 'maze', 'plane', 'mole', 'anagram', 'hangman', 'fish', 'wheel', 'vite', 'morpion', 'bingo', 'reveal', 'boxes', 'race', 'simon'].includes(o.type) && !o.items) { o.items = l.words; if (['maze', 'plane', 'mole', 'fish', 'vite', 'morpion', 'reveal', 'boxes', 'race'].includes(o.type) && !o.quiz) o.quiz = l.quiz || []; } if (pics && o.pics == null) o.pics = true; if (y2 && !o.choices) o.choices = 3; if (o.type === 'slot' && !o.verbs) o.verbs = l.verbs; return { ...o, title: o.title || TITLE[o.type], ins: o.ins || INS[o.type], skill: o.skill || SKILL[o.type] || '', ...more }; };
    const S = [];
    if (prev.length) {
      const back = prev.slice(-3), W = back.flatMap(p => p.words), Q = back.flatMap(p => p.quiz || []);
      const bank = () => { const b = F.quizBank({ items: W, pics, quiz: [] }, y2 ? 3 : 4).map(q => ({ q: q.q, pic: q.pic, opts: [q.right].concat(q.answers.filter(a => a !== q.right)), after: q.fr })); return shuffle(b).slice(0, y2 ? 7 : 6).concat(shuffle(Q).slice(0, y2 ? 1 : 6).map(q => ({ q: q[0], opts: q.slice(1) }))); };
      S.push({ id: 'recap', name: 'Recap', mins: 5, level: 'none', tasks: [T('mcq', { title: 'What do you remember?', ins: 'Questions from earlier lessons. No help sheet.', get items() { return bank(); }, auto: true })].concat((l.recap || []).map(x => T(x))) });
    }
    S.push({ id: 'words', name: 'New words', mins: y2 ? 7 : 8, level: 'full', tasks: [T('cards')].concat(more(l).n.length ? [T({ type: 'learn', more: true, title: 'More words you will meet', ins: 'These come up in today’s activities. Tap one to hear it.' })] : [], l.learn ? [T({ type: 'learn' })] : []) });
    S.push({ id: 'match', name: 'Match', mins: 5, level: 'full', tasks: (l.match || ['match', 'pairs']).map(x => T(x)) });
    S.push({ id: 'arcade', name: 'Arcade', mins: 10, level: 'words', tasks: (l.arcade || ['maze', 'mole', 'anagram']).map(x => T(x)) });
    S.push({ id: 'fish', name: 'La Pêche', mins: 5, level: 'words', tasks: [T('fish')] });
    S.push({ id: 'gym', name: 'Language gym', mins: 15, level: 'gym', tasks: l.gym.map(x => T(x)) });
    S.push({ id: 'memory', name: 'From memory', mins: 8, level: 'none', tasks: l.memory.map(x => T(x)) });
    if (l.extra) S.push({ id: 'extra', name: 'Extension', mins: 10, level: 'none', tasks: l.extra.map(x => T(x)) });
    return (cache[l.id] = S);
  }
  const levelFor = (s, k) => { const o = store.get('level', 'auto'); if (o !== 'auto') return o; return s.level === 'gym' ? (k < Math.ceil(s.tasks.length / 2) ? 'first' : 'none') : s.level; };
  const flat = l => stages(l).flatMap(s => s.tasks.map((t, k) => ({ s, t, k, key: s.id + '.' + k })));

  /* ---------- Help sheet ---------- */
  const mask = s => F.firstLetters(s);
  function helpHTML(l, level) {
    const m = level === 'first' ? mask : x => x, out = [];
    if (level !== 'words') {
      (l.help.gram || []).forEach(g => out.push(`<section><h4>${esc(g.h)}</h4>${g.rows ? `<table>${g.rows.map(r => `<tr>${r.map((c, i) => `<td>${i === r.length - 1 && r.length > 1 ? esc(c) : `<b>${esc(level === 'first' && i > 0 || level === 'first' && r.length === 2 ? m(c) : c)}</b>`}</td>`).join('')}</tr>`).join('')}</table>` : ''}${g.note && level === 'full' ? `<p>${esc(g.note)}</p>` : ''}</section>`));
      (l.help.sb || []).forEach(b => out.push(`<section><h4>${esc(b.h || 'Sentence builder')}</h4><div class="sb">${b.cols.map(c => `<ul>${c.map(x => { const [f, e] = [].concat(x); return `<li><b>${esc(m(f))}</b>${e ? `<i>${esc(e)}</i>` : ''}</li>`; }).join('')}</ul>`).join('')}</div></section>`));
    }
    out.push(`<section><h4>Words</h4><ul class="wl">${l.words.map(([fr, en, p]) => `<li>${young(l.group) && p ? pic(p, 'xs') : ''}<b>${esc(m(fr))}</b><i>${esc(en)}</i></li>`).join('')}</ul></section>`);
    const M = more(l), ml = (h, a) => a.length ? `<section><h4>${h}</h4><ul class="wl">${a.map(([fr, en]) => `<li><b>${esc(m(fr))}</b><i>${esc(en)}</i></li>`).join('')}</ul></section>` : '';
    out.push(ml('More words', M.n), ml('From earlier lessons', M.s));
    return out.join('');
  }

  /* ---------- Page furniture ---------- */
  function top(title, back, right = '') {
    return `<header class="top"><div class="in">${back ? `<a class="icon" href="${back}" aria-label="Back">${ICON.back}</a>` : ''}<span class="brand">${esc(title)}</span><span class="grow"></span>${right}<button type="button" class="icon theme" aria-label="Light or dark">${ICON.sun}</button><button type="button" class="icon lock ${teacher ? 'on' : ''}" aria-label="${teacher ? 'Teacher mode is on' : 'Teacher'}">${ICON.lock}</button></div></header>`;
  }
  document.addEventListener('click', e => {
    if (e.target.closest('.theme')) { const d = document.documentElement, t = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = t; try { localStorage.setItem('fl-theme', t); } catch (x) {} }
    if (e.target.closest('.lock')) teacher ? lockMenu() : askWord();
  });
  function modal(html) { const m = el('div', 'modal', `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`); m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) m.remove(); }; document.body.append(m); return m; }
  function setTeacher(on) { teacher = on; try { sessionStorage.setItem('fl-teacher', on ? '1' : '0'); } catch (e) {} document.body.classList.toggle('teacher', on); route(); }
  function askWord() {
    const m = modal(`<h3>Teacher mode</h3><form><input type="password" autocomplete="off" aria-label="Password" placeholder="Password"><button class="btn primary">Open</button></form><p class="bad" hidden>That is not the password.</p>`);
    const i = $('input', m); i.focus(); $('form', m).onsubmit = e => { e.preventDefault(); if (i.value.trim().toLowerCase() === TEACHER_WORD) { m.remove(); setTeacher(true); } else { $('.bad', m).hidden = false; i.select(); } };
  }
  function lockMenu() {
    const c = location.hash.split('/'), id = c[1] && c[2] ? c[1] + '-' + c[2] : null;
    const m = modal(`<h3>Teacher mode is on</h3><div class="stack">${id && L(id) ? `<a class="btn primary" data-close href="#/${c[1]}/${c[2]}/teacher">Notes and answers for this lesson</a>` : ''}<button class="btn" type="button" data-off>Lock teacher mode</button><button class="btn" type="button" data-close>Close</button></div>`);
    $('[data-off]', m).onclick = () => { m.remove(); if (/teacher/.test(location.hash)) location.hash = `#/${c[1]}/${c[2]}`; setTeacher(false); };
  }
  const go = h => { location.hash = h; };
  const grad = (g, n = 0) => `--c1:${GROUPS[g].c1};--c2:${GROUPS[g].c2};--hue:${(n * 11) % 34 - 12}deg`;
  const progress = l => { const [d, n] = doneCount(l); return n ? d / n : 0; };
  const doneCount = l => { const r = store.results(l.id), a = flat(l).filter(x => x.s.id !== 'extra'); return [a.filter(x => r[x.key]).length, a.length]; };

  function home() {
    const on = Object.entries(GROUPS).filter(([g]) => list(g).length && MAPS[g]), yrs = [...new Set(on.map(([, G]) => G.year))];
    app.innerHTML = top('French Lessons') + `<main class="wrap"><h1>French Lessons.</h1><nav class="years">${yrs.map(y => `<button type="button" class="btn" data-y="${y}">Year ${y}</button>`).join('')}</nav>${yrs.map(y => `<section class="yr" id="yr${y}"><h2>Year ${y}.</h2><div class="grid">${on.filter(([, G]) => G.year === y).map(([g, G]) => { const done = list(g).filter(l => progress(l) >= 1).length, n = list(g).length; return `<a class="card" href="#/${g}"><img class="shot" src="${MAPS[g].src}" alt=""><div class="txt"><span class="kicker">${esc(G.term)}</span><h2>${esc(STORY[g].title)}</h2><p>${n} lessons${done ? `, ${done} finished` : ''}</p></div></a>`; }).join('')}</div></section>`).join('')}</main>`;
    $$('[data-y]').forEach(b => b.onclick = () => $('#yr' + b.dataset.y).scrollIntoView({ behavior: 'smooth' }));
  }
  function group(g) {
    const S = STORY[g];
    app.innerHTML = top(GROUPS[g].name, '#/') + `<main class="wrap"><p class="eyebrow">${esc(GROUPS[g].name)}</p><h1 class="tight">${keep(S.title)}${/[.!?]$/.test(S.title) ? '' : '.'}</h1><p class="story">${esc(S.text)}</p><div class="mapbox"></div><div class="grid">${list(g).map(l => { const p = Math.round(progress(l) * 100); return `<a class="card" href="#/${g}/${l.n}"><div class="shot" style="${F.mapCrop(l)}"></div><div class="txt"><span class="kicker">Lesson ${l.n} · ${esc(S.stops[l.n - 1][0])}</span><h2>${keep(l.title)}</h2><p>${esc(l.sub)}</p><div class="bar"><i style="width:${p}%"></i></div></div></a>`; }).join('')}</div></main>`;
    F.mapView($('.mapbox'), g, { stops: true });
  }
  function lesson(l) {
    const r = store.results(l.id), S = stages(l), nx = flat(l).find(x => !r[x.key]), begun = Object.keys(r).length > 0, st = STORY[l.group].stops[l.n - 1];
    app.innerHTML = top(`${GROUPS[l.group].name} · Lesson ${l.n}`, `#/${l.group}`) + `<main class="wrap"><div class="lhead"><div><p class="eyebrow">${esc(st[0])}</p><h1 class="tight">${keep(l.title)}${/[?!]$/.test(l.title) ? '' : '.'}</h1><p class="sub">${esc(l.sub)}</p><p class="story">${esc(st[1])}</p><div class="row"><a class="btn primary" href="#/${l.group}/${l.n}/${(nx || flat(l)[0]).s.id}/${(nx || flat(l)[0]).k}">${begun && nx ? 'Carry on' : begun ? 'Play again' : 'Start'}</a>${teacher ? `<a class="btn" href="#/${l.group}/${l.n}/teacher">Teacher notes and answers</a>` : ''}</div></div><div class="mapbox local"></div></div>
      <div class="stages">${S.map((s, i) => `<section class="stage"><h3><span>${i + 1}</span>${esc(s.name)}<em>${s.mins} min</em></h3><div class="tlist">${s.tasks.map((t, k) => { const x = r[s.id + '.' + k]; return `<a href="#/${l.group}/${l.n}/${s.id}/${k}" class="${x ? 'done' : ''}"><b>${keep(t.title)}</b>${t.skill ? `<span>${esc(t.skill)}</span>` : ''}${x ? `<i>${x.last}%</i>` : ''}</a>`; }).join('')}</div></section>`).join('')}</div></main>`;
    F.mapView($('.mapbox'), l.group, { local: l.n });
  }

  /* ---------- Playing an activity, with the help sheet beside it ---------- */
  function activity(l, sid, k) {
    const all = flat(l), at = all.findIndex(x => x.s.id === sid && x.k === k); if (at < 0) return lesson(l); const { s, t, key } = all[at], nextOne = all[at + 1], y2 = young(l.group), level = levelFor(s, k), open = ['full', 'words', 'first'].includes(level) && t.type !== 'learn' && t.type !== 'cards';
    let helps = 0;
    app.innerHTML = top(`Lesson ${l.n} · ${s.name}`, `#/${l.group}/${l.n}${board ? '/board/999' : ''}`, `<span class="steps">${stages(l).map(x => `<i class="${x.id === sid ? 'on' : ''} ${all.filter(a => a.s === x).every(a => store.results(l.id)[a.key]) ? 'done' : ''}" title="${esc(x.name)}"></i>`).join('')}</span>`) +
      `<main class="activity ${open ? 'with-help' : ''} ${y2 ? 'y2' : 'y6'}"><div class="mainpane"><div class="thead"><div><h2>${keep(t.title)}</h2><p>${esc(t.ins)}</p></div><div class="tools">${open ? '<button type="button" class="btn small toggle">Hide help</button>' : ['cards', 'learn', 'match', 'pairs'].includes(t.type) ? '' : `<button type="button" class="btn small ask">${ICON.help}<span>Ask for help</span></button>`}</div></div><div class="tbar teacher-only"><b>Teacher</b><button type="button" class="btn small" data-t="ans">Show answer</button><button type="button" class="btn small" data-t="skip">Next question</button><button type="button" class="btn small" data-t="task">Next activity</button><span class="tans"></span></div><div class="askbox" hidden></div><div class="box"></div></div>${open ? `<aside class="help lv-${level}"><h3>Help sheet</h3>${helpHTML(l, level)}</aside>` : ''}</main>`;
    const box = $('.box'), nextHref = nextOne ? `#/${l.group}/${l.n}/${nextOne.s.id}/${nextOne.k}` : `#/${l.group}/${l.n}`;
    const finish = r => {
      if (live && live.destroy) live.destroy(); F.hush(); const was = F.mapTotal(l.group); if (!board) store.record(l.id, key, { ...r, help: helps }); const nowP = F.mapTotal(l.group);
      const sep = nextOne && nextOne.s !== s;
      box.className = 'box play'; box.innerHTML = `<div class="result"><div class="mapbox mini"></div><h2>${r.plain ? 'Finished' : `${r.right} of ${r.total}`}</h2>${r.plain ? '' : `<p class="muted">${esc(r.unit || 'correct first time')}</p>`}${r.note ? `<p>${esc(r.note)}</p>` : ''}${r.wrong && r.wrong.length ? `<div class="again"><h4>Look at these again</h4><ul>${[...new Set(r.wrong)].map(w => `<li>${ans(w)}${clip(String(w)) ? ` <button type="button" class="mini" data-w="${esc(w)}">${ICON.play}</button>` : ''}</li>`).join('')}</ul></div>` : ''}<div class="row center"><button type="button" class="btn redo">Play again</button><a class="btn primary" href="${nextHref}">${nextOne ? (sep ? 'Next stage: ' + esc(nextOne.s.name) : 'Next: ' + esc(nextOne.t.title)) : 'Back to the lesson'}</a></div></div>`;
      F.mapView($('.mapbox', box), l.group, { from: was }); if (nowP > was && nowP % 1 === 0) fx('win');
      $$('button.mini', box).forEach(b => b.onclick = () => say(b.dataset.w)); $('.redo', box).onclick = () => route();
      const a = $('.askbox'); if (a) a.hidden = true; $('.tools') && ($('.tools').innerHTML = '');
    };
    const ctx = { lesson: l, key, y2, finish };
    if (t.type === 'learn') {
      box.className = 'box play'; box.innerHTML = t.more ? `<div class="learn"><ul class="mw">${more(l).n.map(([fr, en]) => `<li><button type="button" class="mini" data-w="${esc(fr)}">${ICON.play}</button><b>${esc(fr)}</b><i>${esc(en)}</i></li>`).join('')}</ul><div class="row center"><button class="btn primary ok" type="button">Next</button></div></div>` : `<div class="learn">${l.learn.map(b => `<section>${b.h ? `<h3>${esc(b.h)}</h3>` : ''}${b.p ? `<p>${esc(b.p)}</p>` : ''}${b.rows ? `<table>${b.rows.map(r => `<tr>${r.map((c, i) => `<td class="${i ? '' : 'f'}">${i === 0 && clip(c) ? `<button type="button" class="mini" data-w="${esc(c)}">${ICON.play}</button>` : ''}${esc(c)}</td>`).join('')}</tr>`).join('')}</table>` : ''}${b.tip ? `<p class="tip">${esc(b.tip)}</p>` : ''}</section>`).join('')}<div class="row center"><button class="btn primary ok" type="button">Next</button></div></div>`;
      $$('.mini', box).forEach(b => b.onclick = () => say(b.dataset.w)); $('.ok', box).onclick = () => { if (!board) store.record(l.id, key, { pct: 100 }); go(nextHref); }; live = null;
    } else live = F.run(box, t, ctx);
    box.classList.add('box');

    const tg = $('.toggle'); if (tg) tg.onclick = () => { const m = $('.activity'); m.classList.toggle('help-off'); tg.textContent = m.classList.contains('help-off') ? 'Show help' : 'Hide help'; };
    /* Asking for help: wait first, then a clue, then a short look at the help sheet */
    const ask = $('.ask'); let n = 0, iv = 0;
    if (ask) ask.onclick = () => {
      if (iv) return; const wait = store.get('wait:' + l.group, y2 ? 8 : 15); let left = wait; const ab = $('.askbox'), lab = $('span', ask); ab.hidden = false; ab.innerHTML = `<p>${y2 ? 'Think first. Help is coming.' : 'Look at the question again while you wait. What do you already know?'}</p>`; ask.classList.add('waiting');
      const tick = () => { lab.textContent = `Help in ${left}`; if (left-- <= 0) { clearInterval(iv); iv = 0; ask.classList.remove('waiting'); lab.textContent = 'More help'; n++; helps++; let h = n % 2 ? live && live.hint && live.hint() : '';
        if (h) { ab.innerHTML = `<p><b>Clue.</b> ${esc(h)}</p>`; return; }
        let sec = y2 ? 12 : 10; ab.innerHTML = `<div class="peek"><div class="peekhead">The help sheet closes in <b>${sec}</b></div><div class="help">${helpHTML(l, 'full')}</div></div>`; const pv = setInterval(() => { const b = $('.peekhead b', ab); if (!b) return clearInterval(pv); b.textContent = --sec; if (sec <= 0) { clearInterval(pv); ab.hidden = true; ab.innerHTML = ''; lab.textContent = 'Ask for help'; } }, 1000); } };
      tick(); iv = setInterval(tick, 1000); stopHelp = () => clearInterval(iv);
    };
    $$('.tbar [data-t]').forEach(b => b.onclick = () => { const o = b.dataset.t; if (o === 'ans') { const a = live && live.answer && live.answer(); $('.tans').innerHTML = a ? ans(a) : ''; } if (o === 'skip') { $('.tans').textContent = ''; live && live.skip && live.skip(); } if (o === 'task') go(nextHref); });
    scrollTo(0, 0);
  }
  let stopHelp = () => {};

  /* ---------- Teacher pages ---------- */
  const line = F.line;
  function itemRows(t) {
    const sb = x => x ? `<button type="button" class="mini" data-w="${esc([].concat(x).join('|'))}">${ICON.play}</button> ${esc([].concat(x).join(' '))}` : '';
    const ty = t.type, st = F.STEP[ty]; if (t.auto) return '<p class="muted">Picked at random from the last three lessons each time.</p>';
    if (ty === 'learn' || ty === 'cards' || ['match', 'pairs', 'find', 'anagram', 'hangman', 'wheel'].includes(ty)) return '<p class="muted">Uses the lesson’s word list, above.</p>';
    if (ty === 'slot') return `<table>${t.verbs.map(v => `<tr><td><b>${esc(F.verbLabel(v))}</b></td><td>${['je', 'tu', 'il', 'nous', 'vous', 'ils'].map((p, i) => esc(p === 'je' && /^[aeiouéèh]/i.test(F.conj(v, i)) ? 'j’' + F.conj(v, i) : p + ' ' + F.conj(v, i))).join(', ')}</td></tr>`).join('')}</table>`;
    if (['bingo', 'simon'].includes(ty)) return '<p class="muted">Uses the lesson’s word list, above.</p>';
    if (['maze', 'plane', 'mole', 'fish', 'vite', 'morpion', 'reveal', 'boxes', 'race'].includes(ty)) return '<p class="muted">Uses the word list and the quick questions, above.</p>';
    if (ty === 'sort') return `<table>${t.boxes.map((b, i) => `<tr><td><b>${ans(b)}</b></td><td>${t.items.filter(x => x[1] === i).map(x => esc(x[0])).join(', ')}</td></tr>`).join('')}</table>`;
    if (ty === 'table') return `<p>${t.rows.map(r => `${esc(r[0])} <b>${esc(r[1])}</b>`).join(' · ')}</p>`;
    if (ty === 'tangled') return `<p>${t.parts.map(p => p.en ? `<b>${esc(p.fr)}</b>` : esc(p)).join('')}</p>${t.parts.some(p => p.alt) ? `<p class="muted">Also accepted: ${t.parts.filter(p => p.alt).map(p => esc(p.alt.join(', '))).join('; ')}</p>` : ''}`;
    if (ty === 'write') return `<p>${esc(t.task)}</p><p class="muted">Model answer</p><p>${esc(t.model)}</p>`;
    const pas = t.text ? `<div class="script"><p class="muted">${t.listen ? 'Listening script (hidden from the pupil until the end)' : 'Reading text'}</p>${t.text.map(line).map(x => `<p>${x.who ? `<b>${esc(x.who)}:</b> ` : ''}${esc(x.fr)}${x.en ? ` <i>${esc(x.en)}</i>` : ''}</p>`).join('')}</div>` : '';
    return pas + `<table><tr><th>Pupil sees</th><th>${t.items.some(i => st.script && st.script(i, t)) ? 'Script' : ''}</th><th>Answer</th></tr>${t.items.map(i => { const sees = i.shown || (ty === 'gap' ? i.fr.replace(/\{.+?\}/, '____') + (i.cue ? ' (' + i.cue + ')' : '') : ty === 'flow' ? i.fr.replace(/\s*[.!?]+$/, '').replace(/\s+/g, '') : i.q || i.ask || i.en || ''); const a = st.answer(i, t); return `<tr><td>${i.pic ? pic(i.pic, 'xs') : ''}${esc(sees)}</td><td>${st.script ? sb(st.script(i, t)) : ''}</td><td><b>${ans(a)}</b>${i.alt ? `<br><span class="muted">Also: ${esc(i.alt.join(' / '))}</span>` : ''}</td></tr>`; }).join('')}</table>`;
  }
  function teacherPage(l) {
    if (!teacher) { lesson(l); return askWord(); } const r = store.results(l.id), S = stages(l), N = l.notes || {};
    app.innerHTML = top(`${GROUPS[l.group].name} · Lesson ${l.n} · Teacher`, `#/${l.group}/${l.n}`) + `<main class="wrap tpage"><p class="eyebrow">Teacher mode</p><h1>${keep(l.title)}${/[?!]$/.test(l.title) ? '' : '.'}</h1>
      <nav class="jump"><a data-j="t-run">Running order</a><a data-j="t-notes">Notes</a><a data-j="t-print">Print</a><a data-j="t-board">Board</a><a data-j="t-ans">Answers and scripts</a><a data-j="t-res">Results</a><a data-j="t-set">Settings</a></nav>
      <section id="t-run" class="panel"><h2>Running order</h2><p class="muted">${S.filter(s => s.id !== 'extra').reduce((a, s) => a + s.mins, 0)} minutes, plus a 10-minute extension if you have the full hour.</p><table>${S.map(s => `<tr><td>${s.mins} min</td><td><b>${esc(s.name)}</b></td><td>${s.tasks.map(t => keep(t.title)).join(', ')}</td><td class="muted">${{ full: 'Help sheet open', words: 'Word list only', gym: 'First letters, then none', none: 'No help sheet' }[s.level]}</td></tr>`).join('')}</table>${l.short ? `<p><b>Short of time?</b> ${esc(l.short)}</p>` : ''}</section>
      <section id="t-notes" class="panel"><h2>Notes</h2>${N.aim ? `<h3>By the end</h3><ul>${N.aim.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${N.watch ? `<h3>Likely mistakes</h3><ul>${N.watch.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${N.talk ? `<h3>Speaking prompts</h3><ul>${N.talk.map(x => `<li><b>${esc(x[0])}</b> ${esc(x[1] || '')}</li>`).join('')}</ul>` : ''}${N.src ? `<h3>Where it comes from</h3><p class="muted">${esc(N.src)}</p>` : ''}</section>
      <section id="t-print" class="panel"><h2>Print</h2><div class="row"><button class="btn" data-p="help">${ICON.print}Help sheet</button><button class="btn" data-p="sheet">${ICON.print}Worksheet</button><button class="btn" data-p="answers">${ICON.print}Worksheet answers</button><button class="btn" data-p="search">${ICON.print}Wordsearch</button><button class="btn" data-p="cards">${ICON.print}Cards to cut out</button></div><p class="muted">The cards work for pairs, snap and round-the-room games. French is on one sheet and English on the next.</p></section>
      <section id="t-board" class="panel"><h2>Teach a class</h2><p>Opens the words, grammar and quick questions as large slides for the board, with the answers hidden until you tap. Nothing you do there changes a pupil’s results.</p><div class="row"><a class="btn primary" href="#/${l.group}/${l.n}/board">Open the board view</a></div></section>
      <section id="t-ans" class="panel"><h2>Answers and scripts</h2><details open><summary>Word list</summary><table>${l.words.map(w => `<tr><td>${w[2] ? pic(w[2], 'xs') : ''}</td><td><button type="button" class="mini" data-w="${esc(w[0])}">${ICON.play}</button> <b>${esc(w[0])}</b></td><td>${esc(w[1])}</td></tr>`).join('')}</table></details>${l.quiz ? `<details><summary>Quick questions</summary><table>${l.quiz.map(q => `<tr><td>${esc(q[0])}</td><td><b>${esc(q[1])}</b></td><td class="muted">${q.slice(2).map(esc).join(', ')}</td></tr>`).join('')}</table></details>` : ''}${S.map(s => s.tasks.map((t, k) => `<details><summary>${esc(s.name)}: ${keep(t.title)}${t.skill ? ` <span class="muted">${esc(t.skill)}</span>` : ''}</summary>${itemRows(t)}<p><a href="#/${l.group}/${l.n}/${s.id}/${k}">Open this activity</a></p></details>`).join('')).join('')}</section>
      <section id="t-res" class="panel"><h2>Results on this device</h2>${Object.keys(r).length ? `<table><tr><th>Activity</th><th>Last</th><th>Best</th><th>Goes</th><th>Help used</th><th>To revisit</th></tr>${flat(l).filter(x => r[x.key]).map(x => { const v = r[x.key]; return `<tr><td>${esc(x.s.name)}: ${keep(x.t.title)}</td><td>${v.last}%</td><td>${v.best}%</td><td>${v.tries}</td><td>${v.help || 0}</td><td>${[...new Set(v.wrong || [])].map(ans).join(', ')}${v.text ? `<div class="script">${esc(v.text)}</div>` : ''}</td></tr>`; }).join('')}</table><button class="btn" data-clear>Clear this lesson’s results</button>` : '<p class="muted">Nothing yet. Results are saved on the iPad the pupil used, so open teacher mode there.</p>'}</section>
      <section id="t-set" class="panel"><h2>Settings on this device</h2><label>Help sheet <select data-set="level">${[['auto', 'Fades through the lesson'], ['full', 'Open the whole time'], ['words', 'Word list only'], ['first', 'First letters only'], ['none', 'Off']].map(([v, n]) => `<option value="${v}" ${store.get('level', 'auto') === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>Wait before help <select data-set="wait:${l.group}">${[0, 5, 8, 15, 20, 30, 45].map(v => `<option ${+store.get('wait:' + l.group, young(l.group) ? 8 : 15) === v ? 'selected' : ''} value="${v}">${v} seconds</option>`).join('')}</select></label><label><input type="checkbox" data-set="strict" ${store.get('strict', false) ? 'checked' : ''}> Strict accents: a missing accent is marked wrong</label><label><input type="checkbox" data-set="mute" ${store.get('mute', false) ? 'checked' : ''}> Turn off the right and wrong sounds</label><p><button class="btn" data-clearall>Start ${esc(GROUPS[l.group].name)} again from the beginning</button></p></section></main>`;
    $$('[data-j]').forEach(a => a.onclick = () => $('#' + a.dataset.j).scrollIntoView({ behavior: 'smooth' }));
    $$('.mini').forEach(b => b.onclick = () => say(b.dataset.w.split('|')));
    $$('[data-p]').forEach(b => b.onclick = () => printOut(l, b.dataset.p));
    $$('[data-set]').forEach(i => i.onchange = () => store.set(i.dataset.set, i.type === 'checkbox' ? i.checked : /^wait/.test(i.dataset.set) ? +i.value : i.value));
    $('[data-clearall]').onclick = () => { const m = modal(`<h3>Clear every ${esc(GROUPS[l.group].name)} result on this device?</h3><p class="muted">The mist comes back and the scooter returns to the start.</p><div class="row"><button class="btn primary" data-yes>Clear</button><button class="btn" data-close>Keep</button></div>`); $('[data-yes]', m).onclick = () => { list(l.group).forEach(x => store.clear(x.id)); m.remove(); route(); }; };
    const c = $('[data-clear]'); if (c) c.onclick = () => { const m = modal('<h3>Clear the results for this lesson?</h3><div class="row"><button class="btn primary" data-yes>Clear</button><button class="btn" data-close>Keep</button></div>'); $('[data-yes]', m).onclick = () => { store.clear(l.id); m.remove(); route(); }; };
  }

  /* ---------- Printing: everything is made from the same lesson data ---------- */
  const fixedMix = (a, seed) => { a = a.slice(); let x = seed * 9301 + 49297; for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function sheetParts(l) {
    const y2 = young(l.group), T = flat(l).map(x => x.t), P = []; const W = l.words.slice(0, y2 ? 8 : 10), mixW = fixedMix(W, l.n + 3);
    if (y2) {
      P.push({ h: 'Draw a line from each picture to its word.', html: `<div class="pm">${W.map((w, i) => `<div><span>${w[2] ? pic(w[2], 's') : esc(w[1])}</span><i>•</i><i>•</i><b>${esc(mixW[i][0])}</b></div>`).join('')}</div>`, a: W.map(w => `${w[1]}: ${w[0]}`) });
      P.push({ h: 'Copy the words.', html: `<div class="pc">${W.slice(0, 6).map(w => `<div>${w[2] ? pic(w[2], 's') : ''}<b class="trace">${esc(w[0])}</b><u></u></div>`).join('')}</div>`, a: ['Check the spelling and the accents.'] });
      const v = T.find(t => t.type === 'vowels'); if (v) P.push({ h: 'Listen to your teacher. Write the missing vowels.', html: `<ol class="big">${v.items.slice(0, 6).map(i => `<li>${esc(i.fr.replace(/[aeiouyàâéèêëîïôöùûüœ]/gi, '_ '))}</li>`).join('')}</ol>`, a: v.items.slice(0, 6).map(i => i.fr) });
      const sp = T.find(t => t.type === 'speak'); if (sp) { const Q = [...new Map(sp.items.map(x => [x.ask || x.q, x.fr])).entries()].slice(0, 5); P.push({ h: 'Draw a picture for today’s lesson. Then answer these questions out loud.', html: `<div class="draw"></div><ul>${Q.map(q => `<li>${esc(q[0])}</li>`).join('')}</ul>`, a: Q.map(q => `${q[0]} ${q[1]}`) }); }
      return P;
    }
    P.push({ h: 'Match the French to the English.', html: `<table class="mt2">${W.map((w, i) => `<tr><td>${i + 1}. ${esc(w[0])}</td><td>____</td><td>${String.fromCharCode(97 + i)}. ${esc(mixW[i][1])}</td></tr>`).join('')}</table>`, a: W.map((w, i) => `${i + 1}${String.fromCharCode(97 + mixW.indexOf(w))}`) });
    const g = T.filter(t => t.type === 'gap').flatMap(t => t.items).slice(0, 10); if (g.length) P.push({ h: 'Complete the sentences.', html: `<ol>${g.map(i => `<li>${esc(i.fr.replace(/\{.+?\}/, '______________'))}${i.cue ? ` (${esc(i.cue)})` : ''}</li>`).join('')}</ol>`, a: g.map(i => F.gapOf(i.fr).gap) });
    const f = T.find(t => t.type === 'flow'); if (f) P.push({ h: 'Break the flow: draw a line between the words.', html: `<ol>${f.items.slice(0, 6).map(i => `<li class="wide">${esc(i.fr.replace(/\s*[.!?]+$/, '').replace(/\s+/g, ''))}</li>`).join('')}</ol>`, a: f.items.slice(0, 6).map(i => i.fr) });
    const x = T.find(t => t.type === 'fix' || t.corr); if (x) P.push({ h: 'Each sentence has one mistake. Write it out correctly.', html: `<ol>${x.items.slice(0, 6).map(i => `<li>${esc(i.shown || i.q)}<br><u></u></li>`).join('')}</ol>`, a: x.items.slice(0, 6).map(i => i.heard || i.fr) });
    const tg = T.find(t => t.type === 'tangled'); if (tg) P.push({ h: 'Tangled translation: write the English parts in French.', html: `<p class="tgp">${tg.parts.map(p => p.en ? `<b>[${esc(p.en)}]</b> ______________` : esc(p)).join('')}</p>`, a: tg.parts.filter(p => p.en).map(p => `${p.en}: ${p.fr}`) });
    const ty = T.filter(t => t.type === 'type' && !t.corr).flatMap(t => t.items).slice(0, 8); if (ty.length) P.push({ h: 'Translate into French.', html: `<ol>${ty.map(i => `<li>${esc(i.q)}<br><u></u></li>`).join('')}</ol>`, a: ty.map(i => i.fr + (i.alt ? ` (or: ${i.alt.join(' / ')})` : '')) });
    return P;
  }
  /* A wordsearch that comes out the same every time, so the answers always match */
  function wordsearch(l) {
    const N = 14, clean = f => F.noAccent(f.replace(/^(un |une |des |le |la |les |l’|du |de la )/i, '').split(/[,?!…(]/)[0]).replace(/œ/g, 'oe').toUpperCase().replace(/[^A-Z]/g, '');
    let x = l.n * 7919 + l.id.length * 31 + l.id.charCodeAt(1) * 977 + (l.id.charCodeAt(2) || 0); const rnd = n => { x = (x * 9301 + 49297) % 233280; return Math.floor(x / 233280 * n); };
    const W = []; for (const w of l.words) { const c = clean(w[0]); if (c.length > 2 && c.length <= N && !W.some(v => v[2].includes(c) || c.includes(v[2]))) W.push([w[0], w[1], c]); if (W.length === 12) break; }
    const g = Array.from({ length: N }, () => Array(N).fill('')), hit = new Set(), ok = [];
    for (const w of W.sort((a, b) => b[2].length - a[2].length)) for (let k = 0; k < 400; k++) { const [dx, dy] = [[1, 0], [0, 1], [1, 1]][rnd(3)], n = w[2].length, X = rnd(N - dx * (n - 1)), Y = rnd(N - dy * (n - 1)), C = [...w[2]].map((c, i) => [X + dx * i, Y + dy * i, c]); if (C.every(([a, b, c]) => !g[b][a] || g[b][a] === c)) { C.forEach(([a, b, c]) => { g[b][a] = c; hit.add(a + ',' + b); }); ok.push(w); break; } }
    return { grid: g.map(r => r.map(c => c || 'AEIOURSTLNMDPCV'[rnd(15)])), words: ok, hit };
  }
  function printOut(l, kind) {
    const p = $('#print'), head = `<header><b>${keep(l.title)}</b><span>${esc(GROUPS[l.group].name)} French, lesson ${l.n}</span></header>`;
    if (kind === 'help') p.innerHTML = head + `<div class="help print-help ${young(l.group) ? 'y2' : 'y6'}">${helpHTML(l, 'full')}</div>`;
    else if (kind === 'search') { const w = wordsearch(l); p.innerHTML = head + `<p class="nm">Find the French words. They run across, down and diagonally.</p><table class="ws">${w.grid.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table><ol class="wsl">${w.words.map(x => `<li>${esc(x[1])}: ______________________</li>`).join('')}</ol><div class="brk"></div><h2>Answers</h2><table class="ws">${w.grid.map((r, y) => `<tr>${r.map((c, x) => `<td class="${w.hit.has(x + ',' + y) ? 'on' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table><p>${w.words.map(x => `${esc(x[1])}: <b>${esc(x[0])}</b>`).join('  ·  ')}</p>`; }
    else if (kind === 'cards') { const W = l.words.slice(0, 15), face = f => `<div class="cc">${W.map(f).join('')}</div>`; p.innerHTML = face(w => `<div><b>${esc(w[0])}</b></div>`) + '<div class="brk"></div>' + face(w => `<div>${w[2] ? pic(w[2], 's') : ''}<span>${esc(w[1])}</span></div>`); }
    else { const P = sheetParts(l); p.innerHTML = head + (kind === 'sheet' ? '<p class="nm">Name: ______________________________  Date: __________________</p>' + P.map((x, i) => `<section><h2>${i + 1}. ${esc(x.h)}</h2>${x.html}</section>`).join('') : '<h2>Answers</h2>' + P.map((x, i) => `<section><h3>${i + 1}. ${esc(x.h)}</h3><p>${x.a.map(esc).join('  ·  ')}</p></section>`).join('')); }
    p.className = 'print-' + (young(l.group) ? 'y2' : 'y6'); const im = $$('img', p); Promise.all(im.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))).then(() => setTimeout(() => window.print(), 80));
  }
  /* ---------- Board view: the lesson as large slides for teaching from the front ---------- */
  let slideKey = null;
  function boardPage(l, at) {
    if (!teacher) { lesson(l); return askWord(); } board = true; const prev = list(l.group).filter(x => x.n < l.n).slice(-3);
    const Q = (q, tag) => { const o = fixedMix(q.slice(1), String(q[0]).length + l.n); return { tag, html: `<div class="bq1">${esc(q[0])}</div><div class="bopts">${o.map((a, i) => `<div class="${a === q[1] ? 'yes' : ''}"><i>${'ABCD'[i]}</i>${esc(a)}</div>`).join('')}</div>` }; };
    const TY = flat(l).filter(x => x.t.type === 'type' && !/negative|version/.test(x.t.title)).flatMap(x => x.t.items).slice(0, 8);
    const SL = [...prev.flatMap(p => (p.quiz || []).slice(0, 2)).map(q => Q(q, 'Do you remember?')), ...l.words.map(w => ({ tag: 'New words', say: w[0], html: `${w[2] ? pic(w[2], 'l') : ''}<div class="bfr">${esc(w[0])}</div><div class="ben hid">${esc(w[1])}</div>` })),
      ...(more(l).n.length ? [{ tag: 'More words', html: `<div class="bmw">${more(l).n.slice(0, 24).map(x => `<div><b>${esc(x[0])}</b><i class="hid">${esc(x[1])}</i></div>`).join('')}</div>` }] : []), ...(l.learn || []).map(b => ({ tag: 'Grammar', html: `<h2>${esc(b.h || '')}</h2>${b.rows ? `<table>${b.rows.map(r => `<tr><td class="f">${esc(r[0])}</td><td class="hid">${esc(r[1] || '')}</td></tr>`).join('')}</table>` : ''}${b.tip ? `<p class="tip hid">${esc(b.tip)}</p>` : ''}` })),
      ...(l.quiz || []).map(q => Q(q, 'Whiteboards')), ...TY.map(i => ({ tag: 'Say it, then write it', html: `<div class="bq1">${esc(i.q)}</div><div class="bfr hid">${esc(i.fr)}</div>` })),
      ...((l.notes || {}).talk || []).map(x => ({ tag: 'Ask your partner', html: `<div class="bfr">${esc(x[0])}</div><div class="ben hid">${esc(x[1] || '')}</div>` })),
      { tag: 'Play together', html: `<h2>Play on the board</h2><div class="bplay">${flat(l).filter(x => !['cards', 'learn'].includes(x.t.type)).map(x => `<a class="btn" href="#/${l.group}/${l.n}/${x.s.id}/${x.k}">${keep(x.t.title)}</a>`).join('')}</div>` }];
    let i = Math.max(0, Math.min(SL.length - 1, at || 0)), shown = false; const S = () => SL[i];
    app.innerHTML = `<main class="bview"><header><a class="icon" href="#/${l.group}/${l.n}/teacher" aria-label="Close the board">${ICON.back}</a><b></b><span class="grow"></span><label>Go to <select>${[...new Set(SL.map(x => x.tag))].map(t => `<option value="${SL.findIndex(x => x.tag === t)}">${esc(t)}</option>`).join('')}</select></label><button type="button" class="btn small full">Full screen</button></header><div class="bslide"></div><footer><button type="button" class="btn bp">Back</button><button type="button" class="btn bs">${ICON.play}Listen</button><button type="button" class="btn primary br">Show answer</button><button type="button" class="btn bn">Next</button><span class="muted"></span></footer></main>`;
    const draw = () => { const s = S(), b = $('.bslide'); F.hush(); shown = false; b.className = 'bslide'; b.innerHTML = s.html.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); $('.br').style.visibility = ''; $('.bview header b').textContent = s.tag; $('.bview select').value = String(SL.findIndex(x => x.tag === s.tag)); $('.bview footer span').textContent = `${i + 1} of ${SL.length}`; $('.bs').hidden = !s.say; $('.br').hidden = !/hid|class="yes"/.test(s.html); if (s.say) say(s.say); history.replaceState(null, '', `#/${l.group}/${l.n}/board/${i}`); };
    const show = () => { shown = true; $('.bslide').classList.add('shown'); $('.br').style.visibility = 'hidden'; }, next = () => { if (!shown && !$('.br').hidden) return show(); if (i < SL.length - 1) { i++; draw(); } }, back = () => { if (i) { i--; draw(); } };
    $('.br').onclick = show; $('.bn').onclick = () => { if (i < SL.length - 1) { i++; draw(); } }; $('.bp').onclick = back; $('.bs').onclick = () => say(S().say); $('.bview select').onchange = e => { i = +e.target.value; draw(); };
    $('.full').onclick = () => { const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (document.fullscreenElement) document.exitFullscreen(); else if (f) f.call(d); };
    slideKey = e => { if (!$('.bview')) return; if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key) && !/SELECT|BUTTON|A/.test(document.activeElement.tagName)) { e.preventDefault(); next(); } if (['ArrowLeft', 'PageUp'].includes(e.key)) back(); }; draw();
  }
  addEventListener('keydown', e => slideKey && slideKey(e));

  window.FLAPP = { wordsearch, GROUPS, list, progress, stages, flat, sheetParts, printOut, helpHTML, live: () => live };

  function route() {
    if (live && live.destroy) live.destroy(); live = null; stopHelp(); F.hush(); document.body.classList.toggle('teacher', teacher);
    const [, g, n, s, k] = location.hash.split('/'); document.body.dataset.group = g || '';
    document.body.classList.remove('onboard'); if (!g || !GROUPS[g] || !list(g).length) { board = false; return home(); } if (!n) { board = false; return group(g); } const l = L(g + '-' + n); if (!l) return group(g);
    if (!s) board = false; document.title = `${l.title} · French Lessons`; if (!s) { lesson(l); return scrollTo(0, 0); } if (s === 'teacher') { board = false; document.body.classList.remove('onboard'); teacherPage(l); return scrollTo(0, 0); } if (s === 'board') { document.body.classList.remove('onboard'); return boardPage(l, +k || 0); } document.body.classList.toggle('onboard', board); activity(l, s, +k || 0);
  }
  addEventListener('hashchange', route); route();
})();
