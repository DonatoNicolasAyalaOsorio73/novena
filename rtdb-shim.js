/* Capa de datos sin cuentas ni servidores propios (modo P2P).
 * Expone un subconjunto de la API "compat" de Firebase (auth anónima + Realtime Database)
 * para que app.js funcione igual. El navegador del anfitrión actúa como servidor de la sala
 * y los jugadores se conectan por WebRTC usando el broker público y gratuito de PeerJS.
 * Si el anfitrión cierra la pestaña, la sala deja de responder hasta que la reabra (se restaura
 * desde su propio navegador). Reglas básicas se aplican en el anfitrión (ver Server.validate). */
(function () {
  'use strict';
  var CFG = window.BIB_CFG || {};
  var PREFIX = CFG.prefix || 'bib1-', SESSKEY = CFG.sessionKey || 'bib-session', ROOMKEY = CFG.roomKey || 'bib-room-', UIDKEY = CFG.uidKey || 'bib-uid';
  var clone = function (v) { return v == null ? null : JSON.parse(JSON.stringify(v)); };
  var parts = function (p) { return String(p || '').split('/').filter(Boolean); };
  var rand = function () { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); };
  function err(code, msg) { var e = new Error(msg || code); e.code = code; return e; }
  function getAt(t, ps) {
    var c = t;
    for (var i = 0; i < ps.length; i++) { if (c == null || typeof c !== 'object') return null; c = c[ps[i]]; }
    return c === undefined ? null : c;
  }
  function put(node, ps, v) {
    if (!ps.length) return v;
    node = node && typeof node === 'object' && !Array.isArray(node) ? node : {};
    var k = ps[0], child = put(node[k], ps.slice(1), v);
    if (child == null || (typeof child === 'object' && !Array.isArray(child) && !Object.keys(child).length)) delete node[k]; else node[k] = child;
    return Object.keys(node).length ? node : null;
  }
  function resolveSV(v, now) {
    if (v && typeof v === 'object') {
      if (v['.sv'] === 'timestamp') return now;
      Object.keys(v).forEach(function (k) { v[k] = resolveSV(v[k], now); });
    }
    return v;
  }

  /* ---------- Servidor de sala (vive en el navegador del anfitrión) ---------- */
  function Server(pin, tree, hostPeer) {
    this.pin = pin; this.tree = tree; this.sessions = new Set(); this.hostPeer = hostPeer;
    var self = this;
    this.bind(hostPeer);
  }
  Server.prototype.bind = function (peer) {
    var self = this;
    peer.on('connection', function (conn) {
      var s = { uid: null, last: Date.now(), subs: new Map(), send: function (m) { try { if (conn.open) conn.send(m); } catch (e) {} } };
      self.sessions.add(s);
      conn.on('data', function (m) { s.last = Date.now(); if (m && m.uid) s.uid = String(m.uid).slice(0, 64); self.handle(s, m); });
      conn.on('close', function () { self.sessions.delete(s); });
      conn.on('error', function () { self.sessions.delete(s); });
    });
  };
  Server.prototype.hostUid = function () { return this.tree && this.tree.meta ? this.tree.meta.host : null; };
  Server.prototype.canRead = function (s, path) {
    if (CFG.canRead) return CFG.canRead(this, s, parts(path));
    if (s.uid && s.uid === this.hostUid()) return true;
    var ps = parts(path);
    if (ps[0] === 'answers') return ps.length >= 3 && ps[2] === s.uid;
    return true;
  };
  Server.prototype.validate = function (s, ps, value) {
    if (CFG.validate) return CFG.validate(this, s, ps, value, { getAt: getAt, err: err });
    var deny = function () { throw err('PERMISSION_DENIED', 'Acción rechazada'); };
    var isHost = !!s.uid && s.uid === this.hostUid(), st = this.tree && this.tree.state;
    if (!ps.length) { if (value == null && isHost) return; deny(); }
    switch (ps[0]) {
      case 'state': if (!isHost) deny(); return;
      case 'players':
        if (ps.length !== 2 || ps[1] !== s.uid || !st || st.phase !== 'lobby' || getAt(this.tree, ps) != null) deny();
        if (!value || typeof value.name !== 'string' || !value.name.trim() || value.name.length > 24) deny();
        return;
      case 'answers':
        if (isHost || ps.length !== 3 || ps[2] !== s.uid || !st || st.phase !== 'question' || String(st.index) !== ps[1] ||
            Date.now() > st.deadline + 500 || getAt(this.tree, ps) != null || !value || [0, 1, 2].indexOf(value.choice) < 0) deny();
        return;
      default: deny();
    }
  };
  Server.prototype.handle = function (s, m) {
    try {
      if (m.op === 'sub') {
        s.subs.set(m.sid, { path: m.path, last: undefined }); this.push(s, m.sid);
      } else if (m.op === 'unsub') { s.subs.delete(m.sid);
      } else if (m.op === 'get') {
        s.send({ t: 'res', rid: m.rid, ok: true, v: this.canRead(s, m.path) ? clone(getAt(this.tree, parts(m.path))) : null });
      } else if (m.op === 'write') {
        this.write(s, m.path, m.value); s.send({ t: 'res', rid: m.rid, ok: true });
      } else if (m.op === 'hello') { s.send({ t: 'hi' }); } else if (m.op === 'time') { s.send({ t: 'time', t0: m.t0, ts: Date.now() }); }
    } catch (e) { s.send({ t: 'res', rid: m.rid, ok: false, code: e.code || 'ERROR', msg: e.message }); }
  };
  Server.prototype.write = function (s, path, value) {
    var ps = parts(path); this.validate(s, ps, value);
    var now = Date.now(); value = resolveSV(clone(value), now);
    if (ps[0] === 'answers' && value) value.at = now;
    this.tree = put(this.tree, ps, value);
    this.persist(); this.notify(ps);
  };
  Server.prototype.push = function (s, sid) {
    var sub = s.subs.get(sid); if (!sub) return;
    var v = this.canRead(s, sub.path) ? clone(getAt(this.tree, parts(sub.path))) : null, j = JSON.stringify(v);
    if (j === sub.last) return; sub.last = j; s.send({ t: 'val', sid: sid, v: v });
  };
  Server.prototype.notify = function (ps) {
    var self = this;
    this.sessions.forEach(function (s) {
      s.subs.forEach(function (sub, sid) {
        var q = parts(sub.path), n = Math.min(q.length, ps.length), rel = true;
        for (var i = 0; i < n; i++) if (q[i] !== ps[i]) { rel = false; break; }
        if (rel) self.push(s, sid);
      });
    });
  };
  Server.prototype.persist = function () {
    try { if (this.tree) localStorage.setItem(ROOMKEY + this.pin, JSON.stringify(this.tree)); else localStorage.removeItem(ROOMKEY + this.pin); } catch (e) {}
  };
  Server.prototype.close = function () { clearInterval(this.watch); clearInterval(this.pruneT); try { if (this.mq) this.mq.close(); } catch (e) {} try { this.hostPeer.destroy(); } catch (e) {} };
  Server.prototype.bindMqtt = function () {
    var self = this, up = MQ_NS + this.pin + '/up', by = {};
    if (TRANSPORT === 'rtc') return;
    this.mqSess = by;
    this.mq = new Mq({
      subs: [up],
      onmsg: function (topic, text) {
        var m; try { m = JSON.parse(text); } catch (e) { return; }
        if (!m || !m.uid) return;
        var uid = String(m.uid).slice(0, 64), s = by[uid];
        if (!s) {
          s = by[uid] = { uid: uid, last: Date.now(), subs: new Map(), mqtt: true, send: function (r) { try { self.mq.pub(MQ_NS + self.pin + '/dn/' + uid, JSON.stringify(r)); } catch (e) {} } };
          self.sessions.add(s);
        }
        s.last = Date.now(); self.handle(s, m);
      }
    });
    this.pruneT = setInterval(function () {
      var t = Date.now(); Object.keys(by).forEach(function (u) { if (t - by[u].last > 40000) { self.sessions.delete(by[u]); delete by[u]; } });
    }, 10000);
  };


  /* ---------- Relé MQTT sobre WebSocket (sin cuentas): funciona aunque WebRTC/NAT falle ---------- */
  var MQ_URLS = window.MQ_URLS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081', 'wss://mqtt.eclipseprojects.io:443/mqtt'];
  var MQ_NS = CFG.mqNs || 'fiestanav/v1/';
  var enc = new TextEncoder(), dec = new TextDecoder();
  function mqStr(s) { var b = enc.encode(s); var o = new Uint8Array(2 + b.length); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
  function mqLen(n) { var o = []; do { var d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; }
  function mqPkt(first, body) { var l = mqLen(body.length), o = new Uint8Array(1 + l.length + body.length); o[0] = first; o.set(l, 1); o.set(body, 1 + l.length); return o; }
  function cat() { var n = 0, a = arguments, i; for (i = 0; i < a.length; i++) n += a[i].length; var o = new Uint8Array(n), p = 0; for (i = 0; i < a.length; i++) { o.set(a[i], p); p += a[i].length; } return o; }
  /* opts: {subs:[topics], onmsg(topic,text), onopen(), onclose()} ; intenta cada broker en orden */
  function Mq(opts) {
    var m = this; m.opts = opts; m.ready = false; m.dead = false; m.ws = null; m.buf = new Uint8Array(0); m.idx = Math.floor(Math.random() * MQ_URLS.length); m.tries = 0; m.pid = 1;
    m.open();
  }
  Mq.prototype.open = function () {
    var m = this; if (m.dead) return;
    var url = MQ_URLS[m.idx % MQ_URLS.length], ws, settled = false, to;
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { m.next(); return; }
    ws.binaryType = 'arraybuffer'; m.ws = ws; m.buf = new Uint8Array(0);
    to = setTimeout(function () { if (!m.ready && m.ws === ws) { try { ws.close(); } catch (e) {} } }, 7000);
    ws.onopen = function () {
      var id = 'n' + rand() + rand();
      ws.send(mqPkt(0x10, cat(mqStr('MQTT'), new Uint8Array([4, 2, 0, 30]), mqStr(id))));
    };
    ws.onmessage = function (ev) {
      m.buf = cat(m.buf, new Uint8Array(ev.data));
      for (;;) {
        var b = m.buf; if (b.length < 2) return;
        var mult = 1, len = 0, i = 1, d;
        do { if (i >= b.length) return; d = b[i++]; len += (d & 127) * mult; mult *= 128; } while (d & 128);
        if (b.length < i + len) return;
        var type = b[0] >> 4, body = b.subarray(i, i + len); m.buf = b.subarray(i + len);
        if (type === 2) {
          if (body[1] === 0) {
            clearTimeout(to); m.ready = true; m.tries = 0;
            (m.opts.subs || []).forEach(function (t) { m.sub(t); });
            m.ping = setInterval(function () { try { ws.send(new Uint8Array([0xC0, 0])); } catch (e) {} }, 20000);
            if (m.opts.onopen) m.opts.onopen();
          } else { try { ws.close(); } catch (e) {} }
        } else if (type === 3) {
          var tl = (body[0] << 8) | body[1], topic = dec.decode(body.subarray(2, 2 + tl)), off = 2 + tl;
          if (((b[0] >> 1) & 3) > 0) off += 2;
          try { m.opts.onmsg(topic, dec.decode(body.subarray(off))); } catch (e) {}
        }
      }
    };
    var closed = function () {
      clearTimeout(to); clearInterval(m.ping); if (m.ws !== ws) return; var was = m.ready; m.ready = false; m.ws = null;
      if (was && m.opts.onclose) m.opts.onclose();
      m.next();
    };
    ws.onclose = closed; ws.onerror = function () { try { ws.close(); } catch (e) {} };
  };
  Mq.prototype.next = function () {
    var m = this; if (m.dead) return; m.idx++; m.tries++;
    setTimeout(function () { m.open(); }, Math.min(8000, 400 * m.tries));
  };
  Mq.prototype.sub = function (topic) { if (this.ready) this.ws.send(mqPkt(0x82, cat(new Uint8Array([(this.pid >> 8) & 255, this.pid++ & 255]), mqStr(topic), new Uint8Array([0])))); };
  Mq.prototype.pub = function (topic, text) { if (!this.ready) return false; try { this.ws.send(mqPkt(0x30, cat(mqStr(topic), enc.encode(text)))); return true; } catch (e) { return false; } };
  Mq.prototype.close = function () { this.dead = true; clearInterval(this.ping); try { this.ws.close(); } catch (e) {} };
  var TRANSPORT = (function () { try { return new URLSearchParams(location.search).get('transport') || ''; } catch (e) { return ''; } })();

  /* ---------- Conexión (PeerJS) ---------- */
  var ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' },
    { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turn:openrelay.metered.ca:443?transport=tcp'], username: 'openrelayproject', credential: 'openrelayproject' }], iceCandidatePoolSize: 4 };
  var peerOpts = function () { return window.PEER_OPTS || { debug: 0, config: ICE }; };
  function newPeer(id) { return id ? new Peer(id, peerOpts()) : new Peer(peerOpts()); }
  function openPeer(id, timeoutMs) {
    return new Promise(function (resolve, reject) {
      var p = newPeer(id), done = false;
      var t = setTimeout(function () { if (!done) { done = true; try { p.destroy(); } catch (e) {} reject(err('NETWORK', 'No se pudo contactar el servicio de conexión. Revisa tu internet.')); } }, timeoutMs || 12000);
      p.on('open', function () { if (!done) { done = true; clearTimeout(t); resolve(p); } });
      p.on('error', function (e) {
        if (!done) { done = true; clearTimeout(t); try { p.destroy(); } catch (x) {} reject(err(e.type === 'unavailable-id' ? 'ID_TAKEN' : 'NETWORK', e.type === 'unavailable-id' ? 'PIN ocupado' : 'No se pudo contactar el servicio de conexión. Revisa tu internet.')); }
      });
    });
  }

  var hub = {
    clientPeer: null, clientPromise: null, servers: {}, links: {}, subs: new Map(), nextId: 1,
    connListeners: [], offListeners: [], offset: 0, uid: null,
    ensureClient: function () {
      var h = this;
      if (!h.clientPromise) h.clientPromise = openPeer(null).then(function (p) {
        h.clientPeer = p;
        p.on('disconnected', function () { h.recompute(); try { p.reconnect(); } catch (e) {} });
        p.on('open', function () { h.recompute(); });
        p.on('error', function (e) { if (e.type === 'peer-unavailable') h.onUnavailable(e.message || ''); else h.recompute(); });
        h.recompute(); return p;
      }, function (e) { h.clientPromise = null; throw e; });
      return h.clientPromise;
    },
    connected: function () {
      var ok = !!this.clientPeer && !this.clientPeer.disconnected && !this.clientPeer.destroyed, h = this;
      Object.keys(this.links).forEach(function (k) { var l = h.links[k]; if (l && !l.local && !l.open) ok = false; });
      Object.keys(this.servers).forEach(function (k) { if (h.servers[k].hostPeer.disconnected) ok = false; });
      return ok;
    },
    recompute: function () { var c = this.connected(); this.connListeners.forEach(function (f) { f(c); }); },
    onUnavailable: function (msg) {
      var h = this;
      Object.keys(h.links).forEach(function (pin) { var l = h.links[pin]; if (l && !l.local && !l.open && msg.indexOf(PREFIX + pin) >= 0 && l.fail) l.fail(); });
    },
    /* Devuelve un "link" al servidor de la sala: {send(msg), local, open} o null si la sala no existe */
    getLink: function (pin) {
      var h = this;
      if (h.links[pin]) return h.links[pin].promise;
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem(SESSKEY) || 'null'); } catch (e) {}
      var resume = null;
      try { if (saved && saved.role === 'host' && saved.pin === pin && saved.uid === h.uid) resume = JSON.parse(localStorage.getItem(ROOMKEY + pin) || 'null'); } catch (e) {}
      var rec = { local: false, open: false, fail: null };
      h.links[pin] = rec;
      if (resume && resume.meta && resume.meta.host === h.uid) {
        rec.promise = openPeer(PREFIX + pin).then(function (p) { return h.startServer(pin, resume, p); }, function () { delete h.links[pin]; return null; });
      } else {
        rec.promise = new Promise(function (resolve) {
          var settled = false, wFail = false, mFail = false, tries = 0, conn = null, t = null, ping = null, mq = null;
          var give = function (v) { if (!settled) { settled = true; clearTimeout(t); resolve(v); } };
          var fin = function () { if (wFail && mFail && !settled) { delete h.links[pin]; give(null); } };
          /* --- camino 2: relé MQTT --- */
          var startMq = function () {
            if (TRANSPORT === 'rtc') { mFail = true; fin(); return; }
            var down = MQ_NS + pin + '/dn/' + h.uid, up = MQ_NS + pin + '/up', gotHi = false, hiT = null, pingM = null, hello;
            var mqSend = function (m) { m.uid = h.uid; if (!mq || !mq.pub(up, JSON.stringify(m))) throw err('OFFLINE', 'Sin conexión con la sala.'); };
            hello = function () { try { mqSend({ op: 'hello' }); } catch (e) {} };
            mq = new Mq({
              subs: [down],
              onopen: function () {
                if (settled && rec.via !== 'mqtt') return;
                if (settled && rec.via === 'mqtt') { rec.open = true; h.recompute(); h.resubscribe(pin); return; }
                hello(); clearInterval(hiT); var n = 0; hiT = setInterval(function () { if (settled || ++n > 4) { clearInterval(hiT); if (!settled && n > 4) { mFail = true; fin(); } return; } hello(); }, 2200);
              },
              onclose: function () { if (settled && rec.via === 'mqtt') { rec.open = false; h.recompute(); } },
              onmsg: function (topic, text) {
                var m; try { m = JSON.parse(text); } catch (e) { return; }
                if (m.t === 'hi') {
                  if (settled) return; gotHi = true; clearInterval(hiT);
                  try { if (conn) conn.close(); } catch (e) {}
                  rec.via = 'mqtt'; rec.send = mqSend; rec.open = true; rec.mqClose = function () { clearInterval(pingM); try { mq.close(); } catch (e) {} };
                  h.recompute(); h.syncTime(pin, rec); give(rec); h.resubscribe(pin);
                  pingM = setInterval(function () { try { mqSend({ op: 'ping' }); } catch (e) {} }, 4000);
                  return;
                }
                h.onMessage(m);
              }
            });
            /* si el relé no responde ningún "hello" en ~12 s, se descarta */
            setTimeout(function () { if (!settled && !gotHi) { mFail = true; fin(); } }, 12000);
          };
          /* --- camino 1: WebRTC directo --- */
          var startRtc = function () {
            if (TRANSPORT === 'mqtt') { wFail = true; fin(); return; }
            h.ensureClient().then(function (peer) {
              var retry = function () {
                if (settled) return;
                clearTimeout(t);
                if (tries >= 3) { try { conn.close(); } catch (e) {} wFail = true; fin(); return; }
                t = setTimeout(tryOnce, 800);
              };
              var tryOnce = function () {
                if (settled) return;
                tries++; try { if (conn) conn.close(); } catch (e) {}
                var c = conn = peer.connect(PREFIX + pin, { reliable: true });
                clearTimeout(t); t = setTimeout(retry, 7000);
                var send = function (m) { m.uid = h.uid; if (c.open) c.send(m); else throw err('OFFLINE', 'Sin conexión con la sala.'); };
                c.on('open', function () {
                  if (settled && rec.via !== 'rtc') { try { c.close(); } catch (e) {} return; }
                  rec.via = 'rtc'; rec.send = send;
                  rec.open = true; h.recompute(); h.syncTime(pin, rec); give(rec); h.resubscribe(pin);
                  try { if (mq) mq.close(); } catch (e) {}
                  clearInterval(ping); ping = setInterval(function () { try { if (c.open) { var m = { op: 'ping' }; send(m); } } catch (e) {} }, 4000);
                });
                c.on('data', function (m) { h.onMessage(m); });
                c.on('close', function () { if (c !== conn || rec.via !== 'rtc') { if (!settled && c === conn) retry(); return; } clearInterval(ping); rec.open = false; h.recompute(); h.reconnectLater(pin); });
                c.on('error', function () { if (c !== conn) return; if (!settled) { retry(); return; } if (rec.via === 'rtc') { rec.open = false; h.recompute(); } });
              };
              rec.fail = function () { retry(); };
              tryOnce();
            }, function () { wFail = true; fin(); });
          };
          startRtc(); startMq();
        });
      }
      return rec.promise;
    },
    reconnectLater: function (pin) {
      var h = this, rec = h.links[pin];
      if (!rec || rec.local) return;
      var still = false; h.subs.forEach(function (s) { if (s.pin === pin) still = true; });
      if (rec.mqClose) rec.mqClose();
      delete h.links[pin];
      if (!still) return;
      setTimeout(function () { if (!h.links[pin]) h.getLink(pin).then(function (l) { if (!l) h.reconnectLater(pin); else h.recompute(); }); }, 2000);
    },
    syncTime: function (pin, rec) {
      var best = null, h = this, n = 0;
      h.timeHandler = function (m) {
        var t1 = Date.now(), rtt = t1 - m.t0;
        if (!best || rtt < best.rtt) { best = { rtt: rtt, off: m.ts - (m.t0 + rtt / 2) }; h.offset = Math.round(best.off); h.offListeners.forEach(function (f) { f(h.offset); }); }
      };
      (function ping() { if (n++ >= 4 || !rec.open) return; try { rec.send({ op: 'time', t0: Date.now() }); } catch (e) {} setTimeout(ping, 400); })();
    },
    resubscribe: function (pin) {
      var h = this;
      h.subs.forEach(function (s, sid) { if (s.pin === pin) h.sendTo(pin, { op: 'sub', sid: sid, path: s.rel }); });
    },
    startServer: function (pin, tree, peer) {
      var h = this, srv = new Server(pin, tree, peer), self = { uid: h.uid, subs: new Map() };
      self.send = function (m) { Promise.resolve().then(function () { h.onMessage(m); }); };
      h.servers[pin] = srv; srv.sessions.add(self); try { srv.bindMqtt(); } catch (e) {}
      peer.on('disconnected', function () { h.recompute(); try { peer.reconnect(); } catch (e) {} });
      peer.on('open', function () { h.recompute(); });
      peer.on('error', function () { h.recompute(); });
      self.last = 9e15;
      var wire = function (p) { p.on('disconnected', function () { h.recompute(); try { p.reconnect(); } catch (e) {} }); p.on('open', function () { h.recompute(); }); p.on('error', function () { h.recompute(); }); };
      srv.check = function () {
        var p = srv.hostPeer;
        if (!p || p.destroyed) {
          if (srv.recovering) return; srv.recovering = true;
          openPeer(PREFIX + pin, 9000).then(function (np) { srv.hostPeer = np; srv.bind(np); wire(np); srv.recovering = false; h.recompute(); }, function () { srv.recovering = false; });
        } else if (p.disconnected) { try { p.reconnect(); } catch (e) {} }
      };
      srv.watch = setInterval(srv.check, 4000);
      var rec = h.links[pin] || (h.links[pin] = {});
      rec.promise = rec.promise || Promise.resolve(rec); rec.local = true; rec.open = true; rec.session = self; rec.server = srv;
      rec.send = function (m) { m.uid = h.uid; Promise.resolve().then(function () { srv.handle(self, m); }); };
      srv.persist(); h.recompute();
      return rec;
    },
    online: function (pin) {
      var srv = this.servers[pin], out = {}, t = Date.now();
      if (srv) srv.sessions.forEach(function (s) { if (s.uid && t - s.last < 13000) out[s.uid] = 1; });
      return out;
    },
    kick: function () {
      var h = this;
      Object.keys(h.servers).forEach(function (k) { if (h.servers[k].check) h.servers[k].check(); });
      try { if (h.clientPeer && h.clientPeer.disconnected && !h.clientPeer.destroyed) h.clientPeer.reconnect(); } catch (e) {}
      h.subs.forEach(function (s) { var l = h.links[s.pin]; if (!l || (!l.local && !l.open && l.via !== 'mqtt')) { if (l && l.mqClose) l.mqClose(); delete h.links[s.pin]; h.getLink(s.pin).then(function () { h.recompute(); }); } });
    },
    sendTo: function (pin, m) { var rec = this.links[pin]; if (!rec || !rec.send) throw err('OFFLINE', 'Sin conexión con la sala.'); rec.send(m); },
    onMessage: function (m) {
      if (m.t === 'time') { if (this.timeHandler) this.timeHandler(m); return; }
      if (m.t === 'val') { var s = this.subs.get(m.sid); if (s) s.cb(snap(m.v)); return; }
      if (m.t === 'res') { var p = this.pending[m.rid]; if (p) { delete this.pending[m.rid]; clearTimeout(p.t); m.ok ? p.resolve(m.v === undefined ? null : m.v) : p.reject(err(m.code, m.msg)); } }
    },
    pending: {},
    request: function (pin, msg) {
      var h = this;
      return h.getLink(pin).then(function (rec) {
        if (!rec) { if (msg.op === 'get') return null; throw err('NOT_FOUND', 'No encontramos esa sala.'); }
        return new Promise(function (resolve, reject) {
          var rid = h.nextId++; msg.rid = rid;
          h.pending[rid] = { resolve: resolve, reject: reject, t: setTimeout(function () { delete h.pending[rid]; reject(err('TIMEOUT', 'La sala no respondió. Comprueba la conexión del anfitrión.')); }, 12000) };
          try { rec.send(msg); } catch (e) { clearTimeout(h.pending[rid].t); delete h.pending[rid]; reject(e); }
        });
      });
    },
    createRoom: function (pin, value) {
      var h = this;
      if (!value || !value.meta || value.meta.host !== h.uid) return Promise.reject(err('PERMISSION_DENIED', 'Acción rechazada'));
      if (h.servers[pin]) return Promise.reject(err('ID_TAKEN', 'PIN ocupado'));
      return openPeer(PREFIX + pin).then(function (peer) {
        var tree = resolveSV(clone(value), Date.now());
        delete h.links[pin]; h.startServer(pin, tree, peer);
      });
    },
    write: function (pin, rel, value) {
      var h = this;
      if (!rel && value != null) return h.createRoom(pin, value);
      var closing = !rel && value == null;
      return h.request(pin, { op: 'write', path: rel, value: value }).then(function () {
        if (closing && h.servers[pin]) {
          var srv = h.servers[pin];
          setTimeout(function () { srv.close(); delete h.servers[pin]; delete h.links[pin]; h.recompute(); }, 1200);
        }
      });
    },
    subscribe: function (pin, rel, cb, errCb) {
      var h = this, sid = 's' + h.nextId++;
      h.subs.set(sid, { pin: pin, rel: rel, cb: cb });
      h.getLink(pin).then(function (rec) {
        if (!h.subs.has(sid)) return;
        if (!rec) { cb(snap(null)); return; }
        try { rec.send({ op: 'sub', sid: sid, path: rel }); } catch (e) { if (errCb) errCb(e); }
      });
      return sid;
    },
    unsubscribe: function (sid) {
      var s = this.subs.get(sid); if (!s) return; this.subs.delete(sid);
      var rec = this.links[s.pin]; if (rec && rec.send && rec.open) { try { rec.send({ op: 'unsub', sid: sid }); } catch (e) {} }
    }
  };

  function snap(v) { v = v === undefined ? null : v; return { val: function () { return clone(v); }, exists: function () { return v != null; } }; }

  /* ---------- API estilo Firebase ---------- */
  function Ref(path) {
    this.path = parts(path).join('/');
    var ps = parts(path);
    this.info = ps[0] === '.info' ? ps[1] : null;
    this.pin = ps[0] === 'rooms' ? ps[1] : null;
    this.rel = ps[0] === 'rooms' ? ps.slice(2).join('/') : '';
  }
  Ref.prototype.child = function (p) { return new Ref(this.path + '/' + p); };
  Ref.prototype.set = function (v) {
    if (!this.pin) return Promise.reject(err('PERMISSION_DENIED', 'Ruta no permitida'));
    return hub.write(this.pin, this.rel, v === undefined ? null : v);
  };
  Ref.prototype.remove = function () { return this.set(null); };
  Ref.prototype.push = function (v) { var r = this.child(rand()); if (v !== undefined) r.set(v); return r; };
  Ref.prototype.once = function () {
    if (this.info) return Promise.resolve(snap(this.info === 'connected' ? hub.connected() : hub.offset));
    return hub.request(this.pin, { op: 'get', path: this.rel }).then(snap);
  };
  var offs = [];
  Ref.prototype.on = function (ev, cb, errCb) {
    var self = this;
    if (this.info === 'connected') { hub.connListeners.push(cb2); offs.push({ r: this.path, cb: cb, un: function () { hub.connListeners = hub.connListeners.filter(function (f) { return f !== cb2; }); } }); setTimeout(function () { cb2(hub.connected()); }, 0); return cb; }
    if (this.info === 'serverTimeOffset') { hub.offListeners.push(cb3); offs.push({ r: this.path, cb: cb, un: function () { hub.offListeners = hub.offListeners.filter(function (f) { return f !== cb3; }); } }); setTimeout(function () { cb3(hub.offset); }, 0); return cb; }
    function cb2(c) { cb(snap(c)); }
    function cb3(o) { cb(snap(o)); }
    var sid = hub.subscribe(this.pin, this.rel, cb, errCb);
    offs.push({ r: this.path, cb: cb, un: function () { hub.unsubscribe(sid); } });
    return cb;
  };
  Ref.prototype.off = function (ev, cb) {
    var self = this;
    offs = offs.filter(function (o) { if (o.r === self.path && (!cb || o.cb === cb)) { o.un(); return false; } return true; });
  };

  var auth = {
    currentUser: null,
    setPersistence: function () { return Promise.resolve(); },
    onAuthStateChanged: function (cb) { var t = setTimeout(function () { cb(auth.currentUser); }, 0); return function () { clearTimeout(t); }; },
    signInAnonymously: function () {
      var id; try { id = new URLSearchParams(location.search).get('uid'); } catch (e) {} if (id) id = 'u' + id.replace(/[^a-z0-9]/gi, '').slice(0, 20); if (!id) try { id = localStorage.getItem(UIDKEY); } catch (e) {}
      if (!id) { id = 'u' + rand() + rand(); try { localStorage.setItem(UIDKEY, id); } catch (e) {} }
      hub.uid = id;
      return hub.ensureClient().then(function () { auth.currentUser = { uid: id }; return auth.currentUser; });
    }
  };
  var db = { ref: function (p) { return new Ref(p); }, useEmulator: function () {} };
  function firebaseAuth() { return auth; }
  firebaseAuth.Auth = { Persistence: { SESSION: 'session', LOCAL: 'local', NONE: 'none' } };
  function firebaseDatabase() { return db; }
  firebaseDatabase.ServerValue = { TIMESTAMP: { '.sv': 'timestamp' } };
  window.firebase = { initializeApp: function () {}, auth: firebaseAuth, database: firebaseDatabase };
  hub.setUid = function (id) { hub.uid = id; try { localStorage.setItem(UIDKEY, id); } catch (e) {} auth.currentUser = { uid: id }; };
  document.addEventListener('visibilitychange', function () { if (!document.hidden) hub.kick(); });
  window.addEventListener('online', function () { hub.kick(); });
  window.__bibHub = hub;
})();
