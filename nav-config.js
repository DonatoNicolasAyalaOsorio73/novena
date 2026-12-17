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
      case 'state': case 'plan': case 'secret': if (!isHost) deny(); return;
      case 'players':
        if (ps.length !== 2 || ps[1] !== s.uid || !st || st.phase !== 'lobby' || u.getAt(t, ps) != null) deny();
        if (!value || typeof value.name !== 'string' || !value.name.trim() || value.name.length > 16 ||
            typeof value.avatar !== 'string' || value.avatar.length > 8) deny();
        return;
      case 'answers': {
        if (isHost || ps.length !== 3 || ps[2] !== s.uid || !st || st.phase !== 'play' || String(st.round) !== ps[1] ||
            Date.now() > st.deadline + 500 || u.getAt(t, ps) != null || !value || !t.players || !t.players[s.uid]) deny();
        if (st.performer === s.uid) deny();
        if (st.type === 'vote') { if (typeof value.choice !== 'string' || value.choice === s.uid || !t.players[value.choice]) deny(); }
        else if (!Number.isInteger(value.choice) || value.choice < 0 || !st.q || value.choice >= st.q.o.length) deny();
        return;
      }
      default: deny();
    }
  }
};
