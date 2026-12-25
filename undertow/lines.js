// What the islanders say, and how they understand what you type.
// Every claim comes from the speaker's own evidence. The Reckoning runs as threads: someone opens a case,
// the accused answers that exact charge, others press, vouch or doubt, and then the talk moves on.
(function (g) {
  const pick = a => a[Math.floor(Math.random() * a.length)], N = (G, i) => G.p(i).name;
  // {T} the person discussed, {B} the person being answered, {X}/{Y} others in the evidence, {n} a number, {d} a day, {c} a crew.
  const B = {
    // Third-person phrases for private talk, following a name
    p_crew: ['was in the {c} crew when the work was fouled', 'was standing right there when the {c} rope was cut', 'worked the {c} crew on the day it went wrong'],
    p_point: ['came after me with nothing to back it up', 'named me and never said why', 'has had it in for me without a reason'],
    p_voteme: ['voted for me', 'wrote my name down on day {d}', 'tried to get me cast out'], p_broke: ['shook my hand and then voted for me', 'broke a pact with me'],
    p_switch: ['argued against {X} and then voted for somebody else', 'talked about {X} all evening and wrote a different name', 'says one name out loud and writes another'],
    p_off: ['never voted for {X}, who was a Wrecker', 'had a chance to vote for {X} and let a Wrecker off', 'went quiet on {X}, and {X} was a Wrecker'],
    p_stood: ['stood up for {X}, who was a Wrecker', 'told us all {X} was honest, and {X} was a Wrecker'], p_led: ['pushed hardest for {X}, who was a Keeper', 'talked us into losing {X}, a Keeper'],
    p_silent: ['sat through a whole Reckoning in silence', 'has been far too quiet at the table'], p_light: ['had a light moving under the door after midnight', 'was up and about long after the lamp was lit'],
    p_last: ['was the one {X} suspected just before {X} was taken', 'had the most to gain when {X} vanished'], p_two: ['told me {X} was guilty and told {Y} the opposite', 'has a different story about {X} for every listener'],
    p_story: ['changed their story about {X} in front of me', 'could not keep their story about {X} straight'], p_face: ['came to me in private and accused me to my face'], p_false: ['made a claim at the table that was not true', 'got caught out on a simple fact'],
    // The same evidence said across the table
    o_crew: ['{T}, you were in the {c} crew when that rope went. What did you see?', 'I made a list of who was in the {c} crew that day. {T}, you\'re on it.', 'Somebody in {c} had a knife out, and {T} was within arm\'s reach.', 'Can we go back to the {c} crew? {T}, talk me through your day.', '{n} people could have fouled that work. I\'ve crossed some off. I can\'t cross off {T}.', 'Ropes don\'t cut themselves. {T}, who was standing next to you in {c}?', 'I keep replaying the {c} job, and {T} is in every version of it.'],
    o_point: ['{T}, you threw my name out and never explained it. Explain it now.', 'I\'m still waiting to hear what {T} actually has on me.', 'People who point without a reason usually want us looking away. {T}, that\'s you.', '{T} went for me early. Keepers ask questions first.', 'You named me like you were reading it off a list, {T}. Whose list?'],
    o_voteme: ['{T}, you wrote my name on day {d}. I\'d like to know what I did.', 'I don\'t forget a vote. {T}, day {d}. Why me?', 'One of the votes against me was {T}\'s, and I know what I am, so that one was wrong.', '{T} tried to put me in the boat on day {d}. I take that personally.', 'You wanted me gone, {T}. Who told you to?'],
    o_broke: ['{T} and I had an agreement. Then I saw the votes.', 'You shook my hand, {T}. You shook my hand and wrote my name.', 'Ask {T} what a promise is worth on this island.'],
    o_switch: ['{T}, you spent a whole evening on {X} and then didn\'t vote for {X}. What changed?', 'Your mouth said {X} and your paper said something else, {T}.', 'I watch votes, not speeches, and {T}\'s didn\'t match on day {d}.', 'If you believed what you said about {X}, {T}, you\'d have voted for it.', 'Did someone get to you between the talking and the voting, {T}?', '{T} made a case against {X} and then abandoned it. That\'s a performance.'],
    o_off: ['When we got {X}, most of us had it right. {T}, you were looking the other way.', '{T}, where was your vote the night {X} went?', 'We caught a Wrecker in {X}, and {T} did nothing to help.', 'Everybody who missed {X} owes us a reason. {T}, you first.', 'A Wrecker would have noticed {X} was sinking and kept quiet. {T} kept quiet.', 'I went back over the {X} vote. {T}\'s name isn\'t where it should be.'],
    o_stood: ['{T}, you told us {X} was honest. {X} was a Wrecker.', 'Only one person spoke up for {X} that loudly, and it was {T}.', 'You don\'t defend a Wrecker by accident, {T}. Or do you?', 'I remember {T} fighting for {X}. I\'d like to forget it, but I can\'t.'],
    o_led: ['We lost {X} because {T} was so sure. {X} was one of us.', '{T}, you sold us {X}. What are you selling tonight?', 'Whoever steered us into {X} did the Wreckers a favour. That was you, {T}.', 'Being wrong happens. Being that certain and wrong, like {T} was about {X}, bothers me.', 'I followed {T} on {X} and I regret it.'],
    o_silent: ['{T}, you haven\'t given us a single name. Why not?', 'The easiest place to hide is behind other people talking. Isn\'t it, {T}?', 'I know what everyone here thinks except {T}.', '{T} is very good at listening. I\'d like to hear some talking.'],
    o_light: ['I was awake last night. {T}, so were you.', '{T}, there was a light under your door after midnight. What were you doing?', 'I wasn\'t going to say this, but I saw a lamp moving in {T}\'s room.', 'Did you sleep well, {T}? Because it didn\'t look like it from the corridor.'],
    o_last: ['{X} had doubts about you, {T}, and by morning {X} was gone.', 'Who had a reason to silence {X}? The person {X} was asking about. {T}.', '{X} said your name, {T}. Then we had an empty chair.', 'Either somebody is framing {T}, or {X} was right. I lean towards right.', 'The last thing I heard {X} worry about was {T}.'],
    o_two: ['{T} told me one thing about {X} and told {Y} another. We compared notes.', '{Y} and I had an interesting chat about what {T} says when nobody else is there.', 'Which is it, {T}? Is {X} guilty or not? You\'ve told us both.'],
    o_story: ['{T}\'s story about {X} changes with the weather.', 'Twice I\'ve asked {T} about {X}. Two different answers.'], o_face: ['{T} cornered me this afternoon and called me a liar. I\'d rather have it out here.', 'Say to the table what you said to me in private, {T}.'], o_false: ['{T} told this table something that wasn\'t true. I checked.', 'If {T} will bend a small fact, what about a big one?'],
    // The accused answers that charge
    a_crew: ['So were the rest of {c}. Did you ask them, {B}, or just me?', 'I had both hands on the rope. If I\'d cut it I\'d have gone in the water.', 'I was in {c}, yes. That makes me a witness, not a Wrecker.', 'I\'ve asked myself who it was all day, {B}. I was too busy working to see.', 'Fine, one in {n}. Those are my odds and I\'d still take them.'],
    a_point: ['I said what I felt, {B}. If I was wrong, I\'ll own it.', 'You want a reason? The way you\'re reacting now is a reason.', 'I put a name out because nobody else would.', 'It was a hunch. We\'ve all had one.'],
    a_voteme: ['I voted on what I knew then, {B}. I know a bit more now.', 'Nothing personal. You were hard to read, and you still are.', 'Yes, I voted for you. I\'d rather tell you than have you find out.', 'Somebody had to get my vote, {B}, and you hadn\'t convinced me.'],
    a_broke: ['I panicked. I\'m not proud of it, {B}.', 'The pact was with somebody I trusted. I stopped trusting you.'],
    a_switch: ['I listened, {B}. I heard a better argument and I changed my mind. Is that banned?', 'I still have doubts about {X}. I had bigger ones by the time we voted.', 'You\'d prefer I voted for someone I\'d gone cold on?', 'I didn\'t want to split the vote. That\'s all it was.'],
    a_off: ['I got {X} wrong. {X} fooled half this table, {B}.', 'If I\'d been in on it with {X}, I\'d have voted for {X} to look good. Think about it.', 'I had someone else in my sights that night. I missed. It happens.', 'I\'ve kicked myself over {X} ever since.'],
    a_stood: ['{X} lied to my face and I believed it. I feel sick about it.', 'I stood up for a friend. I was wrong. Being a fool isn\'t a crime, {B}.', 'Would a Wrecker really be that loud about {X}? I\'d have to be stupid.'],
    a_led: ['I was wrong about {X}, and I\'ve said so. How many of you voted with me?', 'I made one bad call out loud. Others made it quietly.', 'Don\'t put {X} on me alone, {B}. Count the votes.', 'I\'d take that one back if I could. I thought I had it.'],
    a_silent: ['I talk when I\'ve something to say.', 'I was listening, {B}. You should try it, people tell on themselves.', 'You want a name? I\'d rather give you a right one than a quick one.'],
    a_light: ['I couldn\'t sleep. Could you?', 'I was reading. There\'s not much else to do with a storm outside.', 'And what were you doing in the corridor, {B}?', 'I got up for water. That\'s the whole scandal.'],
    a_last: ['If I\'d wanted {X} gone, I\'d have picked a night that didn\'t point straight at me.', 'That\'s exactly how the Wreckers want you to think, {B}. They\'re framing me.', '{X} and I would have sorted it out today. Now I can\'t.', 'I liked {X}. We disagreed. That\'s all.'],
    a_two: ['I say different things because I think different things on different days.', 'I was testing you both. Now I know who talks.', 'Fine, I hedged. I don\'t know who to trust either.'], a_story: ['I changed my mind. It\'s allowed.', 'I learned something new, so the story changed.'], a_face: ['I\'d rather say it to your face than behind your back.', 'I stand by it, and at least I came to you first.'], a_false: ['I got muddled. We\'re all running on no sleep.', 'I misremembered. That\'s all, {B}.'],
    a_gut: ['A feeling? You\'d put me in the boat on a feeling, {B}?', 'Give me something I can answer. I can\'t answer a mood.', 'If you had anything, you\'d have said it.', 'I\'m a Keeper. I don\'t know how else to say it.', 'You\'re wrong, {B}, and tomorrow you\'ll be wrong with one fewer friend.', 'Look at how I\'ve voted. It\'s all there.', 'That\'s fair, I\'d wonder about me too. You\'d still be making a mistake.', 'Is that it? I was braced for something worse.', 'Odd that you\'d pick tonight to say so, {B}.'],
    // No evidence, by temperament
    g_grand: ['I shall name {T}, and I admit it is instinct rather than proof.', 'Something in {T}\'s manner offends my sense of truth.', 'I have watched {T} perform for days. It is a performance.', 'My verdict is provisional, but it is {T}.', '{T} has an answer ready before the question is finished. I find that instructive.'],
    g_blunt: ['{T}. Can\'t prove it. Don\'t like it.', 'I\'ll just say it. I think it\'s {T}.', '{T}\'s been riding along at the back. I don\'t trust passengers.', 'My gut says {T}, and my gut\'s kept me alive.', 'Somebody has to say a name. {T}.'],
    g_dry: ['By elimination, I arrive at {T}. The method is imperfect.', '{T} has said nothing I could check. That is a pattern.', 'If I list who has been useful, {T} is not on it.', 'I have {T} at slightly worse than even.', '{T} agrees with whoever spoke last. I counted.'],
    g_warm: ['I hate to say this, {T}, but you haven\'t seemed yourself.', '{T}, love, you went pale when the bell rang. Are you all right?', 'I like {T}. That\'s what worries me.', 'I wanted to give {T} the benefit of the doubt. I\'m running out of it.', 'You didn\'t eat this morning, {T}. Something on your mind?'],
    g_sly: ['Has anybody noticed what {T} never talks about?', '{T} laughs at the wrong moments. I collect that sort of thing.', 'Funny how nobody ever says {T}. I wonder who prefers it that way.', '{T} asked me a very careful question earlier. Too careful.', 'I\'d like {T} to tell us who they trust. Watch how long it takes.'],
    g_nervous: ['Please don\'t be angry, {T}, but I\'m a bit scared of you.', 'I might be wrong. I\'m probably wrong. Is it {T}?', 'I had a dream it was {T}. I know that isn\'t evidence.', 'Can someone else say it? No? All right. {T}.', 'I feel sick saying it, but {T} keeps looking at the door.'],
    // Following the thread
    press: ['And there\'s more. ', 'That doesn\'t cover it. ', 'I wasn\'t going to pile in, but ', 'While we\'re on {T}: ', 'Let me add to that. ', 'It isn\'t only that. '],
    second: ['{B} got there before me. I\'ve had {T} down for a while.', 'That answer was a bit neat, {T}.', 'I\'m with {B}. I didn\'t hear a denial, I heard a dodge.', 'You didn\'t actually answer {B}, {T}.', 'For what it\'s worth, that\'s two of us now.', 'I came in undecided on {T}. I\'m less undecided.', 'I\'d believe {T} more without the speech.', 'Same feeling here. I was hoping someone would say it first.'],
    vouch: ['I don\'t buy it. {T} has been straight with me.', 'You\'re wrong about {T}, and I\'ll say so even if it costs me.', 'We\'ve done this before, picked the easy name. {T} is the easy name.', 'I\'ve watched {T} too, {B}, and I see a frightened Keeper.', 'If {T} is a Wrecker I\'ll row the boat myself.', 'Hang on. Who gains if we lose {T}? Not us.', 'Leave {T} alone for a minute and look at who\'s enjoying this.'],
    fact: ['{T} voted for {X} when it mattered, and {X} was a Wrecker. That counts.', 'Day {d}. {T} voted {X}. {X} was a Wrecker. Why would {T} do that?', 'Forget the talk. {T} helped us get {X}.', 'You\'re going after somebody who put a vote on {X}, a real Wrecker.'],
    doubt: ['That\'s a fair answer, actually.', 'I could go either way on {T}. {B}, is that all you\'ve got?', 'I believe about half of that, {T}.', 'I don\'t know. If we\'re wrong again we can\'t afford it.', 'Honestly, {T}, I can\'t tell. That\'s the problem.', 'Let\'s not settle on the first name we hear.', 'That\'s not proof, {B}. It isn\'t nothing, either.'],
    unmoved: ['I heard you, {T}. My mind hasn\'t moved.', 'That\'s an answer to a question I didn\'t ask.', 'You\'ve had time to practise that one, {T}.', 'I\'ll sleep fine if I vote for you, {T}. That tells me something.', 'Then who, {T}? If not you, give us a name.'],
    backdown: ['All right. I had to ask, {T}.', 'I\'ll take that for tonight, {T}. Only tonight.', 'Maybe I\'ve got this wrong. Somebody else talk.', 'That\'s better than I expected, {T}. I\'ll hold my vote.'],
    onvouch: ['You\'re very quick to protect {T}, {B}.', 'That\'s a big promise to make for {T}, {B}. Why make it?', 'If {T} turns out to be a Wrecker, {B}, we\'ll be looking at you.', 'I hear you, {B}. I trust you more than I trust {T}, mind.', 'Fine, {B}. But then who?'],
    deflect: ['And since we\'re asking questions: ', 'Now let me ask you one. ', 'You first, though. ', 'Shall we talk about you instead? '],
    name: ['Then look at {T}, not me.', 'You want a name? {T}.', 'I\'d be asking {T} the same thing.', 'I\'ll tell you who I\'d vote for, and it\'s {T}.'],
    prod: ['{T}, you\'ve said nothing. Who are you voting for?', 'Can we hear from {T}? I\'d like a name.', 'What about you, {T}? You must have a theory.', '{T}, you\'re watching all this very closely. Share it with us.', 'I\'d like {T} to tell us who they trust least.'],
    prodded: ['Since you ask, it\'s {T}. I wanted to be surer first.', 'I\'ve been going back and forth. Tonight it\'s {T}.', 'All right. {T}. Happy?', 'I was keeping quiet because I\'ll be a target for saying it. {T}.', 'If you made me vote this minute, {T}.'],
    turn: ['Can we leave that there? ', 'We\'re going round in circles. ', 'Before we all fix on one name: ', 'I\'ve got a different question. ', 'While we argue about that, somebody else is relaxing. ', 'Nobody has mentioned this yet. '],
    tally: ['I count {n} people leaning towards {T}. If anyone objects, now is the time.', 'So it\'s {T}, is it? We should be sure.', 'Sounds like it\'s heading for {T}. That was quick. Too quick?', 'Before we vote: does anybody here really know {T} did it?'],
    // First words, drawn from what happened
    s_first: ['First night, and none of us knows anything. That won\'t stop us, will it?', '{n} liars at this table. Let\'s hear some voices.', 'I\'ll start, then. We\'ve one day of evidence and a lot of nerves.', 'Look at the person beside you. One in {d}.'],
    s_taken: ['There\'s {X}\'s empty chair. Nobody sit in it.', 'They took {X}. Ask yourselves why {X} and not you.', '{X} was sharp. That\'s why {X} is gone.', 'I keep thinking about {X}. {X} must have been close to something.', 'We owe {X} a better evening than the last one.'],
    s_quiet: ['Everybody\'s still here this morning. That should worry us more.', 'No one was taken. So what were they doing all night?', 'A quiet night. Somebody was protected, or somebody was recruited.'],
    s_good: ['We got {X}. It can be done. Let\'s do it again.', '{X} was a Wrecker, and {X} had friends. Who sat close to {X}?', 'One down with {X}. The rest are sweating, so watch their hands.'], s_bad: ['We sent {X} away and {X} was one of us. We can\'t keep doing that.', '{X} told us the truth and we didn\'t listen.', 'Somebody enjoyed losing {X}. I want to know who.'],
    s_end: ['No more nights. Just us, and one of us may be lying.', 'We\'re this close. I need to look each of you in the eye.', 'There\'s a lot of money in that chest and not many chairs left.'],
    yes: ['Thank you, {B}. I won\'t forget that.', 'I appreciate it, {B}. I was starting to feel alone here.', 'You won\'t regret saying that, {B}.', 'Good. That\'s one person using their head.'],
    vague: ['Who do you mean, {B}? Say a name.', 'I\'m not sure I follow, {B}. Is that aimed at someone?', 'Go on, {B}. Finish the thought.', 'Interesting. Does that change your vote, {B}?', 'You\'ve lost me, {B}. Who are you worried about?'],
    believe: ['I believe {B}, for what it\'s worth.', 'I\'ve no reason to doubt you, {B}. Yet.', 'I had you down as a Keeper already, {B}.'], disbelieve: ['A Wrecker would use the same words, {B}.', 'That\'s what everyone in the boat said, {B}.', 'Then help us, {B}. Give us somebody better.'],
    fix: ['That isn\'t right, {B}. I was in {c} that day, and {c} came in clean.', 'Check your facts, {B}. The crew I was in wasn\'t the one that got fouled.'], both: ['{X} and me? I\'ve barely spoken to {X}.', 'Now I\'m half of a conspiracy. With {X}, of all people.', 'If {X} and I were in it together, we\'d be better at hiding it.'],
    whyvote: ['I voted {X} because {r}.', 'Day {d}? I went for {X}. My reason was that {r}.'], whygut: ['I voted {X} on instinct. I\'d nothing firmer.', '{X} was the best guess I had that night.'], novote: ['I haven\'t voted yet, {B}. Ask me tomorrow.'],
    // Private talk
    hush: ['Between us, {T} {r}.', 'Keep your voice down. {T} {r}.', 'I keep coming back to {T}, who {r}.', 'You didn\'t hear it from me, but {T} {r}.', 'Did you notice? {T} {r}.'], hushgut: ['I can\'t read {T} at all.', 'Watch {T} tonight. Just watch.', 'Does {T} seem nervous to you?', '{T} was asking who has the lantern. Who asks that?', 'If I\'m not here tomorrow, look at {T}.'],
    agree: ['{T}? I was about to say the same.', 'So it isn\'t only me. {T}, then.', 'If you go for {T}, I\'m with you.', 'Good. I thought I was imagining it about {T}.'],
    outW: ['Well. It was a lovely lie while it lasted. I am a Wrecker.', 'You took your time. I am a Wrecker.', 'Look around the table before you celebrate. I am a Wrecker.', 'I\'d have had the lot of you by Friday. I am a Wrecker.'], outK: ['I told you, and I told you again. I am a Keeper.', 'You have just done their work for them. I am a Keeper.', 'Remember who pushed for this. I am a Keeper.', 'I hope the next one is easier for you. I am a Keeper.'], outS: ['I\'ll say nothing. You will have to live with not knowing.', 'What I am goes in the boat with me.', 'Look at me all you like. You\'ll find out at the end.'],
    prey: ['{T} is thinking too clearly. Tonight.', 'Everyone likes {T}. Nobody would see it coming.', 'I say {T}. It won\'t lead back to us.', '{T} nearly had us at the table. I\'d rather not go through that again.'], offer: ['We need another pair of hands. {T} could lie to a mirror.', '{T} would say yes. I\'d put money on it.'],
  };
  // Say something from a bank, avoiding anything heard recently.
  function L_(G, bank, v = {}) {
    const s = G.s, used = s.usedL ||= [], opts = B[bank].map((t, i) => [used.lastIndexOf(bank + i), i]).sort((a, b) => a[0] - b[0]), fresh = opts.filter(o => o[0] < 0), i = fresh.length ? pick(fresh)[1] : opts[0][1];
    used.push(bank + i); if (used.length > 320) used.splice(0, 80);
    return B[bank][i].replace(/\{(\w+)\}/g, (_, k) => v[k] ?? 'someone');
  }
  const nm = (G, i) => i && G.s.players[i] ? N(G, i) : i;
  const vars = (G, w, t, b) => ({ T: nm(G, t), B: nm(G, b), X: nm(G, w?.x), Y: nm(G, w?.y), d: w?.d1, n: w?.n, c: w?.c });
  const cases = (G, i, t) => { const w = G.s.why[i][t]; return Array.isArray(w) && G.s.S[i][t] > -.2 ? w.slice().sort((a, b) => b.d * .8 ** (G.s.day - b.day) - a.d * .8 ** (G.s.day - a.day)) : []; };
  const phrase = (G, i, t) => { const w = cases(G, i, t)[0]; return w ? L_(G, 'p_' + w.k, vars(G, w, t)) : null; };
  const bot = (G, i) => !!i && !G.p(i).human && G.p(i).alive;

  const L = {
    // ---------- the Reckoning ----------
    start(G) { const s = G.s; s.th = null; s.raised = {}; s.asked = null; s.topics = []; L.opening(G); },
    opening(G) {
      const s = G.s, i = L.voice(G, []); if (!i) return; const last = s.votes[s.votes.length - 1], outs = last ? Object.keys(s.players).filter(p => G.p(p).fate === 'Cast out' && G.p(p).outDay === last.day) : [], took = s.dawn && !s.final ? G.victims() : [];
      const o = pick(outs), bank = s.final ? 's_end' : s.day === 1 ? 's_first' : o && Math.random() < .45 ? (G.p(o).role === 'wrecker' ? 's_good' : 's_bad') : took.length ? 's_taken' : 's_quiet';
      G.line(i, L_(G, bank, { X: nm(G, bank === 's_taken' ? pick(took) : o), n: s.quick ? 'Two' : 'Three', d: s.quick ? 'five' : 'eight' })); L.spoke(G, i);
    },
    spoke(G, i) { G.s.spoke[i] = (G.s.spoke[i] || 0) + 1; G.s.lastSp = i; },
    // Who talks next: chatty people more often, but nobody hogs the table or speaks twice running.
    voice(G, skip, f = () => 0) { const s = G.s; return G.alive().filter(i => bot(G, i) && !skip.includes(i) && i !== s.lastSp).map(i => [G.p(i).talk + f(i) - (s.spoke[i] || 0) * .8 + Math.random() * .7, i]).sort((a, b) => b[0] - a[0])[0]?.[1]; },
    // A piece of evidence about t that the table has not heard today.
    unheard(G, i, t) { return cases(G, i, t).find(w => !G.s.raised[t + w.k + (w.x || w.c || '')]); },
    put(G, i, t, w, lead = '') { G.s.raised[t + w.k + (w.x || w.c || '')] = i; G.line(i, lead + L_(G, 'o_' + w.k, vars(G, w, t)), t); },
    open(G, i, t, lead) {
      const s = G.s, w = L.unheard(G, i, t); if (w) L.put(G, i, t, w, lead); else G.line(i, (lead || '') + L_(G, 'g_' + G.p(i).voice, { T: N(G, t) }), t);
      s.th = { t, by: i, w: w || null, last: 'open', n: 1, max: 4 + Math.floor(Math.random() * 3) }; s.topics.push(t); L.spoke(G, i); G.claim(i, t, 1, true); if (G.p(t).human) s.asked = t;
    },
    answer(G, t, b, w) {
      const s = G.s, back = cases(G, t, b).find(x => !s.raised[b + x.k + (x.x || x.c || '')]); let line = L_(G, w ? 'a_' + w.k : 'a_gut', vars(G, w, t, b)), turned = false;
      const r = G.p(t).bold * .6; if (back && G.read(t, b) > .1 && Math.random() < r) { s.raised[b + back.k + (back.x || back.c || '')] = t; line += ' ' + L_(G, 'deflect') + L_(G, 'o_' + back.k, vars(G, back, b)); turned = true; } else if (Math.random() < .25) { const o = G.reads(t).find(x => x !== b && bot(G, x)); if (o) { line += ' ' + L_(G, 'name', { T: N(G, o) }); G.mark(t, o, 1); } }
      G.line(t, line, b); L.spoke(G, t); for (const l of G.alive()) if (l !== t && Math.random() < .5) G.bump(l, t, -.1); if (turned) G.claim(t, b, 1, true); return turned;
    },
    beat(G) {
      const s = G.s, th = s.th; if (!th || th.n >= th.max || !G.p(th.t).alive) return L.next(G); th.n++;
      const T = th.t;
      if (th.last === 'open' && bot(G, T)) { const from = th.by; if (L.answer(G, T, from, th.w) && bot(G, from) && Math.random() < .6) s.th = { t: from, by: T, w: null, last: 'turned', n: 1, max: 4 }; else th.last = 'answer'; return; }
      if (th.last === 'vouch') { const i = Math.random() < .5 && bot(G, th.by) && th.by !== s.lastSp ? th.by : L.voice(G, [T, th.v], x => G.read(x, T) * .5); th.last = 'done'; if (i) { G.line(i, L_(G, 'onvouch', { T: N(G, T), B: N(G, th.v) }), th.v); L.spoke(G, i); if (G.read(i, T) > .4) G.hear(i, th.v, T, -1, .3); } return; }
      if (th.last === 'answer' && bot(G, th.by) && Math.random() < .35) { const r = G.read(th.by, T); G.line(th.by, L_(G, r > .3 ? 'unmoved' : 'backdown', { T: N(G, T) }), T); L.spoke(G, th.by); if (r <= .3) G.bump(th.by, T, -.15); th.last = 'react'; return; }
      const i = L.voice(G, [T, th.by], x => Math.abs(G.read(x, T)) * .4); if (!i) return L.next(G); L.react(G, i, T, th.by); 
    },
    react(G, i, T, by) {
      const s = G.s, th = s.th, r = G.read(i, T), v = { T: N(G, T), B: nm(G, by) };
      if (r > .3) { const w = L.unheard(G, i, T); if (w) { L.put(G, i, T, w, L_(G, 'press', v)); th.by = i; th.w = w; th.last = bot(G, T) && Math.random() < .7 ? 'open' : 'react'; } else { G.line(i, L_(G, 'second', v), T); th.last = 'react'; } G.claim(i, T, 1, true); }
      else if (r < -.2) { const good = s.votes.filter(x => { const o = x.v[T]; return o && G.p(o).fate === 'Cast out' && !G.p(o).sealed && G.p(o).role === 'wrecker'; }).pop(); G.line(i, good && Math.random() < .6 ? L_(G, 'fact', { T: v.T, X: N(G, good.v[T]), d: good.day }) : L_(G, 'vouch', v), T); G.claim(i, T, -1, true); th.last = 'vouch'; th.v = i; }
      else { G.line(i, L_(G, 'doubt', v), T); th.last = 'react'; }
      L.spoke(G, i);
    },
    next(G) {
      const s = G.s, had = s.topics.length, alive = G.alive();
      if (had >= 3 && !s.tallied && Math.random() < .4) { const c = {}; for (const a of s.acc) if (a.day === s.day && a.st > 0) (c[a.t] ||= new Set()).add(a.s); const top = Object.keys(c).filter(t => G.p(t).alive).sort((a, b) => c[b].size - c[a].size)[0], i = top && L.voice(G, [top]); if (i && c[top].size > 2) { s.tallied = 1; G.line(i, L_(G, 'tally', { T: N(G, top), n: c[top].size }), top); L.spoke(G, i); s.th = { t: top, by: i, w: null, last: 'react', n: 1, max: 3 }; return; } }
      const quiet = alive.filter(i => !s.spoke[i] && !s.said[i] && i !== s.lastSp && !s.topics.includes(i));
      if (had && quiet.length && Math.random() < .3) { const h = quiet.filter(i => G.p(i).human), t = h.length && Math.random() < .5 ? h[0] : pick(quiet), i = L.voice(G, [t]); if (i) { G.line(i, L_(G, 'prod', { T: N(G, t) }), t); L.spoke(G, i); s.topics.push(t); if (!bot(G, t)) { s.asked = t; s.th = null; return; } const x = G.reads(t)[0]; G.line(t, L_(G, 'prodded', { T: N(G, x) }), i); L.spoke(G, t); G.claim(t, x, 1, true); s.th = { t: x, by: t, w: null, last: 'open', n: 1, max: 4 }; return; } }
      const i = L.voice(G, []); if (!i) return; const p = G.p(i);
      const t = alive.filter(t => t !== i).map(t => [G.read(i, t) + (s.heat[t] || 0) * .1 * p.herd + (L.unheard(G, i, t) ? .5 : 0) - s.topics.filter(x => x === t).length * 1.1 + Math.random() * .4, t]).sort((a, b) => b[0] - a[0])[0][1];
      L.open(G, i, t, had && Math.random() < .5 ? L_(G, 'turn') : '');
    },
    farewell(G, i, sealed) { return L_(G, sealed ? 'outS' : G.p(i).role === 'wrecker' ? 'outW' : 'outK'); },
    night(G, i, t, mode) { return L_(G, mode === 'offer' ? 'offer' : 'prey', { T: N(G, t) }); },
    hush(G, i, t) { const r = phrase(G, i, t); return r ? L_(G, 'hush', { T: N(G, t), r }) : L_(G, 'hushgut', { T: N(G, t) }); },
    agree(G, i, t) { return L_(G, 'agree', { T: N(G, t) }); },

    // ---------- understanding typed messages ----------
    names(G, text, skip) {
      const words = text.toLowerCase().replace(/['’]s\b/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean), low = ' ' + words.join(' ') + ' ', near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } } return e + (a.length - i) + (b.length - j) <= 1; };
      const at = i => { const n = N(G, i).toLowerCase(), k = low.indexOf(' ' + n + ' '); if (k >= 0) return k; if (n.length < 5) return -1; const w = words.find(w => w.length >= 4 && near(w, n)); return w ? low.indexOf(' ' + w + ' ') : -1; };
      return G.s.order.filter(i => i !== skip).map(i => [at(i), i]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    },
    parse(G, me, text) {
      const t = text.toLowerCase().replace(/’/g, "'"), n = L.names(G, text, me).filter(i => G.p(i).alive), q = /\?/.test(t) || /^(who|what|why|how|do|does|is|are|did|can|should|will)\b/.test(t);
      const good = /\b(trust|innocent|clean|honest|vouch|safe|loyal|on our side)\b|\b(is|are|am) (definitely |surely )?a? ?keeper\b/.test(t), sus = /\b(wreckers?|suspect|suspicious|guilty|lying|liar|lies|lied|vote|voting|dodgy|shady|sus|cast out|traitors?|blame|against|get rid|off with|cut the rope|fouled|don't trust|dont trust|working together|in it together)\b/.test(t);
      const neg = /\b(not|isn't|isnt|never|don't|dont|doesn't|no way|can't|cant|leave)\b/.test(t);
      let st = 0; if (/don't trust|dont trust|not trust|never trust|can't trust|cant trust|(not|isn't|isnt) (innocent|clean|honest|safe|loyal|a keeper)/.test(t)) st = 1; else if (good) st = -1; else if (sus) st = neg ? -1 : 1;
      const k = /\b(light|lamp|door|midnight|awake)\b/.test(t) ? 'light' : /\b(crew|rope|foul|fouled|sabotag\w*)\b/.test(t) ? 'crew' : /\b(quiet|silent|said nothing|hasn't said|hasnt said)\b/.test(t) ? 'silent' : null;
      if (k && n.length && !st && !q) st = neg && k !== 'silent' ? -1 : 1;
      return { n, q, st, t, k, pact: /\b(alliance|ally|team up|work together|pact|stick together|deal|have my back)\b/.test(t), who: /\b(who|anyone|your read|what do you think)\b/.test(t), self: /\bare you\b/.test(t) && /\b(wrecker|keeper|lying|guilty|one of them)\b/.test(t), claim: /\bi('m| am) (a |not a |innocent|clean|honest)/.test(t), whyq: /\bwhy\b/.test(t), voteq: /\bwhy\b.*\bvot/.test(t) || /\bwho did you vote/.test(t), yes: /^(yes|yeah|yep|agreed?|i agree|exactly|same|true)\b/.test(t), no: /^(no|nope|nah|i disagree|disagree|rubbish)\b/.test(t), hi: /^(hi|hey|hello|morning|evening|alright)\b/.test(t), sorry: /\b(sorry|apolog)/.test(t), lantern: /\blantern\b/.test(t) };
    },
    explain(G, b, h) { const v = G.s.votes.filter(x => x.v[b]).pop(); if (!v) return L_(G, 'novote', { B: N(G, h) }); const x = v.v[b], w = (Array.isArray(G.s.why[b][x]) ? G.s.why[b][x] : []).slice().sort((p, q) => q.d - p.d)[0], X = x === h ? 'you' : N(G, x); return w && x !== h ? L_(G, 'whyvote', { X, d: v.day, r: N(G, x) + ' ' + L_(G, 'p_' + w.k, vars(G, w, x)) }) : L_(G, 'whygut', { X }).replace(/^you was/, 'You were'); },
    opinion(G, b, t, h) {
      const v = G.read(b, t), X = N(G, t), w = v > .25 && phrase(G, b, t);
      if (v > .9) return pick([`${X}? Near the top of my list.`, `${X} worries me more than most.`, `If you're asking whether I'd vote for ${X}, yes.`]) + (w ? ` ${X} ${w}.` : ' I can\'t shake the feeling.');
      if (v > .25) return pick([`I'm uneasy about ${X}.`, `${X}? Not sure. Leaning the wrong way.`, `I wouldn't leave my door open for ${X}.`]) + (w ? ` ${X} ${w}.` : ' Nothing I could prove.');
      if (v > -.35) return pick([`${X} could be either. I'd like to hear more at the table.`, `I go back and forth on ${X}.`, `${X} hasn't given me much to work with, good or bad.`, `No strong feeling on ${X}. Should I have one?`]);
      return pick([`I'd say ${X} is a Keeper. I'd be surprised to be wrong.`, `${X} is one of the few I'd turn my back on.`, `I feel all right about ${X}. That's rare here.`]);
    },
    converse(G, b, h, text) {
      const s = G.s, m = L.parse(G, h, text), H = N(G, h), v = G.read(b, h), t = m.n.find(i => i !== b), cold = v > .9, about = m.n.includes(b);
      if (m.self) return pick([`I'm a Keeper, ${H}. Your turn. Are you?`, `No. And I'd say no either way, so watch my votes instead.`, `Keeper, start to finish. Why, who has been talking?`]);
      if (m.voteq) return L.explain(G, b, h);
      if (m.pact) {
        if (v < .35) { (s.pacts[b] ||= {})[h] = 1; return pick([`Done. I keep my vote off you, you keep yours off me.`, `All right, ${H}. We compare notes every afternoon. Don't make me regret it.`, `I was hoping you'd ask. You and me, then.`]); }
        return pick([`Not yet. I don't know you well enough.`, `Pacts are what Wreckers ask for, ${H}.`, `Ask me again when I've seen how you vote tonight.`]);
      }
      if (t && m.st && !m.q) {
        const L1 = ((s.ledger[h] ||= {})[t] ||= {}), old = L1[b], X = N(G, t);
        if (old && Math.sign(old) !== m.st) { G.bump(b, h, .5, { k: 'story', x: t }); L1[b] = m.st; return `That isn't what you told me before, ${H}. I do remember these things.`; }
        if (!old) G.hear(b, h, t, m.st, m.k === 'light' ? 2.2 : 1.5); L1[b] = m.st; const r = G.read(b, t);
        if (cold) return `You would say that. Right now I'm more worried about you than ${X}.`;
        if (m.st > 0) { const w = phrase(G, b, t); return r > .3 ? pick([`${X}, yes. ${w ? `${X} ${w}.` : 'I had the same feeling.'} Say it at the table and I'll back you.`, `Good, it isn't only me. Let's see if ${X} squirms tonight.`, `That fits.${w ? ` ${X} ${w}.` : ''} I'll be watching.`]) : pick([`${X}? I hadn't seen it that way. I'll watch.`, `You'll need more than that to move me on ${X}. But I heard you.`, `Hm. What have you actually seen ${X} do?`]); }
        return r > .5 ? `You trust ${X}? I don't, and I'd be careful who you vouch for.` : `Noted. I'm inclined to agree about ${X}.`;
      }
      if (about && m.st > 0) { G.bump(b, h, .35, { k: 'face' }); return pick([`Say that at the table, then, and see who it hurts.`, `Me? Somebody has got to you, ${H}. Who was it?`]); }
      if (t) return L.opinion(G, b, t, h);
      if (/\b(me|about me)\b/.test(m.t) && m.q) return v > .5 ? pick([`Honestly? You worry me.`, `You're on my list, ${H}. I'd rather you knew.`]) : v > -.2 ? `I haven't decided about you, ${H}. That's better than most get.` : `You're one of the few I'd trust, ${H}.`;
      if (m.lantern) return `If I had the storm lantern I wouldn't tell you, and if you have it, don't tell me.`;
      if (m.who || m.whyq || (m.q && m.st)) {
        if (cold && Math.random() < .6) return `I'd rather keep that to myself around you, ${H}.`;
        const [a, c] = G.reads(b).filter(i => i !== h); if (!a) return `It's down to you and me, ${H}.`; const w = phrase(G, b, a); return pick([`${N(G, a)} first.`, `Tonight? ${N(G, a)}.`, `I keep landing on ${N(G, a)}.`]) + (w ? ` ${N(G, a)} ${w}.` : ' More instinct than evidence.') + (c && v < .2 ? ` After that, ${N(G, c)}.` : '');
      }
      if (m.claim) return v > .4 ? `Everybody says that, ${H}. Your votes will say it better.` : `I believe you. I'd still like to see you prove it at the table.`;
      if (m.sorry) { G.bump(b, h, -.1); return `Forgotten. Mostly.`; }
      if (m.hi) return pick([`${H}. Shut the door, the wind carries voices. What do you want to know?`, `Hello, ${H}. Social call, or are you counting votes?`]);
      return pick([`Hm. Give me a name, ${H}. Who do you think it is?`, `Maybe so. What I want to know is where your vote is going.`, `That could mean anything on this island. Who are you worried about?`]);
    },
    // You speak at the table. The talk swings to what you said and carries on from there.
    table(G, h, text) {
      const s = G.s, m = L.parse(G, h, text), asked = s.asked === h; if (asked) s.asked = null;
      const say = (i, bank, v) => { G.line(i, L_(G, bank, { B: N(G, h), ...v }), h); L.spoke(G, i); };
      if (!m.n.length && s.th && (m.yes || m.no) && s.th.t !== h) { m.n = [s.th.t]; m.st = m.yes ? 1 : -1; m.q = false; }
      if (m.n.length && !m.st && !m.q && (asked || m.t.split(/\s+/).length <= 3)) m.st = 1; // a bare name is an answer to "who?"
      if (m.voteq && bot(G, m.n[0])) { G.line(m.n[0], L.explain(G, m.n[0], h), h); return L.spoke(G, m.n[0]); }
      if (m.n.length && m.st && !m.q) {
        const t = m.n[0], pal = m.st > 0 && m.n[1]; G.claim(h, t, m.st, true); if (pal) G.claim(h, pal, 1, true);
        const f = (s.fouled || []).filter(x => x.ids.includes(t)).pop(), w = m.st > 0 && m.k ? { k: m.k, c: f?.name, n: f?.ids.length } : null;
        s.th = { t, by: h, w, last: 'answer', n: 1, max: 5 }; s.topics.push(t);
        if (m.st < 0) { if (bot(G, t)) say(t, 'yes'); s.th.last = 'vouch'; s.th.v = h; const o = L.voice(G, [t], x => Math.abs(G.read(x, t))); if (o) { if (G.read(o, t) > .3) { say(o, 'onvouch', { T: N(G, t) }); G.claim(o, t, 1, true); } else L.react(G, o, t, h); } return; }
        if (w && m.k === 'crew' && !f) { for (const l of G.alive()) G.bump(l, h, .3, { k: 'false' }); if (bot(G, t)) say(t, 'fix', { c: (s.crews || []).find(c => c.ids.includes(t))?.name || 'another crew' }); s.th.last = 'react'; return; }
        if (w && m.k === 'light') for (const l of G.alive()) G.hear(l, h, t, 1, .7);
        if (bot(G, t)) { if (pal) { say(t, 'both', { X: N(G, pal) }); } else L.answer(G, t, h, w); }
        const o = L.voice(G, [t, pal], x => Math.abs(G.read(x, t)) * .6); if (o) L.react(G, o, t, h); return;
      }
      const d = m.n.find(i => bot(G, i));
      if (d) { const about = m.n.find(i => i !== d); if (about) { G.line(d, L.opinion(G, d, about, h), h); return L.spoke(G, d); } if (m.self || m.st) { L.answer(G, d, h, null); s.th = { t: d, by: h, w: null, last: 'answer', n: 1, max: 4 }; return; } const x = G.reads(d).find(i => i !== h); if (x) { say(d, 'prodded', { T: N(G, x) }); G.claim(d, x, 1, true); s.th = { t: x, by: d, w: null, last: 'open', n: 1, max: 4 }; } return; }
      if (m.claim) { for (const l of G.alive()) if (bot(G, l)) G.bump(l, h, G.read(l, h) > .5 ? .03 : -.08); const o = L.voice(G, []); return o && say(o, G.read(o, h) > .3 ? 'disbelieve' : 'believe'); }
      if (m.who || m.q) { for (let k = 0; k < 2; k++) { const o = L.voice(G, []); if (!o) return; const t = G.reads(o).filter(i => i !== h).sort((a, b) => G.read(o, b) - G.read(o, a) + (s.topics.includes(a) ? .8 : 0) - (s.topics.includes(b) ? .8 : 0))[0]; if (t) L.open(G, o, t); } return; }
      const o = L.voice(G, []); if (o) say(o, 'vague');
    },
  };
  g.Lines = L;
})(typeof window !== 'undefined' ? window : globalThis);
