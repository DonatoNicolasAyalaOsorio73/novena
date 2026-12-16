'use strict';
const $=s=>document.querySelector(s), app=$('#app'), status=$('#connection');
const escapeHTML=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h=escapeHTML, {labels,symbols}=GAME;
let db,auth,uid,room,pin,role,meta,state,players={},answers={},ownAnswers={},listeners=[],offset=0,online=false,busy=false,closing=false,duration=30,enabled=false,ready=false,sound=false,audioCtx,lastPhase='',toastTimer;
const configured=window.USE_EMULATORS||Object.values(window.FIREBASE_CONFIG||{}).every(x=>x && x!=='REEMPLAZAR')&&!!window.FIREBASE_CONFIG?.databaseURL;
const now=()=>Date.now()+offset;
const stamp=()=>firebase.database.ServerValue.TIMESTAMP;
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',4500)}
function errorMessage(e){console.error(e);return e?.code==='PERMISSION_DENIED'||e?.code==='permission-denied'?'Acción rechazada. Comprueba el PIN, la fase de la sala y las reglas de Firebase.':(e?.message||'No se pudo completar la acción.')}
function beep(kind='click'){if(!sound)return;try{audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=kind==='reveal'?660:kind==='end'?880:440;g.gain.setValueAtTime(.09,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.2);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.22)}catch(e){}}
$('#sound').onclick=()=>{sound=!sound;$('#sound').innerHTML='♫ <span>'+(sound?'On':'Off')+'</span>';$('#sound').setAttribute('aria-label',sound?'Silenciar sonidos':'Activar sonidos');beep()};
function page(html){app.innerHTML='<div class="stack">'+html+'</div>'; }
function on(id,fn){const el=document.getElementById(id);if(el)el.onclick=fn}
function form(id,fn){const el=document.getElementById(id);if(el)el.onsubmit=e=>{e.preventDefault();fn(new FormData(el))}}
function setConnection(){status.textContent=online?'● En línea':enabled?'● Reconectando':'Sin conectar';status.classList.toggle('online',online)}
function action(fn){if(busy)return;busy=true;Promise.resolve().then(fn).catch(e=>toast(errorMessage(e))).finally(()=>{busy=false})}
function disconnectListeners(){listeners.forEach(([r,event,cb])=>r.off(event,cb));listeners=[]}
function listen(r,cb){const current=room;r.on('value',cb,async e=>{if(room!==current)return;try{if(current&&!(await current.child('meta').once('value')).exists()){if(room===current)leave();return}}catch{}if(room===current)toast(errorMessage(e))});listeners.push([r,'value',cb]);return ()=>{r.off('value',cb);listeners=listeners.filter(x=>x[0]!==r||x[2]!==cb)}}
function stash(){sessionStorage.setItem('bib-session',JSON.stringify({pin,role,uid}))}
function leave(){disconnectListeners();room=null;pin=null;role=null;meta=null;state=null;players={};answers={};ownAnswers={};lastPhase='';sessionStorage.removeItem('bib-session');history.replaceState(null,'',location.pathname+location.hash);home()}
function home(){
 const urlpin=$('input[name=pin]')?.value||new URLSearchParams(location.search).get('pin')||'';const priorName=$('input[name=name]')?.value||'';
 page('<section class="hero"><div><div class="eyebrow">20 desafíos · Una sola verdad</div><h1>Cristo<br>en <em>nosotros.</em></h1><p>Examina tus creencias, descubre el fundamento bíblico y reflexiona sobre cómo vivir la Palabra cada día.</p></div><div class="panel stack"><h2>Únete al desafío</h2><form id="join" class="stack"><label class="field">PIN de la sala<input name="pin" value="'+h(urlpin)+'" placeholder="123456" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required autocomplete="off"></label><label class="field">Tu nombre<input name="name" value="'+h(priorName)+'" maxlength="24" placeholder="¿Cómo te llamas?" required autocomplete="nickname"></label><button class="btn" '+(!ready?'disabled':'')+'>Entrar a jugar</button></form><button id="create" class="secondary" '+(!ready?'disabled':'')+'>Crear sala como anfitrión</button><button id="study" class="secondary">Leer preguntas y fundamentos</button>'+(!configured?'<div class="notice">Multijugador sin configurar. Abre la guía para conectar tu proyecto gratuito de Firebase. Puedes consultar el contenido bíblico mientras tanto.</div>':!ready?'<div class="notice">Conectando con Firebase…</div>':'')+'</div></section>');
 form('join',d=>action(()=>joinRoom(d.get('pin'),d.get('name'))));on('create',()=>action(createRoom));on('study',study);
}
function scripture(q){return q.scripture.map(p=>'<blockquote class="verse"><strong>'+h(p.ref)+' · RV1909</strong>'+p.verses.map(v=>'<p><sup>'+v.n+'</sup>'+h(v.text)+'</p>').join('')+'</blockquote>').join('')}
function detail(q){return '<div class="stack"><p><strong>Respuesta: '+labels[q.correct]+'</strong></p><p>'+h(q.why)+'</p>'+scripture(q)+'<p><strong>En la vida diaria:</strong> '+h(q.example)+'</p></div>'}
function study(){page('<div class="row spread"><div><div class="eyebrow">Lectura individual · no es una partida</div><h2>Fundamentos bíblicos</h2></div><button class="secondary" id="back">Volver</button></div><div class="panel review">'+QUESTIONS.map((q,i)=>'<details><summary>'+String(i+1).padStart(2,'0')+' · '+h(q.prompt)+'</summary>'+detail(q)+'</details>').join('')+'</div>');on('back',home)}
async function init(){
 home();if(!configured)return;
 try{
 const local=['localhost','127.0.0.1'].includes(location.hostname);
 if(window.USE_EMULATORS&&!local)throw Error('Los emuladores solo se permiten en localhost.');
 const cfg=window.USE_EMULATORS?{apiKey:'demo-key',authDomain:'demo-desafio-biblico.firebaseapp.com',databaseURL:'https://demo-desafio-biblico-default-rtdb.firebaseio.com',projectId:'demo-desafio-biblico',appId:'1:123:web:demo'}:window.FIREBASE_CONFIG;
 firebase.initializeApp(cfg);auth=firebase.auth();db=firebase.database();
 if(window.USE_EMULATORS){auth.useEmulator('http://127.0.0.1:9099',{disableWarnings:true});db.useEmulator('127.0.0.1',9000)}
 await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);
 await new Promise((resolve,reject)=>{let cancel=auth.onAuthStateChanged(()=>{cancel();resolve()},reject)});
 if(!auth.currentUser)await auth.signInAnonymously();
 uid=auth.currentUser.uid;enabled=true;ready=true;
 db.ref('.info/serverTimeOffset').on('value',s=>offset=s.val()||0);
 db.ref('.info/connected').on('value',s=>{online=!!s.val();setConnection()});setConnection();
 let saved;try{saved=JSON.parse(sessionStorage.getItem('bib-session')||'null')}catch{}
 if(saved?.uid===uid && /^[0-9]{6}$/.test(saved.pin)){const m=(await db.ref('rooms/'+saved.pin+'/meta').once('value')).val();if(m&&(saved.role==='host'?m.host===uid:(await db.ref('rooms/'+saved.pin+'/players/'+uid).once('value')).exists())){attach(saved.pin,saved.role,m);return}}
 home();
 }catch(e){toast(errorMessage(e));page('<div class="panel stack"><h2>No se pudo conectar</h2><p>'+h(errorMessage(e))+'</p><a href="guia.html">Revisar configuración</a><button class="secondary" id="back">Ver fundamentos bíblicos</button></div>');on('back',study)}
}
async function createRoom(){
 for(let attempt=0;attempt<8;attempt++){
  const random=crypto.getRandomValues(new Uint32Array(1))[0];const p=String(100000+random%900000);
  const ref=db.ref('rooms/'+p), m={host:uid,createdAt:stamp(),version:1};
  try{await ref.set({meta:m,state:{phase:'lobby',index:-1,duration:30}});attach(p,'host',{host:uid});return}catch(e){if(attempt===7)throw e}
 }
}
async function joinRoom(p,name){
 p=String(p).trim();name=String(name).trim();if(!/^\d{6}$/.test(p)||!name||name.length>24)throw Error('Revisa el PIN y el nombre.');
 const r=db.ref('rooms/'+p),m=(await r.child('meta').once('value')).val();if(!m)throw Error('No encontramos esa sala.');
 if(m.host===uid){attach(p,'host',m);return}
 const own=r.child('players/'+uid);if(!(await own.once('value')).exists()){
  const s=(await r.child('state').once('value')).val();if(s?.phase!=='lobby')throw Error('La partida ya comenzó. Pide al anfitrión que cree otra sala.');
  await own.set({name,joinedAt:stamp()});
 }
 attach(p,'player',m);
}
function attach(p,r,m){
 disconnectListeners();pin=p;role=r;meta=m;room=db.ref('rooms/'+pin);state=null;players={};answers={};ownAnswers={};lastPhase='';stash();
 page('<div class="panel wait"><div class="spinner"></div><h2>Conectando a la sala '+h(pin)+'</h2></div>');
 listen(room.child('state'),s=>{state=s.val();if(!state){leave();toast('La sala se cerró.');return}duration=state.phase==='lobby'?duration:state.duration;render()});
 listen(room.child('players'),s=>{players=s.val()||{};if(state)render()});
 if(role==='host'){listen(room.child('answers'),s=>{answers=s.val()||{};if(state?.phase==='question'){updateLive()}else if(state)render()})}
 else {let prev=-2,stopOwn;listen(room.child('state/index'),s=>{let idx=s.val();if(idx===prev)return;prev=idx;if(stopOwn)stopOwn();if(idx>=0){stopOwn=listen(room.child('answers/'+idx+'/'+uid),v=>{ownAnswers[idx]=v.val();if(state?.index===idx)render()})}})}
}
function render(){
 if(!room||!state)return;
 const key=state.phase+':'+state.index;if(key!==lastPhase){if(state.phase==='reveal')beep('reveal');if(state.phase==='finished')beep('end');lastPhase=key}
 if(state.phase==='lobby')lobby();else if(state.phase==='question')question();else if(state.phase==='locked'){page('<div class="panel wait"><div class="spinner"></div><h2>Calculando resultados</h2><p class="muted">Preparando el fundamento bíblico.</p>'+(role==='host'?'<button id="retry" class="secondary">Finalizar cálculo</button>':'')+'</div>');on('retry',()=>action(revealRound));if(role==='host'&&!closing)revealRound().catch(e=>toast(errorMessage(e)))}
 else if(state.phase==='reveal')reveal();else if(state.phase==='finished')finished();
}
function countPlayers(){return Object.keys(players).length}
function lobby(){
 const host=role==='host',link=new URL(location.pathname,location.origin);link.searchParams.set('pin',pin);
 page('<div class="row spread"><div class="eyebrow">Sala '+h(pin)+'</div><button id="exit" class="secondary">'+(host?'Cerrar sala':'Salir')+'</button></div>'+(host?'<div class="lobby"><section class="panel stack center"><h2>Únanse desde sus celulares</h2><p class="muted">Escanea el código o comparte la dirección.</p><div class="pin">'+h(pin)+'</div><div id="qr" class="qr"></div><button id="copy" class="secondary">Copiar enlace de acceso</button></section><section class="panel stack"><h2>'+countPlayers()+' participantes</h2><div class="chips">'+Object.values(players).map(p=>'<span class="chip">'+h(p.name)+'</span>').join('')+'</div><label class="field">Tiempo por pregunta<select id="duration">'+[15,20,30,45,60,90,120].map(t=>'<option value="'+t+'" '+(t===duration?'selected':'')+'>'+t+' segundos</option>').join('')+'</select></label><button class="btn" id="start" '+(!countPlayers()?'disabled':'')+'>Iniciar desafío</button><p class="muted">Elige verdad bíblica (toda la afirmación es correcta), creencia humana (incorrecta) o verdad a medias (mezcla una premisa cierta y una conclusión falsa). Cada acierto vale entre 500 y 1.000 puntos.</p></section></div>':'<div class="panel wait"><div class="spinner"></div><h2>¡Estás dentro, '+h(players[uid]?.name||'participante')+'!</h2><p class="muted">Espera a que el anfitrión inicie. Hay '+countPlayers()+' participantes.</p><div class="pin">'+h(pin)+'</div></div>'));
 on('exit',exitRoom);
 if(host){new QRCode($('#qr'),{text:link.href,width:160,height:160,correctLevel:QRCode.CorrectLevel.M});on('copy',async()=>{try{await navigator.clipboard.writeText(link.href);toast('Enlace copiado')}catch{prompt('Copia este enlace:',link.href)}});$('#duration').onchange=e=>duration=Number(e.target.value);on('start',()=>action(()=>startRound(0)))}
}
async function exitRoom(){if(role==='host'){if(!confirm('¿Cerrar la sala para todos?'))return;try{await room.remove()}catch(e){toast(errorMessage(e));return}}leave()}
async function startRound(idx){if(role!=='host'||!room)return;const t=Math.round(now());await room.child('state').set({phase:'question',index:idx,duration,startedAt:t,deadline:t+duration*1000,scores:state?.scores||{}})}
function question(){
 const q=QUESTIONS[state.index];if(!q)return;
 const mine=ownAnswers[state.index],host=role==='host';
 page('<div class="row spread"><div class="eyebrow">Pregunta '+(state.index+1)+' de '+QUESTIONS.length+' · Sala '+h(pin)+'</div><div id="clock" class="timer">—</div></div><div class="progress"><div id="timebar"></div></div><section class="panel stack"><div class="question">'+h(q.prompt)+'</div><div class="answers">'+labels.map((l,i)=>host?'<div class="answer a'+i+'"><span>'+symbols[i]+'</span>'+l+'</div>':'<button class="answer a'+i+'" data-answer="'+i+'" '+(mine?'disabled':'')+'><span>'+symbols[i]+'</span>'+l+'</button>').join('')+'</div>'+(host?'<div class="row spread"><p id="live" class="muted"></p><button id="close" class="btn">Revelar respuesta</button></div>':mine?'<p class="center" role="status">✓ Respuesta registrada: '+labels[mine.choice]+'</p><p class="muted center">Espera la explicación y los textos bíblicos.</p>':'<p class="muted center">Elige la opción que mejor describe toda la afirmación.</p>')+'</section>');
 if(host){on('close',()=>action(revealRound));updateLive()}else if(!mine){document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const choice=Number(b.dataset.answer);document.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true);beep();const idx=state.index;action(async()=>{try{await room.child('answers/'+idx+'/'+uid).set({choice,at:stamp()})}catch(e){if(state?.index===idx&&!ownAnswers[idx])render();throw e}})})}
 tick();
}
function updateLive(){const l=$('#live');if(l)l.textContent=Object.keys(answers[state.index]||{}).length+' de '+countPlayers()+' respuestas';}
function tick(){if(state?.phase!=='question')return;const delta=Math.max(0,state.deadline-now()),c=$('#clock'),bar=$('#timebar');if(c)c.textContent=Math.ceil(delta/1000)+' s';if(bar)bar.style.width=Math.min(100,delta/(state.duration*1000)*100)+'%';if(!delta){document.querySelectorAll('[data-answer]').forEach(b=>b.disabled=true);if(role==='host'&&online&&!closing)revealRound().catch(e=>toast(errorMessage(e)))}}
setInterval(tick,200);
async function revealRound(){
 if(role!=='host'||closing||!['question','locked'].includes(state?.phase))return;
 closing=true;const old={...state},r=room;
 try{
  if(old.phase==='question')await r.child('state/phase').set('locked');
  const latest=(await r.child('answers/'+old.index).once('value')).val()||{};
  const currentPlayers=(await r.child('players').once('value')).val()||{};
  const scores=GAME.finishRound(currentPlayers,old.scores,latest,QUESTIONS[old.index].correct,old.startedAt,old.deadline);
  await r.child('state').set({...old,phase:'reveal',scores,counts:GAME.tally(latest)});
 }finally{closing=false}
}
function rankHTML(limit=10){return GAME.ranking(players,state.scores).slice(0,limit).map((p,i)=>'<div class="rank"><span>'+String(i+1).padStart(2,'0')+'</span><span>'+h(p.name)+(p.id===uid?' (tú)':'')+'</span><b>'+p.score.toLocaleString('es-CO')+'</b></div>').join('')||'<p class="muted">Sin participantes.</p>'}
function reveal(){
 const q=QUESTIONS[state.index],counts=state.counts||[0,0,0],total=Object.values(counts).reduce((a,b)=>a+b,0),mine=ownAnswers[state.index];
 page('<div class="row spread"><div class="eyebrow">Pregunta '+(state.index+1)+' / 20 · Explicación</div><div class="chip">'+(role==='host'?total+' respuestas':(state.scores?.[uid]||0)+' puntos acumulados')+'</div></div><div class="result"><section class="panel stack"><div class="eyebrow">Respuesta correcta</div><div class="answer a'+q.correct+'"><span>'+symbols[q.correct]+'</span>'+labels[q.correct]+'</div><h3>'+h(q.prompt)+'</h3>'+(role==='player'?'<p class="muted">'+(mine?mine.choice===q.correct?'✓ ¡Acertaste!':'Tu respuesta: '+labels[mine.choice]:'No respondiste a tiempo.')+'</p>':'')+'<p>'+h(q.why)+'</p>'+scripture(q)+'<p><strong>En la vida diaria:</strong> '+h(q.example)+'</p></section><aside class="panel stack"><h3>Respuestas</h3>'+labels.map((l,i)=>'<div class="stack" style="gap:6px"><div class="row spread"><span>'+l+'</span><b>'+(counts[i]||0)+'</b></div><div class="bar"><div class="a'+i+'" style="width:'+(total?(counts[i]||0)/total*100:0)+'%"></div></div></div>').join('')+'<h3>Clasificación</h3>'+rankHTML()+(role==='host'?'<button id="next" class="btn">'+(state.index===19?'Ver podio final':'Siguiente pregunta')+'</button>':'<p class="muted">Espera al anfitrión para continuar.</p>')+'</aside></div>');
 on('next',()=>action(async()=>{if(state.index===19)await room.child('state/phase').set('finished');else await startRound(state.index+1)}));
}
function finished(){const top=GAME.ranking(players,state.scores),order=[1,0,2];page('<div class="panel stack center"><div class="eyebrow">Desafío completado</div><h2>¡Celebremos lo aprendido!</h2><div class="podium">'+order.filter(i=>top[i]).map(i=>'<div class="place '+['first','second','third'][i]+'"><strong>'+(i+1)+'°</strong><b>'+h(top[i].name)+'</b><span>'+top[i].score.toLocaleString('es-CO')+' pts</span></div>').join('')+'</div><p>La verdadera transformación comienza cuando vivimos conforme a la Palabra de Dios.</p></div><div class="panel stack"><h3>Clasificación final</h3>'+rankHTML(1000)+'<button id="exit" class="btn">'+(role==='host'?'Cerrar sala y volver':'Volver al inicio')+'</button></div>');on('exit',exitRoom)}
init();
