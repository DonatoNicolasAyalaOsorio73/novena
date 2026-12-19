'use strict';
/* Fiesta Navideña · juegos de grupo para celular + pantalla grande. Backend P2P (rtdb-shim.js). */
const $ = s => document.querySelector(s), app = $('#app');
const h = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AV = ['🦌', '🎅', '🤶', '🧝', '⛄', '🐧', '🦊', '🐻', '🐼', '🐸', '🦄', '🐯', '🐶', '🐱', '🐵', '🦉'];
const MODE = { duel: ['⚔️', 'Duelo VS'], react: ['🚦', 'Reflejos'], tap: ['👆', '¡Tap tap!'], show: ['🌟', 'Reto estrella'], perform: ['🎭', 'Todos actúan'], pair: ['🤝', 'Busca a tu pareja'], odd: ['🕵️', 'El intruso'], memo: ['🧠', 'Memoria navideña'], vote: ['🗳️', 'Votación loca'], quick: ['⚡', 'Pregunta rápida'], complete: ['✏️', 'Completa la frase'], vf: ['❓', 'Verdadero o falso'], color: ['🎨', '¿De qué color?'], count: ['🔢', 'Cuenta rápido'], chain: ['🔗', 'Busca tu número'], high: ['🔝', 'El número más alto'], scan: ['📷', 'Escanea a tu pareja'], mate: ['💞', 'Encuentra tu complemento'], team: ['🎽', 'Equipos por color'], next: ['📶', 'Fórmense en fila'], clue: ['🧩', 'Pistas repartidas'], code: ['🔐', 'Código en equipo'], sync: ['🤝', 'Sincronícense'] };
const MC = ['quick', 'complete', 'vf', 'color', 'count', 'clue', 'code'];
const COLORHEX = { rojo: '#e5322d', naranja: '#ff8a00', amarillo: '#f2c200', verde: '#1fa64a', azul: '#1f6fe0', morado: '#8a3fd1', rosa: '#ff5fa2', gris: '#8b8b93', blanco: '#ffffff' };
const DUR = { type: 30, duel: 10, find: 120, match: 25, react: 10, tap: 12, show: 45, mimica: 45, perform: 3600, vote: 25, estima: 30, speed: 25, pair: 75, odd: 75, frase: 110, memo: 30, quick: 20, complete: 20, vf: 12, color: 15, count: 20, chain: 80, high: 60, scan: 90, mate: 75, team: 75, next: 90, clue: 75, code: 90, sync: 30 };
const HOWTO = {
  type: 'Escribe la respuesta tú mismo, sin opciones. ¡Mientras más rápido, más puntos!',
  duel: 'Te toca un rival. ¡Toca tu botón más rápido que él para ganarle el duelo!',
  find: 'Cada uno tiene un animal y un número secretos. ¡Encuentra a tu manada y fórmense en fila de menor a mayor!',
  match: 'Escribe lo primero que se te ocurra. ¡Ganas puntos si otros escriben lo mismo que tú!',
  react: 'Espera la luz VERDE y toca al instante. ¡Si te adelantas, pierdes!',
  tap: '¡Toca tu regalo como loco! Gana quien logre más toques.',
  show: 'Un jugador cumple un reto frente a todos. ¡Los demás lo califican con estrellas!',
  mimica: 'Un jugador actúa sin hablar.',
  odd: 'Todos ven el mismo dibujo en su celular… menos uno. Descríbanlo sin nombrarlo y voten por el intruso. ¡Si no te descubren, ganas!',
  frase: 'Cada uno ve algunas palabras de una frase navideña. Léanse en voz alta, ordénenlas y escriban la frase completa en un celular.',
  memo: 'Mira la secuencia en la pantalla grande y repítela en tu celular tocando los dibujos en el mismo orden.',
  pair: 'Cada celular muestra una imagen de animal, el nombre de OTRO animal y un número. Busca en las pantallas de los demás a quien tenga tu mismo número y cuyos animales encajen con los tuyos.',
  estima: 'Escribe tu mejor cálculo. ¡Gana quien se acerque más a la cifra real!',
  speed: 'Copia la frase exactamente igual, lo más rápido que puedas.',
  perform: 'Todos actúan a la vez frente a los demás, sin límite de tiempo. ¡Luego todos votan por la mejor actuación!',
  quick: 'Elige la respuesta correcta tocando una opción. ¡Más rápido = más puntos!',
  complete: 'Elige la palabra que completa la frase. Solo toca una opción.',
  vf: 'Lee la frase y toca Verdadero o Falso.',
  color: 'Mira bien la imagen y toca el color correcto. ¡Ojo con las palabras que engañan: fíjate en el COLOR de las letras!',
  count: 'Mira la cuadrícula, cuenta cuántos hay del dibujo pedido y toca el número correcto.',
  chain: 'En tu pantalla ves la imagen de TU animal y, debajo, el nombre de otro animal con un número. Recorre los celulares de los demás hasta encontrar la pantalla que dice el nombre de TU animal, ¡y toca su número entre las 4 opciones!',
  high: 'Cada uno tiene un número secreto. Pregúntense entre todos (¡sin enseñar la pantalla!) y toca a la persona que crees que tiene el número más alto.',
  scan: 'Cada pareja comparte el mismo animal en su pantalla. Busquen a su pareja entre todos, y escanéen con la cámara el código QR de su pareja. ¡Cuando se encuentren, ganan los dos!',
  mate: 'Cada uno tiene una tarjeta (por ejemplo «Sal»). Su complemento tiene la otra mitad («Pimienta»). Pregunten entre todos, encuentren a su complemento y toquen su nombre.',
  team: 'Cada uno tiene un color secreto. Pregunten entre todos, encuentren a alguien de su mismo color y toquen su nombre. ¡Cuantos más equipos, más risas!',
  next: 'Cada uno tiene un número secreto. Fórmense en una fila de menor a mayor hablando entre todos, y toca a la persona que tiene el número que SIGUE al tuyo. El que tiene el más alto no toca a nadie.',
  clue: 'Cada celular tiene una pista distinta de la misma cosa. Cuéntense las pistas en voz alta y, entre todos, elijan qué es.',
  code: 'Hay un código de 4 cifras y cada uno conoce una parte (por ejemplo, «la cifra n.º 2 es 7»). Júntense, armen el código completo y elíjanlo.',
  sync: 'Cuenten 3, 2, 1 en voz alta y toquen el botón TODOS A LA VEZ. ¡Gana quien más se acerque al ritmo del grupo!',
  vote: 'Vota por quien creas que encaja mejor. ¡Gana la mayoría!'
};
const EX = { type: 'Ej.: “¿Cuántos días tiene una semana?” → escribes 7.', duel: 'Ej.: tu rival toca 30 veces y tú 42 → ¡ganas!', find: 'Ej.: tu número es 17 y tu animal 🐧: busca a los otros 🐧.', match: 'Ej.: “Fruta amarilla” → si dos escriben “banano”, ¡ambos puntúan!', react: 'Ej.: la luz pasa a verde → toca ya. Si tocas antes, quedas en falso.', tap: 'Ej.: en 12 segundos, ¡toca tu regalo muchas veces!', show: 'Ej.: “Baila como pingüino”: el jugador lo hace y todos le dan estrellas.', perform: 'Ej.: “Santa atorado en la chimenea”: todos actúan; luego votan.', estima: 'Ej.: “¿Cuántos pasos…?” → escribes tu cifra; gana la más cercana.', pair: 'Ej.: tu tarjeta dice 🐧 + “Oso” + número 5: busca a quien tenga 5 y un oso en su imagen.', odd: 'Ej.: todos ven 🎄 y uno ve 🌲: descríbanlo y voten.', frase: 'Ej.: tienes “Feliz” y otro “Navidad”: júntenlas y escriban la frase.', memo: 'Ej.: ves 🎁 🔔 ⭐ y tocas 🎁 🔔 ⭐ en ese orden.', speed: 'Ej.: copia “Jingle bells” exactamente igual.', vote: 'Ej.: “¿Quién sería Santa?” → votas por alguien.', quick: 'Ej.: “¿Color de la nariz de Rodolfo?” → tocas “Roja”.', complete: 'Ej.: “Feliz ___” → tocas “Navidad”.', vf: 'Ej.: “El sol sale por el este” → Verdadero.', color: 'Ej.: 🍌 “¿de qué color es la banana?” → Amarillo.', count: 'Ej.: ¿cuántos ⭐ hay? Cuentas y tocas el número.', scan: 'Ej.: tú y otra persona ven un 🐸. Se buscan, y tú escaneas su QR con la cámara (y ella el tuyo).', mate: 'Ej.: tu tarjeta dice «Sal»; busca al que tiene «Pimienta».', team: 'Ej.: tienes el 🔴: busca a otro 🔴 y toca su nombre.', next: 'Ej.: tu número es 40: toca a quien tenga el número justo mayor (por ejemplo 41 o 45).', clue: 'Ej.: tu pista dice «tiene trompa»; otra dice «es gris». ¡Es un elefante!', code: 'Ej.: tú sabes que la cifra n.º 3 es 8; otro sabe la n.º 1… ¡armen el código!', sync: 'Ej.: “¡3, 2, 1, ya!” y todos tocan.', chain: 'Ej.: ves un 🐸 y debajo «León 23». Buscas al que muestre «Sapo 57» y tocas el 57. El que tenga el 🦁 buscará tu pantalla para llevarse el 23.', high: 'Ej.: pregunta “¿tu número es mayor que 50?” y deduce quién es el más alto.' };
const SHORT = { type: 'Escribe la respuesta.', duel: 'Toca más rápido que tu rival.', find: 'Encuentra a tu manada.', match: 'Escribe lo primero que pienses.', react: 'Toca cuando se ponga verde.', tap: 'Toca el regalo muchas veces.', show: 'Califica con estrellas.', perform: 'Actúa y luego vota.', estima: 'Escribe tu cifra.', pair: 'Busca a tu pareja.', odd: 'Descubre al intruso.', frase: 'Armen la frase.', memo: 'Repite el orden.', speed: 'Copia la frase.', vote: 'Elige a alguien.', quick: 'Toca la respuesta correcta.', complete: 'Toca la palabra que falta.', vf: 'Toca Verdadero o Falso.', color: 'Toca el color correcto.', count: 'Cuenta y toca el número.', scan: 'Busca a tu pareja y escanea su QR.', mate: 'Busca a tu complemento.', team: 'Busca a tu equipo de color.', next: 'Toca a quien sigue en la fila.', clue: 'Junten las pistas y elijan.', code: 'Armen el código entre todos.', sync: 'Toquen todos a la vez.', chain: 'Busca tu animal y toca su número.', high: 'Toca a quien tenga el número más alto.' };
const INTRO_MS = 4200;
let db, uid, pin, role, room, state = null, players = {}, mine = null, secret = null, answersAll = {}, tapsAll = {}, listeners = [], offset = 0, online = false;
let busy = false, closing = false, sound = true, actx, toastT, rounds = 12, ready = false, tickT, introActive = false, tapCount = 0, tapSent = -1, tapFlushT = null, curItem = null;
let curRound = -1, lastKey = '', lastBase = '', cinemaBusy = false, EMO = new Set();
const now = () => Date.now() + offset;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- emojis 3D en HD (Fluent Emoji, MIT) ---------- */
let EMO_RE = null, EMO_TEST = null;
try { EMO_RE = new RegExp('\\p{Extended_Pictographic}\\uFE0F?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?)*', 'gu'); EMO_TEST = new RegExp('\\p{Extended_Pictographic}', 'u'); } catch (e) {}
function emojify(root) {
  if (!EMO.size || !EMO_RE) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => EMO_TEST.test(n.nodeValue) && !/^(INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }), nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const txt = n.nodeValue, frag = document.createDocumentFragment(); let last = 0;
    for (const m of txt.matchAll(EMO_RE)) {
      frag.append(txt.slice(last, m.index));
      const key = [...m[0].replace(/\uFE0F/g, '')].map(c => c.codePointAt(0).toString(16)).join('-');
      if (EMO.has(key)) { const i = new Image(); i.className = 'em'; i.alt = m[0]; i.src = 'img/e/' + key + '.png'; i.decoding = 'async'; i.draggable = false; frag.append(i); } else frag.append(m[0]);
      last = m.index + m[0].length;
    }
    frag.append(txt.slice(last)); n.replaceWith(frag);
  });
}

/* ---------- utilidades ---------- */
function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 4500); }
function errMsg(e) { console.error(e); return e?.code === 'PERMISSION_DENIED' ? 'Esa acción no se pudo hacer ahora mismo.' : (e?.message || 'Algo salió mal.'); }
function action(fn) { if (busy) return; busy = true; Promise.resolve().then(fn).catch(e => toast(errMsg(e))).finally(() => { busy = false; }); }
function page(html) { app.innerHTML = '<div class="stack">' + html + '</div>'; emojify(app); }
function on(id, fn) { const el = document.getElementById(id); if (el) el.onclick = fn; }
function tone(freqs, dur = .14, type = 'sine', vol = .1) {
  if (!sound) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume();
    freqs.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * dur; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur * 1.8); o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + dur * 1.9); });
  } catch (e) {}
}
const sfx = k => ({ ok: () => tone([523, 659, 784, 1047]), bad: () => tone([330, 247], .18, 'triangle', .08), tick: () => tone([988], .05, 'sine', .05), start: () => tone([392, 494, 587, 784], .11), fan: () => tone([523, 523, 659, 784, 659, 784, 1047], .13), pop: () => tone([740], .06, 'sine', .07), tap: () => tone([1568], .03, 'sine', .04), join: () => tone([784, 1175], .07, 'sine', .06), whoosh: () => tone([220, 330, 440], .07, 'triangle', .05) }[k] || (() => {}))();
$('#sound').onclick = () => { sound = !sound; MUSIC.setOn(sound); if (sound) musicFor(); $('#sound').textContent = sound ? '🔊' : '🔇'; emojify($('#sound')); sfx('pop'); };
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button,.av,.sw,label,.chip,.seg'); if (b && b.id !== 'tapbtn' && b.id !== 'light' && !b.disabled) { sfx('tap'); try { navigator.vibrate && navigator.vibrate(6); } catch (x) {} } }, true);
const LOW = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 2;
function snow() { const s = $('#snow'); for (let i = 0; i < (LOW ? 10 : 34); i++) { const f = document.createElement('i'); f.className = 'flake'; f.style.left = Math.random() * 100 + 'vw'; const z = 4 + Math.random() * 9; f.style.width = f.style.height = z + 'px'; f.style.animationDuration = (10 + Math.random() * 14) + 's'; f.style.animationDelay = (-Math.random() * 20) + 's'; f.style.setProperty('--dx', (Math.random() * 100 - 50) + 'px'); f.style.opacity = .35 + Math.random() * .5; s.appendChild(f); } }
let confettiRaf;
function confetti(n = 140, ms = 3200) {
  const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = ['#ff6b6b', '#34c98b', '#ffbf3c', '#4a8bff', '#ffffff', '#ff7ac0'];
  const ps = Array.from({ length: n }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5, vx: Math.random() * 3 - 1.5, vy: 2 + Math.random() * 4, r: 5 + Math.random() * 7, a: Math.random() * 6, va: Math.random() * .25 - .12, c: cols[Math.floor(Math.random() * cols.length)] }));
  const end = performance.now() + ms; cancelAnimationFrame(confettiRaf);
  (function step() { x.clearRect(0, 0, c.width, c.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .55); x.restore(); }); if (performance.now() < end) confettiRaf = requestAnimationFrame(step); else x.clearRect(0, 0, c.width, c.height); })();
}
function countUp(el, to, ms = 1200) { const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('es-CO'); if (k < 1) requestAnimationFrame(f); })(t0); }
function disconnect() { listeners.forEach(([r, cb]) => r.off('value', cb)); listeners = []; }
function listen(r, cb) { r.on('value', cb, e => toast(errMsg(e))); listeners.push([r, cb]); return () => { r.off('value', cb); listeners = listeners.filter(x => x[1] !== cb); }; }
const ranking = () => Object.entries(players).map(([id, p]) => ({ id, name: p.name, avatar: p.avatar, color: p.color, acc: p.acc, score: state?.scores?.[id] || 0 })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es') || a.id.localeCompare(b.id));
const COLORS = ['#ffd1d6', '#ffe3b8', '#fff3b0', '#c9f2d9', '#c6e6ff', '#d9d3ff', '#ffd3ec', '#e4e8ef'], ACCS = ['', '👑', '🎩', '🎓', '😎', '🎧', '🎀', '🧢'];
const avB = id => { if (id === 'bot') return '<span class="avb" style="--bg:#dfe6f2">🤖</span>'; const p = players[id]; return avP(p); };
const avP = p => p ? `<span class="avb" style="--bg:${/^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : '#e4e8ef'}">${h(p.avatar)}${p.acc ? `<i class="acc">${h(p.acc)}</i>` : ''}</span>` : '<span class="avb">🎅</span>';
const nameOf = id => id === 'bot' ? 'Rodolfo (bot)' : players[id]?.name || '¿?', avOf = id => id === 'bot' ? '🤖' : players[id]?.avatar || '🎅';
const countP = () => Object.keys(players).length;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function stash() { localStorage.setItem('nav-session', JSON.stringify({ pin, role, uid })); }
function leave() { clearInterval(presT); $('#psheet')?.remove(); const hb = $('#hostbar'); if (hb) hb.style.display = 'none'; disconnect(); clearInterval(tickT); room = null; pin = null; role = null; state = null; players = {}; mine = null; secret = null; answersAll = {}; tapsAll = {}; curItem = null; lastKey = ''; lastBase = ''; localStorage.removeItem('nav-session'); history.replaceState(null, '', location.pathname); home(); }
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(el|la|los|las|un|una|unos|unas) /, '');
function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
const isRight = (txt, accepted) => { const t = norm(txt); return !!t && accepted.some(a => { const n = norm(a); return t === n || (n.length >= 5 && lev(t, n) <= 1); }); };
const ROAST = ['¡Ni tu abuela se equivocaba así!', 'El Grinch te mira con orgullo 💚', 'Los renos pidieron que no te acerques al trineo', 'Esa respuesta viajó desde el Polo Norte… perdida', 'Santa anotó tu nombre en la lista de “casi”', 'Tu cerebro está en modo avión ✈️', 'Hasta el muñeco de nieve se derritió de la pena', 'Valiente, no correcta. Pero valiente', 'Las luces del árbol parpadearon de susto', 'Error épico: ya es leyenda en la sala'];
const roast = (k = 0) => ROAST[(Math.abs([...(uid || 'x')].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) + (state?.round || 0) * 3 + k) % ROAST.length];
const plural = s => s.length > 3 ? s.replace(/s$/, '') : s;

/* ---------- transición cinematográfica (iris) ---------- */
function cinema(fn) {
  const el = $('#iris');
  if (reduced || cinemaBusy || !el || !(window.CSS && CSS.registerProperty) || LOW) { fn(); return; }
  cinemaBusy = true; sfx('whoosh'); el.className = 'iris close';
  setTimeout(() => { fn(); el.className = 'iris open'; setTimeout(() => { el.className = 'iris'; cinemaBusy = false; }, 820); }, 520);
}

/* ---------- inicio ---------- */
function sheet(html) {
  const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="sheet"><div class="grab"></div>' + html + '</div>'; document.body.appendChild(m); emojify(m);
  const close = () => { m.classList.add('out'); setTimeout(() => m.remove(), 360); };
  m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) close(); }; return close;
}
function howTo() {
  sheet(`<h2>Cómo jugar</h2><div class="howto"><div>📺 Una persona crea la sala y la muestra en una pantalla grande.</div><div>📱 Los demás entran desde su celular con el PIN.</div>${Object.entries(MODE).map(([k, m]) => `<div><b>${m[0]} ${m[1]}:</b> ${h(HOWTO[k])}</div>`).join('')}<div>🏅 Podio parcial cada 4 a 6 rondas y podio final con premios.</div></div><button class="btn" data-close>¡Entendido!</button>`);
}
function home() {
  const urlpin = new URLSearchParams(location.search).get('pin') || '';
  const av = sessionStorage.getItem('nav-av') || AV[Math.floor(Math.random() * AV.length)], col = sessionStorage.getItem('nav-col') || COLORS[Math.floor(Math.random() * COLORS.length)], acc = sessionStorage.getItem('nav-acc') ?? '';
  app.dataset.phase = 'home'; app.classList.remove('still'); lastKey = 'home';
  page(`<div class="hero"><span class="h3d side l">🎄</span><span class="h3d main">🎅</span><span class="h3d side r">🎁</span></div>
  <h1 class="logo">Fiesta <em>Navideña</em></h1><p class="sub">Retos, duelos y mucha risa para todos</p>
  <button id="play" aria-label="Jugar" class="btn playbtn" ${ready ? '' : 'disabled'}><span class="tri"></span></button>
  <div class="card" id="joincard" ${urlpin ? '' : 'hidden'}><form id="join"><label>PIN de la sala<input name="pin" value="${h(urlpin)}" placeholder="123456" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"></label>
  <label>Tu nombre<input name="name" maxlength="14" placeholder="¿Cómo te llamas?" required autocomplete="nickname"></label>
  <label>Elige tu personaje</label><div class="avs">${AV.map(a => `<label class="av"><input type="radio" name="av" value="${a}" ${a === av ? 'checked' : ''}><span>${a}</span></label>`).join('')}</div>
  <label>Color</label><div class="sws">${COLORS.map((c, i) => `<label class="sw"><input type="radio" name="col" value="${c}" ${c === col ? 'checked' : ''}><span style="background:${c}"></span></label>`).join('')}</div>
  <label>Accesorio</label><div class="sws">${ACCS.map(a => `<label class="sw"><input type="radio" name="acc" value="${a}" ${a === acc ? 'checked' : ''}><span class="accsw">${a || '∅'}</span></label>`).join('')}</div>
  <button class="btn" ${ready ? '' : 'disabled'}>Entrar a jugar</button></form></div>
  <div class="homebar"><button id="create" class="btn pill" ${ready ? '' : 'disabled'}>📺 Crear sala</button><button id="how" class="btn pill">❓ Cómo jugar</button></div>`);
  const f = document.getElementById('join'), jc = document.getElementById('joincard');
  f.onsubmit = e => { e.preventDefault(); const d = new FormData(f); sessionStorage.setItem('nav-av', d.get('av')); sessionStorage.setItem('nav-col', d.get('col')); sessionStorage.setItem('nav-acc', d.get('acc') || ''); action(() => joinRoom(d.get('pin'), d.get('name'), d.get('av'), d.get('col'), d.get('acc') || '')); };
  on('play', () => { jc.hidden = !jc.hidden; if (!jc.hidden) { jc.classList.add('sheetin'); jc.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.querySelector(urlpin ? 'input[name=name]' : 'input[name=pin]').focus({ preventScroll: true }); } sfx('pop'); });
  on('create', () => action(createRoom)); on('how', howTo);
}
async function init() {
  snow();
  try { EMO = new Set(await (await fetch('img/e/manifest.json')).json()); emojify(document.body); } catch (e) {}
  home();
  try {
    firebase.initializeApp({}); const auth = firebase.auth(); db = firebase.database();
    await auth.signInAnonymously(); uid = auth.currentUser.uid; ready = true;
    db.ref('.info/serverTimeOffset').on('value', s => offset = s.val() || 0);
    db.ref('.info/connected').on('value', s => { online = !!s.val(); $('#connection').textContent = online ? 'En línea' : 'Reconectando'; $('#connection').classList.toggle('online', online); });
    let saved; try { saved = JSON.parse(localStorage.getItem('nav-session') || 'null'); } catch {}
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
async function joinRoom(p, name, av, col, acc) {
  p = String(p).trim(); name = String(name).trim();
  if (!/^\d{6}$/.test(p) || !name) throw Error('Revisa el PIN y tu nombre.');
  const r = db.ref('rooms/' + p), m = (await r.child('meta').once('value')).val();
  if (!m) throw Error('No encontramos esa sala. Revisa el PIN y que la pantalla del anfitrión siga abierta; intenta de nuevo.');
  if (m.host === uid) { attach(p, 'host'); return; }
  const own = r.child('players/' + uid);
  if ((await r.child('banned/' + uid).once('value')).val()) throw Error('El anfitrión te sacó de esta sala.');
  if (!(await own.once('value')).exists()) {
    const s = (await r.child('state').once('value')).val();
    if (s?.phase !== 'lobby') {
      const all = (await r.child('players').once('value')).val() || {}, hit = Object.entries(all).find(([, q]) => norm(q.name) === norm(name));
      if (!hit) throw Error('La partida ya empezó. Si ya estabas jugando, escribe el MISMO nombre de antes para volver.');
      uid = hit[0]; window.__bibHub?.setUid(uid); attach(p, 'player'); return;
    }
    await own.set({ name, avatar: av || '🎅', color: col || '#e4e8ef', acc: acc || '', joinedAt: firebase.database.ServerValue.TIMESTAMP });
  }
  attach(p, 'player');
}
let wasIn = false, presT = null, wl = null;
async function wake() { try { if (navigator.wakeLock && !document.hidden) wl = await navigator.wakeLock.request('screen'); } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && room) wake(); });
function attach(p, r) {
  wasIn = false; wake(); clearInterval(presT); if (r === 'host') presT = setInterval(() => { drawPlayers(); dots(); }, 2500);
  disconnect(); pin = p; role = r; room = db.ref('rooms/' + p); state = null; players = {}; mine = null; secret = null; answersAll = {}; tapsAll = {}; lastKey = ''; lastBase = ''; stash();
  page('<div class="wait"><span class="big">🎁</span><h2>Conectando a la sala ' + h(pin) + '…</h2></div>');
  listen(room.child('state'), s => { const v = s.val(); if (!v) { if (state) { leave(); toast('La sala se cerró.'); } return; } state = v; if (role === 'host' && curRound !== v.round && v.round != null) { const rr = v.round; room.child('plan/' + rr).once('value').then(s => { if (state?.round === rr) { curItem = s.val(); curRound = rr; } }); } render(); });
  listen(room.child('players'), s => { players = s.val() || {}; if (role === 'player') { if (players[uid]) wasIn = true; else if (wasIn) { wasIn = false; toast('El anfitrión te sacó de la sala.'); leave(); return; } } if (state?.phase === 'lobby') render(); else if (state) syncLive(); });
  listen(room.child('taps'), s => { tapsAll = s.val() || {}; syncLive(); });
  if (role === 'host') listen(room.child('answers'), s => { answersAll = s.val() || {}; syncLive(); checkAllIn(); });
  else {
    let prev = null, stopA, stopS;
    listen(room.child('state/round'), s => {
      const rd = s.val(); if (rd === prev) return; prev = rd; if (stopA) stopA(); if (stopS) stopS(); mine = null; secret = null;
      if (rd != null) {
        stopA = listen(room.child('answers/' + rd + '/' + uid), v => { mine = v.val(); if (state?.phase === 'play' && !introActive) render(); });
        stopS = listen(room.child('secret/' + uid), v => { secret = v.val(); if (state?.phase === 'play' && !introActive && (state.performer === uid || ['find', 'pair', 'chain', 'high', 'odd', 'frase', 'scan', 'mate', 'team', 'next', 'clue', 'code'].includes(state.type))) render(); });
      }
    });
  }
  clearInterval(tickT); tickT = setInterval(tick, 200);
}
async function kickPlayer(id) {
  if (role !== 'host' || !players[id]) return;
  if (!confirm('¿Sacar a ' + (players[id].name || 'este jugador') + ' de la partida?')) return;
  try { await room.child('banned/' + id).set(true); await room.child('players/' + id).remove(); } catch (e) { toast(errMsg(e)); }
}
const onlineSet = () => role === 'host' && window.__bibHub ? window.__bibHub.online(pin) : {};
function dots() { const on = onlineSet(); document.querySelectorAll('.mate[data-pid]').forEach(el => el.classList.toggle('off', !on[el.dataset.pid])); }
function showPlayers() { const el = $('#psheet'); if (el) { el.remove(); return; } const d = document.createElement('div'); d.id = 'psheet'; d.className = 'psheet'; document.body.appendChild(d); drawPlayers(); }
function drawPlayers() {
  const el = $('#psheet'); if (!el) return; const on = onlineSet();
  el.innerHTML = `<div class="pcard"><div class="row spread"><h2>👥 Jugadores</h2><button id="pclose" class="btn ghost">Cerrar</button></div>${Object.entries(players).map(([id, p]) => `<div class="prow ${on[id] ? '' : 'off'}"><span>${avP(p)}</span><b>${h(p.name)}</b><small>${on[id] ? '🟢 conectado' : '🔴 sin conexión'}</small><button class="hbbtn red" data-kick="${h(id)}">Sacar</button></div>`).join('') || '<p class="muted">No hay jugadores</p>'}</div>`;
  emojify(el); $('#pclose').onclick = () => el.remove(); el.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => kickPlayer(b.dataset.kick));
}
async function closeRoom() { if (role === 'host') { if (!confirm('¿Cerrar la sala para todos?')) return; try { await room.remove(); } catch (e) { toast(errMsg(e)); return; } } leave(); }

/* ---------- flujo del anfitrión ---------- */
async function startGame() {
  const ids = Object.keys(players); if (!ids.length) return;
  await room.child('plan').set(NAV.buildPlan(rounds, ids));
  await startRound(0, { scores: {}, streak: {}, stats: {} });
}
async function startRound(i, carry) {
  const plan = (await room.child('plan').once('value')).val() || [], it = plan[i]; if (!it) return finish();
  curItem = it; curRound = i;
  const t0 = Math.round(now()), started = t0 + 3600000, dur = DUR[it.type];
  const st = { phase: 'play', round: i, total: plan.length, type: it.type, introAt: t0, startedAt: started, deadline: started + dur * 1000, duration: dur, ready: false, mult: it.mult || 1, scores: carry.scores, streak: carry.streak, stats: carry.stats, q: { e: it.e, t: it.q || '' } };
  if (MC.includes(it.type)) { st.opts = it.opts; if (it.word) { st.word = it.word; st.wc = it.wc; } if (it.grid) st.grid = it.grid; }
  if (it.type === 'chain') { const R = it.ring; for (let k = 0; k < R.length; k++) await room.child('secret/' + R[k].id).set({ round: i, e: R[k].e, name: R[(k + 1) % R.length].an, n: R[k].n, opts: R[k].opts }); }
  else if (it.type === 'scan') { for (let gi = 0; gi < it.groups.length; gi++) { const g = it.groups[gi]; for (const id of g.ids) await room.child('secret/' + id).set({ round: i, e: g.e, an: g.an, gid: gi, tok: 'NAV|' + id + '|' + gi }); } }
  else if (it.type === 'mate') { for (const g of it.groups) for (let k = 0; k < g.ids.length; k++) await room.child('secret/' + g.ids[k]).set({ round: i, e: g.cards[k % 2][1], text: g.cards[k % 2][0] }); }
  else if (it.type === 'team') { for (const g of it.groups) for (const id of g.ids) await room.child('secret/' + id).set({ round: i, e: g.e, text: g.name }); }
  else if (it.type === 'next') { for (const id of playerIds2()) await room.child('secret/' + id).set({ round: i, n: (it.vals || {})[id] ?? 0, top: id === it.top }); }
  else if (it.type === 'clue') { for (const id of playerIds2()) await room.child('secret/' + id).set({ round: i, text: (it.assign || {})[id] || '¡Escucha a los demás!' }); }
  else if (it.type === 'code') { for (const id of playerIds2()) { const a = (it.assign || {})[id] || [1, 0]; await room.child('secret/' + id).set({ round: i, pos: a[0], d: a[1] }); } }
  else if (it.type === 'high') { for (const id of playerIds2()) await room.child('secret/' + id).set({ round: i, n: (it.vals || {})[id] ?? 0 }); }
  if (it.type === 'mimica') { st.performer = it.performer; st.q = { e: '🎭', t: '¡' + nameOf(it.performer) + ' va a actuar!' }; await room.child('secret/' + it.performer).set({ round: i, word: it.w, e: it.e }); }
  else if (it.type === 'perform') { st.voting = false; }
  else if (it.type === 'odd') { for (const id of playerIds2()) await room.child('secret/' + id).set({ round: i, e: id === it.intruso ? it.odd : it.common }); }
  else if (it.type === 'frase') { st.words = it.words; for (const id of playerIds2()) await room.child('secret/' + id).set({ round: i, ws: (it.asg[id] || []).map(x => x[1]) }); }
  else if (it.type === 'memo') { st.seq = it.seq; st.set = it.set; st.showMs = it.seq.length * 900 + 700; }
  else if (it.type === 'pair') {
    for (const p of it.pairs) {
      if (!p.b) { await room.child('secret/' + p.a).set({ round: i, solo: true }); continue; }
      await room.child('secret/' + p.a).set({ round: i, e: p.ea, name: p.nb, n: p.n });
      await room.child('secret/' + p.b).set({ round: i, e: p.eb, name: p.na, n: p.n });
    }
  }
  else if (it.type === 'show') { st.performer = it.performer; st.q = { e: it.e, t: it.q }; }
  else if (it.type === 'duel') { st.pairs = it.pairs; st.botRate = it.botRate; }
  else if (it.type === 'find') {
    st.teamInfo = it.teams.map(t => ({ e: t.e, name: t.name, size: t.m.length }));
    for (const t of it.teams) for (const [id, n] of t.m) await room.child('secret/' + id).set({ round: i, e: t.e, name: t.name, n, size: t.m.length });
  }
  await room.child('state').set(st);
}
async function skipRound() {
  if (role !== 'host' || !state || !['play', 'reveal'].includes(state.phase)) return;
  if (!confirm('¿Saltar esta ronda sin puntos?')) return;
  if (state.round + 1 >= state.total) return finish();
  await startRound(state.round + 1, { scores: state.scores || {}, streak: state.streak || {}, stats: state.stats || {} });
}
async function endGame() { if (role !== 'host' || !state || state.phase === 'lobby' || state.phase === 'finished') return; if (!confirm('¿Terminar el juego ahora y mostrar el podio final?')) return; await finish(); }
function hostBar() {
  const b = $('#hostbar'); if (!b) return;
  const show = role === 'host' && state && state.phase !== 'lobby';
  b.style.display = show ? 'flex' : 'none';
  if (!show) return;
  const fin = state.phase === 'finished';
  b.innerHTML = fin ? '' : `<span class="hb">👑 Control</span><button id="hbplayers" class="hbbtn">👥 Jugadores</button><button id="hbskip" class="hbbtn">⏭ Saltar ronda</button><button id="hbend" class="hbbtn red">🏁 Terminar juego</button><button id="hbclose" class="hbbtn">✖ Cerrar sala</button>`;
  if (fin) { b.style.display = 'none'; return; }
  emojify(b); on('hbplayers', showPlayers); on('hbskip', () => action(skipRound)); on('hbend', () => action(endGame)); on('hbclose', closeRoom);
}
function expectedIds() {
  if (!state) return [];
  if (state.type === 'mimica') return [state.performer];
  if (state.type === 'pair') { const solo = (curItem?.pairs || []).filter(p => !p.b).map(p => p.a); return Object.keys(players).filter(id => !solo.includes(id)); }
  if (state.type === 'next') return Object.keys(players).filter(id => id !== curItem?.top);
  return Object.keys(players).filter(id => id !== state.performer);
}
const waitingPerform = () => state?.type === 'perform' && !state.voting;
const playerIds2 = () => Object.keys(players);
async function startRun() {
  if (role !== 'host' || !state || state.ready !== false) return;
  const t0 = Math.round(now()), started = t0 + 3200, st = { ...state, ready: true, startedAt: started, deadline: started + state.duration * 1000 };
  if (state.type === 'react') st.goAt = started + 2200 + Math.floor(Math.random() * 3300);
  await room.child('state').set(st);
}
async function startVoting() { const t0 = Math.round(now()); await room.child('state').set({ ...state, voting: true, startedAt: t0, deadline: t0 + 20000, duration: 20 }); }
const needsAnswers = t => !['tap', 'duel'].includes(t);
function findTeams() { return (curItem?.teams || []).map(t => { const seq = t.m.slice().sort((a, b) => a[1] - b[1]).map(x => x[1]); return { ...t, seq }; }); }
function teamDone(t, answers) { return t.m.some(([id]) => { const a = answers[id]; return a && (String(a.choice).match(/\d+/g) || []).map(Number).join(',') === t.seq.join(','); }); }
function checkAllIn() {
  if (role !== 'host' || state?.phase !== 'play' || closing || !needsAnswers(state.type) || now() < state.startedAt || waitingPerform()) return;
  const a = answersAll[state.round] || {};
  let all;
  if (state.type === 'find') { const ts = findTeams(); all = ts.length && ts.every(t => teamDone(t, a)); }
  else if (state.type === 'frase') { all = Object.values(a).some(x => phraseOk(x.choice, curItem?.phrase)); }
  else { const ex = expectedIds(); all = ex.length && ex.every(id => a[id]); }
  if (all) setTimeout(() => { if (state?.phase === 'play' && !closing) revealRound().catch(e => toast(errMsg(e))); }, 1000);
}
function botTaps() { return state ? Math.min(Math.floor(state.botRate * state.duration), Math.floor(state.botRate * Math.max(0, now() - state.startedAt) / 1000)) : 0; }
function tick() {
  if (state?.phase !== 'play') return;
  if (introActive) {
    if (state.ready === false) return;
    const l = Math.ceil((state.startedAt - now()) / 1000), n = $('#count');
    if (l > 0 && n && n.dataset.v !== String(l)) { n.dataset.v = l; n.textContent = l; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; sfx('tick'); }
    if (now() >= state.startedAt) { introActive = false; render(); }
    return;
  }
  if (waitingPerform()) return;
  const left = Math.max(0, state.deadline - now()), secs = Math.ceil(left / 1000);
  const c = $('#clock'), f = $('#ringfg'), bar = $('#timebar');
  if (c) c.textContent = secs; if (f) f.style.strokeDashoffset = 283 * (1 - left / (state.duration * 1000)); if (bar) bar.style.width = (left / (state.duration * 1000) * 100) + '%';
  if (state.type === 'react' && now() >= state.goAt) { const g = $('#light'); if (g && !g.classList.contains('go')) { g.classList.add('go'); g.textContent = '¡YA!'; if (role === 'host') sfx('ok'); } }
  if (state.type === 'duel') updateDuel();
  if (state.type === 'memo' && role !== 'host' && !mine && !tick.memoShown && now() >= state.startedAt + state.showMs) { tick.memoShown = true; render(); }
  if (role === 'host' && secs <= 5 && secs > 0 && tick.last !== secs && state.type !== 'react') { tick.last = secs; sfx('tick'); }
  if (!left) {
    document.querySelectorAll('#tapbtn,#light,#ans button').forEach(b => { b.disabled = true; });
    if (['tap', 'duel'].includes(state.type) && role !== 'host') flushTaps();
    if (role === 'host' && online && !closing) revealRound().catch(e => toast(errMsg(e)));
  }
}
async function revealRound() {
  if (role !== 'host' || closing || state?.phase !== 'play') return;
  closing = true; const old = { ...state };
  try {
    if (old.type === 'tap' || old.type === 'duel') await sleep(1100);
    const plan = (await room.child('plan').once('value')).val() || [], it = plan[old.round];
    const answers = (await room.child('answers/' + old.round).once('value')).val() || {};
    const taps = (await room.child('taps/' + old.round).once('value')).val() || {};
    const pl = (await room.child('players').once('value')).val() || {};
    const r = scoreRound(it, old, answers, pl, taps);
    const next = { ...old, phase: 'reveal', scores: r.scores, streak: r.streak, stats: r.stats, gained: r.gained, res: r.res };
    if (it.type === 'type' || it.type === 'speed') next.correctText = it.a[0];
    if (MC.includes(it.type)) next.correctText = String(it.opts[it.a]);
    if (it.type === 'estima') next.truth = it.a;
    if (it.type === 'mimica') { next.word = it.w; next.wordE = it.e; }
    await room.child('state').set(next);
    if (['mimica', 'find', 'pair', 'odd', 'frase', 'chain', 'high', 'scan', 'mate', 'team', 'next', 'clue', 'code'].includes(it.type)) await room.child('secret').remove().catch(() => {});
  } finally { closing = false; }
}
const phraseOk = (t, p) => { if (!p) return false; const a = norm(t), b = norm(p); return a === b || lev(a, b) <= 2; };
function findTeams2(it) { return it.teams.map(t => ({ ...t, seq: t.m.slice().sort((a, b) => a[1] - b[1]).map(x => x[1]) })); }
function scoreRound(it, st, answers, pl, taps) {
  const ids = Object.keys(pl), gained = {}, scores = { ...(st.scores || {}) }, streak = { ...(st.streak || {}) }, stats = JSON.parse(JSON.stringify(st.stats || {}));
  ids.forEach(id => { gained[id] = 0; stats[id] = Object.assign({ c: 0, ms: 0, bs: 0, stage: 0, votes: 0, taps: 0, rt: 99999, duels: 0, finds: 0 }, stats[id]); });
  const span = Math.max(1, st.deadline - st.startedAt), cap = st.duration * 14; let res = {};
  const speed = a => 500 + Math.round(500 * Math.max(0, Math.min(1, (st.deadline - a.at) / span)));
  switch (it.type) {
    case 'type': case 'speed': case 'quick': case 'complete': case 'vf': case 'color': case 'count': case 'clue': case 'code': {
      const shown = {};
      Object.entries(answers).forEach(([id, a]) => {
        if (!pl[id]) return; const mc = MC.includes(it.type), ok = mc ? a.choice === it.a : isRight(a.choice, it.a); shown[id] = { t: String(mc ? (it.opts[a.choice] ?? '') : a.choice).slice(0, 30), ok };
        if (ok) { streak[id] = (streak[id] || 0) + 1; gained[id] += speed(a) + Math.min(streak[id] - 1, 3) * 100; stats[id].c++; stats[id].ms += Math.max(0, a.at - st.startedAt); stats[id].bs = Math.max(stats[id].bs, streak[id]); } else streak[id] = 0;
      });
      ids.forEach(id => { if (!answers[id]) streak[id] = 0; }); res = { shown }; break;
    }
    case 'scan': case 'mate': case 'team': {
      const grp = {}, side = {}, out = {};
      it.groups.forEach((g, gi) => g.ids.forEach((id, k) => { grp[id] = gi; side[id] = k % 2; }));
      ids.forEach(id => { const a = answers[id], c = a && a.choice; out[id] = { ok: !!(c && c !== id && pl[c] && grp[c] !== undefined && grp[c] === grp[id] && (it.type !== 'mate' || side[c] !== side[id])), c }; });
      ids.forEach(id => { if (!out[id].ok) return; gained[id] = speed(answers[id]); stats[id].finds++; if (it.type !== 'team' && ids.some(o => o !== id && grp[o] === grp[id] && out[o].ok)) { gained[id] += 300; out[id].mutual = true; } });
      res = { groups: it.groups, out }; break;
    }
    case 'next': {
      const out = {}, vals = it.vals || {};
      ids.forEach(id => {
        if (id === it.top) { out[id] = { ok: true, top: true }; gained[id] = 400; return; }
        const nx = ids.filter(o => vals[o] > vals[id]).sort((x, y) => vals[x] - vals[y])[0], a = answers[id];
        out[id] = { ok: !!a && a.choice === nx, next: nx }; if (out[id].ok) { gained[id] = speed(a); stats[id].finds++; }
      });
      res = { vals, top: it.top, out }; break;
    }
    case 'sync': {
      const arr = Object.entries(answers).filter(([id]) => pl[id]).map(([id, a]) => [id, a.at]).sort((x, y) => x[1] - y[1]), out = {};
      if (arr.length >= 2) {
        const med = arr[Math.floor(arr.length / 2)][1]; let allOk = arr.length === ids.length;
        arr.forEach(([id, at]) => { const dev = Math.abs(at - med), ok = dev <= 700; out[id] = { dev, ok }; if (ok) gained[id] = Math.max(300, Math.round(1000 - dev * .9)); else allOk = false; });
        if (allOk) arr.forEach(([id]) => { gained[id] += 300; });
      }
      res = { out }; break;
    }
    case 'chain': {
      const R = it.ring, out = {};
      R.forEach((p, k) => { const target = R[(k - 1 + R.length) % R.length].n, a = answers[p.id]; if (!pl[p.id]) return; const v = a ? String(p.opts?.[a.choice] ?? '') : '', ok = !!a && a.choice === p.ci; if (ok) { gained[p.id] = speed(a); stats[p.id].finds++; } out[p.id] = { ok, target, v }; });
      res = { ring: R, out }; break;
    }
    case 'high': {
      const out = {}; Object.entries(answers).forEach(([id, a]) => { if (!pl[id]) return; const ok = a.choice === it.best; out[id] = { ok }; if (ok) gained[id] = speed(a); });
      if (pl[it.best]) gained[it.best] += 600;
      res = { vals: it.vals, best: it.best, out }; break;
    }
    case 'pair': {
      const partner = {}; it.pairs.forEach(p => { partner[p.a] = p.b; if (p.b) partner[p.b] = p.a; }); const out = {};
      ids.forEach(id => {
        const a = answers[id], pt = partner[id];
        if (!pt) { gained[id] = 300; out[id] = { solo: true }; return; }
        if (a && a.choice === pt) { const mutual = answers[pt]?.choice === id; gained[id] = speed(a) + (mutual ? 300 : 0); out[id] = { ok: true, mutual }; stats[id].finds++; } else out[id] = { ok: false };
      });
      res = { pairs: it.pairs, out }; break;
    }
    case 'odd': {
      const tally = {}; Object.entries(answers).forEach(([id, a]) => { if (pl[id] && pl[a.choice] && a.choice !== id) tally[a.choice] = (tally[a.choice] || 0) + 1; });
      const max = Math.max(0, ...Object.values(tally)), top = Object.keys(tally).filter(k => tally[k] === max), caught = max > 0 && top.length === 1 && top[0] === it.intruso;
      Object.entries(answers).forEach(([id, a]) => { if (pl[id] && id !== it.intruso && a.choice === it.intruso) gained[id] = speed(a); });
      if (pl[it.intruso] && !caught) { gained[it.intruso] += 900; stats[it.intruso].stage += 900; }
      res = { intruso: it.intruso, tally, caught, common: it.common, odd: it.odd }; break;
    }
    case 'frase': {
      let best = null, who = null; Object.entries(answers).forEach(([id, a]) => { if (pl[id] && phraseOk(a.choice, it.phrase) && (!best || a.at < best)) { best = a.at; who = id; } });
      if (best) { const k = Math.max(0, Math.min(1, (st.deadline - best) / span)); ids.forEach(id => { gained[id] = 600 + Math.round(400 * k); }); gained[who] += 200; stats[who].finds++; }
      res = { phrase: it.phrase, who }; break;
    }
    case 'memo': {
      const truth = it.seq.map(e => it.set.indexOf(e)).join(''), out = {};
      ids.forEach(id => { const a = answers[id]; if (!a) return; const c = String(a.choice); let pre = 0; while (pre < truth.length && c[pre] === truth[pre]) pre++; const ok = c === truth; gained[id] = ok ? speed(a) : pre * 80; if (ok) stats[id].c++; out[id] = { ok, pre }; });
      res = { truth: it.seq, out }; break;
    }
    case 'estima': {
      const rows = []; Object.entries(answers).forEach(([id, a]) => { if (!pl[id]) return; const v = parseFloat(String(a.choice).replace(/\./g, '').replace(',', '.').replace(/[^0-9.\-]/g, '')); if (isFinite(v)) rows.push({ id, v, d: Math.abs(v - it.a) }); });
      rows.sort((x, y) => x.d - y.d); const pts = [900, 700, 550, 400, 300], ans = {};
      rows.forEach((r, i) => { gained[r.id] = r.d === 0 ? 1000 : (pts[i] || 200); ans[r.id] = { v: r.v, rank: i, ok: r.d === 0 }; });
      res = { ans, truth: it.a }; break;
    }
    case 'match': {
      const groups = {};
      Object.entries(answers).forEach(([id, a]) => { if (!pl[id]) return; const k = plural(norm(a.choice)); if (!k) return; (groups[k] = groups[k] || { t: String(a.choice).slice(0, 30), ids: [] }).ids.push(id); });
      const list = Object.values(groups).sort((x, y) => y.ids.length - x.ids.length);
      list.forEach(g => { if (g.ids.length > 1) g.ids.forEach(id => { gained[id] += Math.min(900, 300 * (g.ids.length - 1)); }); });
      res = { groups: list.slice(0, 8) }; break;
    }
    case 'vote': case 'perform': {
      const tally = {}; Object.entries(answers).forEach(([id, a]) => { if (pl[id] && pl[a.choice] && a.choice !== id) tally[a.choice] = (tally[a.choice] || 0) + 1; });
      const max = Math.max(0, ...Object.values(tally)), winners = max > 0 ? Object.keys(tally).filter(k => tally[k] === max) : [];
      winners.forEach(w => { gained[w] += it.type === 'perform' ? 700 : 500; stats[w].votes += tally[w]; if (it.type === 'perform') stats[w].stage += 700; });
      Object.entries(answers).forEach(([id, a]) => { if (pl[id] && winners.includes(a.choice)) gained[id] += 300; });
      res = { tally, winners }; break;
    }
    case 'tap': {
      const c = {}; ids.forEach(id => { c[id] = Math.max(0, Math.min(cap, Number(taps[id]) || 0)); });
      const max = Math.max(0, ...Object.values(c));
      ids.forEach(id => { if (c[id] > 0 && max > 0) { gained[id] = Math.max(100, Math.round(1000 * c[id] / max)); stats[id].taps += c[id]; } });
      res = { taps: c }; break;
    }
    case 'duel': {
      const c = {}, out = []; ids.forEach(id => { c[id] = Math.max(0, Math.min(cap, Number(taps[id]) || 0)); }); c.bot = Math.floor(st.botRate * st.duration);
      (st.pairs || []).forEach(([a, b]) => {
        const an = c[a] || 0, bn = c[b] || 0, diff = Math.abs(an - bn); let w = 'tie';
        if (an !== bn) w = an > bn ? a : b;
        [[a, an], [b, bn]].forEach(([me, mn]) => { if (!pl[me]) return; if (w === 'tie') gained[me] = mn > 0 ? 550 : 0; else if (w === me) { gained[me] = 900 + Math.min(200, diff * 5); stats[me].duels++; } else gained[me] = mn > 0 ? 250 : 0; stats[me].taps += mn; });
        out.push({ a, b, an, bn, w });
      });
      res = { duels: out }; break;
    }
    case 'react': {
      const t = {};
      ids.forEach(id => { const a = answers[id]; if (!a) return; const rt = a.at - st.goAt; if (rt < 0) { t[id] = -1; streak[id] = 0; return; } t[id] = rt; gained[id] = Math.max(100, Math.round(1000 - rt * .8)); stats[id].rt = Math.min(stats[id].rt, rt); });
      res = { times: t }; break;
    }
    case 'show': {
      const stars = Object.entries(answers).filter(([id]) => pl[id] && id !== st.performer).map(([, a]) => a.choice + 1), n = stars.length, avg = n ? Math.round(stars.reduce((x, y) => x + y, 0) / n * 10) / 10 : 0;
      Object.keys(answers).forEach(id => { if (pl[id] && id !== st.performer) gained[id] += 100; });
      if (pl[st.performer] && n) { const p = Math.round(avg * 200); gained[st.performer] += p; stats[st.performer].stage += p; }
      res = { avg, n }; break;
    }
    case 'mimica': {
      const a = answers[st.performer], g = a && pl[a.choice] ? a.choice : null;
      if (g && pl[st.performer]) { gained[g] += 500 + Math.round(500 * Math.max(0, Math.min(1, (st.deadline - a.at) / span))); gained[st.performer] += 600; stats[st.performer].stage += 600; stats[g].c++; }
      res = guesserRes(g); break;
    }
    case 'find': {
      const tms = findTeams2(it), done = tms.map((t, i) => { let best = null; t.m.forEach(([id]) => { const a = answers[id]; if (a && (String(a.choice).match(/\d+/g) || []).map(Number).join(',') === t.seq.join(',') && (!best || a.at < best)) best = a.at; }); return { i, best }; });
      const order = done.filter(d => d.best).sort((x, y) => x.best - y.best), pts = [1000, 800, 650];
      const teams = tms.map((t, i) => { const rank = order.findIndex(d => d.i === i), sorted = t.m.slice().sort((x, y) => x[1] - y[1]); sorted.forEach(([id]) => { if (rank >= 0 && pl[id]) { gained[id] += pts[rank] || 500; stats[id].finds++; } }); return { e: t.e, name: t.name, order: sorted.map(([id, n]) => ({ id, n })), ms: rank >= 0 ? order[rank].best - st.startedAt : null, rank }; });
      res = { teams }; break;
    }
  }
  const m = st.mult || 1; ids.forEach(id => { gained[id] *= m; scores[id] = (scores[id] || 0) + gained[id]; });
  return { scores, gained, streak, stats, res };
}
function guesserRes(g) { return g ? { guesser: g } : {}; }
const podEvery = total => total <= 16 ? 4 : 6;
async function nextStep() {
  if (role !== 'host' || !state) return;
  const st = state;
  if (st.phase === 'reveal') { if (st.round + 1 >= st.total) return finish(); if ((st.round + 1) % podEvery(st.total) === 0) { await room.child('state').set({ ...st, phase: 'podium' }); return; } }
  await startRound(st.round + 1, { scores: st.scores || {}, streak: st.streak || {}, stats: st.stats || {} });
}
function computeAwards(st) {
  const S = st.stats || {}, out = [];
  const best = (fn, min, label, emoji, fmt) => { let b = null; Object.keys(players).forEach(id => { const v = fn(S[id] || {}); if (v != null && v >= min && (!b || v > b.v)) b = { id, v }; }); if (b) out.push({ id: b.id, label, emoji, note: fmt(b.v) }); };
  best(s => s.duels, 1, 'Rey del duelo', '⚔️', v => v + ' duelos ganados');
  best(s => s.c >= 2 ? 100000 - Math.round(s.ms / s.c) : null, 0, 'Rayo veloz', '⚡', v => 'Respondió en ' + ((100000 - v) / 1000).toFixed(1) + ' s de media');
  best(s => s.bs, 2, 'Racha de fuego', '🔥', v => v + ' aciertos seguidos');
  best(s => s.taps, 10, 'Dedos de rayo', '👆', v => v + ' toques en total');
  best(s => s.rt < 99999 ? 100000 - s.rt : null, 0, 'Reflejos de gato', '🐱', v => 'Reaccionó en ' + (100000 - v) + ' ms');
  best(s => s.stage, 1, 'Estrella del escenario', '🌟', v => v + ' puntos actuando');
  best(s => s.votes, 1, 'El más popular', '⭐', v => v + ' votos ganadores');
  best(s => s.finds, 1, 'Olfato de manada', '🔎', v => v + ' manadas encontradas');
  return out;
}
async function finish() { const st = state; await room.child('state').set({ ...st, phase: 'finished', awards: computeAwards(st) }); }
function flushTaps() {
  clearTimeout(tapFlushT); tapFlushT = null;
  if (!state || !['tap', 'duel'].includes(state.type) || tapCount === tapSent) return;
  const rd = state.round, n = tapCount; tapSent = n;
  room.child('taps/' + rd + '/' + uid).set(n).catch(() => { tapSent = -1; });
}

/* ---------- render ---------- */
function render() {
  if (!state) return;
  const intro = state.phase === 'play' && now() < state.startedAt, base = state.phase + ':' + state.round;
  const key = base + ':' + (intro ? 'i' : 'p'), fresh = key !== lastKey, big = base !== lastBase && state.phase !== 'lobby' && lastBase !== '';
  lastKey = key; lastBase = base;
  const go = () => { app.classList.toggle('still', !fresh); draw(); };
  if (big && fresh) cinema(go); else go();
}
function musicFor() {
  if (role !== 'host' || !state) return; const p = state.phase;
  MUSIC.play(p === 'lobby' ? 'lobby' : p === 'play' ? ['play1', 'play2', 'play3'][state.round % 3] : p === 'reveal' ? 'reveal' : 'podium');
}
function draw() {
  const st = state; if (!st) return; musicFor(); hostBar(); app.dataset.phase = st.phase; app.dataset.type = st.type || ''; app.dataset.intro = '';
  const host = role === 'host';
  if (st.phase === 'lobby') return host ? lobbyHost() : lobbyPlayer();
  if (st.phase === 'play') {
    if (now() < st.startedAt) { introActive = true; app.dataset.intro = '1'; return introView(); }
    introActive = false;
    return host ? playHost() : playPlayer();
  }
  if (st.phase === 'reveal') return host ? revealHost() : revealPlayer();
  if (st.phase === 'podium') return podiumView(true);
  if (st.phase === 'finished') return podiumView(false);
}
function rivalOf(id) { const p = (state.pairs || []).find(x => x.includes(id)); return p ? p.find(x => x !== id) : null; }
function miniRank() {
  const rk = ranking(), lead = rk[0]?.score || 0;
  return `<div class="mini">${rk.slice(0, 6).map((p, i) => `<div class="mr ${p.id === uid ? 'me' : ''}"><b>${['🥇', '🥈', '🥉'][i] || i + 1}</b>${avP(p)}<span>${h(p.name)}</span><em>${p.score.toLocaleString('es-CO')}</em>${i && lead - p.score ? `<small>−${(lead - p.score).toLocaleString('es-CO')}</small>` : ''}</div>`).join('')}</div>`;
}
function playerRank() {
  const rk = ranking(), i = rk.findIndex(p => p.id === uid), lead = rk[0];
  if (i < 0) return '';
  const msg = i === 0 ? '👑' : '';
  return `<div class="myrank"><b>#${i + 1}</b><span>${msg}</span><em>${rk[i].score.toLocaleString('es-CO')} pts</em></div>`;
}
function head() {
  const done = state.round ?? -1, dots = Array.from({ length: state.total || 0 }, (_, i) => `<i class="dot ${i < done ? 'done' : i === done ? 'now' : ''}"></i>`).join('');
  const m = MODE[state.type] || ['🎄', ''];
  return `<div class="row spread"><span class="pill">Sala ${h(pin)}</span><span class="pill accent">${m[0]} ${m[1]}${state.mult > 1 ? ' · ×2 PUNTOS' : ''}</span><span class="pill">Ronda ${state.round + 1}/${state.total}</span></div><div class="dots">${dots}</div>`;
}
function introView() {
  memoPick = []; tick.memoShown = false;
  const m = MODE[state.type]; if (state.ready !== false) sfx('start'); tapCount = 0; tapSent = -1;
  const rv = state.type === 'duel' ? rivalOf(uid) : null;
  const extra = state.performer ? `<p class="pill accent">${avB(state.performer)} ${h(nameOf(state.performer))} ${state.performer === uid ? '· ¡eres tú!' : ''}</p>` : rv && role !== 'host' ? `<p class="pill accent">⚔️ Tu rival: ${avB(rv)} ${h(nameOf(rv))}</p>` : '';
  page(`<div class="intro"><span class="pill">Ronda ${state.round + 1} de ${state.total}${state.mult > 1 ? ' · ×2 PUNTOS' : ''}</span><div class="introemoji">${m[0]}</div><h1 class="introtitle">${m[1].split(' ').map((w, i) => `<span style="--w:${i}">${h(w)}</span>`).join(' ')}</h1><p class="introtxt">${h(role === 'host' ? HOWTO[state.type] : SHORT[state.type])}</p>${role === 'host' ? `<p class="introex">${h(EX[state.type] || '')}</p>` : ''}${extra}${state.ready === false ? (role === 'host' ? '<button id="gostart" class="btn alt" style="max-width:420px">▶ ¡Jugar!</button><p class="muted tiny">Explica con calma y toca “¡Jugar!” cuando todos entiendan</p>' : '<p class="pill">⏳ Esperando…</p>') : `<div id="count" class="countnum">${Math.max(1, Math.ceil((state.startedAt - now()) / 1000))}</div>`}</div>${role === 'host' && state.round > 0 ? miniRank() : ''}`);
  on('gostart', () => action(startRun));
}
function syncLive() {
  if (!state || state.phase !== 'play' || introActive) return;
  if (role === 'host') {
    const a = answersAll[state.round] || {}, ex = expectedIds(), n = ex.filter(id => a[id]).length, lv = $('#live');
    if (lv && needsAnswers(state.type) && state.type !== 'find') lv.textContent = state.type === 'mimica' ? 'Esperando a que adivinen…' : n + ' de ' + ex.length + ' ya respondieron';
    document.querySelectorAll('[data-chip]').forEach(c => c.classList.toggle('done', !!a[c.dataset.chip]));
    if (state.type === 'find') findTeams().forEach((t, i) => { const el = document.querySelector('[data-team="' + i + '"]'); if (el) el.classList.toggle('done', teamDone(t, a)); });
    if (state.type === 'tap') {
      const t = tapsAll[state.round] || {}, max = Math.max(10, ...Object.values(t).map(Number));
      document.querySelectorAll('[data-tap]').forEach(r => { const v = Number(t[r.dataset.tap]) || 0; r.querySelector('i').style.width = (v / max * 100) + '%'; r.querySelector('b').textContent = v; });
    }
  }
  if (state.type === 'duel') updateDuel();
}
function updateDuel() {
  const t = tapsAll[state.round] || {}, get = id => id === 'bot' ? botTaps() : (id === uid && role !== 'host' ? tapCount : Number(t[id]) || 0);
  document.querySelectorAll('[data-duel]').forEach(el => {
    const [a, b] = el.dataset.duel.split('|'), an = get(a), bn = get(b), tot = an + bn;
    el.querySelector('.la').textContent = an; el.querySelector('.lb').textContent = bn; el.querySelector('.tugfill').style.width = (tot ? an / tot * 100 : 50) + '%';
  });
}
function lobbyHost() {
  const link = new URL(location.pathname, location.origin); link.searchParams.set('pin', pin);
  page(`<div class="row spread"><span class="pill">📺 Pantalla de la sala</span><button id="exit" class="btn ghost">Cerrar sala</button></div>
  <div class="lobby"><section class="card center"><h2>Entra desde tu celular</h2><p class="muted">Abre la página, toca ▶ y escribe el PIN, o escanea el código</p><div class="pin">${h(pin)}</div><div id="qr" class="qr"></div><p class="muted tiny">${h(link.href)}</p><button id="copy" class="btn ghost" style="margin:0 auto">Copiar enlace</button></section>
  <section class="card"><h2>${countP()} ${countP() === 1 ? 'jugador listo' : 'jugadores listos'}</h2><div class="crowd">${Object.entries(players).map(([id, p]) => `<span class="mate" data-pid="${h(id)}"><b>${avP(p)}</b>${h(p.name)}<button class="kick" data-kick="${h(id)}" aria-label="Sacar a ${h(p.name)}">✕</button></span>`).join('') || '<p class="muted">Esperando a los primeros jugadores…</p>'}</div>
  <label>¿Cuántas rondas?</label><div class="seg">${[[8, 'Rápida · 8'], [12, 'Normal · 12'], [16, 'Larga · 16'], [24, 'Épica · 24'], [36, 'Maratón · 36']].map(([n, t]) => `<label><input type="radio" name="rounds" value="${n}" ${n === rounds ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
  <div class="modes">${Object.values(MODE).map(m => `<div class="mode"><b>${m[0]}</b>${m[1]}</div>`).join('')}</div>
  <p class="muted tiny">${countP() < 4 ? 'Con 4 o más jugadores se activa “Busca a tu pareja”.' : '¡Todos los modos disponibles!'}</p>
  <button id="start" class="btn alt" ${countP() ? '' : 'disabled'}>¡Empezar la fiesta!</button></section></div>`);
  on('exit', closeRoom); on('copy', async () => { try { await navigator.clipboard.writeText(link.href); toast('¡Enlace copiado!'); } catch { prompt('Copia este enlace:', link.href); } });
  document.querySelectorAll('input[name=rounds]').forEach(i => i.onchange = () => rounds = Number(i.value));
  document.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => kickPlayer(b.dataset.kick));
  on('start', () => action(startGame));
  try { new QRCode($('#qr'), { text: link.href, width: 170, height: 170, correctLevel: QRCode.CorrectLevel.M }); } catch (e) {}
}
function lobbyPlayer() {
  const me = players[uid]; page(`<div class="row spread"><span class="pill">Sala ${h(pin)}</span><button id="exit" class="btn ghost">Salir</button></div>
  <div class="wait"><span class="big">${avP(me)}</span><h1 class="big-title">¡Estás dentro, ${h(me?.name || '')}!</h1><p class="muted">Esperando…</p></div>
  <div class="crowd">${Object.values(players).map(p => `<span class="mate"><b>${avP(p)}</b>${h(p.name)}</span>`).join('')}</div>`);
  on('exit', async () => { try { await room.child('players/' + uid).remove(); } catch {} leave(); });
}
const timerHost = () => waitingPerform() ? '<div class="ring"><b>🎭</b></div>' : `<div class="ring"><svg viewBox="0 0 100 100" width="96" height="96"><circle class="bg" cx="50" cy="50" r="45"/><circle id="ringfg" class="fg" cx="50" cy="50" r="45" stroke-dasharray="283" stroke-dashoffset="0"/></svg><b id="clock">${state.duration}</b></div>`;
const chipsHTML = () => `<p id="live" class="center pill" style="align-self:center">0 de ${expectedIds().length} ya respondieron</p><div class="chips">${expectedIds().map(id => `<span class="chip" data-chip="${h(id)}">${avB(id)} ${h(nameOf(id))}</span>`).join('')}</div>`;
const duelRow = (a, b) => `<div class="duelrow" data-duel="${h(a)}|${h(b)}"><div class="side"><span class="da">${avB(a)}</span><span>${h(a === uid && role !== 'host' ? 'Tú' : nameOf(a))}</span><b class="la">0</b></div><div class="tug"><i class="tugfill" style="width:50%"></i><span class="vs">VS</span></div><div class="side r"><b class="lb">0</b><span>${h(nameOf(b))}</span><span class="da">${avB(b)}</span></div></div>`;
const gridHTML = () => `<div class="cgrid glass">${(state.grid || []).map(e => `<span>${h(e)}</span>`).join('')}</div>`;
const wordHTML = () => `<div class="stroop glass" style="color:${COLORHEX[state.wc] || '#000'}">${h(state.word)}</div>`;
function miniPodium() { const rk = ranking().slice(0, 3); return `<div class="mpod">${[1, 0, 2].filter(i => rk[i]).map(i => `<div class="mp p${i}"><span class="mpa">${avP(rk[i])}</span><small>${h(rk[i].name)}</small><b>${rk[i].score.toLocaleString('es-CO')}</b><div class="mpb">${['🥇', '🥈', '🥉'][i]}</div></div>`).join('')}</div>`; }
function playHost() {
  const q = state.q, ty = state.type; let mid;
  if (ty === 'type' || ty === 'match' || ty === 'estima' || ty === 'speed') mid = `<div class="hint glass">⌨️ Todos escriben su respuesta en el celular</div>` + chipsHTML();
  else if (MC.includes(ty) && ty !== 'clue' && ty !== 'code') mid = (ty === 'count' ? gridHTML() : '') + (state.word ? wordHTML() : '') + (ty === 'color' ? '' : `<div class="hopts">${(state.opts || []).map((o, i) => `<span class="hopt oc${i % 6}">${h(o)}</span>`).join('')}</div>`) + chipsHTML();
  else if (ty === 'scan') mid = `<div class="hint glass">📷 Cada pareja tiene el <b>mismo animal</b> en su pantalla. ¡Búsquense por la sala y <b>escaneen con la cámara</b> el código QR de su pareja!</div>` + chipsHTML();
  else if (ty === 'mate') mid = `<div class="hint glass">💞 Cada uno tiene una mitad de una pareja (por ejemplo «Sal»). ¡Busquen a su complemento («Pimienta») y toquen su nombre!</div>` + chipsHTML();
  else if (ty === 'team') mid = `<div class="hint glass">🎽 Cada uno tiene un <b>color secreto</b>. ¡Pregunten, encuentren a alguien de su color y toquen su nombre!</div>` + chipsHTML();
  else if (ty === 'next') mid = `<div class="hint glass">📶 Número secreto en cada celular. ¡Fórmense en fila de menor a mayor y toquen a quien tiene el número que sigue!</div>` + chipsHTML();
  else if (ty === 'sync') mid = `<div class="hint glass">🤝 ¡Cuenten 3, 2, 1 en voz alta y toquen <b>todos a la vez</b>!</div>` + chipsHTML();
  else if (ty === 'clue' || ty === 'code') mid = `<div class="hint glass">${ty === 'clue' ? '🧩 Cada celular tiene una pista distinta. ¡Compártanlas en voz alta!' : '🔐 Cada uno conoce una parte del código. ¡Júntenlas!'}</div><div class="hopts">${(state.opts || []).map(o => `<span class="hopt">${h(o)}</span>`).join('')}</div>` + chipsHTML();
  else if (ty === 'chain') mid = `<div class="hint glass">🔗 En cada celular hay una <b>imagen de animal</b> y debajo <b>otro animal con un número</b>. Busca en las pantallas de los demás la que nombre TU animal y toca su número entre las opciones. ¡Recorran la sala!</div>` + chipsHTML();
  else if (ty === 'high') mid = `<div class="hint glass">🔝 Cada celular tiene un número secreto. ¡Pregunten, comparen y toquen a quien crean que tiene el MÁS ALTO!</div>` + chipsHTML();
  else if (ty === 'odd') mid = `<div class="hint glass">🕵️ Todos ven el mismo dibujo en su celular… <b>menos uno</b>. Descríbanlo sin nombrarlo y voten por el intruso.</div>` + chipsHTML();
  else if (ty === 'frase') mid = `<div class="hint glass">🧩 La frase tiene <b>${state.words}</b> palabras. Cada jugador tiene algunas. ¡Léanse, ordénenlas y escríbanla completa en un celular!</div>` + chipsHTML();
  else if (ty === 'memo') mid = `<div class="memoshow glass" id="memoshow">👀 Prepárate…</div>` + chipsHTML();
  else if (ty === 'pair') mid = `<div class="hint glass">Cada celular tiene una <b>imagen de animal</b>, el <b>nombre de otro animal</b> y un <b>número</b>. Busca en las pantallas de los demás a tu pareja: mismo número, y su imagen es el animal que dice tu tarjeta. ¡Mírense los celulares!</div>` + chipsHTML();
  else if (ty === 'perform') mid = state.voting ? `<div class="hint glass">🗳️ ¡A votar! Cada quien elige en su celular la mejor actuación</div>` + chipsHTML() : `<div class="hint glass big2">🎭 ¡Todos actúan ahora!<br><small>Sin límite de tiempo. Cuando todos hayan actuado, toca “¡A votar!”</small></div><button id="tovote" class="btn alt">🗳️ ¡A votar!</button>`;
  else if (ty === 'vote') mid = `<div class="hint glass">Cada quien vota en su celular por la persona que crea (no vale votarse a uno mismo 😜)</div>` + chipsHTML();
  else if (ty === 'tap') mid = `<div class="tapboard">${Object.keys(players).map(id => `<div class="taprow" data-tap="${h(id)}"><span class="ta">${avB(id)}</span><div class="bar"><i style="width:0"></i></div><b>0</b></div>`).join('')}</div>`;
  else if (ty === 'react') mid = `<div id="light" class="light" style="pointer-events:none">Espera…</div>` + chipsHTML();
  else if (ty === 'show') mid = `<div class="hint glass">${avB(state.performer)} ${h(nameOf(state.performer))} cumple el reto · ¡Los demás califican con estrellas en su celular! ⭐</div>` + chipsHTML();
  else if (ty === 'mimica') mid = `<div class="hint glass big2">🎭 ${h(nameOf(state.performer))} actúa sin hablar<br><small>¡Adivinen en voz alta!</small></div><p id="live" class="center pill" style="align-self:center">Esperando a que adivinen…</p>`;
  else if (ty === 'duel') mid = `<div class="arena">${(state.pairs || []).map(([a, b]) => duelRow(a, b)).join('')}</div>`;
  else if (ty === 'find') mid = `<div class="hint glass">Cada uno tiene un <b>animal</b> y un <b>número</b> secretos en su celular. ¡Encuentren a su manada y fórmense en fila de menor a mayor! Cuando estén listos, escriban los números en orden.</div><div class="teamgrid">${(state.teamInfo || []).map((t, i) => `<div class="teamcard" data-team="${i}"><span class="ta">${h(t.e)}</span><b>${h(t.name)}</b><small>${t.size} integrantes</small><span class="check">✓</span></div>`).join('')}</div>`;
  page(head() + `<div class="row">${timerHost()}<div style="flex:1"><div class="qcard"><span class="big">${q.e}</span><h2>${h(q.t)}</h2></div></div></div>${mid}<h3 class="big-title sm">🏅 Así va el podio</h3>${miniRank()}<div class="row spread"><span></span>${waitingPerform() ? '' : '<button id="skip" class="btn ghost">⏭ Revelar ya</button>'}</div>`);
  if (ty === 'memo') playSeq();
  on('skip', () => action(revealRound)); on('tovote', () => action(startVoting)); tick(); syncLive();
}
function playSeq() {
  const el = $('#memoshow'); if (!el) return; const base = state.startedAt, rd = state.round;
  state.seq.forEach((e, i) => { setTimeout(() => { const x = $('#memoshow'); if (!x || state?.round !== rd) return; x.innerHTML = '<span class="memoe">' + e + '</span>'; emojify(x); sfx('pop'); }, Math.max(0, base - now()) + i * 900); setTimeout(() => { const x = $('#memoshow'); if (x && state?.round === rd) x.innerHTML = '<span class="memoe dim">·</span>'; }, Math.max(0, base - now()) + i * 900 + 700); });
  setTimeout(() => { const x = $('#memoshow'); if (x && state?.round === rd) { x.innerHTML = '🧠 ¡Ahora repítanla en sus celulares!'; } }, Math.max(0, base - now()) + state.showMs);
}
let memoPick = [];
function textForm(ph) { return `<form id="ans" class="stack"><input id="txt" maxlength="60" ${ph.includes('cifra') ? 'inputmode="decimal"' : ''} autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${ph}" required><button class="btn">Enviar</button></form>`; }
let sendAns = null, camStream = null, camT = null, lastWarn = 0;
const peopleBtns = () => Object.keys(players).filter(id => id !== uid).map(id => `<button class="opt on" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('');
function stopCam() { clearInterval(camT); camT = null; if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; } $('#camov')?.remove(); }
async function openCam() {
  const fall = m => { stopCam(); toast(m); $('#scanlist')?.setAttribute('open', ''); };
  if (!window.jsQR || !navigator.mediaDevices?.getUserMedia) return fall('Tu celular no deja usar la cámara. Toca a tu pareja en la lista.');
  stopCam(); const ov = document.createElement('div'); ov.id = 'camov'; ov.className = 'camov';
  ov.innerHTML = '<video id="camv" playsinline muted autoplay></video><div class="camframe"></div><p>Apunta al código QR de tu pareja</p><button id="camx" class="btn ghost">Cancelar</button>'; document.body.appendChild(ov); $('#camx').onclick = stopCam;
  try { camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 640 }, height: { ideal: 480 } }, audio: false }); } catch (e) { return fall('No se pudo abrir la cámara. Toca a tu pareja en la lista.'); }
  const v = $('#camv'); if (!v) { stopCam(); return; } v.srcObject = camStream; try { await v.play(); } catch (e) {}
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  camT = setInterval(() => {
    if (!v.videoWidth || state?.type !== 'scan' || state?.phase !== 'play') return;
    const w = Math.min(480, v.videoWidth), hh = Math.round(v.videoHeight * w / v.videoWidth); cv.width = w; cv.height = hh; cx.drawImage(v, 0, 0, w, hh);
    const c = window.jsQR(cx.getImageData(0, 0, w, hh).data, w, hh, { inversionAttempts: 'attemptBoth' }); if (!c) return;
    const m = /^NAV\|([^|]+)\|(\d+)$/.exec(c.data); if (!m) return;
    if (m[1] === uid) { if (Date.now() - lastWarn > 2500) { lastWarn = Date.now(); toast('¡Ese eres tú! Escanea a tu pareja.'); } return; }
    if (!players[m[1]]) return;
    if (secret && String(secret.gid) !== m[2]) { if (Date.now() - lastWarn > 2500) { lastWarn = Date.now(); sfx('bad'); toast('Ese no es tu pareja. ¡Sigue buscando!'); } return; }
    stopCam(); if (sendAns) sendAns(m[1]);
  }, 180);
}
function playPlayer() {
  if (state?.type !== 'scan') stopCam();
  const q = state.q, ty = state.type, me = state.performer === uid; let body;
  const star = n => '⭐'.repeat(n), rv = rivalOf(uid);
  if (me && ty === 'mimica') body = `<div class="secret"><span class="big">${h(secret?.e || '🎭')}</span><p>¡Te toca actuar! Sin hablar ni escribir:</p><h2>${h(secret?.word || '…')}</h2></div>${mine ? `<div class="wait"><h2>¡Anotado! ${avB(mine.choice)} ${h(nameOf(mine.choice))} adivinó</h2></div>` : `<p class="center muted">Cuando alguien acierte, toca su nombre:</p><div class="opts pad">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt oc${i % 6}" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('')}</div>`}`;
  else if (ty === 'mimica') body = `<div class="wait watch"><span class="big">🎭</span><h2>${h(nameOf(state.performer))} está actuando</h2><p class="muted">¡Adivina en voz alta! Si aciertas, él o ella te anotará.</p></div>`;
  else if (me && ty === 'show') body = `<div class="secret"><span class="big">${h(q.e)}</span><p>¡Eres la estrella! Cumple el reto:</p><h2 style="font-size:1.7rem">${h(q.t)}</h2><p>Todos te califican 🌟</p></div>`;
  else if (ty === 'odd') body = `<div class="secret find"><span class="big">${h(secret?.e || '❓')}</span><p>Esto ves tú. Descríbelo sin nombrarlo… ¿verán los demás lo mismo?</p></div>` + (mine ? `<div class="wait"><h2>Votaste por ${h(nameOf(mine.choice))}</h2></div>` : `<p class="center muted">¿Quién es el intruso?</p><div class="opts pad">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt oc${i % 6}" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('')}</div>`);
  else if (ty === 'frase') body = `<div class="secret"><p>Tus palabras de la frase:</p><div class="wordchips">${(secret?.ws || []).map(w => `<span>${h(w)}</span>`).join('') || '<span>Esta vez no tienes palabras 🙌</span>'}</div><p>Léanselas en voz alta, ordénenlas y escriban la frase.</p></div>` + (mine ? `<div class="wait"><h2>¡Enviada!</h2></div>` : textForm('Escribe la frase completa'));
  else if (ty === 'memo') {
    if (mine) body = `<div class="wait"><span class="big">🧠</span><h2>¡Enviado!</h2></div>`;
    else if (now() < state.startedAt + state.showMs) body = `<div class="wait watch"><span class="big">👀</span><h2>Mira la pantalla grande</h2><p class="muted">Memoriza el orden…</p></div>`;
    else body = `<div class="memopick" id="memopick">${memoPick.map(i => `<span>${h(state.set[i])}</span>`).join('') || '<small>Toca en el mismo orden</small>'}</div><div class="memogrid">${state.set.map((e, i) => `<button class="memobtn" data-m="${i}">${h(e)}</button>`).join('')}</div>`;
  }
  else if (ty === 'chain') body = `<div class="secret find"><span class="big">${h(secret?.e || '🐾')}</span><div class="chaintxt">${h(secret?.name || '…')} <b>${secret?.n ?? '…'}</b></div></div>` + (mine ? `<div class="wait"><h2>¡Enviado!</h2></div>` : `<p class="center muted">Toca el número de tu animal:</p><div class="opts pad">${(secret?.opts || []).map((o, i) => `<button class="opt on" data-c="${i}">${h(o)}</button>`).join('')}</div>`);
  else if (ty === 'scan') body = `<div class="secret find"><span class="big">${h(secret?.e || '🐾')}</span><p>Busca a quien tenga tu mismo <b>${h(secret?.an || '…')}</b></p><div id="qrbox" class="qrbox"></div></div>` + (mine ? `<div class="wait"><h2>¡Escaneado! Esperando…</h2></div>` : `<button id="scanbtn" class="btn alt">📷 Escanear a mi pareja</button><details id="scanlist" class="scanlist"><summary>La cámara no funciona</summary><p class="center muted">Toca a tu pareja:</p><div class="opts pad">${peopleBtns()}</div></details>`);
  else if (ty === 'mate' || ty === 'team') body = `<div class="secret find"><span class="big">${h(secret?.e || '❓')}</span><div class="chaintxt">${h(secret?.text || '…')}</div></div>` + (mine ? `<div class="wait"><h2>Elegiste a ${h(nameOf(mine.choice))}</h2></div>` : `<p class="center muted">${ty === 'mate' ? 'Toca a tu complemento:' : 'Toca a alguien de tu equipo:'}</p><div class="opts pad">${peopleBtns()}</div>`);
  else if (ty === 'next') body = `<div class="secret find"><div class="bignum">${secret?.n ?? '…'}</div></div>` + (secret?.top ? `<div class="wait"><h2>¡Tienes el número más alto!</h2><p class="muted">No tocas a nadie. Ayuda a los demás a formar la fila.</p></div>` : mine ? `<div class="wait"><h2>Elegiste a ${h(nameOf(mine.choice))}</h2></div>` : `<p class="center muted">Toca a quien tiene el número que sigue al tuyo:</p><div class="opts pad">${peopleBtns()}</div>`);
  else if (ty === 'sync') body = mine ? `<div class="wait"><span class="big">🤝</span><h2>¡Tocaste!</h2></div>` : `<button class="opt on bigtap" data-c="0">¡AHORA!</button>`;
  else if (ty === 'high') body = `<div class="secret find"><div class="bignum">${secret?.n ?? '…'}</div></div>` + (mine ? `<div class="wait"><h2>Elegiste a ${h(nameOf(mine.choice))}</h2></div>` : `<p class="center muted">¿Quién tiene el más alto?</p><div class="opts pad">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt oc${i % 6}" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('')}</div>`);
  else if (ty === 'pair') {
    if (secret?.solo) body = `<div class="secret"><span class="big">🙌</span><h2 style="font-size:1.6rem">Esta ronda no tienes pareja</h2><p>Ayuda a los demás a encontrarse. ¡Ganas 300 por ser buen compañero!</p></div>`;
    else body = `<div class="secret find"><span class="big">${h(secret?.e || '🐾')}</span><p>Tu tarjeta dice: <b>${h(secret?.name || '…')}</b></p><div class="bignum">${secret?.n ?? '…'}</div><p>Tu pareja tiene tu mismo número, su imagen es un «${h(secret?.name || '…')}» y su tarjeta dice el animal de tu imagen.</p></div>` + (mine ? `<div class="wait"><h2>¡Elegiste a ${h(nameOf(mine.choice))}!</h2></div>` : `<p class="center muted">Cuando la encuentres, tócala:</p><div class="opts pad">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt oc${i % 6}" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('')}</div>`);
  }
  else if (ty === 'perform' && !state.voting) body = `<div class="secret"><span class="big">${h(q.e)}</span><h2 style="font-size:1.6rem">¡A actuar!</h2><p>Hazlo frente a todos, sin hablar con el celular. ¡Que se note!</p></div><p class="center muted">El anfitrión abrirá la votación cuando todos terminen.</p>`;
  else if (ty === 'tap' || ty === 'duel') body = (ty === 'duel' ? (rv ? duelRow(uid, rv) : '<p class="center">No tienes rival esta ronda 😴</p>') : '') + `<button id="tapbtn" class="tapbtn"><span class="big">🎁</span><b id="tapn">${tapCount}</b></button>`;
  else if (ty === 'react') body = mine ? `<div class="wait"><span class="big">${mine.at < state.goAt ? '🙈' : '⚡'}</span><h2>${mine.at < state.goAt ? '¡Te adelantaste!' : (mine.at - state.goAt) + ' ms'}</h2><p class="muted">Esperando a los demás…</p></div>` : `<button id="light" class="light">Espera…</button>`;
  else if (ty === 'find') {
    const done = mine ? `<div class="wait"><h2>¡Enviado!</h2><p class="muted">Tu secuencia: ${h(mine.choice)}</p></div>` : `<p class="center muted">Cuando estén en fila (de menor a mayor), escribe los números de toda tu manada en orden. Ej: 4 17 32</p><form id="ans" class="stack"><input id="txt" maxlength="30" inputmode="numeric" autocomplete="off" placeholder="Ej: 4 17 32" required><button class="btn">Enviar fila</button></form>`;
    body = `<div class="secret find"><span class="big">${h(secret?.e || '🔎')}</span><p>Tu animal: <b>${h(secret?.name || '…')}</b> · Manada de ${secret?.size ?? '?'}</p><div class="bignum">${secret?.n ?? '…'}</div><p>¡Enséñale tu pantalla a los demás y encuentra a los de tu mismo animal!</p></div>${done}`;
  }
  else if (MC.includes(ty)) body = (ty === 'clue' ? `<div class="secret find"><p>Tu pista:</p><h2 style="font-size:1.5rem">${h(secret?.text || '…')}</h2></div>` : ty === 'code' ? `<div class="secret find"><p>La cifra n.º <b>${secret?.pos ?? '…'}</b> del código es</p><div class="bignum">${secret?.d ?? '…'}</div></div>` : '') + (ty === 'count' ? gridHTML() : '') + (state.word ? wordHTML() : '') + (mine ? `<div class="wait"><span class="big">✅</span><h2>¡Enviado!</h2></div>` : ty === 'color' ? `<div class="colgrid">${(state.opts || []).map((c, i) => `<button class="colbtn" data-c="${i}" style="--c:${COLORHEX[c] || '#ccc'}"><i></i>${h(c)}</button>`).join('')}</div>` : `<div class="opts pad ${ty === 'vf' ? 'vf' : ''}">${(state.opts || []).map((o, i) => `<button class="opt on" data-c="${i}">${h(o)}</button>`).join('')}</div>`);
  else if (mine) body = `<div class="wait"><span class="big">🎉</span><h2>¡Enviado!</h2><p class="muted">${ty === 'vote' || ty === 'perform' ? 'Votaste por ' + h(nameOf(mine.choice)) : ty === 'show' ? 'Diste ' + star(mine.choice + 1) : 'Tu respuesta: “' + h(mine.choice) + '”'}</p></div>`;
  else if (ty === 'vote' || ty === 'perform') body = `<div class="opts pad">${Object.keys(players).filter(id => id !== uid).map((id, i) => `<button class="opt oc${i % 6}" data-v="${h(id)}"><span class="s">${avB(id)}</span>${h(nameOf(id))}</button>`).join('')}</div>`;
  else if (ty === 'show') body = `<div class="stars">${[1, 2, 3, 4, 5].map(n => `<button class="starbtn" data-c="${n - 1}">${'⭐'.repeat(n)}<small>${['Meh', 'Bien', 'Genial', 'Wow', '¡Increíble!'][n - 1]}</small></button>`).join('')}</div>`;
  else body = textForm(ty === 'match' ? 'Escribe lo primero que se te ocurra' : ty === 'estima' ? 'Tu cifra (solo números)' : ty === 'speed' ? 'Copia la frase aquí' : 'Escribe tu respuesta');
  const small = ['chain', 'high', 'scan', 'mate', 'team', 'next', 'sync', 'clue', 'code', 'tap', 'duel', 'react', 'find', 'perform', 'pair', 'odd', 'frase', 'memo'].includes(ty) || me;
  page(`<div class="row spread"><span class="pill accent">${MODE[ty][0]} ${MODE[ty][1]}${state.mult > 1 ? ' ×2' : ''}</span><span class="pill">${state.round + 1}/${state.total}</span></div><div class="bar"><i id="timebar" style="width:100%"></i></div>
  <div class="qcard compact"><span class="big" style="font-size:${small ? '2.6rem' : '3.4rem'}">${q.e}</span><h2>${h(me && ty === 'mimica' ? 'Eres el actor o la actriz' : ty === 'find' ? '¡Encuentra a tu manada!' : q.t)}</h2></div>${body}${playerRank()}`);
  const send = choice => { const rd = state.round; document.querySelectorAll('button.opt,.starbtn,.colbtn,#ans button').forEach(x => x.disabled = true); sfx('join'); action(async () => { try { await room.child('answers/' + rd + '/' + uid).set({ choice }); } catch (e) { if (state?.round === rd && !mine) render(); throw e; } }); };
  document.querySelectorAll('[data-c],[data-v]').forEach(b => b.onclick = () => send(b.dataset.v !== undefined ? b.dataset.v : Number(b.dataset.c)));
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { memoPick.push(Number(b.dataset.m)); sfx('pop'); if (memoPick.length >= state.seq.length) { const v = memoPick.join(''); document.querySelectorAll('[data-m]').forEach(x => x.disabled = true); send(v); } else { const mp = $('#memopick'); mp.innerHTML = memoPick.map(i => `<span>${h(state.set[i])}</span>`).join(''); emojify(mp); } });
  sendAns = send;
  const qb = $('#qrbox'); if (qb && secret?.tok) { try { new QRCode(qb, { text: secret.tok, width: 168, height: 168, correctLevel: QRCode.CorrectLevel.M }); } catch (e) {} }
  const sb = $('#scanbtn'); if (sb) sb.onclick = openCam;
  const f = $('#ans'); if (f) { f.onsubmit = e => { e.preventDefault(); const v = $('#txt').value.trim(); if (v) send(v); }; if (!mine) setTimeout(() => $('#txt')?.focus({ preventScroll: true }), 350); }
  const tb = $('#tapbtn');
  if (tb) tb.onpointerdown = e => { e.preventDefault(); if (now() > state.deadline) return; tapCount++; $('#tapn').textContent = tapCount; tb.classList.remove('hit'); void tb.offsetWidth; tb.classList.add('hit'); if (tapCount % 6 === 0) sfx('pop'); if (!tapFlushT) tapFlushT = setTimeout(flushTaps, 220); if (ty === 'duel') updateDuel(); };
  const lt = $('#light');
  if (lt && ty === 'react' && !mine) lt.onpointerdown = e => { e.preventDefault(); lt.disabled = true; room.child('answers/' + state.round + '/' + uid).set({ choice: 0 }).catch(err => toast(errMsg(err))); };
  tick(); if (ty === 'duel') updateDuel();
}
function leaderboard(limit = 5, me = true) {
  const g = state.gained || {};
  return `<div class="board">${ranking().slice(0, limit).map((p, i) => `<div class="rank ${me && p.id === uid ? 'me' : ''}" style="--i:${i}"><span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span><span class="ava">${avP(p)}</span><span>${h(p.name)}${state.streak?.[p.id] >= 2 ? ' <span class="fire">🔥' + state.streak[p.id] + '</span>' : ''}</span><b>${p.score.toLocaleString('es-CO')}</b><span class="gn">${g[p.id] ? '+' + g[p.id] : ''}</span></div>`).join('')}</div>`;
}
function bars(vals, fmt, order) { const ids = Object.keys(players).sort((a, b) => (vals[b] ?? -9e9) - (vals[a] ?? -9e9)), max = Math.max(1, ...Object.values(vals).map(Number)); return `<div class="vbars">${(order || ids).map(id => `<div class="vbar"><span class="va">${avB(id)}</span><div class="bar"><i style="width:0" data-w="${Math.max(0, Number(vals[id]) || 0) / max * 100}"></i></div><b>${fmt(vals[id], id)}</b></div>`).join('')}</div>`; }
function revealHost() {
  const st = state, last = st.round + 1 >= st.total, q = st.q, ty = st.type, r = st.res || {}; let center = '';
  if (ty === 'type' || ty === 'speed' || MC.includes(ty)) center = `<div class="answerbig glass">Respuesta: <b>${h(st.correctText)}</b></div><div class="shown">${Object.keys(players).map(id => { const s = r.shown?.[id]; return `<div class="shownrow ${s ? (s.ok ? 'ok' : 'no') : 'none'}"><span>${avB(id)} ${h(nameOf(id))}</span><i>${s ? h(s.t) : '—'}${s && !s.ok ? ' · ' + h(ROAST[(id.length * 5 + st.round + [...id].reduce((a, c) => a + c.charCodeAt(0), 0)) % ROAST.length]) : ''}</i><b>${s ? (s.ok ? '✓' : '✗') : '⏰'}</b></div>`; }).join('')}</div>`;
  else if (ty === 'odd') { const t = r.tally || {}; center = `<div class="winner">🕵️ ¡El intruso era ${avB(r.intruso)} ${h(nameOf(r.intruso))}!<br><small>Todos veían ${h(r.common)} y ${h(nameOf(r.intruso))} veía ${h(r.odd)} · ${r.caught ? '¡Lo descubrieron!' : '¡Se escapó!'}</small></div>` + bars(t, v => (v || 0) + ((v || 0) === 1 ? ' voto' : ' votos')); }
  else if (ty === 'frase') center = `<div class="answerbig glass">La frase era: <b>${h(r.phrase)}</b></div><div class="winner">${r.who ? `🧩 ${avB(r.who)} ${h(nameOf(r.who))} la escribió bien. ¡Todos ganan!` : '😅 Nadie logró armarla a tiempo'}</div>`;
  else if (ty === 'memo') center = `<div class="answerbig glass">${(r.truth || []).map(e => h(e)).join(' ')}</div><div class="shown">${Object.keys(players).map(id => { const o = r.out?.[id]; return `<div class="shownrow ${o ? (o.ok ? 'ok' : 'no') : 'none'}"><span>${avB(id)} ${h(nameOf(id))}</span><i>${o ? o.pre + ' de ' + r.truth.length : '—'}</i><b>${o ? (o.ok ? '🧠' : '🌀') : '⏰'}</b></div>`; }).join('')}</div>`;
  else if (ty === 'scan' || ty === 'mate' || ty === 'team') center = `<div class="shown">${(r.groups || []).map(g => `<div class="shownrow ${g.ids.every(id => r.out?.[id]?.ok) ? 'ok' : g.ids.some(id => r.out?.[id]?.ok) ? '' : 'no'}"><span>${g.e || ''} ${h(g.an || g.name || (g.cards ? g.cards[0][0] + ' + ' + g.cards[1][0] : ''))}</span><i>${g.ids.map(id => avB(id) + ' ' + h(nameOf(id)) + (r.out?.[id]?.ok ? ' ✓' : ' ✗')).join(' · ')}</i><b>${g.ids.every(id => r.out?.[id]?.ok) ? '💞' : ''}</b></div>`).join('')}</div>`;
  else if (ty === 'next') { const v = r.vals || {}, ord = Object.keys(players).sort((a, b) => (v[a] || 0) - (v[b] || 0)); center = `<div class="winner">📶 La fila correcta</div><div class="shown">${ord.map(id => `<div class="shownrow ${r.out?.[id]?.ok ? 'ok' : 'no'}"><span>${avB(id)} ${h(nameOf(id))}</span><i>número ${v[id]}</i><b>${r.out?.[id]?.ok ? '✓' : '✗'}</b></div>`).join('')}</div>`; }
  else if (ty === 'sync') { const o = r.out || {}, ids = Object.keys(players).sort((a, b) => (o[a] ? o[a].dev : 9e9) - (o[b] ? o[b].dev : 9e9)); center = `<div class="winner">🤝 ${ids.length && ids.every(id => o[id]?.ok) ? '¡Perfectamente sincronizados!' : '¡Qué cerca! Así quedó el grupo'}</div><div class="shown">${ids.map(id => `<div class="shownrow ${o[id] ? (o[id].ok ? 'ok' : 'no') : 'none'}"><span>${avB(id)} ${h(nameOf(id))}</span><i>${o[id] ? (o[id].dev < 60 ? 'en el centro' : o[id].dev + ' ms del grupo') : 'no tocó'}</i><b>${o[id]?.ok ? '✓' : '✗'}</b></div>`).join('')}</div>`; }
  else if (ty === 'chain') center = `<div class="shown">${(r.ring || []).map(p => { const o = r.out?.[p.id] || {}; return `<div class="shownrow ${o.ok ? 'ok' : 'no'}"><span>${avB(p.id)} ${h(p.e)} ${h(p.an)}</span><i>buscaba el ${o.target} · ${o.v ? 'puso ' + h(o.v) : 'no respondió'}</i><b>${o.ok ? '✓' : '✗'}</b></div>`; }).join('')}</div>`;
  else if (ty === 'high') center = `<div class="winner">🔝 ¡El más alto era ${avB(r.best)} ${h(nameOf(r.best))} con ${(r.vals || {})[r.best]}!</div>` + bars(r.vals || {}, v => v);
  else if (ty === 'pair') center = `<div class="teams">${(r.pairs || []).map((p, i) => p.b ? `<div class="teamres ${r.out?.[p.a]?.ok && r.out?.[p.b]?.ok ? 'ok' : ''}" style="--i:${i}"><div class="line"><span class="mem"><i>${avB(p.a)}</i><small>${h(nameOf(p.a))}</small><b>${p.n}</b><small>${h(p.ea)} dice «${h(p.nb)}»</small></span><span class="arrow">🤝</span><span class="mem"><i>${avB(p.b)}</i><small>${h(nameOf(p.b))}</small><b>${p.n}</b><small>${h(p.eb)} dice «${h(p.na)}»</small></span></div><div class="center muted">${r.out?.[p.a]?.ok ? '✅' : '❌'} ${h(nameOf(p.a))} · ${r.out?.[p.b]?.ok ? '✅' : '❌'} ${h(nameOf(p.b))}</div></div>` : `<div class="teamres"><div class="line">${avB(p.a)} ${h(nameOf(p.a))} descansó esta ronda 🙌</div></div>`).join('')}</div>`;
  else if (ty === 'estima') { const an = r.ans || {}, ids = Object.keys(players).sort((a, b) => (an[a] ? an[a].rank : 99) - (an[b] ? an[b].rank : 99)); center = `<div class="answerbig glass">La cifra real: <b>${Number(st.truth).toLocaleString('es-CO')}</b></div><div class="shown">${ids.map(id => `<div class="shownrow ${an[id] ? (an[id].rank === 0 ? 'ok' : '') : 'none'}"><span>${avB(id)} ${h(nameOf(id))}</span><i>${an[id] ? Number(an[id].v).toLocaleString('es-CO') : '—'}</i><b>${an[id] ? (an[id].rank === 0 ? '🎯' : '#' + (an[id].rank + 1)) : '⏰'}</b></div>`).join('')}</div>`; }
  else if (ty === 'match') center = `<div class="groups">${(r.groups || []).map((g, i) => `<div class="group ${g.ids.length > 1 ? 'hit' : ''}" style="--i:${i}"><b>${h(g.t)}</b><span>${g.ids.map(id => avB(id)).join(' ')}</span><small>${g.ids.length > 1 ? '¡' + g.ids.length + ' pensaron igual!' : 'solo'}</small></div>`).join('') || '<div class="winner">Nadie escribió nada</div>'}</div>`;
  else if (ty === 'vote' || ty === 'perform') { const w = r.winners || []; center = (w.length ? `<div class="winner">🏆 ${w.map(x => avB(x) + ' ' + h(nameOf(x))).join(' y ')} ${w.length > 1 ? '¡empataron!' : '¡es el más votado!'}</div>` : `<div class="winner">🤷 ¡Nadie votó!</div>`) + bars(r.tally || {}, v => (v || 0) + ((v || 0) === 1 ? ' voto' : ' votos')); }
  else if (ty === 'tap') center = `<div class="winner">👆 ¡Las manos más rápidas!</div>` + bars(r.taps || {}, v => (v || 0) + ' toques');
  else if (ty === 'duel') center = `<div class="arena done">${(r.duels || []).map(d => `<div class="duelrow res"><div class="side ${d.w === d.a ? 'win' : ''}"><span class="da">${avB(d.a)}</span><span>${h(nameOf(d.a))}</span><b>${d.an}</b></div><div class="tug"><i class="tugfill" style="width:${d.an + d.bn ? d.an / (d.an + d.bn) * 100 : 50}%"></i><span class="vs">${d.w === 'tie' ? '🤝' : '🏆'}</span></div><div class="side r ${d.w === d.b ? 'win' : ''}"><b>${d.bn}</b><span>${h(nameOf(d.b))}</span><span class="da">${avB(d.b)}</span></div></div>`).join('')}</div>`;
  else if (ty === 'react') { const t = r.times || {}, ids = Object.keys(players).sort((a, b) => (t[a] >= 0 ? t[a] : 9e9) - (t[b] >= 0 ? t[b] : 9e9)), win = ids.find(id => t[id] >= 0); center = (win ? `<div class="winner">⚡ ${avB(win)} ${h(nameOf(win))} reaccionó en ${t[win]} ms</div>` : `<div class="winner">🙈 ¡Nadie reaccionó bien!</div>`) + `<div class="vbars">${ids.map(id => `<div class="vbar"><span class="va">${avB(id)}</span><div class="bar"><i style="width:0" data-w="${t[id] >= 0 ? Math.max(4, 100 - t[id] / 12) : 0}"></i></div><b>${t[id] == null ? '⏰ sin tocar' : t[id] < 0 ? '🙈 en falso' : t[id] + ' ms'}</b></div>`).join('')}</div>`; }
  else if (ty === 'show') center = `<div class="winner">🌟 ${avB(st.performer)} ${h(nameOf(st.performer))}: ${r.n ? '⭐ ' + r.avg + ' de 5 (' + r.n + ' calificaciones)' : 'nadie calificó'}</div>`;
  else if (ty === 'mimica') center = `<div class="winner">${r.guesser ? `${h(st.wordE)} ¡Era “${h(st.word)}”! ${avB(r.guesser)} ${h(nameOf(r.guesser))} lo adivinó` : `${h(st.wordE)} ¡Era “${h(st.word)}”! Nadie lo adivinó`}</div>`;
  else if (ty === 'find') center = `<div class="teams">${(r.teams || []).slice().sort((a, b) => (a.rank < 0) - (b.rank < 0) || a.rank - b.rank).map((t, i) => `<div class="teamres ${t.rank >= 0 ? 'ok' : 'no'}" style="--i:${i}"><div class="th"><span class="ta">${h(t.e)}</span><b>${h(t.name)}</b><span>${t.rank >= 0 ? ['🥇', '🥈', '🥉'][t.rank] || '✓' : '⏰'} ${t.ms != null ? (t.ms / 1000).toFixed(1) + ' s' : 'no se encontraron'}</span></div><div class="line">${t.order.map(o => `<span class="mem"><i>${avB(o.id)}</i><b>${o.n}</b><small>${h(nameOf(o.id))}</small></span>`).join('<span class="arrow">→</span>')}</div></div>`).join('')}</div>`;
  page(head() + `<div class="qcard compact"><span class="big">${q.e}</span><h2>${h(q.t)}</h2></div>${center}<h3 class="big-title sm">🏅 Podio</h3>${miniPodium()}${leaderboard(8, false)}
  <button id="next" class="btn alt">${last ? '🏆 ¡Ver el podio final!' : (st.round + 1) % podEvery(st.total) === 0 ? '🏅 ¡Podio parcial!' : 'Siguiente ronda ▶'}</button>`);
  on('next', () => action(nextStep)); setTimeout(() => document.querySelectorAll('[data-w]').forEach(e => e.style.width = e.dataset.w + '%'), 120); sfx('ok');
}
function revealPlayer() {
  stopCam();
  const st = state, g = st.gained?.[uid] || 0, me = st.performer === uid, ty = st.type, r = st.res || {}, rk = ranking().findIndex(p => p.id === uid) + 1; let emoji, title, good = g > 0;
  if (ty === 'vote' || ty === 'perform') { const w = r.winners || []; if (w.includes(uid)) { emoji = '⭐'; title = ty === 'perform' ? '¡Mejor actuación de la sala!' : '¡Eres el más votado!'; } else if (mine && w.includes(mine.choice)) { emoji = '🤝'; title = '¡Votaste con la mayoría!'; } else { emoji = '🙂'; title = w.length ? 'Esta vez no coincidiste' : 'Nadie votó'; } }
  else if (ty === 'tap') { const n = r.taps?.[uid] || 0; emoji = n ? '👆' : '😴'; title = n ? n + ' toques, ¡qué dedos!' : 'No tocaste nada'; }
  else if (ty === 'duel') { const d = (r.duels || []).find(x => x.a === uid || x.b === uid); if (!d) { emoji = '😴'; title = 'Esta vez no tenías rival'; } else if (d.w === 'tie') { emoji = '🤝'; title = '¡Empate!'; } else if (d.w === uid) { emoji = '🏆'; title = '¡Ganaste el duelo!'; } else { emoji = '💪'; title = 'Perdiste… ¡hasta el bot se rió! Pide revancha'; } }
  else if (ty === 'react') { const t = r.times?.[uid]; if (t == null) { emoji = '⏰'; title = 'No tocaste a tiempo'; } else if (t < 0) { emoji = '🙈'; title = '¡Te adelantaste! Santa aún no soltaba el regalo'; } else { emoji = '⚡'; title = t + ' ms'; } }
  else if (ty === 'show') { if (me) { emoji = '🌟'; title = r.n ? '¡Promedio ⭐ ' + r.avg + '!' : 'Nadie calificó'; } else { emoji = mine ? '👏' : '😴'; title = mine ? '¡Gracias por calificar!' : 'No calificaste'; } }
  else if (ty === 'mimica') { if (me) { emoji = r.guesser ? '🎭' : '😅'; title = r.guesser ? '¡Gran actuación!' : 'Nadie adivinó… ¡Era ' + st.word + '!'; } else if (r.guesser === uid) { emoji = '🎉'; title = '¡Adivinaste!'; } else { emoji = '😅'; title = '¡Era ' + st.word + '!'; } }
  else if (ty === 'odd') { if (uid === r.intruso) { emoji = r.caught ? '🙈' : '😎'; title = r.caught ? '¡Te descubrieron!' : '¡Eras el intruso y nadie lo notó!'; } else { const ok = mine?.choice === r.intruso; emoji = ok ? '🕵️' : '🤦'; title = ok ? '¡Cazaste al intruso!' : 'Votaste a un inocente… ¡era ' + nameOf(r.intruso) + '!'; } }
  else if (ty === 'frase') { emoji = r.who ? '🧩' : '😅'; title = r.who ? (r.who === uid ? '¡Escribiste la frase y salvaste al equipo!' : '¡La frase quedó armada!') : 'Nadie armó la frase… ¡era «' + r.phrase + '»!'; good = g > 0; }
  else if (ty === 'memo') { const o = r.out?.[uid]; if (!o) { emoji = '🐟'; title = 'Memoria de pez: no respondiste'; } else if (o.ok) { emoji = '🧠'; title = '¡Memoria de elefante!'; } else { emoji = '🌀'; title = 'Acertaste ' + o.pre + ' de ' + r.truth.length + '… ¡el turrón te borró el disco!'; good = g > 0; } }
  else if (ty === 'scan' || ty === 'mate' || ty === 'team') { const o = r.out?.[uid]; if (o?.ok) { emoji = o.mutual ? '💞' : '🤝'; title = o.mutual ? '¡Se encontraron los dos!' : '¡Encontraste a tu pareja!'; } else { emoji = '🙈'; title = o?.c ? 'No era tu pareja' : 'No encontraste a nadie'; } }
  else if (ty === 'next') { const o = r.out?.[uid]; if (o?.top) { emoji = '👑'; title = '¡Eras el número más alto!'; } else if (o?.ok) { emoji = '📶'; title = '¡Fila bien armada!'; } else { emoji = '🙈'; title = 'Tu siguiente era ' + nameOf(o?.next); } }
  else if (ty === 'sync') { const o = r.out?.[uid]; if (!o) { emoji = '😴'; title = 'No tocaste a tiempo'; } else if (o.ok) { emoji = '🤝'; title = '¡Sincronizado!'; } else { emoji = '🐢'; title = 'Te desfasaste ' + o.dev + ' ms'; } }
  else if (ty === 'chain') { const o = r.out?.[uid]; if (o?.ok) { emoji = '🔗'; title = '¡Encontraste tu número!'; } else { emoji = '🙈'; title = o?.v ? 'Era el ' + o.target : 'No respondiste · era el ' + (o?.target ?? '?'); } }
  else if (ty === 'high') { if (uid === r.best) { emoji = '👑'; title = '¡Tenías el más alto!'; } else if (r.out?.[uid]?.ok) { emoji = '🕵️'; title = '¡Lo descubriste!'; } else { emoji = '🤔'; title = 'Era ' + nameOf(r.best); } }
  else if (ty === 'pair') { const o = r.out?.[uid]; if (o?.solo) { emoji = '🙌'; title = '¡Gracias por ayudar!'; } else if (o?.ok) { emoji = '🤝'; title = o.mutual ? '¡Se encontraron los dos!' : '¡Encontraste a tu pareja!'; } else { const p = (r.pairs || []).find(x => x.a === uid || x.b === uid), pt = p ? (p.a === uid ? p.b : p.a) : null; emoji = '🙈'; title = 'Tu pareja era ' + nameOf(pt) + '… ¡estaba frente a ti!'; } }
  else if (ty === 'estima') { const a = r.ans?.[uid]; if (!a) { emoji = '😴'; title = 'No calculaste nada… ¡la cifra era ' + Number(st.truth).toLocaleString('es-CO') + '!'; } else if (a.ok) { emoji = '🎯'; title = '¡Clavaste la cifra exacta!'; } else if (a.rank === 0) { emoji = '🥇'; title = '¡Fuiste el que más se acercó! Era ' + Number(st.truth).toLocaleString('es-CO'); } else { emoji = '🤏'; title = 'Quedaste #' + (a.rank + 1) + ' en cercanía. Era ' + Number(st.truth).toLocaleString('es-CO'); good = g > 0; } }
  else if (ty === 'match') { const gr = (r.groups || []).find(x => x.ids.includes(uid)); if (gr && gr.ids.length > 1) { emoji = '🧩'; title = '¡' + gr.ids.length + ' pensaron igual que tú!'; } else { emoji = '🦄'; title = mine ? '¡Eres original! Nadie escribió lo mismo' : 'No respondiste'; } }
  else if (ty === 'find') { const t = (r.teams || []).find(x => x.order.some(o => o.id === uid)); if (t && t.rank >= 0) { emoji = ['🥇', '🥈', '🥉'][t.rank] || '✅'; title = '¡Tu manada se encontró!'; } else { emoji = '⏰'; title = 'Tu manada no se encontró a tiempo'; } }
  else { const s = r.shown?.[uid]; if (!s) { emoji = '😴'; title = 'Sin respuesta. Era: ' + st.correctText; good = false; } else if (s.ok) { emoji = '🎉'; title = '¡Correcto!'; } else { emoji = '😂'; title = 'Era: ' + st.correctText; good = false; } }
  (good ? sfx('ok') : sfx('bad')); if (good) confetti(70, 1800);
  page(`<div class="res ${good ? '' : 'bad'}"><span class="big">${emoji}</span><h2>${h(title)}</h2><div class="gain">${g ? '+' + g.toLocaleString('es-CO') : '+0'}</div>${st.streak?.[uid] >= 2 ? `<p class="fire"><b>🔥 ¡Racha de ${st.streak[uid]}!</b></p>` : ''}<p class="muted"><b>${(st.scores?.[uid] || 0).toLocaleString('es-CO')}</b> pts · <b>#${rk}</b></p></div>${miniPodium()}`);
}
function podiumView(mid) {
  const top = ranking().slice(0, 3), st = state, order = [1, 0, 2], cls = ['s1', 's2', 's3'];
  const rk = ranking().findIndex(p => p.id === uid) + 1, rest = ranking().slice(3), host = role === 'host';
  page(`<h1 class="big-title">${mid ? '🏅 Podio parcial' : '🏆 ¡Gran final!'}</h1>
  <div class="podium ${mid ? 'mid' : ''}">${order.filter(i => top[i]).map(i => `<div class="step ${cls[i]}"><div class="who"><span class="ava">${avP(top[i])}</span><div class="nm">${h(top[i].name)}</div><div class="pt" data-count="${top[i].score}">0</div></div><div class="block">${['🥇', '🥈', '🥉'][i]}</div></div>`).join('')}</div>
  ${!host ? `<div class="res compact"><h2>${rk === 1 ? '🎉 ¡Ganaste!' : 'Tu puesto: #' + rk}</h2><p class="muted">${(st.scores?.[uid] || 0).toLocaleString('es-CO')} puntos</p></div>` : ''}
  ${rest.length ? `<h3 class="big-title sm">Y el resto de la fiesta</h3><div class="board">${rest.map((p, i) => `<div class="rank ${p.id === uid ? 'me' : ''}" style="--i:${i}"><span class="pos">${i + 4}</span><span class="ava">${avP(p)}</span><span>${h(p.name)}</span><b>${p.score.toLocaleString('es-CO')}</b><span></span></div>`).join('')}</div>` : ''}
  ${!mid && st.awards?.length ? `<h3 class="big-title sm">🌟 Premios de la fiesta</h3><div class="awards">${st.awards.map((a, i) => `<div class="award" style="--d:${3 + i * .25}s"><b>${a.emoji}</b>${h(a.label)}<br>${avB(a.id)} ${h(nameOf(a.id))}<small>${h(a.note)}</small></div>`).join('')}</div>` : ''}
  ${host ? (mid ? '<button id="next" class="btn alt">Seguir jugando ▶</button>' : '<button id="again" class="btn alt">🔄 Jugar otra vez (nueva sala)</button><button id="exit" class="btn ghost" style="margin:8px auto 0">Cerrar sala</button>') : (mid ? '<p class="center muted">Esperando al anfitrión…</p>' : '<button id="exit" class="btn">Volver al inicio</button>')}`);
  setTimeout(() => document.querySelectorAll('[data-count]').forEach(e => countUp(e, Number(e.dataset.count), 1300)), mid ? 800 : 1200);
  setTimeout(() => { sfx(mid ? 'ok' : 'fan'); confetti(mid ? 90 : 220, mid ? 2400 : 5000); }, mid ? 1500 : 2700);
  on('next', () => action(nextStep)); on('exit', closeRoom); on('again', async () => { try { await room.remove(); } catch (e) {} leave(); action(createRoom); });
}
init();
