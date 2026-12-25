// Undertow rules engine. Runs on the host's phone only. State is plain JSON so it can be saved.
// Bots never read another player's true role unless they are both Wreckers.
(function (g) {
  const PLACES = ['The galley', 'The lamp room', 'The boathouse', 'The chart room', 'The cliff path', 'The bell tower'];
  const TASKS = ['signal', 'winch', 'soundings', 'steer', 'cipher', 'cargo', 'strongbox', 'bail'];
  const CREWS = ['Port', 'Starboard', 'Bow'];
  const LAST = 5, MSGS = 10, SAYS = 6;
  let R = Math.random;
  const pick = a => a[Math.floor(R() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gauss = () => (R() + R() + R() + R() - 2) * 1.2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const by = (a, f) => a.reduce((m, x) => { const v = f(x); return m === null || v > m[0] ? [v, x] : m; }, null)?.[1];

  class Game {
    constructor(s) {
      this.s = s; // Games saved before the table talk was rebuilt lack these.
      s.raised ||= {}; s.topics ||= []; s.spoke ||= {}; s.said ||= {};
      if (s.reveal?.out && !s.reveal.outs) s.reveal.outs = [{ id: s.reveal.out, role: s.reveal.role, words: s.reveal.words }];
    }
    static create(humans, fate, pace) {
      const players = {}, bots = shuf(g.CAST).slice(0, 24 - humans.length);
      for (const h of humans) players[h.id] = { id: h.id, name: h.name, job: 'Player', human: true, look: h.look, bold: .5, sharp: .7, herd: .3, talk: .5, voice: 'dry' };
      bots.forEach((b, i) => players['n' + i] = { ...b, id: 'n' + i, human: false });
      const s = { v: 2, quick: pace === 'quick', players, order: shuf(Object.keys(players)), day: 1, phase: 'roles', done: {}, chest: 0, S: {}, why: {}, acc: [], votes: [], heat: {}, ledger: {}, pacts: {}, clues: {}, dm: [], tasks: shuf(TASKS), takes: [], recruits: 0, n: 0 };
      for (const id in players) Object.assign(players[id], { alive: true, role: 'keeper' });
      const hs = humans.map(h => h.id), ns = Object.keys(players).filter(i => !hs.includes(i));
      let w;
      if (fate === 'both') w = hs.slice(); else if (fate === 'one') w = [pick(hs)]; else if (fate === 'none') w = []; else w = shuf(Object.keys(players)).slice(0, 3);
      w = w.concat(shuf(ns).filter(i => !w.includes(i))).slice(0, 3);
      w.forEach(i => players[i].role = 'wrecker');
      for (const a in players) { s.S[a] = {}; s.why[a] = {}; s.clues[a] = []; for (const b in players) if (a !== b) s.S[a][b] = gauss() * .3; }
      return new Game(s);
    }
    p(i) { return this.s.players[i]; }
    // Quick games cast out two and take two at a time while the island is still crowded.
    outs() { return this.s.quick && !this.s.final && this.alive().length >= 8 ? 2 : 1; }
    takes() { const s = this.s; return s.quick && s.mode === 'take' && this.alive().length - this.wreckers().length >= 7 ? 2 : 1; }
    limit(k) { return this.s.quick ? { visits: 2, msgs: 6 }[k] : { visits: 3, msgs: MSGS }[k]; }
    victims() { const d = this.s.dawn || {}; return d.victims || (d.victim ? [d.victim] : []); }
    alive() { return this.s.order.filter(i => this.p(i).alive); }
    wreckers() { return this.alive().filter(i => this.p(i).role === 'wrecker'); }
    humans() { return Object.keys(this.s.players).filter(i => this.p(i).human); }
    bots() { return this.alive().filter(i => !this.p(i).human || this.p(i).away); }
    // Who must act before this phase ends. Once every human is out, any one of them can move things on.
    required() {
      const s = this.s, h = this.humans().filter(i => !this.p(i).away);
      if (s.phase === 'offer') return h.filter(i => i === s.offer);
      return h.filter(i => this.p(i).alive);
    }

    // ---------- what each mind believes ----------
    bump(l, t, d, why) {
      if (l === t || !this.p(l).alive) return;
      const sh = .5 + this.p(l).sharp * .7, s = this.s;
      s.S[l][t] = clamp(s.S[l][t] + d * sh, -3.5, 4);
      if (why && d > 0) { const a = Array.isArray(s.why[l][t]) ? s.why[l][t] : s.why[l][t] = [], o = a.find(w => w.k === why.k && w.x === why.x && w.c === why.c); if (o) { o.d = Math.max(o.d, d); o.day = s.day; } else { a.push({ ...why, d, day: s.day, d1: s.day }); if (a.length > 5) a.sort((x, y) => y.d - x.d).pop(); } }
    }
    trust(l, who) { return 1 / (1 + Math.exp(this.s.S[l][who] || 0)); }
    // The suspicion a bot acts on. Wreckers shield each other but otherwise reason like everyone else.
    read(l, t) {
      let v = this.s.S[l][t];
      if (this.p(l).role === 'wrecker' && this.p(t).role === 'wrecker') v -= 1.4;
      if (this.s.pacts[l]?.[t]) v -= .6;
      return v;
    }
    reads(l) { return this.alive().filter(t => t !== l).sort((a, b) => this.read(l, b) - this.read(l, a)); }
    hear(l, sp, t, st, k = 1) {
      if (l === sp) return;
      if (l === t) { this.bump(l, sp, st > 0 ? .3 * k : -.2 * k, st > 0 ? { k: 'point' } : null); return; }
      const agree = Math.sign(this.s.S[l][t]) === Math.sign(st);
      this.bump(l, t, st * .22 * k * this.trust(l, sp) * (1.4 - this.p(l).sharp * .5));
      this.bump(l, sp, agree ? -.03 : .05);
    }
    mark(sp, t, st) { this.s.acc.push({ day: this.s.day, s: sp, t, st }); if (st > 0) this.s.heat[t] = (this.s.heat[t] || 0) + 1; }

    // ---------- phases ----------
    go(ph) {
      const s = this.s; s.phase = ph; s.done = {}; s.picks = {}; s.n++;
      const f = this['on_' + ph]; if (f) f.call(this);
    }
    on_haul() {
      const s = this.s, a = shuf(this.alive());
      s.task = s.tasks[(s.day - 1) % s.tasks.length];
      const k = a.length >= 12 ? 3 : 2; s.crews = CREWS.slice(0, k).map((name, c) => ({ name, ids: a.filter((_, i) => i % k === c) }));
      s.scores = {}; s.fouls = [];
    }
    endHaul() {
      const s = this.s; s.lantern = null; s.exposedLantern = false;
      for (const i of this.alive()) {
        const p = this.p(i);
        if (!p.human || s.scores[i] == null) { s.scores[i] = Math.round(clamp(45 + p.sharp * 25 + gauss() * 22, 5, 100)); if ((!p.human || p.away) && p.role === 'wrecker' && R() < .28) s.fouls.push(i); }
      }
      let best = null;
      for (const c of s.crews) {
        c.avg = Math.round(c.ids.reduce((t, i) => t + s.scores[i], 0) / c.ids.length);
        c.fouled = c.ids.some(i => s.fouls.includes(i));
        c.gold = Math.round(c.avg * 12 * (c.fouled ? .4 : 1) / 10) * 10 * (s.crews.length === 3 ? 1 : 1.5); s.chest += c.gold;
        if (c.fouled) (s.fouled ||= []).push({ day: s.day, name: c.name, ids: c.ids });
        if (!c.fouled && (!best || c.avg > best.avg)) best = c;
        if (c.fouled) for (const l of this.alive()) for (const t of c.ids) if (t !== l) this.bump(l, t, .4 * 6 / c.ids.length * (c.ids.includes(l) ? 1.15 : 1), { k: 'crew', c: c.name, n: c.ids.length });
      }
      if (best) s.lantern = by(best.ids, i => s.scores[i]);
      s.exposedLantern = s.fouls.length > 0; s.bestCrew = best?.name || null;
      this.go('haulResult');
    }
    on_talk() {
      const s = this.s; s.place = {}; s.over = {}; s.visits = {}; s.chats = {}; s.used = {};
      const b = shuf(this.bots().filter(i => !this.p(i).human)); const np = Math.min(6, Math.max(2, Math.ceil(b.length / 3)));
      b.forEach((i, k) => s.place[i] = k % np);
      for (let q = 0; q < np; q++) {
        const here = b.filter(i => s.place[i] === q); if (here.length < 2) continue;
        // Private bot-to-bot talk is real: what is overheard changes minds too.
        const [x, y] = here, t = this.reads(x).find(i => i !== y); if (!t) continue;
        const u = this.reads(y).find(i => i !== x);
        s.over[q] = [{ who: x, text: g.Lines.hush(this, x, t) }, { who: y, text: u === t ? g.Lines.agree(this, y, t) : g.Lines.hush(this, y, u) }];
        this.hear(y, x, t, 1, .8); this.hear(x, y, u, 1, .8);
      }
    }
    endTalk() {
      // Islanders compare notes. Telling two people opposite things about the same person can catch up with you.
      const s = this.s;
      for (const h in s.ledger) for (const t in s.ledger[h]) {
        const L = s.ledger[h][t], up = Object.keys(L).filter(b => L[b] > 0 && this.p(b).alive), dn = Object.keys(L).filter(b => L[b] < 0 && this.p(b).alive);
        if (up.length && dn.length && R() < .6) {
          const a = pick(up), b = pick(dn);
          this.bump(a, h, .8, { k: 'two', x: t, y: b }); this.bump(b, h, .8, { k: 'two', x: t, y: a });
          delete s.ledger[h][t];
        }
      }
      this.go('council');
    }
    on_council() { const s = this.s; for (const k in s.heat) s.heat[k] *= .35; s.log = []; s.rounds = 0; s.said = {}; s.spoke = {}; s.revote = null; s.reveal = null; s.tallied = 0; s.lastSp = null; g.Lines.start(this); this.round(s.quick ? 7 : 8); }
    line(who, text, to) { this.s.log.push({ who, text, to: to || null }); }
    round(n) { this.s.rounds++; for (let k = 0; k < n; k++) g.Lines.beat(this); }
    claim(i, t, st) { this.mark(i, t, st); for (const l of this.alive()) this.hear(l, i, t, st, .45 + this.p(i).bold * .4); }
    choose(i, c) {
      const s = this.s, p = this.p(i), w = this.wreckers(), cand = c.filter(t => t !== i);
      if (p.role === 'wrecker') { // a doomed partner is worth more as cover
        const top = by(cand, t => s.heat[t] || 0);
        if (w.includes(top) && s.heat[top] >= 3 && R() < .85) return top;
      }
      return by(cand, t => this.read(i, t) + (s.heat[t] || 0) * .16 * (.4 + p.herd) + gauss() * .35);
    }
    on_vote() { const s = this.s; s.cand = s.revote || this.alive(); }
    endVote() {
      const s = this.s, v = {};
      for (const i of this.alive()) v[i] = s.picks[i] && !this.p(i).away ? s.picks[i] : this.choose(i, s.cand);
      const n = {}; for (const i in v) n[v[i]] = (n[v[i]] || 0) + 1;
      const m = Math.max(...Object.values(n)), tied = Object.keys(n).filter(t => n[t] === m);
      s.reveal = { votes: shuf(Object.keys(v)).map(i => ({ by: i, for: v[i] })), tally: n, tied: null, out: null, lots: false, again: !!s.revote };
      s.votes.push({ day: s.day, v });
      if (this.outs() === 2) { // the two most named go; lots settle a tie
        const rank = shuf(Object.keys(n)).sort((a, b) => n[b] - n[a]).slice(0, 2), next = Object.values(n).sort((a, b) => b - a);
        s.reveal.lots = next.length > 2 && next[1] === next[2]; return this.castOut(rank, v);
      }
      if (tied.length > 1 && !s.revote) { s.reveal.tied = tied; s.revote = tied; return this.go('result'); }
      if (tied.length > 1) s.reveal.lots = true;
      this.castOut([pick(tied)], v);
    }
    castOut(ids, v) {
      const s = this.s; s.revote = null; for (const out of ids) this.learnVote(out, v, ids);
      s.reveal.outs = ids.map(out => { const p = this.p(out); p.alive = false; p.fate = 'Cast out'; p.outDay = s.day; p.sealed = !!s.final; return { id: out, role: s.final ? null : p.role, words: p.human ? null : g.Lines.farewell(this, out, !!s.final) }; });
      s.reveal.out = ids[0]; this.go('result');
    }
    learnVote(out, v, outs) {
      const s = this.s, bad = this.p(out).role === 'wrecker';
      for (const l of this.alive()) {
        if (l === out) continue;
        for (const t of this.alive()) {
          if (t === l || outs.includes(t)) continue;
          if (v[t] === l) this.bump(l, t, s.pacts[l]?.[t] ? 1.2 : .25, { k: s.pacts[l]?.[t] ? 'broke' : 'voteme' });
          const pub = s.acc.filter(a => a.day === s.day && a.s === t);
          const acc = pub.filter(a => a.st > 0).map(a => a.t);
          if (acc.length && !acc.includes(v[t])) this.bump(l, t, .12, { k: 'switch', x: acc[0] });
          if (s.final) continue; // roles stay sealed at the end, so nothing more is learned
          const stood = s.acc.some(a => a.s === t && a.t === out && a.st < 0), early = s.acc.some(a => a.s === t && a.t === out && a.st > 0 && a.day < s.day);
          if (bad) {
            if (v[t] === out) this.bump(l, t, early ? -.55 : -.25); else if (!outs.includes(v[t])) this.bump(l, t, .25, { k: 'off', x: out });
            if (stood) this.bump(l, t, .8, { k: 'stood', x: out });
          } else {
            if (acc.includes(out)) this.bump(l, t, .16, { k: 'led', x: out });
            if (stood) this.bump(l, t, -.35);
          }
        }
      }
      for (const h of this.alive()) if (this.p(h).human && !s.said[h]) for (const l of this.alive()) if (l !== h && R() < .4) this.bump(l, h, .15, { k: 'silent' });
    }
    afterResult() {
      const s = this.s;
      if (s.revote) return this.go('vote');
      if (!s.final && !this.wreckers().length) return this.go('end');
      if (this.wreckers().length === this.alive().length || this.alive().length <= 2) return this.go('end');
      if (s.final) return this.go('choice');
      if (this.alive().length <= LAST) return this.go('lastlight');
      this.go('night');
    }
    on_lastlight() { this.s.final = true; }
    on_night() {
      const s = this.s, w = this.wreckers(); s.offer = null;
      s.mode = w.length === 1 && s.recruits < (s.quick ? 1 : 3) && this.alive().length >= 8 ? 'offer' : 'take';
      s.advice = w.filter(i => !this.p(i).human).map(i => { const t = this.prey(i, s.mode); return { who: i, t, text: g.Lines.night(this, i, t, s.mode) }; });
    }
    prey(i, mode, skip = []) {
      const s = this.s, c = this.alive().filter(t => this.p(t).role !== 'wrecker' && !skip.includes(t));
      if (mode === 'offer') return by(c, t => -(s.heat[t] || 0) * .4 + R() + (this.p(t).sharp - .5));
      const w = this.wreckers();
      return by(c, t => {
        const onto = s.acc.filter(a => a.s === t && a.st > 0 && w.includes(a.t)).length, today = s.acc.some(a => a.s === t && a.day === s.day && a.t === i && a.st > 0);
        // Take dangerous, well-liked people. Leave the ones the island already suspects. Avoid pointing at yourself.
        return onto * .4 + this.p(t).sharp * .8 - (s.heat[t] || 0) * .3 - (today ? .6 : 0) - (s.exposedLantern && t === s.lantern ? 9 : 0) + R() * .9;
      });
    }
    endNight() {
      const s = this.s, w = this.wreckers(), n = {}, k = this.takes();
      for (const i of w) { const h = this.p(i).human && !this.p(i).away; const ts = h ? [].concat(s.picks[i]) : [s.advice.find(a => a.who === i)?.t || this.prey(i, s.mode)]; if (!h && k === 2) ts.push(this.prey(i, s.mode, ts)); for (const t of ts) if (t) n[t] = (n[t] || 0) + (h ? 1.5 : 1); }
      // A light seen under a door is a hint, never proof.
      for (const i of this.alive()) {
        const h = this.p(i).human && !this.p(i).away, t = h ? s.picks[i] : R() < .15 ? by(this.alive().filter(t => t !== i), t => this.read(i, t) + R()) : null;
        if (!t || this.p(i).role === 'wrecker') continue;
        const seen = R() < (this.p(t).role === 'wrecker' ? .45 : .12), nm = this.p(t).name;
        if (h) s.clues[i].push({ day: s.day, t, seen, text: seen ? `You saw a light moving under ${nm}'s door after midnight.` : `${nm}'s door stayed dark all night.` });
        this.bump(i, t, seen ? .9 : -.3, seen ? { k: 'light' } : null);
      }
      const rank = shuf(Object.keys(n)).sort((a, b) => n[b] - n[a]).slice(0, k), t = rank[0];
      if (s.mode === 'offer') {
        s.recruits++; s.offer = t;
        if (this.p(t).human && !this.p(t).away) return this.go('offer');
        return this.answer(R() < .75);
      }
      const gone = rank.filter(t => t !== s.lantern); this.morning(gone, gone.length < rank.length ? 'lantern' : 'taken');
    }
    answer(yes) { const s = this.s, p = this.p(s.offer); if (yes) { p.role = 'wrecker'; p.turned = s.day; } s.offerSaid = yes; this.morning([], 'quiet'); }
    morning(victims, how) {
      const s = this.s; s.dawn = { victims, how }; s.takes.push({ day: s.day, victims, how });
      for (const victim of victims) {
        const V = this.p(victim), last = s.acc.filter(a => a.s === victim && a.st > 0 && a.day >= s.day - 1).map(a => a.t);
        V.alive = false; V.fate = 'Taken'; V.outDay = s.day;
        for (const l of this.alive()) for (const t of new Set(last)) if (this.p(t).alive) this.bump(l, t, .25, { k: 'last', x: victim });
      }
      s.day++; this.go('dawn');
    }
    afterDawn() { const s = this.s; if (this.wreckers().length === this.alive().length) return this.go('end'); this.go(this.alive().length <= LAST ? 'lastlight' : 'haul'); }
    endChoice() {
      const s = this.s, c = {};
      for (const i of this.alive()) c[i] = this.p(i).human && !this.p(i).away ? s.picks[i] : this.p(i).role === 'wrecker' ? 'end' : Math.max(...this.alive().filter(t => t !== i).map(t => this.read(i, t))) > (s.quick ? 1.1 : .55) ? 'on' : 'end';
      s.choices = c;
      if (Object.values(c).every(x => x === 'end')) return this.go('end');
      s.day++; this.go('council');
    }
    on_end() { const w = this.wreckers(); this.s.winners = { side: w.length ? 'wrecker' : 'keeper', ids: w.length ? w : this.alive() }; }

    // ---------- input ----------
    act(id, m) {
      const s = this.s, p = this.p(id); if (!p?.human || !m) return;
      const text = String(m.text || '').trim().slice(0, 200), t = typeof m.t === 'string' && Object.hasOwn(s.players, m.t) ? m.t : null;
      if (m.type === 'dm') { const o = this.humans().find(i => i !== id); if (text && o && this.p(o).alive === p.alive) { s.dm.push({ who: id, text }); s.dm = s.dm.slice(-60); } return; }
      if (p.alive) {
        if (m.type === 'pick') {
          if (s.done[id]) return;
          const c = s.phase === 'vote' ? s.cand.filter(i => i !== id) : s.phase === 'night' ? this.alive().filter(i => i !== id && (p.role !== 'wrecker' || this.p(i).role !== 'wrecker')) : null;
          if (c?.includes(t)) {
            if (s.phase === 'night' && p.role === 'wrecker' && this.takes() === 2) { const a = Array.isArray(s.picks[id]) ? s.picks[id] : []; s.picks[id] = a.includes(t) ? a.filter(x => x !== t) : [...a, t].slice(-2); } else s.picks[id] = t;
          }
          if (s.phase === 'choice' && ['end', 'on'].includes(m.t)) s.picks[id] = m.t;
          return;
        }
        if (m.type === 'visit' && s.phase === 'talk') { const v = s.visits[id] ||= [], q = +m.q; if (Object.values(s.place).includes(q) && !v.includes(q) && v.length < this.limit('visits')) v.push(q); return; }
        if (m.type === 'chat' && s.phase === 'talk' && text && t && s.visits[id]?.includes(s.place[t]) && (s.used[id] || 0) < this.limit('msgs')) {
          s.used[id] = (s.used[id] || 0) + 1; const c = (s.chats[id] ||= {})[t] ||= [];
          c.push({ me: 1, text }); c.push({ text: g.Lines.converse(this, t, id, text) }); return;
        }
        if (s.phase === 'council' && m.type === 'say' && text && (s.said[id] || 0) < SAYS) {
          s.said[id] = (s.said[id] || 0) + 1; this.line(id, text); return g.Lines.table(this, id, text);
        }
        if (s.phase === 'council' && m.type === 'more' && s.rounds < (s.quick ? 3 : 5)) return this.round(5);
        if (s.phase === 'offer' && m.type === 'answer' && id === s.offer) return this.answer(!!m.yes);
        if (s.phase === 'haul' && m.type === 'score') { if (s.done[id]) return; s.scores[id] = clamp(Math.round(+m.score || 0), 0, 100); if (m.foul && p.role === 'wrecker') s.fouls.push(id); s.done[id] = 1; return this.check(); }
      }
      if (m.type === 'ready' && s.phase !== 'end' && s.phase !== 'offer') {
        if (p.alive && (['vote', 'choice', 'night'].includes(s.phase)) && (!s.picks[id] || (Array.isArray(s.picks[id]) && s.picks[id].length < 2))) return;
        if (p.alive && s.phase === 'haul') return;
        s.done[id] = 1; this.check();
      }
    }
    setAway(id, away) { const p = this.p(id); if (p) { p.away = away; if (away) this.check(); } }
    check() {
      const s = this.s, req = this.required(); if (s.phase === 'end') return;
      if (s.phase === 'offer' && !req.length) return this.answer(false);
      if (req.length ? !req.every(i => s.done[i]) : !this.humans().some(i => s.done[i])) return;
      ({ roles: () => this.go('haul'), dawn: () => this.afterDawn(), haul: () => this.endHaul(), haulResult: () => this.go('talk'), talk: () => this.endTalk(), council: () => this.go('vote'), vote: () => this.endVote(), result: () => this.afterResult(), night: () => this.endNight(), lastlight: () => this.go('council'), choice: () => this.endChoice() })[s.phase]();
    }

    // Exactly what one player is allowed to know. Nothing secret leaves the host except through here.
    view(id) {
      const s = this.s, me = this.p(id), all = !me.alive || s.phase === 'end', bad = me.role === 'wrecker';
      const players = s.order.map(i => { const p = this.p(i); const o = { id: i, name: p.name, job: p.job, look: p.look, human: p.human, alive: p.alive, fate: p.fate || null, outDay: p.outDay || null };
        if (i === id || all || (bad && p.role === 'wrecker') || (!p.alive && p.fate === 'Cast out' && !p.sealed) || p.fate === 'Taken') o.role = p.role; if (p.turned && o.role && (all || i === id)) o.turned = p.turned; return o; });
      const waiting = this.required().filter(i => !s.done[i]).map(i => this.p(i).name);
      const v = { n: s.n, me: id, phase: s.phase, day: s.day, chest: s.chest, final: !!s.final, quick: !!s.quick, players, done: !!s.done[id], waiting, clues: s.clues[id], dm: s.dm, canDm: this.humans().length > 1 && this.humans().every(i => this.p(i).alive === me.alive),
        lantern: s.lantern === id && ['haulResult', 'talk', 'council', 'vote', 'result', 'night'].includes(s.phase), pick: s.picks?.[id] || null, votes: s.votes, acc: s.acc.map(a => ({ day: a.day, s: a.s, t: a.t, st: a.st })), pacts: Object.keys(s.pacts).filter(b => s.pacts[b][id]) };
      const f = s.phase;
      if (f === 'offer' && id !== s.offer) { v.phase = 'night'; v.done = true; v.waiting = ['the tide']; v.mode = 'wait'; }
      if (f === 'haul') Object.assign(v, { task: s.task, crews: s.crews.map(c => ({ name: c.name, ids: c.ids })) });
      if (f === 'haulResult') Object.assign(v, { task: s.task, crews: s.crews, bestCrew: s.bestCrew, scores: Object.fromEntries(Object.entries(s.scores).filter(([i]) => this.p(i).human)), lanternWas: bad && s.exposedLantern ? s.lantern : null });
      if (f === 'talk') { const vis = s.visits[id] || []; Object.assign(v, { places: [...new Set(Object.values(s.place))].sort().map(q => ({ q, name: PLACES[q], open: vis.includes(q) || !me.alive, ids: Object.keys(s.place).filter(i => s.place[i] === q), over: vis.includes(q) || !me.alive ? s.over[q] || [] : [] })), chats: s.chats[id] || {}, left: this.limit('msgs') - (s.used[id] || 0), visitsLeft: this.limit('visits') - vis.length }); }
      if (f === 'council' || f === 'vote') Object.assign(v, { log: s.log, rounds: s.rounds, saysLeft: SAYS - (s.said[id] || 0), heat: s.heat });
      if (f === 'vote') v.cand = s.cand, v.revote = !!s.revote, v.outs = this.outs();
      if (f === 'council') v.asked = s.asked === id, v.maxRounds = s.quick ? 3 : 5;
      if (f === 'result') v.reveal = s.reveal;
      if (f === 'night') { v.mode = bad && me.alive ? s.mode : 'watch'; v.need = bad && me.alive ? this.takes() : 1; if (bad && me.alive) { v.advice = s.advice; v.partnerPicks = this.wreckers().filter(i => i !== id && this.p(i).human).map(i => ({ who: i, t: [].concat(s.picks[i] || []) })); v.lanternAt = s.exposedLantern ? s.lantern : null; } }
      if (f === 'dawn') { v.dawn = { victims: this.victims(), how: s.dawn.how }; if (bad || !me.alive) v.offerSaid = s.mode === 'offer' ? { t: s.offer, yes: s.offerSaid } : null; }
      if (f === 'choice') v.alive = this.alive();
      if (f === 'council' && s.final) v.choices = s.choices || null;
      if (f === 'end') Object.assign(v, { winners: s.winners, takes: s.takes, choices: s.choices || null });
      return v;
    }
  }
  g.Undertow = { Game, PLACES, seed: f => R = f };
})(typeof window !== 'undefined' ? window : globalThis);
