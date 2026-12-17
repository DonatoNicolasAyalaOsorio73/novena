/* Música original generada en el navegador (sin grabaciones ni derechos de autor). Progresiones y melodías propias. */
window.MUSIC = (function () {
  var ctx, master, lp, timer = null, cur = null, nextT = 0, step = 0, enabled = true, vol = .55, arp = [0, 2, 1, 2, 0, 2, 1, 2];
  var mid = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };
  var ARPS = [[0, 1, 2, 1, 0, 2, 1, 2], [0, 2, 1, 2, 0, 1, 2, 1], [2, 1, 0, 1, 2, 0, 1, 0], [0, 0, 1, 2, 1, 2, 1, 0]];
  var TR = {
    lobby: { bpm: 78, prog: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bell: 1, perc: 0, lead: 0 },
    play1: { bpm: 100, prog: [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 61, 64]], bell: 0, perc: 1, lead: 1 },
    play2: { bpm: 108, prog: [[65, 69, 72], [67, 71, 74], [64, 67, 71], [69, 72, 76]], bell: 0, perc: 1, lead: 1 },
    play3: { bpm: 94, prog: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], bell: 1, perc: 1, lead: 0 },
    reveal: { bpm: 72, prog: [[60, 64, 67], [65, 69, 72]], bell: 1, perc: 0, lead: 0 },
    podium: { bpm: 124, prog: [[67, 71, 74], [60, 64, 67], [62, 66, 69], [67, 71, 74]], bell: 1, perc: 1, lead: 1 }
  };
  function init() {
    if (ctx) return true;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      master.connect(lp); lp.connect(ctx.destination); return true;
    } catch (e) { return false; }
  }
  function note(t, f, d, type, g, a) {
    var o = ctx.createOscillator(), e = ctx.createGain(); o.type = type; o.frequency.value = f;
    e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(g, t + (a || .01)); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(e); e.connect(master); o.start(t); o.stop(t + d + .05);
  }
  function tick(t, g) {
    var n = ctx.sampleRate * .04, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), e = ctx.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = 6500; e.gain.value = g;
    s.connect(f); f.connect(e); e.connect(master); s.start(t);
  }
  function schedule() {
    if (!cur) return;
    var T = TR[cur], eighth = 60 / T.bpm / 2;
    while (nextT < ctx.currentTime + .6) {
      var bar = Math.floor(step / 8) % T.prog.length, ch = T.prog[bar], s = step % 8, t = nextT;
      if (s === 0) { ch.forEach(function (m) { note(t, mid(m), eighth * 8.5, 'sine', .05, .25); }); note(t, mid(ch[0] - 24), eighth * 3.5, 'triangle', .1, .02); }
      if (s === 4) note(t, mid(ch[0] - 24), eighth * 3, 'triangle', .08, .02);
      if (T.bell) { if (s % 2 === 0 || T.lead) note(t, mid(ch[arp[s] % 3] + 24), eighth * 3, 'sine', .045, .004); }
      else note(t, mid(ch[arp[s] % 3] + 12), eighth * 1.6, 'triangle', .06, .006);
      if (T.lead && s === 6) note(t, mid(ch[2] + 24 + (bar % 2 ? 2 : 0)), eighth * 1.4, 'sine', .04, .01);
      if (T.perc && s % 2 === 1) tick(t, .08);
      nextT += eighth; step++;
    }
  }
  return {
    play: function (name) {
      if (!enabled || !TR[name] || !init()) return;
      if (cur === name) return;
      ctx.resume(); var first = !cur; cur = name; arp = ARPS[Math.floor(Math.random() * ARPS.length)]; step = 0;
      nextT = ctx.currentTime + (first ? .1 : .05);
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(vol, ctx.currentTime, .6);
      if (!timer) timer = setInterval(schedule, 150);
    },
    stop: function () { cur = null; if (timer) { clearInterval(timer); timer = null; } if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, .15); },
    setOn: function (b) { enabled = b; if (!b) this.stop(); }
  };
})();
