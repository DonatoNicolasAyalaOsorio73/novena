'use strict';
/* Fiesta Navideña: trivia fácil, mímica y votaciones. Backend P2P (rtdb-shim.js). */
const $ = s => document.querySelector(s), app = $('#app');
const h = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AV = ['🦌', '🎅', '🤶', '🧝', '⛄', '🐧', '🦊', '🐻', '🐼', '🐸', '🦄', '🐯', '🐶', '🐱', '🐵', '🦉'];
const COL = ['red', 'green', 'gold', 'blue'], SYM = ['★', '●', '▲', '■'];
const MODE = { trivia: ['🧠', 'Trivia'], mimica: ['🎭', 'Mímica'], vote: ['🗳️', 'Votación loca'] };
const DUR = { trivia: 20, mimica: 45, vote: 20 };
let db, uid, pin, role, room, state = null, players = {}, mine = null, secret = null, answersAll = {}, listeners = [], offset = 0, online = false;
let busy = false, closing = false, sound = true, actx, toastT, rounds = 12, ready = false, tickT;
const now = () => Date.now() + offset;

/* ---------- utilidades ---------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 4500); }
function errMsg(e) { console.error(e); return e?.code === 'PERMISSION_DENIED' ? 'Esa acción no se pudo hacer ahora mismo.' : (e?.message || 'Algo salió mal.'); }
function action(fn) { if (busy) return; busy = true; Promise.resolve().then(fn).catch(e => toast(errMsg(e))).finally(() => { busy = false; }); }
function page(html) { app.innerHTML = '<div class="stack">' + html + '</div>'; }
function on(id, fn) { const el = document.getElementById(id); if (el) el.onclick = fn; }
function tone(freqs, dur = .14, type = 'triangle', vol = .12) {
  if (!sound) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume();
    freqs.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * dur; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + dur * 1.6); o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur * 1.7); });
  } catch (e) {}
}
const sfx = k => ({ ok: () => tone([523, 659, 784, 1047]), bad: () => tone([300, 220], .2, 'sawtooth', .07), tick: () => tone([880], .06, 'square', .05), start: () => tone([392, 523, 659], .12), fan: () => tone([523, 523, 659, 784, 659, 784, 1047], .13), pop: () => tone([660], .08) }[k] || (() => {}))();
$('#sound').onclick = () => { sound = !sound; $('#sound').textContent = sound ? '🔊' : '🔇'; sfx('pop'); };
function snow() { const s = $('#snow'); for (let i = 0; i < 38; i++) { const f = document.createElement('i'); f.className = 'flake'; f.textContent = ['❄', '❅', '❆', '✦'][i % 4]; f.style.left = Math.random() * 100 + 'vw'; f.style.fontSize = (10 + Math.random() * 20) + 'px'; f.style.animationDuration = (8 + Math.random() * 12) + 's'; f.style.animationDelay = (-Math.random() * 14) + 's'; f.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px'); s.appendChild(f); } }
let confettiRaf;
function confetti(n = 140, ms = 3200) {
  const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#e63946', '#22a559', '#f6b100', '#1d78d6', '#fff', '#d6409f'];
  const ps = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: Math.random() * 4 - 2, vy: 2 + Math.random() * 5, r: 5 + Math.random() * 7, a: Math.random() * 6, va: Math.random() * .3 - .15, c: cols[Math.floor(Math.random() * cols.length)] }));
  const end = performance.now() + ms; cancelAnimationFrame(confettiRaf);
  (function step() { x.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); x.restore(); }); if (performance.now() < end) confettiRaf = requestAnimationFrame(step); else x.clearRect(0, 0, c.width, c.height); })();
}
function countUp(el, to, ms = 1200) { const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('es-CO'); if (k < 1) requestAnimationFrame(f); })(t0); }
function disconnect() { listeners.forEach(([r, cb]) => r.off('value', cb)); listeners = []; }
function listen(r, cb) { r.on('value', cb, e => toast(errMsg(e))); listeners.push([r, cb]); return () => { r.off('value', cb); listeners = listeners.filter(x => x[1] !== cb); }; }
const ranking = () => Object.entries(players).map(([id, p]) => ({ id, name: p.name, avatar: p.avatar, score: state?.scores?.[id] || 0 })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es') || a.id.localeCompare(b.id));
const nameOf = id => players[id]?.name || '¿?', avOf = id => players[id]?.avatar || '🎅';
const countP = () => Object.keys(players).length;
function stash() { sessionStorage.setItem('nav-session', JSON.stringify({ pin, role, uid })); }
function leave() { disconnect(); clearInterval(tickT); room = null; pin = null; role = null; state = null; players = {}; mine = null; secret = null; answersAll = {}; sessionStorage.removeItem('nav-session'); history.replaceState(null, '', location.pathname); home(); }

/* ---------- inicio ---------- */
const MASCOT = `<svg class="mascot" viewBox="0 0 200 250" aria-hidden="true"><ellipse cx="100" cy="238" rx="62" ry="9" fill="rgba(35,58,115,.14)"/>
<circle cx="100" cy="178" r="56" fill="#fff"/><circle cx="100" cy="178" r="56" fill="url(#sh)"/><circle cx="100" cy="102" r="44" fill="#fff"/><circle cx="100" cy="102" r="44" fill="url(#sh)"/>
<defs><radialGradient id="sh" cx=".35" cy=".3" r=".9"><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#b8d3f5" stop-opacity=".75"/></radialGradient></defs>
<path d="M54 170 Q20 150 18 118" stroke="#4a3a35" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M146 168 Q176 150 182 112" stroke="#4a3a35" stroke-width="7" stroke-linecap="round" fill="none"/><g stroke="#4a3a35" stroke-width="5" stroke-linecap="round"><path d="M182 112l10-10M182 112l12 2M182 112l-4-13"/></g>
<path d="M60 70 Q100 20 140 70 Z" fill="#ff5d5d"/><path d="M58 68 Q100 84 142 68 L142 78 Q100 94 58 78Z" fill="#fff"/><circle cx="104" cy="26" r="11" fill="#fff"/>
<circle cx="84" cy="100" r="8" fill="#22304f"/><circle cx="116" cy="100" r="8" fill="#22304f"/><circle cx="87" cy="97" r="3" fill="#fff"/><circle cx="119" cy="97" r="3" fill="#fff"/>
<ellipse cx="68" cy="116" rx="9" ry="6" fill="#ff9aa8" opacity=".7"/><ellipse cx="132" cy="116" rx="9" ry="6" fill="#ff9aa8" opacity=".7"/>
<path d="M88 122 Q100 136 112 122 Q100 124 88 122Z" fill="#c92f4a"/><path d="M96 108 L124 114 L96 118Z" fill="#ff9a3c"/>
<path d="M60 140 Q100 162 140 140 L142 156 Q100 178 58 156Z" fill="#2fbf7e"/><path d="M118 156 L132 190 L146 184 L134 152Z" fill="#2fbf7e"/><path d="M60 146 L74 150M72 154l12 3M86 158l10 1" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<circle cx="100" cy="196" r="6" fill="#22304f"/><circle cx="100" cy="214" r="6" fill="#22304f"/></svg>`;
function howTo() {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><h2>❓ Cómo jugar</h2><div class="howto"><div>📺 Una persona crea la sala y la muestra en una pantalla grande.</div><div>📱 Todos los demás entran desde su celular con el PIN.</div><div>🧠 <b>Trivia:</b> preguntas fáciles, ¡responde rápido para ganar más!</div><div>🎭 <b>Mímica:</b> un jugador actúa sin hablar y los demás adivinan.</div><div>🗳️ <b>Votación loca:</b> votas por quién crees que encaja mejor. ¡Gana la mayoría!</div><div>🏅 Cada 4 rondas hay podio y al final, ¡el podio real con premios!</div></div><button class="btn" id="closeHow">¡Entendido!</button></div>`;
  document.body.appendChild(m); m.onclick = e => { if (e.target === m || e.target.id === 'closeHow') m.remove(); };
}
function home() {
  const urlpin = new URLSearchParams(location.search).get('pin') || '';
  const av = sessionStorage.getItem('nav-av') || AV[Math.floor(Math.random() * AV.length)];
  app.dataset.phase = 'home';
  page(`<h1 class="logo">Fiesta <em>Navideña</em> <span class="sparks">✦</span></h1><p class="sub">Responde, actúa y gana</p>${MASCOT}
  <button id="play" aria-label="Jugar" class="btn playbtn" ${ready ? '' : 'disabled'}><span class="tri"></span></button>
  <div class="card" id="joincard" ${urlpin ? '' : 'hidden'}><form id="join"><label>PIN de la sala<input name="pin" value="${h(urlpin)}" placeholder="123456" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"></label>
  <label>Tu nombre<input name="name" maxlength="14" placeholder="¿Cómo te llamas?" required autocomplete="nickname"></label>
  <label>Elige tu personaje</label><div class="avs">${AV.map(a => `<label class="av"><input type="radio" name="av" value="${a}" ${a === av ? 'checked' : ''}><span>${a}</span></label>`).join('')}</div>
  <button class="btn" ${ready ? '' : 'disabled'}>¡Entrar a jugar! 🎉</button></form></div>
  <div class="homebar"><button id="create" class="btn pill" ${ready ? '' : 'disabled'}>📺 Crear sala</button><button id="how" class="btn pill">❓ Cómo jugar</button></div>`);
  const f = document.getElementById('join'), jc = document.getElementById('joincard');
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); sessionStorage.setItem('nav-av', d.get('av')); action(() => joinRoom(d.get('pin'), d.get('name'), d.get('av'))); };
  on('play', () => { jc.hidden = !jc.hidden; if (!jc.hidden) { jc.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.querySelector(urlpin ? 'input[name=name]' : 'input[name=pin]').focus({ preventScroll: true }); } sfx('pop'); });
  on('create', () => action(createRoom)); on('how', howTo);
}
async function init() {
  snow(); home();
  try {
    firebase.initializeApp({}); const auth = firebase.auth(); db = firebase.database();
    await auth.signInAnonymously(); uid = auth.currentUser.uid; ready = true;
    db.ref('.info/serverTimeOffset').on('value', s => offset = s.val() || 0);
    db.ref('.info/connected').on('value', s => { online = !!s.val(); $('#connection').textContent = online ? '● En línea' : '● Reconectando'; $('#connection').classList.toggle('online', online); });
    let saved; try { saved = JSON.parse(sessionStorage.getItem('nav-session') || 'null'); } catch {}
    if (saved?.uid === uid && /^\d{6}$/.test(saved.pin)) {
      const m = (await db.ref('rooms/' + saved.pin + '/meta').once('value')).val();
      if (m && (saved.role === 'host' ? m.host === uid : (await db.ref('rooms/' + saved.pin + '/players/' + uid).once('value')).exists())) { attach(saved.pin, saved.role); return; }
    }
    home();
  } catch (e) { page(`<div class="card center"><h2>😕 No pudimos conectar</h2><p>${h(errMsg(e))}</p><button class="btn" onclick="location.reload()">Reintentar</button></div>`); }
}

/* ---------- salas ---------- */
async function createRoom() {
  for (let i = 0; i < 8; i++) {
    const p = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000);
    try { await db.ref('rooms/' + p).set({ meta: { host: uid, createdAt: firebase.database.ServerValue.TIMESTAMP }, state: { phase: 'lobby' } }); attach(p, 'host'); return; } catch (e) { if (i === 7) throw e; }
  }
}
async function joinRoom(p, name, av) {
  p = String(p).trim(); name = String(name).trim();
  if (!/^\d{6}$/.test(p) || !name) throw Error('Revisa el PIN y tu nombre.');
  const r = db.ref('rooms/' + p), m = (await r.child('meta').once('value')).val();
  if (!m) throw Error('No encontramos esa sala. Revisa el PIN.');
  if (m.host === uid) { attach(p, 'host'); return; }
  const own = r.child('players/' + uid);
  if (!(await own.once('value')).exists()) {
    const s = (await r.child('state').once('value')).val();
    if (s?.phase !== 'lobby') throw Error('La partida ya empezó. ¡Pide una nueva sala!');
    await own.set({ name, avatar: av || '🎅', joinedAt: firebase.database.ServerValue.TIMESTAMP });
  }
  attach(p, 'player');
}
function attach(p, r) {
  disconnect(); pin = p; role = r; room = db.ref('rooms/' + p); state = null; players = {}; mine = null; secret = null; answersAll = {}; stash();
  page('<div class="wait"><span class="big">🎁</span><h2>Conectando a la sala ' + h(pin) + '…</h2></div>');
  listen(room.child('state'), s => { const v = s.val(); if (!v) { if (state) { leave(); toast('La sala se cerró.'); } return; } const prevKey = state ? state.phase + ':' + state.round : ''; state = v; if (prevKey !== v.phase + ':' + v.round || v.phase === 'lobby') render(); else syncLive(); });
  listen(room.child('players'), s => { players = s.val() || {}; if (state?.phase === 'lobby') render(); else if (state) syncLive(); });
  if (role === 'host') {
    listen(room.child('answers'), s => { answersAll = s.val() || {}; syncLive(); checkAllIn(); });
    clearInterval(tickT); tickT = setInterval(tick, 200);
  } else {
    let prev = null, stopA, stopS;
    listen(room.child('state/round'), s => {
      const rd = s.val(); if (rd === prev) return; prev = rd; if (stopA) stopA(); if (stopS) stopS(); mine = null; secret = null;
      if (rd != null) {
        stopA = listen(room.child('answers/' + rd + '/' + uid), v => { mine = v.val(); if (state?.phase === 'play') render(); });
        stopS = listen(room.child('secret/' + uid), v => { secret = v.val(); if (state?.phase === 'play' && state.performer === uid) render(); });
      }
    });
    clearInterval(tickT); tickT = setInterval(tick, 200);
  }
}
async function closeRoom() { if (role === 'host') { if (!confirm('¿Cerrar la sala para todos?')) return; try { await room.remove(); } catch (e) { toast(errMsg(e)); return; } } leave(); }

/* ---------- flujo del anfitrión ---------- */
async function startGame() {
  const ids = Object.keys(players); if (!ids.length) return;
  const plan = NAV.buildPlan(rounds, ids);
  await room.child('plan').set(plan);
  await startRound(0, { scores: {}, streak: {}, stats: {} });
}
async function startRound(i, carry) {
  const plan = (await room.child('plan').once('value')).val() || [], it = plan[i]; if (!it) return finish();
  const t = Math.round(now()), dur = DUR[it.type];
  const st = { phase: 'play', round: i, total: plan.length, type: it.type, startedAt: t, deadline: t + dur * 1000, duration: dur, mult: it.mult || 1, scores: carry.scores, streak: carry.streak, stats: carry.stats };
  if (it.type === 'mimica') { st.performer = it.performer; st.q = { e: '🎭', t: '¡' + nameOf(it.performer) + ' actúa! Adivina qué es', o: it.o }; await room.child('secret/' + it.performer).set({ round: i, word: it.w, e: it.e }); }
  else if (it.type === 'vote') st.q = { e: it.e, t: it.q };
  else st.q = { e: it.e, t: it.q, o: it.o };
  await room.child('state').set(st);
}
function expected() { return Object.keys(players).filter(id => id !== state?.performer); }
function checkAllIn() { if (role !== 'host' || state?.phase !== 'play' || closing) return; const a = answersAll[state.round] || {}, ex = expected(); if (ex.length && ex.every(id => a[id])) setTimeout(() => { if (state?.phase === 'play' && !closing) revealRound().catch(e => toast(errMsg(e))); }, 900); }
function tick() {
  if (state?.phase !== 'play') return;
  const left = Math.max(0, state.deadline - now()), secs = Math.ceil(left / 1000);
  const c = $('#clock'), f = $('#ringfg'), bar = $('#timebar');
  if (c) c.textContent = secs; if (f) f.style.strokeDashoffset = 283 * (1 - left / (state.duration * 1000)); if (bar) bar.style.width = (left / (state.duration * 1000) * 100) + '%';
  if (role === 'host' && secs <= 5 && secs > 0 && tick.last !== secs) { tick.last = secs; sfx('tick'); }
  if (!left) { document.querySelectorAll('button.opt').forEach(b => b.disabled = true); if (role === 'host' && online && !closing) revealRound().catch(e => toast(errMsg(e))); }
}
async function revealRound() {
  if (role !== 'host' || closing || state?.phase !== 'play') return;
  closing = true; const old = { ...state };
  try {
    const plan = (await room.child('plan').once('value')).val() || [], it = plan[old.round];
    const answers = (await room.child('answers/' + old.round).once('value')).val() || {};
    const pl = (await room.child('players').once('value')).val() || {};
    const r = scoreRound(it, old, answers, pl);
    const next = { ...old, phase: 'reveal', scores: r.scores, streak: r.streak, stats: r.stats, gained: r.gained, counts: r.counts };
    if (it.type === 'vote') next.winners = r.winners; else next.correct = it.c;
    if (it.type === 'mimica') { next.word = it.w; next.wordE = it.e; await room.child('secret').remove().catch(() => {}); }
    await room.child('state').set(next);
  } finally { closing = false; }
}
function scoreRound(it, st, answers, pl) {
  const ids = Object.keys(pl), gained = {}, scores = { ...(st.scores || {}) }, streak = { ...(st.streak || {}) }, stats = JSON.parse(JSON.stringify(st.stats || {}));
  ids.forEach(id => { gained[id] = 0; stats[id] = stats[id] || { c: 0, ms: 0, bs: 0, stage: 0, votes: 0 }; });
  const span = Math.max(1, st.deadline - st.startedAt); let counts, winners = [];
  if (it.type === 'vote') {
    const tally = {}; Object.entries(answers).forEach(([id, a]) => { if (pl[id] && pl[a.choice] && a.choice !== id) tally[a.choice] = (tally[a.choice] || 0) + 1; });
    const max = Math.max(0, ...Object.values(tally)); winners = max > 0 ? Object.keys(tally).filter(k => tally[k] === max) : [];
    winners.forEach(w => { gained[w] += 500; stats[w].votes += tally[w]; });
    Object.entries(answers).forEach(([id, a]) => { if (pl[id] && winners.includes(a.choice)) gained[id] += 300; });
    counts = tally;
  } else {
    counts = Array(it.o.length).fill(0); let right = 0;
    Object.entries(answers).forEach(([id, a]) => {
      if (!pl[id]) return; if (a.choice >= 0 && a.choice < counts.length) counts[a.choice]++;
      if (a.choice === it.c) {
        streak[id] = (streak[id] || 0) + 1; const base = 500 + Math.round(500 * Math.max(0, Math.min(1, (st.deadline - a.at) / span)));
        gained[id] += base + Math.min(streak[id] - 1, 3) * 100; stats[id].c++; stats[id].ms += Math.max(0, a.at - st.startedAt); stats[id].bs = Math.max(stats[id].bs, streak[id]); right++;
      } else streak[id] = 0;
    });
    ids.forEach(id => { if (!answers[id] && id !== st.performer) streak[id] = 0; });
    if (it.type === 'mimica' && pl[st.performer]) { const p = Math.min(1000, right * 250); gained[st.performer] += p; stats[st.performer].stage += p; }
  }
  const m = st.mult || 1; ids.forEach(id => { gained[id] *= m; scores[id] = (scores[id] || 0) + gained[id]; });
  return { scores, gained, streak, stats, counts, winners };
}
async function nextStep() {
  if (role !== 'host' || !state) return;
  const st = state;
  if (st.phase === 'reveal') { if (st.round + 1 >= st.total) return finish(); if ((st.round + 1) % 4 === 0) { await room.child('state').set({ ...st, phase: 'podium' }); return; } }
  await startRound(st.round + 1, { scores: st.scores || {}, streak: st.streak || {}, stats: st.stats || {} });
}
function computeAwards(st) {
  const S = st.stats || {}, out = [], best = (fn, min, label, emoji, fmt) => { let b = null; Object.keys(players).forEach(id => { const v = fn(S[id] || {}); if (v != null && v >= min && (!b || v > b.v)) b = { id, v }; }); if (b) out.push({ id: b.id, label, emoji, note: fmt(b.v) }); };
  best(s => s.c >= 2 ? 100000 - Math.round(s.ms / s.c) : null, 0, 'Rayo veloz', '⚡', v => 'Respondió en ' + ((100000 - v) / 1000).toFixed(1) + ' s de media');
  best(s => s.bs, 2, 'Racha de fuego', '🔥', v => v + ' aciertos seguidos');
  best(s => s.c, 1, 'Francotirador', '🎯', v => v + ' aciertos');
  best(s => s.stage, 1, 'Estrella del escenario', '🎭', v => v + ' puntos actuando');
  best(s => s.votes, 1, 'El más popular', '⭐', v => v + ' votos ganadores');
  return out;
}
async function finish() { const st = state; await room.child('state').set({ ...st, phase: 'finished', awards: computeAwards(st) }); }

/* ---------- vistas ---------- */
function head() {
  const done = state.round ?? -1, dots = Array.from({ length: state.total || 0 }, (_, i) => `<i class="dot ${i < done ? 'done' : i === done ? 'now' : ''}"></i>`).join('');
  const m = MODE[state.type] || ['🎄', ''];
  return `<div class="row spread"><span class="pill">Sala ${h(pin)}</span><span class="pill gold">${m[0]} ${m[1]}${state.mult > 1 ? ' · ⚡ ¡PUNTOS DOBLES!' : ''}</span><span class="pill">Ronda ${state.round + 1}/${state.total}</span></div><div class="dots">${dots}</div>`;
}
function render() {
  if (!state) return; app.dataset.phase = state.phase; app.dataset.type = state.type || '';
  const host = role === 'host';
  if (state.phase === 'lobby') return host ? lobbyHost() : lobbyPlayer();
  if (state.phase === 'play') { sfx('start'); return host ? playHost() : playPlayer(); }
  if (state.phase === 'reveal') return host ? revealHost() : revealPlayer();
  if (state.phase === 'podium') return podiumView(true);
  if (state.phase === 'finished') return podiumView(false);
}
function syncLive() {
  if (state?.phase === 'lobby') return;
  if (role === 'host' && state?.phase === 'play') {
    const a = answersAll[state.round] || {}, ex = expected(), n = ex.filter(id => a[id]).length, lv = $('#live');
    if (lv) lv.textContent = n + ' de ' + ex.length + ' ya respondieron';
    document.querySelectorAll('[data-chip]').forEach(c => c.classList.toggle('done', !!a[c.dataset.chip]));
  }
}
function lobbyHost() {
  const link = new URL(location.pathname, location.origin); link.searchParams.set('pin', pin);
  page(`<div class="row spread"><span class="pill">📺 Pantalla de la sala</span><button id="exit" class="btn ghost">Cerrar sala</button></div>
  <div class="lobby"><section class="card center"><h2>Entra desde tu celular 📱</h2><p>Abre la página y escribe el PIN, o escanea el código</p><div class="pin">${h(pin)}</div><div id="qr" class="qr"></div><p style="word-break:break-all;font-size:.85rem">${h(link.href)}</p><button id="copy" class="btn ghost" style="margin:0 auto">Copiar enlace</button></section>
  <section class="card"><h2>${countP()} ${countP() === 1 ? 'jugador listo' : 'jugadores listos'} 🎉</h2><div class="crowd">${Object.values(players).map(p => `<span class="mate"><b>${h(p.avatar)}</b>${h(p.name)}</span>`).join('') || '<p style="color:#888">Esperando a los primeros jugadores…</p>'}</div>
  <label>¿Cuántas rondas?</label><div class="seg">${[[8, 'Rápida · 8'], [12, 'Normal · 12'], [16, 'Larga · 16']].map(([n, t]) => `<label><input type="radio" name="rounds" value="${n}" ${n === rounds ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
  <div class="modes"><div class="mode"><b>🧠</b>Trivia fácil</div><div class="mode"><b>🎭</b>Mímica (¡actúa!)</div><div class="mode"><b>🗳️</b>Votación loca</div></div>
  <button id="start" class="btn alt" ${countP() ? '' : 'disabled'}>¡Empezar la fiesta! 🚀</button></section></div>`);
  on('exit', closeRoom); on('copy', async () => { try { await navigator.clipboard.writeText(link.href); toast('¡Enlace copiado!'); } catch { prompt('Copia este enlace:', link.href); } });
  document.querySelectorAll('input[name=rounds]').forEach(i => i.onchange = () => rounds = Number(i.value));
  on('start', () => action(startGame));
  try { new QRCode($('#qr'), { text: link.href, width: 170, height: 170, correctLevel: QRCode.CorrectLevel.M }); } catch (e) {}
}
function lobbyPlayer() {
  const me = players[uid]; page(`<div class="row spread"><span class="pill">Sala ${h(pin)}</span><button id="exit" class="btn ghost">Salir</button></div>
  <div class="wait"><span class="big">${h(me?.avatar || '🎅')}</span><h1 class="big-title">¡Estás dentro, ${h(me?.name || '')}!</h1><p>Mira la pantalla grande. El anfitrión empezará en un momento…</p></div>
  <div class="crowd">${Object.values(players).map(p => `<span class="mate"><b>${h(p.avatar)}</b>${h(p.name)}</span>`).join('')}</div>`);
  on('exit', async () => { try { await room.child('players/' + uid).remove(); } catch {} leave(); });
}
const timerHost = () => `<div class="ring"><svg viewBox="0 0 100 100" width="96" height="96"><circle class="bg" cx="50" cy="50" r="45"/><circle id="ringfg" class="fg" cx="50" cy="50" r="45" stroke-dasharray="283" stroke-dashoffset="0"/></svg><b id="clock">${state.duration}</b></div>`;
function optsHTML(q, cls = '', mark = {}) { return `<div class="opts">${q.o.map((o, i) => `<div class="opt ${COL[i]} ${mark.right === i ? 'right' : mark.right != null ? 'dim' : ''}"><span class="s">${SYM[i]}</span>${h(o)}${mark.counts ? `<span class="cnt">${mark.counts[i] || 0}</span>` : ''}</div>`).join('')}</div>`; }
function playHost() {
  const q = state.q, voting = state.type === 'vote';
  page(head() + `<div class="row">${timerHost()}<div style="flex:1"><div class="qcard"><span class="big">${q.e}</span><h2>${h(q.t)}</h2></div></div></div>` +
    (voting ? `<p class="center big-title" style="font-size:1.4rem">¡Cada quien vota en su celular por la persona que crea! (no vale votarse a uno mismo 😜)</p>` : optsHTML(q)) +
    `<p id="live" class="center pill" style="align-self:center">0 de ${expected().length} ya respondieron</p><div class="chips">${expected().map(id => `<span class="chip" data-chip="${h(id)}">${h(avOf(id))} ${h(nameOf(id))}</span>`).join('')}</div>
  <div class="row spread"><span></span><button id="skip" class="btn ghost">⏭ Revelar ya</button></div>`);
  on('skip', () => action(revealRound)); tick(); syncLive();
}
function playPlayer() {
  const q = state.q, me = state.performer === uid;
  let body;
  if (me) body = `<div class="secret"><span class="big">${h(secret?.e || '🎭')}</span><p>¡Te toca actuar! Sin hablar ni escribir:</p><h2>${h(secret?.word || '…')}</h2><p>¡Que los demás adivinen! 🎭</p></div>`;
  else if (mine) body = `<div class="wait"><span class="big">🎉</span><h2>¡Respuesta enviada!</h2><p>${state.type === 'vote' ? 'Votaste por ' + h(nameOf(mine.choice)) : 'Esperando a los demás…'}</p></div>`;
  else if (state.type === 'vote') body = `<div class="opts">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt ${['red', 'green', 'gold', 'blue', 'pink', 'teal'][i % 6]}" data-v="${h(id)}"><span class="s">${h(avOf(id))}</span>${h(nameOf(id))}</button>`).join('')}</div>`;
  else body = `<div class="opts">${q.o.map((o, i) => `<button class="opt ${COL[i]}" data-c="${i}"><span class="s">${SYM[i]}</span>${h(o)}</button>`).join('')}</div>`;
  page(`<div class="row spread"><span class="pill gold">${MODE[state.type][0]} ${MODE[state.type][1]}${state.mult > 1 ? ' ×2' : ''}</span><span class="pill">${state.round + 1}/${state.total}</span></div><div class="bar"><i id="timebar" style="width:100%"></i></div>
  <div class="qcard" style="padding:14px"><span class="big" style="font-size:3.4rem">${q.e}</span><h2 style="font-size:1.35rem">${h(me ? 'Eres el actor o la actriz' : q.t)}</h2></div>${body}`);
  document.querySelectorAll('[data-c],[data-v]').forEach(b => b.onclick = () => {
    const choice = b.dataset.v !== undefined ? b.dataset.v : Number(b.dataset.c), rd = state.round; sfx('pop');
    document.querySelectorAll('button.opt').forEach(x => x.disabled = true);
    action(async () => { try { await room.child('answers/' + rd + '/' + uid).set({ choice }); } catch (e) { if (state?.round === rd && !mine) render(); throw e; } });
  });
  tick();
}
function leaderboard(limit = 5, me = true) {
  const g = state.gained || {};
  return `<div class="board">${ranking().slice(0, limit).map((p, i) => `<div class="rank ${me && p.id === uid ? 'me' : ''}" style="animation-delay:${i * .08}s"><span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span><span class="ava">${h(p.avatar)}</span><span>${h(p.name)}${state.streak?.[p.id] >= 2 ? ' <span class="fire">🔥' + state.streak[p.id] + '</span>' : ''}</span><b>${p.score.toLocaleString('es-CO')}</b><span class="gn">${g[p.id] ? '+' + g[p.id] : ''}</span></div>`).join('')}</div>`;
}
function revealHost() {
  const st = state, last = st.round + 1 >= st.total, q = st.q; let center;
  if (st.type === 'vote') {
    const c = st.counts || {}, max = Math.max(1, ...Object.values(c)), win = st.winners || [];
    center = (win.length ? `<div class="winner">🏆 ${win.map(w => h(avOf(w) + ' ' + nameOf(w))).join(' y ')} ${win.length > 1 ? '¡empataron!' : '¡es el más votado!'}</div>` : `<div class="winner">🤷 ¡Nadie votó! Otra vez será</div>`) +
      `<div class="vbars">${Object.keys(players).map(id => `<div class="vbar"><span style="font-size:2rem">${h(avOf(id))}</span><div class="bar"><i style="width:0" data-w="${(c[id] || 0) / max * 100}"></i></div><b>${c[id] || 0} ${c[id] === 1 ? 'voto' : 'votos'}</b></div>`).join('')}</div>`;
  } else {
    center = optsHTML(q, '', { right: st.correct, counts: st.counts }) + (st.type === 'mimica' ? `<div class="winner">${h(st.wordE)} ¡Era “${h(st.word)}”! Aplausos para ${h(nameOf(st.performer))} 👏</div>` : '');
  }
  page(head() + `<div class="qcard"><span class="big">${q.e}</span><h2>${h(q.t)}</h2></div>${center}<h3 class="big-title" style="font-size:1.6rem">🏅 Clasificación</h3>${leaderboard(5, false)}
  <button id="next" class="btn alt">${last ? '🏆 ¡Ver el podio final!' : (st.round + 1) % 4 === 0 ? '🏅 ¡Podio parcial!' : 'Siguiente ronda ▶'}</button>`);
  on('next', () => action(nextStep)); setTimeout(() => document.querySelectorAll('[data-w]').forEach(e => e.style.width = e.dataset.w + '%'), 80); sfx('ok');
}
function revealPlayer() {
  const st = state, g = st.gained?.[uid] || 0, me = st.performer === uid, rk = ranking().findIndex(p => p.id === uid) + 1; let emoji, title, good = g > 0;
  if (st.type === 'vote') { const w = st.winners || []; if (w.includes(uid)) { emoji = '⭐'; title = '¡Eres el más votado!'; } else if (mine && w.includes(mine.choice)) { emoji = '🤝'; title = '¡Votaste con la mayoría!'; } else { emoji = '🙂'; title = w.length ? 'Esta vez no coincidiste' : 'Nadie votó'; } }
  else if (me) { emoji = g > 0 ? '🎭' : '😅'; title = g > 0 ? '¡Gran actuación!' : 'Nadie adivinó… ¡Era ' + st.word + '!'; }
  else if (!mine) { emoji = '⏰'; title = '¡Se acabó el tiempo!'; good = false; }
  else if (mine.choice === st.correct) { emoji = '🎉'; title = '¡Correcto!'; } else { emoji = '😅'; title = '¡Casi! Era: ' + st.q.o[st.correct]; good = false; }
  (good ? sfx('ok') : sfx('bad')); if (good) confetti(70, 1800);
  page(`<div class="res ${good ? '' : 'bad'}"><span class="big">${emoji}</span><h2>${h(title)}</h2><div class="gain">${g ? '+' + g.toLocaleString('es-CO') : '+0'}</div>${st.streak?.[uid] >= 2 ? `<p class="fire"><b>🔥 ¡Racha de ${st.streak[uid]}!</b></p>` : ''}<p>Llevas <b>${(st.scores?.[uid] || 0).toLocaleString('es-CO')}</b> puntos · Puesto <b>#${rk}</b> de ${countP()}</p></div>${leaderboard(4)}<p class="center">Mira la pantalla grande 👀</p>`);
}
function podiumView(mid) {
  const top = ranking().slice(0, 3), st = state, order = [1, 0, 2], cls = ['s1', 's2', 's3'];
  const rk = ranking().findIndex(p => p.id === uid) + 1, rest = ranking().slice(3), host = role === 'host';
  page(`<h1 class="big-title">${mid ? '🏅 ¡Podio parcial!' : '🏆 ¡Gran final!'}</h1>
  <div class="podium ${mid ? 'mid' : ''}">${order.filter(i => top[i]).map(i => `<div class="step ${cls[i]}"><div class="who"><span class="ava">${h(top[i].avatar)}</span><div class="nm">${h(top[i].name)}</div><div class="pt" data-count="${top[i].score}">0</div></div><div class="block">${['🥇', '🥈', '🥉'][i]}</div></div>`).join('')}</div>
  ${!host ? `<div class="res" style="padding:14px"><h2>${rk === 1 ? '🎉 ¡Ganaste!' : 'Tu puesto: #' + rk}</h2><p>${(st.scores?.[uid] || 0).toLocaleString('es-CO')} puntos</p></div>` : ''}
  ${rest.length ? `<h3 class="big-title" style="font-size:1.4rem">Y el resto de la fiesta</h3><div class="board">${rest.map((p, i) => `<div class="rank ${p.id === uid ? 'me' : ''}"><span class="pos">${i + 4}</span><span class="ava">${h(p.avatar)}</span><span>${h(p.name)}</span><b>${p.score.toLocaleString('es-CO')}</b><span></span></div>`).join('')}</div>` : ''}
  ${!mid && st.awards?.length ? `<h3 class="big-title" style="font-size:1.6rem">🌟 Premios de la fiesta</h3><div class="awards">${st.awards.map((a, i) => `<div class="award" style="animation-delay:${3 + i * .25}s"><b>${a.emoji}</b>${h(a.label)}<br>${h(avOf(a.id))} ${h(nameOf(a.id))}<small>${h(a.note)}</small></div>`).join('')}</div>` : ''}
  ${host ? (mid ? '<button id="next" class="btn alt">Seguir jugando ▶</button>' : '<button id="again" class="btn alt">🔄 Jugar otra vez (nueva sala)</button><button id="exit" class="btn ghost" style="margin:8px auto 0">Cerrar sala</button>') : (mid ? '<p class="center">Esperando al anfitrión…</p>' : '<button id="exit" class="btn">Volver al inicio</button>')}`);
  setTimeout(() => document.querySelectorAll('[data-count]').forEach(e => countUp(e, Number(e.dataset.count), 1300)), mid ? 800 : 1200);
  setTimeout(() => { sfx(mid ? 'ok' : 'fan'); confetti(mid ? 90 : 220, mid ? 2400 : 5000); }, mid ? 1500 : 2700);
  on('next', () => action(nextStep)); on('exit', closeRoom); on('again', async () => { try { await room.remove(); } catch (e) {} leave(); action(createRoom); });
}
init();
