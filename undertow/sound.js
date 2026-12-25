// Synthesised sound, no audio files. Nothing plays until the first tap.
(function (g) {
  let ac, sea, on = true, voice = false, ducked = false;
  const start = () => {
    if (ac || !on) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A();
    const n = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), d = n.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) d[i] = l = l * .97 + (Math.random() * 2 - 1) * .05;
    const s = ac.createBufferSource(), o = ac.createOscillator(), og = ac.createGain(); s.buffer = n; s.loop = true; sea = ac.createGain(); sea.gain.value = .22; o.frequency.value = .11; og.gain.value = .1; o.connect(og).connect(sea.gain); s.connect(sea).connect(ac.destination); s.start(); o.start();
  };
  const tone = (f, t, type = 'sine', v = .15, to, at = 0) => { if (!ac || !on) return; const o = ac.createOscillator(), G = ac.createGain(), T = ac.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, T); if (to) o.frequency.exponentialRampToValueAtTime(to, T + t); G.gain.setValueAtTime(.0001, T); G.gain.linearRampToValueAtTime(v, T + .02); G.gain.exponentialRampToValueAtTime(.0001, T + t); o.connect(G).connect(ac.destination); o.start(T); o.stop(T + t + .05); };
  const S = {
    start, set(o) { on = o; if (ac) o ? ac.resume() : ac.suspend(); else if (o) start(); if (!o) g.speechSynthesis?.cancel(); }, setVoice(v) { voice = v; if (!v) g.speechSynthesis?.cancel(); },
    tap: () => tone(520, .06, 'triangle', .08), good: () => { tone(523, .14, 'triangle'); tone(784, .22, 'triangle', .13, 0, .09); }, bad: () => tone(170, .28, 'sawtooth', .07, 80), note: i => tone([262, 330, 392, 523][i], .3, 'triangle', .2),
    bell: () => { tone(392, 2.6, 'sine', .22); tone(1046, 1.4, 'sine', .07); tone(588, 2, 'sine', .06); }, horn: () => { tone(88, 2.4, 'sawtooth', .1, 82); tone(132, 2.4, 'sine', .14, 124); }, thud: () => tone(110, .35, 'sine', .35, 42),
    buzz: p => { try { navigator.vibrate?.(p); } catch { } },
    // Hush everything while the microphone is open, so the game does not transcribe itself.
    duck(q) { ducked = q; if (q) g.speechSynthesis?.cancel(); if (ac) q || !on ? ac.suspend() : ac.resume(); },
    speak(t) { if (!voice || !on || ducked || !g.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = .92; u.pitch = .8; u.lang = 'en-GB'; speechSynthesis.speak(u); },
  };
  g.Snd = S;
})(window);
