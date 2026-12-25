// node test/sim.js [games]  Plays whole games with random human input, checks the rules hold and reports balance.
require('../cast.js'); require('../lines.js'); require('../engine.js');
const assert = require('assert'), { Game } = Undertow, G = +process.argv[2] || 1000, PACE = process.argv[3] || 'full';
const rnd = a => a[Math.floor(Math.random() * a.length)];
const T = ['I think X is a wrecker', 'I trust X', 'who do you suspect?', 'are you a wrecker?', 'want to form an alliance?', 'I am a keeper', 'what about X?', 'asdf', 'X is not a wrecker', 'why?', 'X was in the crew that got fouled', 'I saw a light under X\'s door', 'X', 'yes', 'X, why did you vote that way?', 'X and X are working together'];
let W = 0, days = 0, ends = 0, wv = 0, v = 0, base = 0, hi = 0, sealed = 0, survivors = 0;
for (let k = 0; k < G; k++) {
  const auto = k % 2; // odd games: humans handed to autopilot, measuring bot-only balance
  let g = Game.create([{ id: 'a', name: 'Al', look: [0,0,0,0,0,0,0] }, { id: 'b', name: 'Bo', look: [0,0,0,0,0,0,0] }], rnd(['any', 'any', 'one', 'both', 'none']), PACE);
  let steps = 0, last = -1;
  while (g.s.phase !== 'end') {
    assert(++steps < 900, 'stuck in ' + g.s.phase);
    if (g.s.n !== last) { last = g.s.n; g = new Game(JSON.parse(JSON.stringify(g.s)));
      if (g.s.phase === 'result' && g.s.reveal.out) { const vs = g.s.reveal.votes, al = vs.length; for (const x of vs) if (g.p(x.by).role === 'keeper') { v++; if (g.p(x.for).role === 'wrecker') wv++; }
        if (!g.p('a').alive && !g.p('b').alive) hi++; }
      for (const id of ['a', 'b']) { const w = g.view(id), txt = JSON.stringify(w); if (/undefined|NaN/.test(txt)) assert.fail(txt.slice(Math.max(0, txt.search(/undefined|NaN/) - 60)).slice(0, 100));
        if (g.p(id).alive && g.p(id).role === 'keeper' && g.s.phase !== 'end') for (const p of w.players) if (p.alive && p.id !== id) assert(!p.role, 'leaked role');
        if (g.p(id).alive && g.s.phase !== 'end') for (const p of w.players) if (g.p(p.id).sealed) assert(p.role === undefined || g.p(id).role === 'wrecker', 'leaked sealed'); } }
    if (auto) { g.p('a').away = g.p('b').away = true; g.s.done.a = 1; g.check(); continue; }
    for (const id of ['a', 'b']) {
      const w = g.view(id), al = w.players.filter(p => p.alive && p.id !== id), f = g.s.phase, X = rnd(al)?.name;
      if (f === 'end') break;
      if (f === 'talk') { g.act(id, { type: 'visit', q: Math.floor(Math.random() * 6) }); for (const p of al) if (Math.random() < .3) g.act(id, { type: 'chat', t: p.id, text: rnd(T).replace('X', X) }); }
      if (f === 'council' && Math.random() < .7) g.act(id, { type: 'say', text: rnd(T).replace('X', X) });
      if (f === 'haul') g.act(id, { type: 'score', score: Math.random() * 100, foul: Math.random() < .3 });
      if (f === 'offer') g.act(id, { type: 'answer', yes: Math.random() < .5 });
      if (f === 'choice') g.act(id, { type: 'pick', t: rnd(['end', 'on']) });
      if (f === 'vote' || f === 'night') for (let z = 0; z < 60 && (!g.s.picks[id] || (Array.isArray(g.s.picks[id]) && g.s.picks[id].length < 2)); z++) g.act(id, { type: 'pick', t: rnd(al).id });
      g.act(id, { type: 'ready' });
    }
  }
  const s = g.s; days += s.day; if (auto) { ends++; if (s.winners.side === 'wrecker') W++; survivors += g.alive().length; }
}
// Names and stances the parser must get right
{ const g = Game.create([{ id: 'a', name: 'Al', look: [] }], 'none'), n = g.p('n0').name, P = t => Lines.parse(g, 'a', t);
  for (const [t, st] of [[`${n} is a wrecker`, 1], [`I trust ${n}`, -1], [`I don't trust ${n}`, 1], [`${n} is not a wrecker`, -1], [`vote ${n.toLowerCase()}`, 1], [`${n} is a keeper`, -1], [`${n} was in the crew that got fouled`, 1], [`I saw a light under ${n}'s door`, 1]]) { const r = P(t); assert.equal(r.st, st, t); assert(r.n.includes('n0'), t); } }
console.log(`${PACE}: ${G} games ok. Bot-only: Wreckers win ${(100 * W / ends).toFixed(0)}%. Avg days ${(days / G).toFixed(1)}. Keeper votes landing on a Wrecker ${(100 * wv / v).toFixed(0)}%.`);
