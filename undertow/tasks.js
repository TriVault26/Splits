// Eight touch tasks. Each gets an element and a finish(score 0-100) callback, and returns a clean-up function.
(function (g) {
  const $ = (r, s) => r.querySelector(s), rnd = n => Math.floor(Math.random() * n), shuf = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const loop = f => { let id, last = performance.now(), on = true; const t = n => { if (!on) return; const d = Math.min(.05, (n - last) / 1000); last = n; f(d); if (on) id = requestAnimationFrame(t); }; id = requestAnimationFrame(t); return () => { on = false; cancelAnimationFrame(id); }; };
  const SYM = ['M12 3a2 2 0 1 0 .1 0M12 7v14M7 11h10M4 15q2 6 8 6t8-6', 'M3 12q7-8 14 0q-7 8-14 0M17 12l4-4v8zM7 11h.1', 'M12 3v18M12 5l7 9h-7M4 18h16', 'M7 21h10l-1-12H8zM9 9V5h6v4M10 13h4', 'M12 4a8 8 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0M12 4v4M12 16v4M4 12h4M16 12h4', 'M5 7h14v12H5zM5 7l14 12M19 7L5 19', 'M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z', 'M6 20V9q0-5 6-5t6 5v11M6 13h12M6 17h12'];
  const T = {
    signal: { name: 'Answer the signal', how: 'Watch the flags, then repeat the order. It gets longer each time. You may slip once.', time: 60, run(r, fin) {
      r.innerHTML = `<p class="big-line" id="sg">Watch</p><div class="flags">${[0, 1, 2, 3].map(i => `<button class="flag f${i}" data-i="${i}" aria-label="Flag ${i + 1}"></button>`).join('')}</div>`;
      let seq = [rnd(4), rnd(4)], at = 0, live = false, slips = 0, dead = false, best = 0; const F = [...r.querySelectorAll('.flag')], ts = [], later = (f, t) => ts.push(setTimeout(f, t));
      const lit = i => { F[i].classList.add('on'); g.Snd.note(i); later(() => F[i].classList.remove('on'), 260); };
      const show = add => { if (dead) return; live = false; if (add) seq.push(rnd(4)); $(r, '#sg').textContent = 'Watch'; seq.forEach((x, k) => later(() => lit(x), 600 + k * 480)); later(() => { live = true; at = 0; $(r, '#sg').textContent = `Your turn: ${seq.length} flags`; }, 600 + seq.length * 480); };
      F.forEach(f => f.onpointerdown = () => { if (!live) return; const i = +f.dataset.i; lit(i); if (i !== seq[at]) { g.Snd.bad(); if (slips++) { dead = true; live = false; return fin(best); } live = false; return later(() => show(false), 700); } if (++at === seq.length) { best = Math.min(100, (seq.length - 2) * 17); live = false; if (best >= 100) return fin(100); later(() => show(true), 500); } });
      show(true); return { stop: () => { dead = true; ts.forEach(clearTimeout); }, score: () => best };
    } },
    winch: { name: 'Haul the cargo net', how: 'Hold the winch to pull and let go to slacken. Keep the needle inside the moving band.', time: 24, run(r, fin) {
      r.innerHTML = `<div class="gauge"><i class="zone"></i><b class="needle"></b></div><button class="hold">Hold to haul</button><p class="big-line" id="wp">0% hauled</p>`;
      let y = .3, v = 0, t = 0, ok = 0, held = false; const b = $(r, '.hold'); b.onpointerdown = e => { held = true; b.setPointerCapture?.(e.pointerId); }; b.onpointerup = b.onpointercancel = () => held = false; b.oncontextmenu = e => e.preventDefault();
      const stop = loop(d => { t += d; v += ((held ? 1.5 : -1.3) - v * 1.6) * d; y = Math.max(0, Math.min(1, y + v * d)); if (y === 0 || y === 1) v = 0; const c = .5 + .3 * Math.sin(t * .9) + .1 * Math.sin(t * 2.3), inb = Math.abs(y - c) < .12; if (inb) ok += d; $(r, '.zone').style.bottom = (c - .12) * 100 + '%'; const n = $(r, '.needle'); n.style.bottom = y * 100 + '%'; n.classList.toggle('in', inb); $(r, '#wp').textContent = Math.min(100, Math.round(ok / 17 * 100)) + '% hauled'; if (ok >= 17) fin(100); });
      return { stop, score: () => Math.min(100, Math.round(ok / 17 * 100)) };
    } },
    soundings: { name: 'Take soundings', how: 'Tap the depths in order from 1 to 20. Wrong taps cost you two seconds.', time: 40, run(r, fin) {
      let n = 1, pen = 0; const t0 = Date.now(); r.innerHTML = `<p class="big-line" id="sn">Find 1</p><div class="grid5">${shuf([...Array(20)].map((_, i) => i + 1)).map(i => `<button data-i="${i}">${i}</button>`).join('')}</div>`;
      const sc = () => n > 20 ? Math.max(55, Math.round(110 - ((Date.now() - t0) / 1000 + pen - 14) * 2)) : Math.max(0, Math.round((n - 1) * 2.7 - pen));
      r.querySelectorAll('.grid5 button').forEach(b => b.onpointerdown = () => { if (+b.dataset.i === n) { b.classList.add('hit'); g.Snd.tap(); n++; $(r, '#sn').textContent = 'Find ' + Math.min(20, n); if (n > 20) fin(Math.min(100, sc())); } else if (+b.dataset.i > n) { pen += 2; g.Snd.bad(); } }); return { stop() { }, score: sc };
    } },
    steer: { name: 'Bring the boat in', how: 'Drag left and right to steer. Miss the rocks and pick up the drifting barrels.', time: 28, run(r, fin) {
      r.innerHTML = `<canvas class="seaway" width="340" height="420"></canvas><p class="big-line" id="st">Hull sound</p>`; const c = $(r, 'canvas'), x = c.getContext('2d'); let bx = 170, tx = 170, t = 0, next = 0, hits = 0, got = 0, tot = 0, things = [], flash = 0;
      const mv = e => { const b = c.getBoundingClientRect(); tx = Math.max(18, Math.min(322, (e.clientX - b.left) / b.width * 340)); }; c.onpointerdown = e => { c.setPointerCapture?.(e.pointerId); mv(e); }; c.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') mv(e); };
      const stop = loop(d => {
        t += d; next -= d; flash -= d; bx += (tx - bx) * Math.min(1, d * 9); const sp = 150 + t * 6; if (next < 0) { next = Math.max(.32, .75 - t * .014); const rock = Math.random() < .72; things.push({ x: 20 + Math.random() * 300, y: -30, rock, r: rock ? 16 + Math.random() * 14 : 11 }); }
        for (const o of things) { o.y += sp * d; if (!o.gone && Math.hypot(o.x - bx, (o.y - 360) * .7) < o.r + 9) { o.gone = 1; if (o.rock) { hits++; flash = .25; g.Snd.thud(); g.Snd.buzz(60); } else { got++; g.Snd.good(); } $(r, '#st').textContent = `${got} barrels, ${hits} knocks`; } if (!o.rock && o.y > 460 && !o.c) { o.c = 1; } } things = things.filter(o => o.y < 480);
        x.fillStyle = flash > 0 ? '#8d3b3a' : '#1d6068'; x.fillRect(0, 0, 340, 420); x.strokeStyle = '#ffffff22'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const y = (i * 52 + t * sp) % 460 - 20; x.beginPath(); x.moveTo(i * 71 % 300, y); x.quadraticCurveTo(i * 71 % 300 + 18, y - 7, i * 71 % 300 + 36, y); x.stroke(); }
        for (const o of things) if (!o.gone) { if (o.rock) { x.fillStyle = '#e4ebdc55'; x.beginPath(); x.ellipse(o.x, o.y + 4, o.r + 5, o.r * .8, 0, 0, 7); x.fill(); x.fillStyle = '#12282d'; x.beginPath(); x.moveTo(o.x - o.r, o.y + 8); x.lineTo(o.x - o.r * .4, o.y - o.r * .8); x.lineTo(o.x + o.r * .5, o.y - o.r * .5); x.lineTo(o.x + o.r, o.y + 8); x.fill(); } else { x.fillStyle = '#e0a34a'; x.fillRect(o.x - 9, o.y - 11, 18, 22); x.fillStyle = '#7a4a1f'; x.fillRect(o.x - 10, o.y - 6, 20, 3); x.fillRect(o.x - 10, o.y + 4, 20, 3); } }
        x.save(); x.translate(bx, 360); x.rotate((tx - bx) * .004); x.fillStyle = '#eee6d6'; x.beginPath(); x.moveTo(0, -28); x.quadraticCurveTo(16, -6, 11, 24); x.lineTo(-11, 24); x.quadraticCurveTo(-16, -6, 0, -28); x.fill(); x.fillStyle = '#cf4534'; x.fillRect(-7, -4, 14, 15); x.restore();
      }); return { stop, score: () => Math.max(0, Math.min(100, Math.round(60 + got * 7 - hits * 13))), full: true };
    } },
    cipher: { name: 'Break the cipher', how: 'Turn the wheel until the letters become a real word, then lock it in. Three words.', time: 50, run(r, fin) {
      const W = shuf(['ANCHOR', 'HARBOUR', 'LANTERN', 'COMPASS', 'STORM', 'RUDDER', 'BARNACLE', 'MARINER', 'SEXTANT', 'HALYARD', 'BEACON', 'DRIFTWOOD', 'KEELHAUL', 'SALVAGE', 'CURRENT']); let k = 0, off = 0, pts = 0, t0; const show = () => { r.querySelector('.word').textContent = [...W[k]].map(c => String.fromCharCode(65 + (c.charCodeAt(0) - 65 + off + 26) % 26)).join(''); };
      r.innerHTML = `<p class="big-line" id="cp">Word 1 of 3</p><p class="word"></p><div class="wheel"><button id="cl" aria-label="Turn back">&#8592;</button><button id="cr" aria-label="Turn on">&#8594;</button></div><button class="hold" id="ck">Lock it in</button>`;
      const next = () => { off = (4 + rnd(18)) % 26; t0 = Date.now(); $(r, '#cp').textContent = `Word ${k + 1} of 3`; show(); }; const turn = d => { off = (off + d + 26) % 26; g.Snd.tap(); show(); }; $(r, '#cl').onclick = () => turn(-1); $(r, '#cr').onclick = () => turn(1);
      $(r, '#ck').onclick = () => { if (off === 0) { g.Snd.good(); pts += Math.max(20, 34 - Math.max(0, (Date.now() - t0) / 1000 - 8)); if (++k === 3) return fin(Math.min(100, Math.round(pts))); next(); } else { g.Snd.bad(); pts = Math.max(0, pts - 5); } }; next(); return { stop() { }, score: () => Math.round(pts) };
    } },
    cargo: { name: 'Match the crates', how: 'Turn over two crates at a time and pair the marks. Fewer turns and more speed score higher.', time: 60, run(r, fin) {
      const D = shuf([...SYM.keys(), ...SYM.keys()]); let open = [], done = 0, turns = 0, tm; const t0 = Date.now(); r.innerHTML = `<div class="crates">${D.map((_, i) => `<button data-i="${i}" aria-label="Crate ${i + 1}"></button>`).join('')}</div>`; const B = [...r.querySelectorAll('button')], hide = () => { open.forEach(o => { B[o].innerHTML = ''; B[o].classList.remove('up'); }); open = []; };
      B.forEach((b, i) => b.onpointerdown = () => { if (b.classList.contains('up')) return; if (open.length === 2) { clearTimeout(tm); hide(); } b.classList.add('up'); b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${SYM[D[i]]}"/></svg>`; g.Snd.tap(); open.push(i); if (open.length === 2) { turns++; if (D[open[0]] === D[open[1]]) { open.forEach(o => B[o].classList.add('hit')); open = []; g.Snd.good(); if (++done === 8) fin(Math.max(55, Math.min(100, Math.round(118 - (turns - 8) * 2 - (Date.now() - t0) / 1000 * .5)))); } else tm = setTimeout(hide, 750); } }); return { stop: () => clearTimeout(tm), score: () => done * 6 };
    } },
    strongbox: { name: 'Crack the strongbox', how: 'Drag round the dial and listen. The bar fills as you near a notch. Set it at the fullest point, three times.', time: 45, run(r, fin) {
      r.innerHTML = `<p class="big-line" id="sb">Notch 1 of 3</p><div class="dial"><i></i></div><div class="near"><i></i></div><button class="hold" id="set">Set the notch</button>`; const d = $(r, '.dial'); let a = 0, tg = rnd(360), k = 0, pts = 0, lt = 0; const off = () => Math.abs((a - tg + 540) % 360 - 180);
      const mv = e => { const b = d.getBoundingClientRect(); a = (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI + 450) % 360; up(); }, up = () => { d.style.setProperty('--a', a + 'deg'); const n = Math.max(0, 1 - off() / 80); $(r, '.near i').style.width = n * n * 100 + '%'; if (Math.abs(a - lt) > 7) { lt = a; g.Snd.tap(); if (off() < 8) g.Snd.buzz(12); } };
      d.onpointerdown = e => { d.setPointerCapture?.(e.pointerId); mv(e); }; d.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') mv(e); }; $(r, '#set').onclick = () => { const o = off(); if (o > 25) { g.Snd.bad(); pts = Math.max(0, pts - 4); return; } pts += 34 - Math.max(0, o - 3) * 1.1; g.Snd.good(); if (++k === 3) return fin(Math.min(100, Math.round(pts))); tg = (tg + 90 + rnd(180)) % 360; $(r, '#sb').textContent = `Notch ${k + 1} of 3`; up(); }; up(); return { stop() { }, score: () => Math.round(pts) };
    } },
    bail: { name: 'Bail the boat', how: 'Tap left and right in turn to throw the water out. Keep it below the red line.', time: 20, run(r, fin) {
      r.innerHTML = `<div class="tub"><i class="water"></i><b></b></div><div class="wheel"><button id="bl">Left</button><button id="br">Right</button></div><p class="big-line" id="bt">Keep it dry</p>`; let w = .45, t = 0, dry = 0, side = 0; const tap = s => { if (s === side) return; side = s; w = Math.max(0, w - .045); g.Snd.tap(); }; $(r, '#bl').onpointerdown = () => tap(1); $(r, '#br').onpointerdown = () => tap(2);
      const stop = loop(d => { t += d; w = Math.min(1, w + d * (.17 + t * .008 + .06 * Math.sin(t * 2))); if (w < .55) dry += d; $(r, '.water').style.height = w * 100 + '%'; $(r, '#bt').textContent = `${Math.round(dry)} seconds dry`; }); return { stop, score: () => Math.min(100, Math.round(dry / 18.5 * 100)) };
    } },
  };
  g.Tasks = T;
  // Runs one task with a countdown. done(score) is called exactly once.
  g.playTask = (id, root, done, cap = 99) => {
    const t = T[id], secs = Math.min(cap, t.time); let h, over = false; root.innerHTML = `<div class="timebar"><i></i></div><div class="arena"></div>`; const end = performance.now() + secs * 1000, bar = $(root, '.timebar i');
    const fin = s => { if (over) return; over = true; clearInterval(iv); h?.stop(); done(Math.max(0, Math.min(100, Math.round(s)))); };
    const iv = setInterval(() => { const l = end - performance.now(); bar.style.width = Math.max(0, l / secs / 10) + '%'; if (l <= 0) fin(h.score()); }, 100); h = t.run($(root, '.arena'), fin);
    return () => { over = true; clearInterval(iv); h?.stop(); };
  };
})(window);
