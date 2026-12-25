// node test/talk.js [games]  Measures how repetitive the round table is, and prints one sample council.
require('../cast.js'); require('../lines.js'); require('../engine.js');
const { Game } = Undertow, N = +process.argv[2] || 60; let same = 0, near = 0, lines = 0, councils = 0, best = null;
for (let k = 0; k < N; k++) {
  const g = Game.create([{ id: 'a', name: 'Alpha', look: [] }, { id: 'b', name: 'Beta', look: [] }], 'any', k % 2 ? 'quick' : 'full'), names = new RegExp('\\b(' + g.s.order.map(i => g.p(i).name).join('|') + ')\\b', 'g');
  g.p('a').away = g.p('b').away = true; const past = [];
  while (g.s.phase !== 'end') {
    if (g.s.phase === 'council') { g.round(4); g.round(4); councils++; const now = new Set();
      for (const l of g.s.log) { const key = l.text.replace(names, '@'); lines++; if (now.has(key)) same++; else if (past.slice(-2).some(p => p.has(key))) near++; now.add(key); } past.push(now); if (g.s.day === 3) best = g.s.log.map(l => `${g.p(l.who).name}: ${l.text}`); }
    g.s.done.a = 1; g.check(); }
}
console.log(best.join('\n')); console.log(`\n${councils} councils, ${lines} lines. Same sentence twice in one council: ${(100 * same / lines).toFixed(1)}%. Heard in the last two councils: ${(100 * near / lines).toFixed(1)}%.`);
