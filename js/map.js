/* French Lessons: the road to Paris. A painted map under mist; finished activities clear the way. */
(() => {
  'use strict';
  const F = window.FL, { $, $$, esc, fx } = F;
  const M = window.MAPS = {
    y7: { src: 'img/map/y7.webp', path: [[1, 95], [6, 92.5], [15, 90.5], [26, 88], [36, 84.5], [46, 82], [56, 80], [68, 78], [80, 76], [89, 73.5], [95, 69], [97.5, 61], [96, 54], [90, 49.5], [83, 48.5], [74, 50.5], [65, 53], [57, 53], [46, 50], [36, 47], [24, 45], [12, 42.5], [6, 38], [3.5, 32.5], [5, 27], [10, 23.5], [17, 22.7], [27, 24], [38, 27], [50, 28.5], [60, 28], [72, 25.5], [83, 24], [90, 21.5]], at: [0, 3, 6, 12, 17, 23, 29, 33], stops: [[16, 79], [50, 68], [83, 62], [57, 45], [20, 32], [52, 19], [90, 13]] },
    y6: { src: 'img/map/y6.webp', path: [[4, 99], [4.5, 93], [1.5, 87], [1, 81], [3, 75.5], [8, 71], [14, 69], [20, 68.5], [30, 70], [38, 70], [45, 67.5], [48, 63], [47.5, 58.5], [46.5, 56.5], [50, 55.5], [57, 54.5], [62, 51], [63.5, 47.5], [66, 45], [62, 43], [58, 40.5], [55, 37.5], [55.5, 35], [59, 32.5], [61.5, 30.5], [61.5, 28.5], [60.5, 26.7], [66, 26.3], [74, 26.8], [80, 25.5], [84.5, 22], [84.5, 19], [82, 16], [80, 14.5], [85, 13.2], [90, 12.5]], at: [0, 7, 14, 18, 22, 26, 31, 35], stops: [[14, 78], [34, 62], [49, 46], [70, 38], [47, 26], [72, 21], [90, 11]] },
    y2: { src: 'img/map/y2.webp', path: [[1, 97], [4, 93.5], [10, 93], [20, 93.5], [28, 91.5], [33, 87], [34, 83], [40, 83], [50, 83.5], [60, 82], [66, 78], [68.5, 73], [67.5, 68.5], [74, 66.5], [82, 63], [88, 58], [89, 53], [87, 48], [81, 43.5], [72, 42.3], [64, 44.5], [57, 49], [50, 54], [40, 57.5], [28, 56], [22.5, 52], [28, 56], [40, 57.5], [50, 54], [57, 49], [64, 44.5], [66, 42], [58, 40], [54.3, 37], [56, 33.5], [50, 28.5], [46, 24.5], [52, 26.8], [62, 27], [70, 25], [74, 22], [80, 21], [86, 19.5], [86, 18]], at: [0, 6, 12, 18, 25, 34, 39, 43], stops: [[15, 80], [48, 72], [72, 54], [36, 45], [76, 36], [59, 18], [86, 12]] }
  };
  const STORY = window.STORY = {
    y6: { title: 'La route de Paris', text: 'A thick mist has rolled over France and hidden the road to Paris. Gaston the pigeon is somewhere inside it, eating everybody’s baguettes. Every activity you finish clears more of the road. Follow it to the Eiffel Tower.', stops: [
      ['Le port', 'You start in the harbour with Hugo and Manon. To get past the harbour master, you have to say who everyone is.'],
      ['Le village', 'The market is open. Hugo is hungry, Manon is thirsty and the whole family is here. Who has what?'],
      ['Le château', 'Somebody at the château has seen Gaston. Describe the suspects to the guard.'],
      ['La ferme de lavande', 'The farmer will lend you a car if you can talk about what everyone does all day.'],
      ['Les Alpes', 'The mist is thickest up here. Work out where everybody is going before the cable car leaves.'],
      ['L’aqueduc', 'Paris is close. Make your plans: what are you going to do when you get there?'],
      ['Paris', 'The last of the mist. Use everything you have learnt to reach the top of the tower.']] },
    y7: { title: 'La nuit sur la route de Paris', text: 'The mist is back, and this time it came at night. The lanterns on the road to Paris have gone out and the Eiffel Tower is dark. Gaston was the last bird seen near the switch. Every activity you finish clears the road and brings the light closer.', stops: [
      ['La gare', 'The last train has gone and nobody will give you a straight answer. Ask better questions.'],
      ['Le collège', 'The school is locked for the night. Three families of verbs open three doors.'],
      ['Le restaurant', 'Warm windows at last. Order dinner before Gaston reaches the bread.'],
      ['Le moulin', 'The miller will let you cross the river, once you have done what you must.'],
      ['Le château', 'You have to spend the night in a ruined castle. Keep to your routine.'],
      ['Le canal', 'Morning on the water. Tell the lock-keeper everything that happened yesterday.'],
      ['La tour Eiffel', 'You are here. Use the past, the present and the future to switch the lights back on.']] },
    y2: { title: 'La route de Paris', text: 'Mist has covered the road to Paris. Every game you play blows some of it away. Can you find the Eiffel Tower?', stops: [
      ['La maison', 'Knock on the red door. Say hello!'], ['Le jardin', 'The flowers have lost their names. What colour are they?'], ['La ferme', 'Who is hiding in the mist? Listen for the animals.'], ['La cabane', 'Everyone here has a pet. What have you got?'], ['Le village', 'Meet all the families in the village.'], ['La fête', 'It is a birthday party. How old is everybody?'], ['La tour Eiffel', 'You are nearly there. Tell everyone all about you.']] }
  };
  const mist = new Image(); mist.src = 'img/map/mist.webp';
  const lerp = (a, b, k) => a + (b - a) * k;
  /* Progress 0 to 7 → a place along the road (an index into the path, with a fraction) */
  const along = (m, p) => { const i = Math.min(6, Math.floor(p)), k = Math.min(1, p - i); return lerp(m.at[i], m.at[i + 1], k); };
  const point = (m, a) => { const i = Math.max(0, Math.min(m.path.length - 2, Math.floor(a))), k = a - i, P = m.path; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; };
  const isDone = l => window.FLAPP.progress(l);
  const total = g => { let p = 0; for (const l of FLAPP.list(g)) { const f = isDone(l); if (f > 0) p = Math.max(p, l.n - 1 + f); } return p; };
  const fracs = g => FLAPP.list(g).map(isDone);

  function paint(cv, m, p, fr) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    if (mist.complete && mist.naturalWidth) { c.globalAlpha = .97; c.drawImage(mist, 0, 0, W, H); c.globalAlpha = 1; } else { c.fillStyle = 'rgba(245,248,252,.95)'; c.fillRect(0, 0, W, H); }
    c.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, s = 1) => { const X = x * W / 100, Y = y * H / 100, R = r * W / 100, g = c.createRadialGradient(X, Y, R * .25, X, Y, R); g.addColorStop(0, `rgba(0,0,0,${s})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); };
    const end = along(m, p); for (let a = 0; a <= end + .001; a += .25) { const [x, y] = point(m, a); hole(x, y, 8); } hole(...point(m, end), 9);
    m.stops.forEach((s, i) => { const f = fr ? fr[i] || 0 : Math.max(0, Math.min(1, p - i)); if (f > 0) { hole(s[0], s[1], 7 + 11 * f, .5 + .5 * f); if (f >= 1) hole(s[0], s[1], 17); } });
    if (p >= 6.95) { hole(50, 50, 110); hole(50, 50, 110); }
  }
  /* opts: from (animate), stops (show numbered stops), local (lesson number to zoom to) */
  F.mapView = (host, g, o = {}) => {
    const m = M[g], now = total(g), from = o.from == null ? now : o.from, fr = fracs(g);
    host.innerHTML = `<div class="map"><img src="${m.src}" alt="A painted map of the road to Paris, partly hidden by mist"><canvas width="900" height="600"></canvas>${o.stops ? m.stops.map((s, i) => i >= FLAPP.list(g).length ? '' : `<a class="stop ${fr[i] >= 1 ? 'done' : ''} ${Math.floor(now) === i ? 'here' : ''}" href="#/${g}/${i + 1}" style="left:${s[0]}%;top:${s[1]}%"><b>${i + 1}</b><span>${esc(STORY[g].stops[i][0])}</span></a>`).join('') : ''}<img class="rider" src="img/game/scooter.webp" alt=""></div>`;
    const cv = $('canvas', host), rider = $('.rider', host), set = p => { paint(cv, m, p, from === now ? fr : null); const [x, y] = point(m, along(m, p)), [x2] = point(m, Math.min(m.path.length - 1.001, along(m, p) + .3)); rider.style.left = x + '%'; rider.style.top = y + '%'; rider.classList.toggle('flip', x2 < x - .2); };
    const start = () => { if (from >= now) return set(now); fx('mist'); const t0 = performance.now(), D = 2200; const step = t => { if (!cv.isConnected) return; const k = Math.max(0, Math.min(1, (t - t0) / D)), e = 1 - Math.pow(1 - k, 3); set(lerp(from, now, e)); if (k < 1) requestAnimationFrame(step); else paint(cv, m, now, fr); }; set(from); requestAnimationFrame(step); };
    if (o.local) { const s = m.stops[o.local - 1], mp = $('.map', host), z = 2.1; mp.style.transformOrigin = '0 0'; mp.style.transform = `scale(${z}) translate(${-Math.max(0, Math.min(100 - 100 / z, s[0] - 50 / z))}%,${-Math.max(0, Math.min(100 - 100 / z, s[1] - 50 / z))}%)`; }
    if (mist.complete) start(); else { mist.onload = start; set(from); }
  };
  F.mapTotal = total;
  F.mapCrop = l => { const m = M[l.group], s = m.stops[l.n - 1], z = 3.4; const q = v => Math.max(0, Math.min(100, (v - 50 / z) / (100 - 100 / z) * 100)); return `background-image:url(${m.src});background-size:${z * 100}% auto;background-position:${q(s[0])}% ${q(s[1])}%`; };
})();
