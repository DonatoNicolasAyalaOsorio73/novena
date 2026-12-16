# Verificación realizada – 16/12/2026

Entorno: Chromium sin interfaz gráfica; tres contextos de navegador independientes (uno escritorio 1280×850, dos móviles 390×844), Firebase Authentication Emulator y Firebase Realtime Database Emulator oficiales, Java 21 y Node 24.

| Prueba | Resultado |
| --- | --- |
| Node: 20 preguntas y 77 versículos | Correcto |
| Node: cálculo de puntos, ranking y recuentos | Correcto |
| REST: autenticación anónima, creación, ingreso de dos usuarios, votos y resultados | Correcto |
| REST: rechazo de escritura de otro jugador, modificación de fase, voto repetido y vencido | Correcto |
| REST: lectura ajena de votos y listado global de salas denegadas | Correcto |
| Navegador: QR, PIN, dos jugadores, 20 rondas y 40 respuestas | Correcto |
| Navegador: recarga de jugador, textos, resultados, podio y cierre | Correcto |
| Navegador: reglas de seguridad desde cliente | Correcto |

Pruebas automatizadas incluidas: tests/logic.test.cjs, tests/rules.py, tests/browser.cjs. Las pruebas del emulador usan el proyecto ficticio demo-desafio-biblico, sin conexión a un proyecto de producción. No se publicó en GitHub ni se configuró un Firebase del usuario. No se probaron dispositivos físicos ni concurrencia masiva; se debe realizar una prueba de la red del evento.

Para repetir las pruebas REST:
```
npx firebase emulators:exec --project demo-desafio-biblico "python tests/rules.py"
```
