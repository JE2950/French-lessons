/* French Lessons: every activity type. FL.run(box, task, ctx) plays one activity.
   ctx: { lesson, y2, finish({pct, wrong, text}), onAnswer(right), teacher() }
   Returns { hint(), answer(), destroy() }. */
(() => {
  'use strict';
  const F = window.FL, { esc, shuffle, el, $, $$, say, check, pic, ans, sayBtn, beep, fx, tidy, loose, clip } = F;
  const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', 'œ', '’'];
  const words = s => String(s).trim().split(/\s+/);
  const bare = w => String(w).replace(/^[«"(]+|[.,!?;:»")…]+$/g, '');
  const first = s => words(s).map(w => { const m = [...w]; let n = 0; return m.map(c => /\p{L}/u.test(c) ? (n++ ? '_' : c) : (c === '’' || c === "'" ? (n = 0, c) : c)).join(''); }).join(' ');
  /* "Je {suis} grand." → { before, gap, after, full } */
  const gapOf = fr => { const m = String(fr).match(/^(.*?)\{(.+?)\}(.*)$/); return m ? { before: m[1], gap: m[2], after: m[3], full: m[1] + m[2] + m[3] } : { before: '', gap: fr, after: '', full: fr }; };
  /* The word that differs between what is heard and what is shown */
  const diffAt = (heard, shown) => { const h = words(heard), s = words(shown); for (let i = 0; i < s.length; i++) if (tidy(h[i] || '') !== tidy(s[i])) return i; return -1; };

  const accentBar = () => `<div class="accents" aria-label="Accents">${ACCENTS.map(a => `<button type="button" data-acc="${a}" tabindex="-1">${a}</button>`).join('')}</div>`;
  let lastInput = null;
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.fr, textarea.fr')) lastInput = e.target; });
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('[data-acc]'); if (!b) return; e.preventDefault();
    const i = lastInput && document.contains(lastInput) ? lastInput : $('input.fr:not(:disabled), textarea.fr'); if (!i) return;
    if (i.maxLength === 1) i.value = '';
    const s = i.selectionStart ?? i.value.length, n = i.selectionEnd ?? s; i.value = i.value.slice(0, s) + b.dataset.acc + i.value.slice(n); i.focus(); i.setSelectionRange(s + 1, s + 1); i.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const input = (o = {}) => `<input class="fr ${o.cls || ''}" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ${o.max ? `maxlength="${o.max}"` : ''} ${o.size ? `style="width:${o.size}ch"` : ''} aria-label="${esc(o.label || 'Your answer')}" placeholder="${esc(o.ph || '')}">`;

  /* ---------- Passages (reading, or listening with the words hidden) ---------- */
  const keep = s => esc(s).replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');   // French punctuation stays on the line of its word
  const line = l => Array.isArray(l) ? (l.length > 2 ? { who: l[0], fr: l[1], en: l[2] } : { fr: l[0], en: l[1] }) : { fr: l };
  function passage(t, listening) {
    const L = t.text.map(line);
    const body = `<div class="lines">${L.map(l => `<p>${l.who ? `<b>${esc(l.who)}</b>` : ''}<span>${keep(l.fr)}</span></p>`).join('')}</div>`;
    const box = el('div', 'passage' + (listening ? ' hidden-text' : ''), `${t.textTitle ? `<h4>${keep(t.textTitle)}</h4>` : ''}<div class="passage-tools">${sayBtn(listening ? 'Play' : 'Hear it')}</div>${listening ? '<p class="muted hide-note">Listen first. The words appear when you finish.</p>' : ''}${body}`);
    $$('.say', box).forEach(b => b.onclick = () => say(L.map(l => l.fr), { slow: b.dataset.say === 'slow' }));
    return box;
  }

  /* ---------- One item at a time, wrong ones come back once at the end ---------- */
  function stepper(box, t, ctx, type) {
    const queue = (t.keep ? t.items.slice() : shuffle(t.items)).map(item => ({ item, again: false }));
    const total = queue.length, wrong = []; let right = 0, cur = null, alive = true, view = null, locked = false;
    box.innerHTML = '';
    const pass = t.text ? passage(t, t.listen) : null; if (pass) box.append(pass);
    const head = el('div', 'bar', '<i></i>'), stage = el('div', 'qstage'), foot = el('div', 'foot');
    box.append(head, stage, foot);
    function next() {
      if (!alive) return; cur = queue.shift(); foot.className = 'foot'; foot.innerHTML = ''; locked = false;
      const left = queue.filter(q => !q.again).length + (cur && !cur.again ? 1 : 0); head.firstChild.style.width = Math.round(100 * (total - left) / total) + '%';
      if (!cur) { if (pass) pass.classList.remove('hidden-text'); return ctx.finish({ pct: Math.round(100 * right / total), right, total, wrong }); }
      stage.innerHTML = ''; const card = el('div', 'qcard' + (cur.again ? ' again' : '')); stage.append(card);
      if (cur.again) card.append(el('div', 'tag', 'Try this one again'));
      const body = el('div', 'qbody'); card.append(body);
      view = type.show(cur.item, body, { t, ctx, done: judge, locked: () => locked }) || {};
      if (type.say) { const s = type.say(cur.item, t); if (s && !t.noAuto) setTimeout(() => alive && say(s), 250); }
    }
    function judge(r) {
      if (locked) return; locked = true; const answer = type.answer(cur.item, t);
      if (!cur.again) { if (r.ok) right++; else { wrong.push(answer); queue.push({ item: cur.item, again: true }); } }
      F.mark(r.ok); ctx.onAnswer && ctx.onAnswer(r.ok);
      const note = r.ok && r.exact === false ? ` Watch the accents: <b>${esc(r.best || answer)}</b>` : '';
      const extra = type.en ? type.en(cur.item) : cur.item.en; const why = cur.item.why;
      foot.className = 'foot show ' + (r.ok ? 'good' : 'bad');
      foot.innerHTML = `<div class="verdict"><strong>${r.ok ? 'Correct.' : 'Not quite.'}</strong>${r.ok ? note : ` <span>Answer: <b>${ans(answer)}</b></span>`}${extra ? `<span class="muted">${esc(extra)}</span>` : ''}${why ? `<span class="why">${esc(why)}</span>` : ''}</div>${r.ok ? '' : '<button class="btn primary next" type="button">Next</button>'}`;
      const after = type.after ? type.after(cur.item, t) : null; if (after && clip(after)) say(after);
      const q = cur; F.goOn(r.ok, foot, () => cur === q && next(), { button: $('.next', foot), min: note ? 2500 : 1000 });
    }
    next();
    return {
      hint: () => (cur && !locked && view && view.hint ? view.hint() : cur && type.hint ? type.hint(cur.item, t) : ''),
      answer: () => (cur ? type.answer(cur.item, t) : ''),
      skip: next, destroy() { alive = false; }
    };
  }
  const bindSay = (body, text) => $$('.say', body).forEach(b => b.onclick = () => say(text, { slow: b.dataset.say === 'slow' }));

  /* ---------- Choosing ---------- */
  const mcq = {
    show(it, body, api) {
      const right = it.a != null ? it.a : it.opts[0], opts = it.fix || api.t.fix ? it.opts : shuffle(it.opts);
      body.innerHTML = `${it.pic ? pic(it.pic, 'l') : ''}${it.say ? sayBtn() : ''}${it.q ? `<div class="prompt">${esc(it.q)}</div>` : ''}<div class="opts ${opts.every(F.isPic) ? 'pics-opts' : ''} o${opts.length}">${opts.map((o, i) => `<button type="button" class="opt" data-i="${i}">${ans(o)}</button>`).join('')}</div>`;
      bindSay(body, it.say);
      $$('.opt', body).forEach(b => b.onclick = () => { if (api.locked()) return; const ok = opts[b.dataset.i] === right; b.classList.add(ok ? 'right' : 'wrong'); $$('.opt', body).forEach(x => { x.disabled = true; if (opts[x.dataset.i] === right) x.classList.add('right'); }); api.done({ ok, exact: true }); });
      return { hint() { const w = shuffle($$('.opt', body).filter(x => !x.disabled && opts[x.dataset.i] !== right)); w.slice(0, Math.max(1, w.length - 1)).forEach(x => { x.disabled = true; x.classList.add('out'); }); return w.length > 1 ? 'Some wrong answers are gone.' : ''; } };
    },
    say: it => it.say, answer: it => (it.a != null ? it.a : it.opts[0]), after: it => it.after, script: it => it.say
  };

  /* ---------- Typing: translation, dictation, find the French ---------- */
  const typed = {
    show(it, body, api) {
      body.innerHTML = `${it.pic ? pic(it.pic, 'm') : ''}${it.say ? sayBtn() : ''}${it.q ? `<div class="prompt">${esc(it.q)}</div>` : ''}<form class="typeform">${input({ cls: 'wide', ph: api.t.ph || 'Write in French' })}<button class="btn primary">Check</button></form>${accentBar()}`;
      bindSay(body, it.say); const f = $('form', body), i = $('input', f);
      f.onsubmit = e => { e.preventDefault(); if (!i.value.trim() || api.locked()) return; i.disabled = true; $('button', f).disabled = true; const r = check(i.value, [it.fr].concat(it.alt || [])); i.classList.add(r.ok ? 'right' : 'wrong'); api.done(r); };
      setTimeout(() => i.focus({ preventScroll: true }), 80);
    },
    say: it => it.say, answer: it => it.fr, after: it => it.fr, hint: it => 'Starts like this: ' + first(it.fr), en: it => (it.say ? it.en : ''), script: it => it.say
  };

  /* ---------- Gap fill: tap a word, or type it ---------- */
  const gap = {
    show(it, body, api) {
      const g = gapOf(it.fr), heard = api.t.listen && !api.t.text, opts = it.opts ? shuffle([g.gap].concat(it.opts)) : null;
      body.innerHTML = `${it.pic ? pic(it.pic, 'm') : ''}${heard ? sayBtn() : ''}<div class="gapline">${esc(g.before)}${opts ? '<span class="blank">?</span>' : input({ cls: 'ingap', size: Math.max(4, g.gap.length + 2) })}${esc(g.after)}</div>${it.cue ? `<div class="cue">${esc(it.cue)}</div>` : ''}${api.t.showEn && it.en ? `<div class="cue">${esc(it.en)}</div>` : ''}${opts ? `<div class="opts o${opts.length} small">${opts.map((o, i) => `<button type="button" class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>` : `<button type="button" class="btn primary go">Check</button>${accentBar()}`}`;
      bindSay(body, g.full);
      if (opts) {
        $$('.opt', body).forEach(b => b.onclick = () => { if (api.locked()) return; const ok = opts[b.dataset.i] === g.gap; $('.blank', body).textContent = g.gap; $('.blank', body).classList.add(ok ? 'right' : 'wrong'); b.classList.add(ok ? 'right' : 'wrong'); $$('.opt', body).forEach(x => x.disabled = true); api.done({ ok, exact: true }); });
        return { hint() { const w = shuffle($$('.opt', body).filter(x => !x.disabled && opts[x.dataset.i] !== g.gap)); if (w.length < 2) return ''; w[0].disabled = true; w[0].classList.add('out'); return 'One wrong answer is gone.'; } };
      }
      const i = $('input', body), go = () => { if (!i.value.trim() || api.locked()) return; i.disabled = true; $('.go', body).disabled = true; const r = check(i.value, [g.gap].concat(it.alt || [])); i.classList.add(r.ok ? 'right' : 'wrong'); api.done(r); };
      $('.go', body).onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); }; setTimeout(() => i.focus({ preventScroll: true }), 80);
    },
    say: (it, t) => (t.listen && !t.text ? gapOf(it.fr).full : null), answer: it => gapOf(it.fr).gap, after: it => gapOf(it.fr).full, hint: it => 'Starts with: ' + [...gapOf(it.fr).gap][0], script: (it, t) => (t.listen ? gapOf(it.fr).full : null), sheet: it => gapOf(it.fr)
  };

  /* ---------- Faulty echo, catch it swap it, spot the intruder, correct the mistake ---------- */
  const odd = mode => ({
    show(it, body, api) {
      const sw = words(it.shown), at = it.at != null ? it.at : diffAt(it.heard, it.shown), right = mode === 'intruder' ? null : bare(words(it.heard)[at]);
      body.innerHTML = `${mode === 'fix' ? '' : sayBtn()}<div class="tapwords">${sw.map((w, i) => `<button type="button" data-i="${i}">${esc(w)}</button>`).join('')}</div><div class="second"></div>`;
      bindSay(body, it.heard);
      $$('.tapwords button', body).forEach(b => b.onclick = () => {
        if (api.locked()) return; const ok = +b.dataset.i === at; $$('.tapwords button', body).forEach(x => x.disabled = true); b.classList.add(ok ? 'found' : 'wrong'); $$('.tapwords button', body)[at].classList.add('found');
        if (mode === 'echo' || mode === 'intruder' || !ok) return api.done({ ok, exact: true });
        const s = $('.second', body); s.innerHTML = `<form class="typeform"><label>${mode === 'fix' ? 'Write it correctly' : 'Write the word you hear'}</label>${input({ size: Math.max(8, right.length + 4) })}<button class="btn primary">Check</button></form>${accentBar()}`;
        const f = $('form', s), i = $('input', f); i.focus({ preventScroll: true });
        f.onsubmit = e => { e.preventDefault(); if (!i.value.trim() || api.locked()) return; i.disabled = true; const r = check(i.value, [right].concat(it.alt || [])); i.classList.add(r.ok ? 'right' : 'wrong'); api.done(r); };
      });
      return { hint() { if (api.locked()) return ''; const inp = $('.second input', body); if (inp) return 'Starts with: ' + [...right][0]; const o = shuffle($$('.tapwords button', body).filter(x => +x.dataset.i !== at && !x.disabled)); o.slice(0, Math.ceil(o.length / 2)).forEach(x => { x.disabled = true; x.classList.add('out'); }); return 'It is not one of the grey words.'; } };
    },
    say: it => (mode === 'fix' ? null : it.heard),
    answer: it => { const at = it.at != null ? it.at : diffAt(it.heard, it.shown), s = bare(words(it.shown)[at]); return mode === 'echo' || mode === 'intruder' ? s : `${s} → ${bare(words(it.heard)[at])}`; },
    after: it => (mode === 'fix' ? it.heard : null), script: it => (mode === 'fix' ? null : it.heard)
  });

  /* ---------- Missing vowels ---------- */
  const isV = c => /[aeiouyàâéèêëîïôöùûüœ]/i.test(c);
  const vowels = {
    show(it, body, api) {
      const ch = [...it.fr]; body.innerHTML = `${it.pic ? pic(it.pic, 'm') : ''}${sayBtn()}<div class="vowels">${ch.map((c, i) => c === ' ' ? '<span class="sp"></span>' : isV(c) ? `<input class="fr v" maxlength="1" data-i="${i}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="missing vowel">` : `<span>${esc(c)}</span>`).join('')}</div><button type="button" class="btn primary go">Check</button>${accentBar()}`;
      bindSay(body, it.fr); const ins = $$('input.v', body);
      ins.forEach((n, k) => { n.oninput = () => { if (n.value && ins[k + 1]) ins[k + 1].focus({ preventScroll: true }); }; n.onkeydown = e => { if (e.key === 'Backspace' && !n.value && ins[k - 1]) ins[k - 1].focus(); if (e.key === 'Enter') go(); }; });
      const go = () => { if (api.locked() || ins.some(n => !n.value)) return; const out = ch.slice(); ins.forEach(n => { out[n.dataset.i] = n.value; }); const r = check(out.join(''), [it.fr]); ins.forEach(n => { n.disabled = true; n.classList.add(loose(n.value) === loose(ch[n.dataset.i]) ? 'right' : 'wrong'); }); api.done(r); };
      $('.go', body).onclick = go; setTimeout(() => ins[0] && ins[0].focus({ preventScroll: true }), 80);
      return { hint() { const e = ins.find(n => !n.value); if (!e) return ''; e.value = ch[e.dataset.i]; e.dispatchEvent(new Event('input')); return 'One letter filled in.'; } };
    },
    say: it => it.fr, answer: it => it.fr, script: it => it.fr
  };

  /* ---------- Break the flow: tap between the letters to split the words ---------- */
  const flow = {
    show(it, body, api) {
      const clean = it.fr.replace(/\s*[.!?]+$/, ''), cuts = new Set(); let run = '', n = 0; words(clean).forEach((w, k, a) => { run += w; n += [...w].length; if (k < a.length - 1) cuts.add(n); });
      const ch = [...run]; const mine = new Set();
      body.innerHTML = `${api.t.listen ? sayBtn() : ''}<div class="flow">${ch.map((c, i) => `<span>${esc(c)}</span>${i < ch.length - 1 ? `<button type="button" data-k="${i + 1}" aria-label="split here"></button>` : ''}`).join('')}</div><button type="button" class="btn primary go">Check</button>`;
      bindSay(body, it.fr);
      $$('.flow button', body).forEach(b => b.onclick = () => { if (api.locked()) return; const k = +b.dataset.k; mine.has(k) ? mine.delete(k) : mine.add(k); b.classList.toggle('on', mine.has(k)); });
      $('.go', body).onclick = () => { if (api.locked() || !mine.size) return; $$('.flow button', body).forEach(b => { const k = +b.dataset.k; if (cuts.has(k)) b.classList.add('on', 'right'); else if (mine.has(k)) b.classList.add('wrong'); }); api.done({ ok: mine.size === cuts.size && [...mine].every(k => cuts.has(k)), exact: true }); };
      return { hint() { const k = [...cuts].find(k => !mine.has(k)); if (k == null) return `There are ${cuts.size + 1} words.`; $(`.flow button[data-k="${k}"]`, body).click(); return `One split added. There are ${cuts.size + 1} words.`; } };
    },
    say: (it, t) => (t.listen ? it.fr : null), answer: it => it.fr, after: it => it.fr, script: (it, t) => (t.listen ? it.fr : null)
  };

  /* ---------- Putting pieces in order: sentence puzzle, sylla-bees, spelling tiles ---------- */
  const order = {
    parts: (it, t) => it.parts || (t.type === 'spell' ? [...it.fr.replace(/ /g, '·')] : words(it.fr)),
    show(it, body, api) {
      const parts = order.parts(it, api.t), joiner = it.parts || api.t.type === 'spell' ? '' : ' ', put = []; let mix = shuffle(parts.map((p, i) => ({ p, i })).filter(x => x.p !== '·'));
      if (parts.length > 2 && mix.map(x => x.p).join('|') === parts.join('|')) mix.reverse();
      const spell = api.t.type === 'spell', fixed = spell ? parts.map((p, i) => p === '·' ? i : -1).filter(i => i >= 0) : [];
      const draw = () => { let k = 0; $('.slots', body).innerHTML = spell ? parts.map((p, i) => fixed.includes(i) ? '<span class="gapsp"></span>' : (() => { const x = put[k++]; return `<button type="button" class="tile ${x ? 'in' : 'empty'}" ${x ? `data-out="${k - 1}"` : 'disabled'}>${x ? esc(x.p) : ''}</button>`; })()).join('') : put.map((x, i) => `<button type="button" class="tile in" data-out="${i}">${esc(x.p)}</button>`).join('') || '<span class="muted">Tap the pieces in order.</span>'; $('.tiles', body).innerHTML = mix.map((x, i) => `<button type="button" class="tile" data-in="${i}" ${put.includes(x) ? 'disabled' : ''}>${esc(x.p)}</button>`).join(''); if (put.length === mix.length) judge(); };
      const judge = () => { if (api.locked()) return; const made = spell ? null : put.map(x => x.p).join(joiner), want = spell ? null : parts.join(joiner); const ok = spell ? put.every((x, i) => x.p === parts.filter(p => p !== '·')[i]) : tidy(made) === tidy(want) || (it.alt || []).some(a => tidy(a) === tidy(made)); $$('.tile', body).forEach(b => b.disabled = true); $('.slots', body).classList.add(ok ? 'right' : 'wrong'); api.done({ ok, exact: true }); };
      body.innerHTML = `${it.pic ? pic(it.pic, spell ? 'l' : 'm') : ''}${it.say ? sayBtn() : ''}${it.en && !it.noEn ? `<div class="prompt">${esc(it.en)}</div>` : ''}<div class="slots ${spell ? 'spell' : ''}"></div><div class="tiles ${spell ? 'spell' : ''}"></div>`;
      bindSay(body, it.say === true ? it.fr : it.say);
      body.onclick = e => { const a = e.target.closest('[data-in]'), b = e.target.closest('[data-out]'); if (api.locked()) return; if (a) { put.push(mix[a.dataset.in]); draw(); } else if (b) { put.splice(+b.dataset.out, 1); draw(); } };
      draw();
      return { hint() { const want = parts.filter(p => p !== '·'); while (put.length && put.some((x, i) => x.p !== want[i])) put.pop(); const nx = mix.find(x => !put.includes(x) && x.p === want[put.length]); if (nx) { put.push(nx); draw(); } return 'The next piece is in place.'; } };
    },
    say: it => (it.say ? (it.say === true ? it.fr : it.say) : null), answer: it => it.fr, after: it => it.fr, en: () => '', script: it => (it.say ? (it.say === true ? it.fr : it.say) : null)
  };

  /* ---------- Say it aloud: the pupil speaks, the teacher marks ---------- */
  const speak = {
    show(it, body, api) {
      body.innerHTML = `${it.pic ? pic(it.pic, 'l') : ''}${it.ask ? sayBtn('Hear the question') : ''}<div class="prompt">${esc(it.q || it.ask || '')}</div><p class="muted">${esc(it.tip || 'Say it in French, out loud.')}</p><div class="row"><button type="button" class="btn model">Hear an answer</button><button type="button" class="btn primary yes">I said it</button><button type="button" class="btn no">I needed help</button></div>`;
      bindSay(body, it.ask); $('.model', body).onclick = () => say(it.fr); $('.yes', body).onclick = () => api.done({ ok: true, exact: true }); $('.no', body).onclick = () => api.done({ ok: false });
    },
    say: it => it.ask, answer: it => it.fr, hint: it => 'Starts like this: ' + words(it.fr).slice(0, 2).join(' ') + ' …', script: it => it.ask
  };

  const STEP = { mcq, type: typed, dict: typed, gap, echo: odd('echo'), swap: odd('swap'), intruder: odd('intruder'), fix: odd('fix'), vowels, flow, puzzle: order, spell: order, sylla: order, speak };

  /* ---------- Whole-board activities ---------- */
  const BOARD = {
    /* Picture, word and sound cards */
    cards(box, t, ctx) {
      let i = 0, flip = false; const W = t.items;
      const draw = (auto = true) => {
        const [fr, en, p] = W[i]; flip = false;
        box.innerHTML = `<div class="cardwrap"><button class="nav prev" type="button" aria-label="Previous card" ${i ? '' : 'disabled'}>${F.ICON.back}</button><button type="button" class="vcard" aria-label="Turn the card"><span class="face front">${p ? pic(p, 'xl') : ''}<b>${esc(fr)}</b></span><span class="face backf"><b>${esc(en)}</b><i>${esc(fr)}</i></span></button><button class="nav nextc" type="button" aria-label="Next card">${F.ICON.back}</button></div><div class="row center">${sayBtn()}<span class="muted">${i + 1} of ${W.length}. Listen, say it, then tap the card to turn it.</span></div><div class="dots">${W.map((_, k) => `<i class="${k === i ? 'on' : k < i ? 'seen' : ''}"></i>`).join('')}</div>`;
        bindSay(box, fr); $('.vcard', box).onclick = () => { flip = !flip; $('.vcard', box).classList.toggle('flip', flip); };
        $('.prev', box).onclick = () => { if (i) { i--; draw(); } }; $('.nextc', box).onclick = () => { if (i < W.length - 1) { i++; draw(); } else ctx.finish({ pct: 100, right: W.length, total: W.length, wrong: [], plain: true }); };
        if (auto) setTimeout(() => say(fr), 250);
      };
      draw(); return { answer: () => W[i][1], hint: () => '', destroy() {} };
    },
    /* Quizlet-style timed match: tap two that go together and they vanish */
    match(box, t, ctx) {
      const round = shuffle(t.items).slice(0, t.size || 6), tiles = shuffle(round.flatMap(([fr, en, p], i) => [{ i, h: esc(fr), k: 'fr', fr }, { i, h: t.pics && p ? pic(p, 's') : esc(en), k: 'en' }]));
      let open = null, left = round.length, miss = 0; const t0 = Date.now(); let iv = 0;
      box.innerHTML = `<div class="row center"><span class="timer">0.0 s</span></div><div class="matchgrid">${tiles.map((x, n) => `<button type="button" class="mt ${x.k}" data-n="${n}">${x.h}</button>`).join('')}</div>`;
      iv = setInterval(() => { const e = $('.timer', box); if (e) e.textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s'; }, 100);
      box.onclick = e => {
        const b = e.target.closest('.mt'); if (!b || b.classList.contains('gone')) return; const x = tiles[b.dataset.n]; if (x.fr && !(open && tiles[open.dataset.n].i === x.i)) say(x.fr, { quiet: true });
        if (!open) { open = b; b.classList.add('sel'); return; } if (open === b) { b.classList.remove('sel'); open = null; return; }
        const y = tiles[open.dataset.n], a = open; open = null;
        if (x.i === y.i && x.k !== y.k) { F.mark(true); say(x.fr || y.fr, { quiet: true }); [a, b].forEach(z => { z.classList.remove('sel'); z.classList.add('gone'); }); if (!--left) { clearInterval(iv); const s = (Date.now() - t0) / 1000, k = 'best:' + ctx.key, old = F.store.get(k); if (!old || s < old) F.store.set(k, s); box.onclick = null; ctx.finish({ pct: Math.max(0, Math.round(100 * round.length / (round.length + miss))), right: round.length, total: round.length, wrong: [], note: `${s.toFixed(1)} seconds. Best: ${Math.min(s, old || 1e9).toFixed(1)} seconds.` }); } }
        else { miss++; F.mark(false); [a, b].forEach(z => { z.classList.remove('sel'); z.classList.add('shake'); setTimeout(() => z.classList.remove('shake'), 450); }); }
      };
      return { answer: () => round.map(r => r[0] + ' = ' + r[1]).join(', '), hint: () => '', destroy() { clearInterval(iv); box.onclick = null; } };
    },
    /* Sort into boxes */
    sort(box, t, ctx) {
      const queue = shuffle(t.items), total = queue.length, wrong = []; let right = 0, cur = null, lock = false;
      box.innerHTML = `<div class="bar"><i></i></div><div class="sortcard"></div><div class="boxes b${t.boxes.length}">${t.boxes.map((b, i) => `<button type="button" class="sbox s${i}" data-i="${i}"><b>${ans(b)}</b><span></span></button>`).join('')}</div>`;
      const next = () => { cur = queue.shift(); lock = false; $('.bar i', box).style.width = 100 * (total - queue.length - (cur ? 1 : 0)) / total + '%'; if (!cur) return ctx.finish({ pct: Math.round(100 * right / total), right, total, wrong }); const s = $('.sortcard', box); s.className = 'sortcard'; s.innerHTML = (cur[2] ? pic(cur[2], 'm') : '') + `<b>${esc(cur[0])}</b>`; if (clip(cur[0])) say(cur[0]); };
      box.onclick = e => { const b = e.target.closest('.sbox'); if (!b || lock || !cur) return; lock = true; const ok = +b.dataset.i === cur[1]; F.mark(ok); ctx.onAnswer && ctx.onAnswer(ok); if (ok) right++; else wrong.push(cur[0]); const home = $$('.sbox', box)[cur[1]]; b.classList.add(ok ? 'yes' : 'nope'); home.classList.add('yes'); $('span', home).insertAdjacentHTML('beforeend', `<em class="${ok ? '' : 'm'}">${esc(cur[0])}</em>`); $('.sortcard', box).classList.add('fly'); F.goOn(ok, $('.boxes', box), () => { b.classList.remove('yes', 'nope'); home.classList.remove('yes'); next(); }, { after: $('.boxes', box) }); };
      next();
      return { answer: () => cur ? cur[0] + ' → ' + t.boxes[cur[1]] : '', hint: () => t.rule || '', destroy() { box.onclick = null; } };
    },
    /* Verb table to fill in */
    table(box, t, ctx) {
      const cells = t.rows.map(r => r[1]);
      box.innerHTML = `<form class="vtable"><h3>${esc(t.head || '')}</h3><div class="vt">${t.rows.map(([p, , en], i) => `<label><b>${esc(p)}</b>${input({ label: p })}<span class="muted">${esc(en || '')}</span></label>`).join('')}</div><button class="btn primary">Check</button></form>${accentBar()}<div class="foot"></div>`;
      const f = $('form', box), ins = $$('input', f); let tries = 0, firstPct = null, firstWrong = [];
      f.onsubmit = e => { e.preventDefault(); if (ins.some(i => !i.value.trim())) { ins.find(i => !i.value.trim()).focus(); return; } const res = ins.map((i, k) => check(i.value, t.rows[k][3] ? [cells[k]].concat(t.rows[k][3]) : [cells[k]])); tries++; ins.forEach((i, k) => { i.classList.toggle('right', res[k].ok); i.classList.toggle('wrong', !res[k].ok); if (res[k].ok) i.disabled = true; }); const n = res.filter(r => r.ok).length; if (firstPct == null) { firstPct = Math.round(100 * n / cells.length); firstWrong = cells.filter((_, k) => !res[k].ok); } const all = n === cells.length; beep(all); const ft = $('.foot', box); ft.className = 'foot show ' + (all ? 'good' : 'bad'); ft.innerHTML = all ? '<div class="verdict"><strong>All correct.</strong></div>' : `<div class="verdict"><strong>${n} of ${cells.length} correct.</strong> <span>${tries > 1 ? 'The answers are beside the red boxes. Type them in.' : 'Change the red ones.'}</span></div>`; if (!all && tries > 1) ins.forEach((i, k) => { if (!res[k].ok) $('span', i.parentNode).innerHTML = `<b class="rev">${esc(cells[k])}</b>`; }); if (all) F.goOn(true, ft, () => ctx.finish({ pct: firstPct, right: Math.round(firstPct * cells.length / 100), total: cells.length, wrong: firstWrong })); };
      setTimeout(() => ins[0].focus({ preventScroll: true }), 80);
      return { answer: () => t.rows.map(r => r[0] + ' ' + r[1]).join(', '), hint() { const k = ins.findIndex(i => !i.disabled && !check(i.value, [cells[k]]).ok); const j = ins.findIndex((i, n) => !i.disabled && !check(i.value, [cells[n]]).ok); return j < 0 ? '' : `${t.rows[j][0]}: starts with ${[...cells[j]][0]}`; }, destroy() {} };
    },
    /* Tangled translation: change the English parts into French */
    tangled(box, t, ctx) {
      const E = t.parts.filter(p => p.en); let tries = 0, pct = null, wrong = [];
      box.innerHTML = `<form class="tangled"><p>${t.parts.map(p => p.en ? `<span class="tg"><em>${esc(p.en)}</em>${input({ size: Math.max(6, p.fr.length + 2), label: p.en })}</span>` : esc(p)).join('')}</p><button class="btn primary">Check</button></form>${accentBar()}<div class="foot"></div>`;
      const f = $('form', box), ins = $$('input', f);
      f.onsubmit = e => { e.preventDefault(); if (ins.some(i => !i.value.trim())) { ins.find(i => !i.value.trim()).focus(); return; } const res = ins.map((i, k) => check(i.value, [E[k].fr].concat(E[k].alt || []))); tries++; ins.forEach((i, k) => { i.classList.toggle('right', res[k].ok); i.classList.toggle('wrong', !res[k].ok); if (res[k].ok) i.disabled = true; else if (tries > 1) $('em', i.parentNode).textContent = E[k].fr; }); const n = res.filter(r => r.ok).length; if (pct == null) { pct = Math.round(100 * n / E.length); wrong = E.filter((_, k) => !res[k].ok).map(x => x.fr); } const all = n === E.length; beep(all); const ft = $('.foot', box); ft.className = 'foot show ' + (all ? 'good' : 'bad'); ft.innerHTML = all ? '<div class="verdict"><strong>All correct.</strong></div>' : `<div class="verdict"><strong>${n} of ${E.length} correct.</strong> <span>${tries > 1 ? 'The French is shown above the red boxes. Type it in.' : 'Change the red ones.'}</span></div>`; if (all) F.goOn(true, ft, () => ctx.finish({ pct, right: Math.round(pct * E.length / 100), total: E.length, wrong })); };
      return { answer: () => E.map(x => x.en + ' = ' + x.fr).join('; '), hint() { const j = ins.findIndex((i, n) => !i.disabled && !check(i.value, [E[n].fr]).ok); return j < 0 ? '' : `“${E[j].en}” starts like this: ${first(E[j].fr)}`; }, destroy() {} };
    },
    /* Free writing with a checklist that ticks itself */
    write(box, t, ctx) {
      const old = (F.store.results(ctx.lesson.id)[ctx.key] || {}).text || '';
      box.innerHTML = `<div class="writebox"><div class="prompt left">${esc(t.task)}</div><ul class="checks">${t.checks.map(c => `<li>${F.ICON.tick}<span>${esc(c[0])}</span></li>`).join('')}</ul><textarea class="fr" rows="8" spellcheck="false" autocorrect="off" autocapitalize="sentences" placeholder="Écris ici…">${esc(old)}</textarea>${accentBar()}<div class="row"><span class="muted wc"></span><button type="button" class="btn primary done">Finish</button></div></div>`;
      const ta = $('textarea', box), lis = $$('.checks li', box), test = () => { const v = ta.value.replace(/’/g, "'"); let n = 0; t.checks.forEach((c, i) => { const hits = (x, r) => (x.match(new RegExp(r, 'giu')) || []).length, need = c[2] || 1, edge = /\\b/.test(c[1]) && /[àâéèêôçœ]/i.test(c[1].replace(/à-ÿœ?/g, '')); const ok = hits(v, c[1]) >= need || (edge && hits(F.noAccent(v), F.noAccent(c[1])) >= need); /* \b does not see accented letters as part of a word, so those checks also run without accents */ lis[i].classList.toggle('ok', ok); if (ok) n++; }); $('.wc', box).textContent = `${v.trim() ? words(v).length : 0} words`; return n; };
      ta.oninput = test; test(); $('.done', box).onclick = () => { if (!ta.value.trim()) return ta.focus(); const n = test(); ctx.finish({ pct: Math.round(100 * n / t.checks.length), right: n, total: t.checks.length, wrong: t.checks.filter((_, i) => !lis[i].classList.contains('ok')).map(c => c[0]), text: ta.value, note: 'Show this to your teacher.', unit: 'points on the checklist' }); };
      return { answer: () => t.model || '', hint: () => t.start || '', destroy() {} };
    },
    /* Spin the wheel and say it */
    wheel(box, t, ctx) {
      const pool = shuffle(t.items), N = Math.min(8, pool.length), seg = pool.slice(0, N), todo = seg.map((_, i) => i); let rot = 0, cur = -1, yes = 0; const wrong = [];
      box.innerHTML = `<div class="wheelwrap"><img class="ptr" src="img/game/pigeon.webp" alt=""><div class="wheel" style="background-image:url(img/game/wheel.webp)">${seg.map((x, i) => `<span style="transform:rotate(${i * 360 / N}deg)"><u>${x[2] ? pic(x[2], 's') : esc(x[1])}</u></span>`).join('')}</div></div><div class="wside"><div class="wsay"><p class="muted">Spin the wheel, then say the word in French.</p></div><button type="button" class="btn primary spin">Spin</button></div>`;
      box.classList.add('wheelbox');
      const spin = () => { if (!todo.length) return ctx.finish({ pct: Math.round(100 * yes / N), right: yes, total: N, wrong }); cur = todo.splice(Math.floor(Math.random() * todo.length), 1)[0]; $('.spin', box).disabled = true; fx('wheel'); const target = 360 - cur * 360 / N; rot = Math.ceil(rot / 360) * 360 + 1080 + target; $('.wheel', box).style.transform = `rotate(${rot}deg)`; setTimeout(() => { const x = seg[cur]; $('.wsay', box).innerHTML = `${x[2] ? pic(x[2], 'l') : ''}<div class="prompt">${esc(x[1])}</div><div class="row center"><button type="button" class="btn model">Hear it</button><button type="button" class="btn primary yes">I said it</button><button type="button" class="btn no">I needed help</button></div>`; $('.model', box).onclick = () => say(x[0]); const end = ok => { if (ok) yes++; else wrong.push(x[0]); beep(ok); $('.wsay', box).innerHTML = `<div class="prompt">${esc(x[0])}</div><p class="muted">${esc(x[1])}</p>`; say(x[0]); const s = $('.spin', box); s.disabled = false; s.textContent = todo.length ? 'Spin' : 'Finish'; }; $('.yes', box).onclick = () => end(true); $('.no', box).onclick = () => end(false); }, 2700); };
      $('.spin', box).onclick = spin; return { answer: () => cur < 0 ? '' : seg[cur][0], hint: () => cur < 0 ? '' : 'Starts like this: ' + first(seg[cur][0]), destroy() { box.classList.remove('wheelbox'); } };
    }
  };

  /* ---------- Ludus games: maze, balloon, moles, pairs, find, anagram, hangman ---------- */
  function quizBank(t, n = 4) {
    const W = t.items || [], out = [];
    W.forEach(([fr, en, p], i) => {
      const kind = w => (/^\d/.test(w[2] || '') ? 'n' : '') + (/^(je |j’|tu |ils? |elles? |nous |vous )/.test(w[0]) ? 'v' : /^(un |une |des |du |de l|le |la |les |l’|ma |mon |mes )/.test(w[0]) ? 'd' : words(w[0]).length > 1 ? 'p' : 'w');
      const pool = W.filter((_, k) => k !== i && W[k][0] !== fr && W[k][1] !== en && !(t.pics && p && W[k][2] === p)), same = shuffle(pool.filter(w => kind(w) === kind(W[i]))), others = same.concat(shuffle(pool.filter(w => kind(w) !== kind(W[i])))).slice(0, n - 1);   // wrong answers of the same kind come first
      if (others.length < 2) return;
      if (t.pics && p) { out.push({ pic: p, answers: [fr].concat(others.map(o => o[0])), fr }); return; }
      out.push(i % 2 ? { q: fr, answers: [en].concat(others.map(o => o[1])), fr } : { q: en, answers: [fr].concat(others.map(o => o[0])), fr });
    });
    (t.quiz || []).forEach(q => out.push({ q: q[0], answers: q.slice(1), fr: q[1] }));
    return out.map(q => { const a = shuffle(q.answers); return { ...q, right: q.answers[0], answers: a, correct: a.indexOf(q.answers[0]) }; });
  }
  function ludus(box, t, ctx, style) {
    const n = t.n || 8, isWord = ['anagram', 'hangman'].includes(style), isBoard = ['pairs', 'find'].includes(style); let g, cur = null, right = 0, done = 0, alive = true; const wrong = [], timers = [];
    const later = (f, ms) => timers.push(setTimeout(() => alive && f(), ms));
    box.innerHTML = '<div class="ludus"></div>'; const host = box.firstChild;
    if (isBoard) {
      const set = shuffle(t.items).slice(0, 6); let left = set.length, miss = 0;
      g = GAMES.mount(host, style, { onMatch(i, a) { const ok = set[i][0] === order2[a][0]; g.matchResult({ right: ok, item: i, ans: a }); F.mark(ok); if (ok) { right++; left--; say(set[i][0], { quiet: true }); } else miss++; if (!left) later(() => ctx.finish({ pct: Math.round(100 * set.length / (set.length + (style === 'find' ? miss : Math.max(0, miss - 6)))), right: set.length, total: set.length, wrong: [] }), 1000); } });
      const order2 = style === 'find' ? shuffle(set) : set;
      g.question({ board: { items: set.map(w => t.pics && w[2] ? { pic: w[2] } : { q: w[1] }), answers: order2.map(w => w[0]) } });
      return { answer: () => set.map(w => w[0] + ' = ' + w[1]).join(', '), hint: () => '', destroy() { alive = false; timers.forEach(clearTimeout); g.destroy(); } };
    }
    const bank = isWord ? shuffle(t.items.filter(w => w[0].replace(/[^\p{L}]/gu, '').length <= 14)).slice(0, Math.min(n, 6)) : shuffle(quizBank(t, t.choices || 4)).slice(0, n);
    const over = () => ctx.finish({ pct: Math.round(100 * right / bank.length), right, total: bank.length, wrong });
    const settle = (ok, a) => { F.mark(ok); ctx.onAnswer && ctx.onAnswer(ok); if (ok) right++; else wrong.push(a); done++; if (cur.fr && clip(cur.fr)) say(cur.fr); F.goOn(ok, host, () => alive && (done < bank.length ? next() : over()), { after: host }); };
    g = GAMES.mount(host, style, {
      onPick(i) { const ok = i === cur.correct; g.result({ right: ok, correctIndex: cur.correct, choice: i }); settle(ok, cur.right); },
      onType(txt) { const ok = F.noAccent(txt).replace(/[^a-z]/gi, '').toLowerCase() === F.noAccent(cur.fr).replace(/[^a-z]/gi, '').toLowerCase(); g.result({ right: ok, answer: cur.fr }); settle(ok, cur.fr); },
      onLetter(l) { const a = [...cur.fr]; if (a.some(c => LB.foldLetter(c) === l)) cur.hit.add(l); else cur.misses.push(l); const shape = a.map(c => /\p{L}/u.test(c) ? (cur.hit.has(LB.foldLetter(c)) ? c : '_') : c); g.letter({ shape, misses: cur.misses }); if (!shape.includes('_')) { g.result({ right: true, answer: cur.fr }); settle(true, cur.fr); } else if (cur.misses.length >= 6) { g.result({ right: false, answer: cur.fr }); settle(false, cur.fr); } }
    });
    function next() {
      cur = bank[done];
      if (isWord) { const [fr, en, p] = cur; cur = { fr, hit: new Set(), misses: [] }; const ws = fr.split(/[ ’'-]+/).map(w => w.replace(/[^\p{L}]/gu, '')).filter(Boolean); g.question({ q: en, pic: p, letters: shuffle([...ws.join('')]), lengths: ws.map(w => w.length), shape: LB.answerShape(fr), misses: [] }); }
      else g.question(cur);
    }
    next();
    return { answer: () => cur ? cur.right || cur.fr : '', hint: () => '', destroy() { alive = false; timers.forEach(clearTimeout); g && g.destroy(); } };
  }

  /* ---------- La Pêche: the Ludus treasure-fishing game for one player ---------- */
  const TIER = [['Common', '#7f97b2', 1, 5, ['Garlic bulb', 'Stale baguette', 'Old beret', 'Snail shell']], ['Uncommon', '#2fa36f', 5, 15, ['Bottle of perfume', 'Copy of Les Misérables', 'Pétanque boule']], ['Rare', '#2c74e0', 15, 40, ['Napoleon’s hat', 'Accordion', 'Painter’s palette']], ['Epic', '#8a55d4', 40, 100, ['Model Eiffel Tower', 'Golden croissant', 'Royal crown']], ['Legendary', '#f2a900', 100, 250, ['Sword of Joan of Arc', 'The Golden Snail', 'The Great Golden Cheese']]];
  const ODDS = [[60, 25, 10, 4, 1], [52, 28, 13, 5.5, 1.5], [45, 30, 16, 7, 2], [38, 31, 19, 9, 3]];
  const slug = s => F.noAccent(s).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-');
  function fish(box, t, ctx) {
    const ask = shuffle(quizBank(t, t.choices || 4)).slice(0, t.n || 12), bag = [], wrong = []; let i = 0, right = 0, streak = 0, francs = 0, cur = null, alive = true;
    const hud = () => `<div class="fhud"><span>Treasure <b>${Math.round(francs * 10).toLocaleString('en-GB')} francs</b></span><span>Streak <b>${streak}</b></span><span>Lure <b>${'●'.repeat(lure() + 1)}${'○'.repeat(3 - lure())}</b></span><span>${Math.min(i + 1, ask.length)} of ${ask.length}</span></div>`;
    const lure = () => (streak >= 8 ? 3 : streak >= 5 ? 2 : streak >= 3 ? 1 : 0);
    function q() {
      cur = ask[i]; if (!cur) { const best = bag.slice().sort((a, b) => b.v - a.v).slice(0, 8); box.innerHTML = `<div class="sea"><div class="haul"><h3>Your treasure: ${Math.round(francs * 10).toLocaleString('en-GB')} francs</h3><div>${best.map(b => `<figure style="--t:${TIER[b.t][1]}"><img src="img/catches/french-${slug(b.n)}.webp" alt=""><figcaption>${esc(b.n)}</figcaption></figure>`).join('')}</div><button class="btn primary" type="button">Done</button></div></div>`; $('.btn', box).onclick = () => ctx.finish({ pct: Math.round(100 * right / ask.length), right, total: ask.length, wrong }); return; }
      box.innerHTML = `<div class="sea">${hud()}<div class="fq">${cur.pic ? pic(cur.pic, 'l') : ''}${cur.q ? `<div class="qtext">${esc(cur.q)}</div>` : ''}</div><div class="fa">${cur.answers.map((a, j) => `<button type="button" class="a${j}" data-j="${j}">${ans(a)}</button>`).join('')}</div></div>`;
      $$('.fa button', box).forEach(b => b.onclick = () => pick(+b.dataset.j));
    }
    function pick(j) {
      const ok = j === cur.correct; $$('.fa button', box).forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === cur.correct); b.classList.toggle('wrong', !ok && k === j); }); F.mark(ok); if (cur.fr && clip(cur.fr)) say(cur.fr);
      if (!ok) { streak = 0; wrong.push(cur.right); F.goOn(false, $('.sea', box), () => { if (alive) { i++; q(); } }); return; }
      right++; streak++; const o = ODDS[lure()]; let r = Math.random() * 100, k = 0; while (k < 4 && r >= o[k]) { r -= o[k]; k++; }
      const T = TIER[k], n = T[4][Math.floor(Math.random() * T[4].length)], v = Math.round((T[2] + (T[3] - T[2]) * Math.pow(Math.random(), 1.5)) * 10) / 10; francs += v; bag.push({ n, v, t: k });
      fx('splash'); setTimeout(() => { if (!alive) return; if (k > 1) fx('treasure'); box.innerHTML = `<div class="sea">${hud()}<button type="button" class="catch" style="--t:${T[1]}"><span class="tier">${T[0]}</span><img src="img/catches/french-${slug(n)}.webp" alt=""><b>${esc(n)}</b><span>${Math.round(v * 10).toLocaleString('en-GB')} francs</span></button></div>`; const was = i, on = () => { if (alive && i === was) { i++; q(); } }; $('.catch', box).onclick = on; F.goOn(true, $('.sea', box), on, { min: 1200 }); }, 650);
    }
    q(); return { answer: () => cur ? cur.right : '', hint: () => '', destroy() { alive = false; } };
  }

  F.STEP = STEP; F.gapOf = gapOf; F.firstLetters = first; F.words = words; F.diffAt = diffAt; F.quizBank = quizBank; F.orderParts = order.parts; F.bare = bare; F.line = line;
  F.run = (box, t, ctx) => {
    F.hush(); box.className = 'play type-' + t.type; box.innerHTML = '';
    if (STEP[t.type]) return stepper(box, t, ctx, STEP[t.type]);
    if (BOARD[t.type]) { const r = BOARD[t.type](box, t, ctx); return r; }
    if (t.type === 'fish') return fish(box, t, ctx);
    if (F.EXTRA && F.EXTRA[t.type]) return F.EXTRA[t.type](box, t, ctx);
    return ludus(box, t, ctx, t.type);
  };
})();
