// What the islanders say, and how they understand what you type. Every claim they make comes from their own reads.
(function (g) {
  const pick = a => a[Math.floor(Math.random() * a.length)], N = (G, i) => G.p(i).name;
  const why = (G, i, t) => { const w = G.s.why[i][t]; return w && G.s.S[i][t] > -.2 ? w.text : null; };
  const open = {
    grand: ['Let the table note this.', 'I shall be brief, which costs me something.', 'I have sat through worse evidence and still reached a verdict.', ''],
    blunt: ['Right.', 'I will say it, then.', 'No point dancing round it.', ''],
    dry: ['Purely as an observation.', 'I kept a tally.', 'Statistically, somebody here is lying.', ''],
    warm: ['I hate this bit, I really do.', 'No hard feelings, love.', 'I barely slept thinking about it.', ''],
    sly: ['Funny thing.', 'I notice what people leave out.', 'Nobody wants to mention it, so I will.', ''],
    nervous: ['Sorry, can I just say something?', 'I might be wrong about this.', 'Please don\'t all look at me.', ''],
  };
  const say = (G, i, t) => (pick(open[G.p(i).voice]) + ' ' + t).trim();
  const L = {
    accuse(G, i, t) {
      const X = N(G, t), w = why(G, i, t);
      if (w) return say(G, i, pick([`${X} ${w}. I can't get past that.`, `Look at ${X}, who ${w}.`, `My eye is on ${X}. ${X} ${w}.`, `Can ${X} explain something? Because ${X} ${w}.`, `${X} ${w}. That's where my vote is leaning.`]));
      return say(G, i, pick([`I have no proof, but something about ${X} sits wrong with me.`, `${X} has been very comfortable so far. Too comfortable.`, `If I had to choose now, I'd choose ${X}. Call it instinct.`, `Has anyone actually had a straight answer out of ${X}?`, `${X} agrees with whoever spoke last. I don't like it.`]));
    },
    defend(G, i, t) { const X = N(G, t); return say(G, i, pick([`I think we're wrong about ${X}.`, `Before we pile on ${X}, who started this? I'd look there.`, `${X} has played this straight, as far as I can see.`, `I'd put my own place on ${X} being a Keeper.`, `This is too easy. ${X} is being handed to us.`])); },
    rebut(G, i, f) {
      const X = N(G, f), w = G.read(i, f) > .1 && why(G, i, f);
      if (w) return say(G, i, pick([`${X} points at me? ${X} ${w}.`, `Ask why ${X} is so keen to name me. ${X} ${w}.`]));
      return say(G, i, pick([`I'm a Keeper, ${X}. Cast me out and you'll see it, a day too late.`, `Fair to ask, ${X}, but you're wrong, and the Wreckers will be delighted.`, `Check my votes, ${X}. I've nothing to hide in them.`, `I'd be suspicious of me too, ${X}. I'd still be wrong.`]));
    },
    hush(G, i, t) { const X = N(G, t), w = why(G, i, t); return w ? pick([`Between us, ${X} ${w}.`, `Keep your voice down. ${X} ${w}.`, `I keep coming back to ${X}, who ${w}.`]) : pick([`I can't read ${X} at all.`, `Watch ${X} tonight. Just watch.`, `Does ${X} seem nervous to you?`]); },
    agree(G, i, t) { return pick([`${N(G, t)}? I was about to say the same.`, `So it isn't only me. ${N(G, t)}, then.`, `If you go for ${N(G, t)}, I'm with you.`]); },
    farewell(G, i, sealed) {
      if (sealed) return pick(['I\'ll say nothing. You will have to live with not knowing.', 'What I am goes in the boat with me.']);
      return G.p(i).role === 'wrecker' ? pick(['Well. It was a lovely lie while it lasted. I am a Wrecker.', 'You took your time. I am a Wrecker.', 'Look around the table before you celebrate. I am a Wrecker.']) : pick(['I told you, and I told you again. I am a Keeper.', 'You have just done their work for them. I am a Keeper.', 'Remember who pushed for this. I am a Keeper.']);
    },
    night(G, i, t, mode) { const X = N(G, t); return mode === 'offer' ? pick([`We need another pair of hands. ${X} could lie to a mirror.`]) : pick([`${X} is thinking too clearly. Tonight.`, `Everyone likes ${X}. Nobody would see it coming.`, `I say ${X}. It won't lead back to us.`]); },
    // ---------- understanding typed messages ----------
    names(G, text, skip) {
      const words = text.toLowerCase().replace(/['’]s\b/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean), low = ' ' + words.join(' ') + ' ', near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } } return e + (a.length - i) + (b.length - j) <= 1; };
      return G.s.order.filter(i => { if (i === skip) return false; const n = N(G, i).toLowerCase(); return low.includes(' ' + n + ' ') || (n.length >= 5 && words.some(w => w.length >= 4 && near(w, n))); });
    },
    parse(G, me, text) {
      const t = text.toLowerCase().replace(/’/g, "'"), n = L.names(G, text, me).filter(i => G.p(i).alive), q = /\?/.test(t) || /^(who|what|why|how|do|does|is|are|did|can|should|will)\b/.test(t);
      const good = /\b(trust|innocent|clean|honest|vouch|safe|loyal|on our side)\b|\b(is|are|am) (definitely |surely )?a? ?keeper\b/.test(t), sus = /\b(wreckers?|suspect|suspicious|guilty|lying|liar|lies|vote|dodgy|shady|sus|cast out|traitor|blame|against|get rid|off with|don't trust|dont trust)\b/.test(t);
      const neg = /\b(not|isn't|isnt|never|don't|dont|doesn't|no way|can't|cant|leave)\b/.test(t);
      let st = 0; if (/don't trust|dont trust|not trust|never trust|can't trust|cant trust|(not|isn't|isnt) (innocent|clean|honest|safe|loyal|a keeper)/.test(t)) st = 1; else if (good) st = -1; else if (sus) st = neg ? -1 : 1;
      return { n, q, st, t, pact: /\b(alliance|ally|team up|work together|pact|stick together|deal|have my back)\b/.test(t), who: /\b(who|anyone|your read|what do you think)\b/.test(t), self: /\bare you\b/.test(t) && /\b(wrecker|keeper|lying|guilty|one of them)\b/.test(t), claim: /\bi('m| am) (a |not a |innocent|clean|honest)/.test(t), whyq: /\bwhy\b/.test(t), hi: /^(hi|hey|hello|morning|evening|alright)\b/.test(t), sorry: /\b(sorry|apolog)/.test(t), lantern: /\blantern\b/.test(t) };
    },
    opinion(G, b, t, h) {
      const v = G.read(b, t), X = N(G, t), w = why(G, b, t);
      if (v > .9) return `${X}? Near the top of my list.` + (w ? ` ${X} ${w}.` : ' I can\'t shake the feeling.');
      if (v > .25) return `I'm uneasy about ${X}.` + (w ? ` ${X} ${w}.` : ' Nothing I could prove.');
      if (v > -.35) return pick([`${X} could be either. I'd like to hear more at the table.`, `I go back and forth on ${X}.`]);
      return pick([`I'd say ${X} is a Keeper. I'd be surprised to be wrong.`, `${X} is one of the few I'd turn my back on.`]);
    },
    converse(G, b, h, text) {
      const s = G.s, m = L.parse(G, h, text), H = N(G, h), v = G.read(b, h), t = m.n.find(i => i !== b), cold = v > .9, about = m.n.includes(b);
      if (m.self) return pick([`I'm a Keeper, ${H}. Your turn. Are you?`, `No. And I'd say no either way, so watch my votes instead.`, `Keeper, start to finish. Why, who has been talking?`]);
      if (m.pact) {
        if (v < .35) { (s.pacts[b] ||= {})[h] = 1; return pick([`Done. I keep my vote off you, you keep yours off me.`, `All right, ${H}. We compare notes every afternoon. Don't make me regret it.`]); }
        return pick([`Not yet. ${why(G, b, h) ? `People say things about you, and my own notes say you're the one who "${why(G, b, h)}".` : 'I don\'t know you well enough.'}`, `Pacts are what Wreckers ask for, ${H}.`]);
      }
      if (t && m.st && !m.q) {
        const L1 = ((s.ledger[h] ||= {})[t] ||= {}), old = L1[b];
        if (old && Math.sign(old) !== m.st) { G.bump(b, h, .5, `changed their story about ${N(G, t)} in front of me`); L1[b] = m.st; return `That isn't what you told me before, ${H}. I do remember these things.`; }
        if (!old) G.hear(b, h, t, m.st, 1.5); L1[b] = m.st;
        const r = G.read(b, t), X = N(G, t);
        if (cold) return `You would say that. Right now I'm more worried about you than ${X}.`;
        if (m.st > 0) return r > .3 ? pick([`${X}, yes. ${why(G, b, t) ? `${X} ${why(G, b, t)}.` : 'I had the same feeling.'} Say it at the table and I'll back you.`, `Good, it isn't only me. Let's see if ${X} squirms tonight.`]) : pick([`${X}? I hadn't seen it that way. I'll watch.`, `You'll need more than that to move me on ${X}. But I heard you.`]);
        return r > .5 ? `You trust ${X}? I don't, and I'd be careful who you vouch for.` : `Noted. I'm inclined to agree about ${X}.`;
      }
      if (about && m.st > 0) { G.bump(b, h, .35, 'came to me in private and accused me to my face'); return pick([`Say that at the table, then, and see who it hurts.`, `Me? Somebody has got to you, ${H}. Who was it?`]); }
      if (t) return L.opinion(G, b, t, h);
      if (/\b(me|about me)\b/.test(m.t) && m.q) return v > .5 ? `Honestly? You worry me. ${why(G, b, h) ? `In my notes you're the one who "${why(G, b, h)}".` : 'It\'s only a feeling.'}` : v > -.2 ? `I haven't decided about you, ${H}. That's better than most get.` : `You're one of the few I'd trust, ${H}.`;
      if (m.lantern) return `If I had the storm lantern I wouldn't tell you, and if you have it, don't tell me.`;
      if (m.who || m.whyq || (m.q && m.st)) {
        if (cold && Math.random() < .6) return `I'd rather keep that to myself around you, ${H}.`;
        const [a, c] = G.reads(b).filter(i => i !== h); return `${N(G, a)} first. ${why(G, b, a) ? `${N(G, a)} ${why(G, b, a)}.` : 'More instinct than evidence.'}${c && v < .2 ? ` After that, ${N(G, c)}.` : ''}`;
      }
      if (m.claim) return v > .4 ? `Everybody says that, ${H}. Your votes will say it better.` : `I believe you. I'd still like to see you prove it at the table.`;
      if (m.sorry) { G.bump(b, h, -.1); return `Forgotten. Mostly.`; }
      if (m.hi) return pick([`${H}. Shut the door, the wind carries voices. What do you want to know?`, `Hello, ${H}. Social call, or are you counting votes?`]);
      return pick([`Hm. Give me a name, ${H}. Who do you think it is?`, `Maybe so. What I want to know is where your vote is going.`, `That could mean anything on this island. Who are you worried about?`]);
    },
    table(G, h, text) {
      const s = G.s, m = L.parse(G, h, text), H = N(G, h), bot = i => !G.p(i).human && G.p(i).alive, answer = (i, x) => { G.line(i, x, h); s.spoke[i] = (s.spoke[i] || 0) + 1; };
      const others = G.alive().filter(bot);
      if (m.n.length && m.st && !m.q) {
        const t = m.n[0]; G.claim(h, t, m.st, true);
        if (bot(t)) answer(t, m.st > 0 ? L.rebut(G, t, h) : `Thank you, ${H}. I won't forget that.`);
        const o = others.filter(i => i !== t).sort((a, b) => Math.abs(G.read(b, t)) + G.p(b).talk * .5 - Math.abs(G.read(a, t)) - G.p(a).talk * .5 + Math.random() - .5)[0];
        if (o) { const same = Math.sign(G.read(o, t)) === m.st; answer(o, same ? (m.st > 0 ? L.agree(G, o, t) + (why(G, o, t) ? ` ${N(G, t)} ${why(G, o, t)}.` : '') : `I'm with ${H} on this. ${N(G, t)} is no Wrecker.`) : (m.st > 0 ? L.defend(G, o, t) : L.accuse(G, o, t))); G.mark(o, t, same ? m.st : -m.st); for (const l of G.alive()) G.hear(l, o, t, same ? m.st : -m.st, .6); }
        return;
      }
      const d = m.n.find(bot);
      if (d) { const about = m.n.find(i => i !== d); return answer(d, about ? L.opinion(G, d, about, h) : m.st || m.self || m.whyq ? L.rebut(G, d, h) : `I'm listening, ${H}. If you want my read: ${N(G, G.reads(d)[0])}.`); }
      if (m.claim) { const o = pick(others); for (const l of others) G.bump(l, h, G.read(l, h) > .5 ? .03 : -.08); return o && answer(o, G.read(o, h) > .3 ? `A Wrecker would use the same words, ${H}.` : `I believe ${H}, for what it's worth.`); }
      if (m.who || m.q) { for (const o of others.sort((a, b) => G.p(b).talk - G.p(a).talk + Math.random() - .5).slice(0, 2)) { s.spoke[o] = (s.spoke[o] || 0) + 1; G.claim(o, G.reads(o)[0], 1); } return; }
      const o = pick(others); if (o) answer(o, pick([`Put a name to it, ${H}. Who do you mean?`, `That's a lot of words with nobody in them, ${H}.`]));
    },
  };
  g.Lines = L;
})(typeof window !== 'undefined' ? window : globalThis);
