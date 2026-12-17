// Modo P2P (sin cuentas): el navegador del anfitrión hace de servidor de la sala (ver rtdb-shim.js).
// Estos valores solo marcan la app como configurada; no hay proyecto Firebase.
window.FIREBASE_CONFIG = { apiKey: "p2p", authDomain: "p2p", databaseURL: "p2p://peerjs", projectId: "p2p", appId: "p2p" };
window.USE_EMULATORS = false;
