/* Configuración del modo P2P para "Fiesta Navideña" (prefijo propio para no chocar con el otro juego). */
window.FIREBASE_CONFIG = { apiKey: 'p2p', authDomain: 'p2p', databaseURL: 'p2p://peerjs', projectId: 'p2p', appId: 'p2p' };
window.BIB_CFG = {
  prefix: 'nav1-', sessionKey: 'nav-session', roomKey: 'nav-room-', uidKey: 'nav-uid',
  // Lectura: el plan (con respuestas) solo lo ve el anfitrión; el secreto de mímica, solo su dueño.
  canRead: function (srv, s, ps) {
    if (s.uid && s.uid === srv.hostUid()) return true;
    if (!ps.length || ps[0] === 'plan') return false;
    if (ps[0] === 'secret') return ps.length >= 2 && ps[1] === s.uid;
    if (ps[0] === 'answers') return ps.length >= 3 && ps[2] === s.uid;
    return true;
  },
  // Escritura: reglas del juego aplicadas por el anfitrión.
  validate: function (srv, s, ps, value, u) {
    var deny = function () { throw u.err('PERMISSION_DENIED', 'Acción rechazada'); };
    var host = srv.hostUid(), isHost = !!s.uid && s.uid === host, t = srv.tree, st = t && t.state;
    if (!ps.length) { if (value == null && isHost) return; deny(); }
    switch (ps[0]) {
      case 'state': case 'plan': case 'secret': case 'banned': if (!isHost) deny(); return;
      case 'players':
        if (isHost && value == null && ps.length === 2) return;
        if (t && t.banned && t.banned[s.uid]) throw u.err('PERMISSION_DENIED', 'El anfitrión te sacó de la sala.');
        if (Object.keys((t && t.players) || {}).length >= 40) throw u.err('PERMISSION_DENIED', 'La sala está llena (máx. 40).');
        if (ps.length !== 2 || ps[1] !== s.uid || !st || st.phase !== 'lobby' || u.getAt(t, ps) != null) deny();
        if (!value || typeof value.name !== 'string' || !value.name.trim() || value.name.length > 16 ||
            typeof value.avatar !== 'string' || value.avatar.length > 8 ||
            (value.color != null && !/^#[0-9a-f]{6}$/i.test(String(value.color))) || (value.acc != null && (typeof value.acc !== 'string' || value.acc.length > 8))) deny();
        return;
      case 'taps': {
        var prev = u.getAt(t, ps), cap = st && st.duration ? st.duration * 14 : 0;
        if (isHost || ps.length !== 3 || ps[2] !== s.uid || !st || st.phase !== 'play' || (st.type !== 'tap' && st.type !== 'duel') || String(st.round) !== ps[1] ||
            Date.now() < st.startedAt - 300 || Date.now() > st.deadline + 700 || !Number.isInteger(value) || value < 0 || value > cap || (prev != null && value < prev)) deny();
        if (st.type === 'duel' && JSON.stringify(st.pairs).indexOf('"' + s.uid + '"') < 0) deny();
        return;
      }
      case 'answers': {
        if (isHost || ps.length !== 3 || ps[2] !== s.uid || !st || st.phase !== 'play' || String(st.round) !== ps[1] ||
            Date.now() < st.startedAt - 300 || Date.now() > st.deadline + 500 || u.getAt(t, ps) != null || !value || !t.players || !t.players[s.uid]) deny();
        var ty = st.type, text = function () { return typeof value.choice === 'string' && value.choice.trim().length > 0 && value.choice.length <= 60; };
        if (ty === 'mimica') { if (st.performer !== s.uid || typeof value.choice !== 'string' || value.choice === s.uid || !t.players[value.choice]) deny(); return; }
        if (st.performer === s.uid) deny();
        if (ty === 'perform' && !st.voting) deny();
        if (ty === 'vote' || ty === 'perform' || ty === 'pair' || ty === 'odd' || ty === 'high' || ty === 'scan' || ty === 'mate' || ty === 'team' || ty === 'next') { if (typeof value.choice !== 'string' || value.choice === s.uid || !t.players[value.choice]) deny(); }
        else if (ty === 'react' || ty === 'sync') { if (value.choice !== 0) deny(); }
        else if (['quick', 'complete', 'vf', 'color', 'count', 'chain', 'clue', 'code'].indexOf(ty) >= 0) { if (!Number.isInteger(value.choice) || value.choice < 0 || value.choice > 9) deny(); }
        else if (ty === 'show') { if (!Number.isInteger(value.choice) || value.choice < 0 || value.choice > 4) deny(); }
        else if (ty === 'type' || ty === 'match' || ty === 'find' || ty === 'estima' || ty === 'speed' || ty === 'frase' || ty === 'memo') { if (!text()) deny(); }
        else deny();
        return;
      }
      default: deny();
    }
  }
};
