/* French Lessons: extra games. They all draw on the same words, quick questions and verb forms, so the language keeps coming back. */
(() => {
  'use strict';
  const F = window.FL, { esc, shuffle, $, $$, say, pic, ans, clip, fx } = F;
  const art = (n, c = '') => `<img class="${c}" src="img/game/${n}.webp" alt="" draggable="false">`;
  /* ---------- Verbs ---------- */
  const A = {
    etre: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], boire: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
    pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    mettre: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], voir: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], lire: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
    dire: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], écrire: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], venir: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    partir: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], sortir: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], dormir: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'],
    recevoir: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], savoir: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], apprendre: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'],
    comprendre: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], offrir: ['offre', 'offres', 'offre', 'offrons', 'offrez', 'offrent'], ouvrir: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], courir: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'],
    acheter: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], appeler: ['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'],
    lever: ['lève', 'lèves', 'lève', 'levons', 'levez', 'lèvent'], préférer: ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent']
  }, INF = { etre: 'être' }, PART = { faire: 'fait', prendre: 'pris', boire: 'bu', voir: 'vu', lire: 'lu', avoir: 'eu', etre: 'été', mettre: 'mis', écrire: 'écrit', dire: 'dit', recevoir: 'reçu', savoir: 'su', apprendre: 'appris', comprendre: 'compris', ouvrir: 'ouvert', offrir: 'offert', venir: 'venu', courir: 'couru', pouvoir: 'pu', vouloir: 'voulu', devoir: 'dû' };
  const PRO = [['je', 'I'], ['tu', 'you'], ['il', 'he'], ['elle', 'she'], ['on', 'we'], ['nous', 'we'], ['vous', 'you (plural)'], ['ils', 'they'], ['elles', 'they (girls)']], PI = [0, 1, 2, 2, 2, 3, 4, 5, 5];
  const vowel = v => /^[aeiouhéèêà]/i.test(v);   // every h verb here has a silent h
  const part = v => PART[v] || (/er$/.test(v) ? v.slice(0, -2) + 'é' : /ir$/.test(v) ? v.slice(0, -1) : v.slice(0, -2) + 'u');
  /* conj('parler', 3) → 'parlons'. Also: 'se laver' (reflexive) and 'pc:manger' (passé composé with avoir). */
  const conj = (inf, p) => {
    if (/^pc:/.test(inf)) return A.avoir[p] + ' ' + part(inf.slice(3));
    const rf = inf.match(/^(se |s’)(.+)$/); if (rf) { const f = conj(rf[2], p), pr = ['me', 'te', 'se', 'nous', 'vous', 'se'][p]; return p !== 3 && p !== 4 && vowel(f) ? pr[0] + '’' + f : pr + ' ' + f; }
    if (A[inf]) return A[inf][p]; const st = inf.slice(0, -2);
    if (/ir$/.test(inf)) return st + ['is', 'is', 'it', 'issons', 'issez', 'issent'][p];
    if (/re$/.test(inf)) return st + ['s', 's', '', 'ons', 'ez', 'ent'][p];
    if (p === 3 && /g$/.test(st)) return st + 'eons'; if (p === 3 && /c$/.test(st)) return st.slice(0, -1) + 'çons'; return st + ['e', 'es', 'e', 'ons', 'ez', 'ent'][p];
  };
  const label = v => INF[v] || (/^pc:/.test(v) ? v.slice(3) + ' (past)' : v);
  const withPro = (i, form) => (PRO[i][0] === 'je' && vowel(form) ? 'j’' + form : PRO[i][0] + ' ' + form);
  F.conj = conj; F.withPro = withPro; F.verbLabel = label;

  const bankOf = (t, ctx, n) => shuffle(F.quizBank(t, t.choices || 4)).slice(0, n);
  const ask = (c, cls = '') => `<div class="gq ${cls}">${c.pic ? pic(c.pic, 'm') : ''}${c.q ? `<div class="qtext">${esc(c.q)}</div>` : ''}</div><div class="ga o${c.answers.length}">${c.answers.map((a, j) => `<button type="button" class="a${j}" data-j="${j}">${ans(a)}</button>`).join('')}</div>`;
  /* Shows a question in `host`, calls back with true or false once it has been marked */
  function pose(host, c, cb, onMark) {
    host.innerHTML = ask(c); $$('.ga button', host).forEach(b => b.onclick = () => { const j = +b.dataset.j, ok = j === c.correct; $$('.ga button', host).forEach((x, k) => { x.disabled = true; x.classList.toggle('right', k === c.correct); x.classList.toggle('wrong', !ok && k === j); }); F.mark(ok); onMark && onMark(); if (c.fr && clip(c.fr)) say(c.fr); F.goOn(ok, $('.ga', host), () => cb(ok), { after: $('.ga', host) }); });
  }
  const G = {
    /* Vrai ou faux: as many as you can in 60 seconds */
    vite(box, t, ctx) {
      const W = (t.items || []).filter(w => w[1]), Q = (t.quiz || []).filter(q => /___/.test(q[0])); let n = 0, right = 0, alive = true, cur = null, held = false, left = t.secs || 60; const wrong = [];
      box.innerHTML = `<div class="viteg"><div class="row center"><span class="timer">${left}</span><span class="sc">0</span></div><div class="vq"></div><div class="vb"><button type="button" class="vrai">Vrai</button><button type="button" class="faux">Faux</button></div></div>`;
      const make = () => { const yes = Math.random() < .5; if (Q.length && Math.random() < .55) { const q = Q[Math.floor(Math.random() * Q.length)], a = yes ? q[1] : shuffle(q.slice(2))[0]; return { h: `<b>${esc(q[0].replace('___', a))}</b>`, yes: a === q[1], fix: q[0].replace('___', q[1]) }; } const w = W[Math.floor(Math.random() * W.length)], o = shuffle(W.filter(x => x[1] !== w[1] && x[0] !== w[0]))[0], e = yes ? w : o; return { h: `<b>${esc(w[0])}</b>${t.pics && e[2] ? pic(e[2], 'm') : `<i>${esc(e[1])}</i>`}`, yes, fix: w[0] + ' = ' + w[1], fr: w[0] }; };
      const next = () => { cur = make(); const v = $('.vq', box); v.className = 'vq'; v.innerHTML = cur.h; };
      const pick = a => { if (!alive || !cur) return; n++; const ok = a === cur.yes; F.mark(ok); held = !ok; const c = cur; cur = null; if (ok) right++; else wrong.push(c.fix); $('.sc', box).textContent = right; if (ok) { $('.sc', box).classList.remove('hit'); void $('.sc', box).offsetWidth; $('.sc', box).classList.add('hit'); return next(); } const v = $('.vq', box); v.classList.add('nope'); if (!ok) v.insertAdjacentHTML('beforeend', `<em>${esc(c.fix)}</em>`); F.goOn(false, $('.viteg', box), () => { held = false; if (alive) next(); }); };
      $('.vrai', box).onpointerdown = e => { e.preventDefault(); pick(true); }; $('.faux', box).onpointerdown = e => { e.preventDefault(); pick(false); }; $('.vrai', box).onclick = e => e.detail || pick(true); $('.faux', box).onclick = e => e.detail || pick(false);
      const iv = setInterval(() => { if (held) return; left--; $('.timer', box).textContent = left; if (left <= 0) { clearInterval(iv); alive = false; const k = 'best:' + ctx.lesson.id + ctx.key, old = F.store.get(k, 0); F.store.set(k, Math.max(old, right)); ctx.finish({ pct: n ? Math.round(100 * right / n) : 0, right, total: n, wrong, unit: 'right in the time', note: `Most in one go: ${Math.max(old, right)}` }); } }, 1000);
      next(); return { answer: () => cur ? (cur.yes ? 'Vrai' : 'Faux') : '', hint: () => '', destroy() { alive = false; clearInterval(iv); } };
    },
    /* Noughts and crosses against Gaston the pigeon */
    morpion(box, t, ctx) {
      const B = Array(9).fill(''), bank = bankOf(t, ctx, 30), LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; let n = 0, right = 0, busy = false, alive = true, cur = null; const wrong = [];
      box.innerHTML = `<div class="morp"><div class="mgrid">${B.map((_, i) => `<button type="button" data-i="${i}" aria-label="Square ${i + 1}"></button>`).join('')}</div><div class="mq"><div class="msg">${art('pigeon', 'gaston')}<p>You are the camembert. Gaston is the baguettes. Choose a square, then answer to win it.</p></div></div></div>`;
      const draw = () => $$('.mgrid button', box).forEach((b, i) => { b.innerHTML = B[i] ? art(B[i] === 'o' ? 'camembert' : 'baguettes') : ''; b.disabled = !!B[i]; }), won = s => LN.find(l => l.every(i => B[i] === s));
      const end = () => { const w = won('o'), g = won('x'); if (!w && !g && B.includes('')) return false; (w || g || []).forEach(i => $$('.mgrid button', box)[i].classList.add('line')); fx(w ? 'win' : 'coo'); setTimeout(() => alive && ctx.finish({ pct: Math.round(100 * right / n), right, total: n, wrong, unit: 'questions right', note: w ? 'You won the game.' : g ? 'Gaston won this one.' : 'A draw.' }), 1500); return true; };
      const gaston = () => { const f = s => LN.map(l => l.filter(i => !B[i]).length === 1 && l.filter(i => B[i] === s).length === 2 ? l.find(i => !B[i]) : -1).find(i => i >= 0); const free = B.map((x, i) => x ? -1 : i).filter(i => i >= 0); let i = Math.random() < .55 ? f('x') ?? f('o') : undefined; if (i == null) i = shuffle(free)[0]; if (i == null) return; B[i] = 'x'; draw(); };
      $('.mgrid', box).onclick = e => { const b = e.target.closest('[data-i]'); if (!b || busy || b.disabled) return; busy = true; fx('pop'); b.classList.add('sel'); cur = bank[n % bank.length]; n++; pose($('.mq', box), cur, ok => { if (!alive) return; b.classList.remove('sel'); if (ok) { right++; B[b.dataset.i] = 'o'; } else wrong.push(cur.right); cur = null; draw(); if (end()) return; setTimeout(() => { if (!alive) return; gaston(); if (end()) return; $('.mq', box).innerHTML = `<div class="msg">${art('pigeon', 'gaston')}<p>Your turn. Choose a square.</p></div>`; busy = false; }, 500); }); };
      draw(); return { answer: () => cur ? cur.right : '', hint: () => '', destroy() { alive = false; } };
    },
    /* Loto: listen and stamp the square */
    bingo(box, t, ctx) {
      const W = shuffle(t.items.filter(w => clip(w[0]) || !window.AUDIO_READY)), C = W.slice(0, 9), calls = shuffle(C.map((_, i) => i)), LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]; const on = new Set(), wrong = []; let k = -1, right = 0, lines = 0, alive = true, miss = false;
      box.innerHTML = `<div class="row center">${F.sayBtn('Listen')}<span class="muted bn"></span></div><div class="bgrid">${C.map((w, i) => `<button type="button" data-i="${i}">${w[2] && t.pics !== false ? pic(w[2], 's') : ''}${t.pics && w[2] ? '' : `<span>${esc(w[1])}</span>`}</button>`).join('')}</div>`;
      const call = () => { k++; miss = false; if (k >= calls.length) return fin(); say(C[calls[k]][0]); }, fin = () => { fx('win'); setTimeout(() => alive && ctx.finish({ pct: Math.round(100 * right / on.size), right, total: on.size, wrong, note: `${lines} ${lines === 1 ? 'line' : 'lines'} on your card.` }), 900); };
      $$('.say', box).forEach(b => b.onclick = () => say(C[calls[k]][0], { slow: b.dataset.say === 'slow' }));
      $('.bgrid', box).onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.classList.contains('on') || k < 0 || k >= calls.length) return; const i = +b.dataset.i; if (i !== calls[k]) { if (!miss) { wrong.push(C[calls[k]][0]); miss = true; } fx('wrong'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); say(C[calls[k]][0], { slow: true }); return; } if (!miss) right++; on.add(i); fx('stamp'); b.classList.add('on'); b.insertAdjacentHTML('beforeend', art('sceau', 'st')); const L = LN.filter(l => l.every(x => on.has(x))).length; if (L > lines) { lines = L; fx('win'); $('.bn', box).textContent = `${lines} ${lines === 1 ? 'line' : 'lines'}`; } setTimeout(() => alive && call(), L ? 900 : 650); };
      setTimeout(() => alive && call(), 300); return { answer: () => C[calls[k]] ? C[calls[k]][0] + ' = ' + C[calls[k]][1] : '', hint: () => '', destroy() { alive = false; } };
    },
    /* Verb machine: pull the lever, write the form */
    slot(box, t, ctx) {
      const V = t.verbs || ['etre'], all = shuffle(V.flatMap(v => PRO.map((_, i) => [v, i]))), N = t.n || 9, seen = {}, set = []; for (const x of all) { const f = x[0] + PI[x[1]]; if (set.length < N && (seen[f] || 0) < Math.ceil(N / (6 * V.length)) ) { seen[f] = (seen[f] || 0) + 1; set.push(x); } }
      let i = -1, right = 0, alive = true, locked = true, cur = null; const wrong = [];
      box.innerHTML = `<div class="slot"><div class="reels"><div class="reel r1">?</div><div class="reel r2">?</div></div><form class="typeform" hidden><span class="pro"></span><input class="fr" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="verb form"><button class="btn primary">Check</button></form><div class="accents">${['é', 'è', 'ê', 'ç'].map(a => `<button type="button" data-acc="${a}" tabindex="-1">${a}</button>`).join('')}</div><div class="foot"></div><div class="row center"><button type="button" class="btn primary pull">Pull the lever</button><span class="muted ct"></span></div></div>`;
      const pull = () => { i++; if (i >= set.length) return ctx.finish({ pct: Math.round(100 * right / set.length), right, total: set.length, wrong }); const [v, p] = set[i], form = conj(v, PI[p]); cur = { form, p, v }; $('.pull', box).hidden = true; $('.foot', box).className = 'foot'; $('.foot', box).innerHTML = ''; $('form', box).hidden = true; fx('slot'); const r1 = $('.r1', box), r2 = $('.r2', box); r1.classList.add('spin'); r2.classList.add('spin'); const iv = setInterval(() => { r1.textContent = PRO[Math.floor(Math.random() * 9)][0]; r2.textContent = label(V[Math.floor(Math.random() * V.length)]); }, 70); setTimeout(() => { clearInterval(iv); if (!alive) return; r1.classList.remove('spin'); r2.classList.remove('spin'); r1.textContent = PRO[p][0]; r2.textContent = label(v); $('form', box).hidden = false; const inp = $('input', box); inp.value = ''; inp.disabled = false; inp.className = 'fr'; $('form .btn', box).disabled = false; $('.pro', box).textContent = PRO[p][0] === 'je' && vowel(form) ? 'j’' : PRO[p][0]; locked = false; inp.focus({ preventScroll: true }); }, 1100); $('.ct', box).textContent = `${i + 1} of ${set.length}`; };
      $('form', box).onsubmit = e => { e.preventDefault(); const inp = $('input', box); if (locked || !inp.value.trim()) return; locked = true; inp.disabled = true; $('form .btn', box).disabled = true; const r = F.check(inp.value, [cur.form, withPro(cur.p, cur.form)]); inp.classList.add(r.ok ? 'right' : 'wrong'); F.mark(r.ok); const full = withPro(cur.p, cur.form); if (r.ok) right++; else wrong.push(full); if (clip(full)) say(full); const f = $('.foot', box); f.className = 'foot show ' + (r.ok ? 'good' : 'bad'); f.innerHTML = `<div class="verdict"><strong>${r.ok ? 'Correct.' : 'Not quite.'}</strong><b>${esc(full)}</b></div>`; const p = $('.pull', box); p.hidden = r.ok; p.textContent = 'Next'; if (!r.ok) p.focus({ preventScroll: true }); else F.goOn(true, f, pull); };
      $('.pull', box).onclick = pull; return { answer: () => cur ? withPro(cur.p, cur.form) : '', hint: () => cur && !locked ? 'Starts with: ' + [...cur.form][0] : '', destroy() { alive = false; } };
    },
    /* Clear the mist from a hidden picture */
    reveal(box, t, ctx) {
      const n = ctx.y2 ? 9 : 12, cols = ctx.y2 ? 3 : 4, bank = bankOf(t, ctx, n), img = F.mapCrop ? F.mapCrop(ctx.lesson) : ''; let i = 0, right = 0, alive = true; const wrong = [], order = shuffle([...Array(n).keys()]);
      box.innerHTML = `<div class="revg"><div class="rpic" style="${img}"><div class="rmist" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: n }, (_, k) => `<i style="background-position:${(k % cols) * 100 / (cols - 1)}% ${Math.floor(k / cols) * 100 / (Math.ceil(n / cols) - 1)}%"></i>`).join('')}</div></div><div class="rq"></div></div>`;
      const next = () => { if (!alive) return; if (i >= bank.length) return setTimeout(() => alive && ctx.finish({ pct: Math.round(100 * right / bank.length), right, total: bank.length, wrong }), 900); pose($('.rq', box), bank[i], ok => { if (!alive) return; if (ok) { right++; fx('mist'); $$('.rmist i', box)[order[i]].classList.add('gone'); } else wrong.push(bank[i].right); i++; next(); }); };
      next(); return { answer: () => bank[i] ? bank[i].right : '', hint: () => '', destroy() { alive = false; } };
    },
    /* Mystery boxes: a mix of question, listening and speaking */
    boxes(box, t, ctx) {
      const N = 8, Q = bankOf(t, ctx, N), W = shuffle(t.items), kinds = shuffle(['q', 'say', 'hear', 'q', 'say', 'hear', 'q', 'hear']); let done = 0, right = 0, busy = false, alive = true, cur = ''; const wrong = [];
      box.innerHTML = `<div class="boxg"><div class="bxs">${Array.from({ length: N }, (_, i) => `<button type="button" data-i="${i}" aria-label="Box ${i + 1}">${art('boite')}</button>`).join('')}</div><div class="bq"><p class="prompt">Open a box.</p></div></div>`;
      const after = (b, ok, a) => { if (!alive) return; if (ok) { right++; fx('treasure'); b.innerHTML = art('tresor'); } else { wrong.push(a); b.innerHTML = art('coupable'); } b.disabled = true; done++; busy = false; cur = ''; if (done >= N) return setTimeout(() => alive && ctx.finish({ pct: Math.round(100 * right / N), right, total: N, wrong }), 900); $('.bq', box).innerHTML = '<p class="prompt">Open another box.</p>'; };
      $('.bxs', box).onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled || busy) return; busy = true; fx('pop'); b.classList.add('open'); const i = +b.dataset.i, k = kinds[i], h = $('.bq', box), w = W[i % W.length];
        if (k === 'say') { cur = w[0]; h.innerHTML = `<p class="muted">Say it in French.</p>${w[2] ? pic(w[2], 'l') : ''}<div class="prompt">${esc(w[1])}</div><div class="row center"><button type="button" class="btn model">Hear it</button><button type="button" class="btn primary yes">I said it</button><button type="button" class="btn no">I needed help</button></div>`; $('.model', h).onclick = () => say(w[0]); $('.yes', h).onclick = () => { say(w[0]); after(b, true, w[0]); }; $('.no', h).onclick = () => { h.innerHTML = `<div class="prompt">${esc(w[0])}</div><p class="muted">${esc(w[1])}</p>`; say(w[0]); F.goOn(false, h, () => after(b, false, w[0])); }; return; }
        if (k === 'hear') { const o = shuffle([w].concat(shuffle(t.items.filter(x => x[1] !== w[1] && x[2] !== w[2])).slice(0, 2))); cur = w[1]; h.innerHTML = `<p class="muted">Listen. What is it?</p>${F.sayBtn()}<div class="opts o3 ${t.pics ? 'pics-opts' : ''}">${o.map((x, j) => `<button type="button" class="opt" data-j="${j}">${t.pics && x[2] ? pic(x[2], 's') : esc(x[1])}</button>`).join('')}</div>`; $$('.say', h).forEach(x => x.onclick = () => say(w[0], { slow: x.dataset.say === 'slow' })); say(w[0]); $$('.opt', h).forEach(x => x.onclick = () => { const ok = o[x.dataset.j] === w; $$('.opt', h).forEach(y => { y.disabled = true; if (o[y.dataset.j] === w) y.classList.add('right'); }); if (!ok) x.classList.add('wrong'); F.mark(ok); say(w[0]); F.goOn(ok, $('.opts', h), () => after(b, ok, w[0]), { after: $('.opts', h) }); }); return; }
        cur = Q[i % Q.length].right; pose(h, Q[i % Q.length], ok => after(b, ok, Q[i % Q.length].right)); };
      return { answer: () => cur, hint: () => '', destroy() { alive = false; } };
    },
    /* Race the pigeon to the finish */
    race(box, t, ctx) {
      const N = 8, bank = bankOf(t, ctx, 24), speed = t.speed || (ctx.y2 ? 1.05 : 1.5); let i = 0, right = 0, me = 0, pig = 0, alive = true, held = false; const wrong = [];
      box.innerHTML = `<div class="raceg"><div class="track"><div class="lane"><span class="run me">${art('deuxchevaux')}</span></div><div class="lane"><span class="run pg">${art('voleur')}</span></div></div><div class="rq"></div></div>`;
      const draw = () => { $('.me', box).style.left = `calc(${Math.min(100, me)}% - ${Math.min(100, me) * 1.1}px)`; $('.pg', box).style.left = `calc(${Math.min(100, pig)}% - ${Math.min(100, pig) * 1.1}px)`; };
      const end = w => { alive = false; clearInterval(iv); fx(w ? 'win' : 'coo'); setTimeout(() => ctx.finish({ pct: i ? Math.round(100 * right / i) : 0, right, total: i, wrong, unit: 'questions right', note: w ? 'You beat Gaston to the line.' : 'Gaston got away with the baguette. Race him again.' }), 1300); };
      const iv = setInterval(() => { if (!alive || held) return; pig += speed * .25; draw(); if (pig >= 100) end(false); }, 250);
      const next = () => { if (!alive) return; const c = bank[i % bank.length]; held = false; pose($('.rq', box), c, ok => { if (!alive) return; i++; if (ok) { right++; me += 100 / N; } else wrong.push(c.right); draw(); if (me >= 99.5) return end(true); next(); }, () => { held = true; }); };
      draw(); next(); return { answer: () => alive ? bank[i % bank.length].right : '', hint: () => '', destroy() { alive = false; clearInterval(iv); } };
    },
    /* Follow the echo: a longer and longer list to tap in order */
    simon(box, t, ctx) {
      const drawn = t.items.filter(w => w[2]), W = shuffle(drawn.length > 3 ? drawn : t.items).slice(0, 6), seq = []; let at = 0, best = 0, lives = 2, busy = true, alive = true; const wrong = [], goal = t.goal || 5;
      box.innerHTML = `<div class="row center">${F.sayBtn('Listen again')}<span class="muted st"></span></div><div class="bgrid s6">${W.map((w, i) => `<button type="button" data-i="${i}">${w[2] ? pic(w[2], 's') : `<span>${esc(w[1])}</span>`}</button>`).join('')}</div>`;
      const play = async slow => { busy = true; $('.st', box).textContent = `${seq.length} to remember`; await say(seq.map(i => W[i][0]), { slow }); busy = false; }, add = () => { if (!alive) return; let n; do n = Math.floor(Math.random() * W.length); while (n === seq[seq.length - 1]); seq.push(n); at = 0; play(); };
      $$('.say', box).forEach(b => b.onclick = () => { at = 0; play(b.dataset.say === 'slow'); });
      $('.bgrid', box).onclick = e => { const b = e.target.closest('[data-i]'); if (!b || busy) return; const i = +b.dataset.i; if (i === seq[at]) { fx('pop'); b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 250); at++; if (at >= seq.length) { best = seq.length; busy = true; fx('right'); if (best >= goal) return fin(); setTimeout(add, 800); } } else { fx('wrong'); wrong.push(W[seq[at]][0]); lives--; at = 0; if (!lives) return fin(); setTimeout(() => alive && play(true), 700); } };
      const fin = () => { busy = true; setTimeout(() => alive && ctx.finish({ pct: Math.round(100 * best / goal), right: best, total: goal, wrong, unit: 'words remembered in a row' }), 700); };
      setTimeout(add, 300); return { answer: () => seq.slice(at).map(i => W[i][0]).join(', '), hint: () => '', destroy() { alive = false; } };
    }
  };
  F.EXTRA = G;
})();
