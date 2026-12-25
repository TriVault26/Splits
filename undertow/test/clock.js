// node test/clock.js [games]  Nobody ever taps: how long can a quick game take if every clock runs out?
require('../cast.js'); require('../lines.js'); require('../engine.js');
const { Game } = Undertow, t = [], N = +process.argv[2] || 400; let w = 0;
for (let k = 0; k < N; k++) { const g = Game.create([{ id: 'a', name: 'Al', look: [] }, { id: 'b', name: 'Bo', look: [] }], 'any', 'quick'); let sec = 0, i = 0; while (g.s.phase !== 'end') { if (++i > 300) throw Error('stuck in ' + g.s.phase); sec += g.clock(); g.expire(); g.view('a'); g.view('b'); } t.push(sec / 60); if (g.s.winners.side === 'wrecker') w++; }
t.sort((a, b) => a - b); console.log(`If every clock runs out: typical ${t[N >> 1].toFixed(1)} min, 9 in 10 under ${t[Math.floor(N * .9)].toFixed(1)}, longest ${t[N - 1].toFixed(1)}. Wreckers win ${(100 * w / N).toFixed(0)}%.`);
