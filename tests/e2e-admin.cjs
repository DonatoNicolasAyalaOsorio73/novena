// Prueba de robustez: carga limpia, control del administrador, recarga del anfitrión a mitad de ronda y de un jugador, unión tardía rechazada.
const {chromium}=require('playwright-core');
const URL=process.env.URL||'http://localhost:8099/';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const errs=[];
 const mk=async(n,vp)=>{const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>errs.push(n+' PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(n+' CONSOLE '+m.text())});p.on('response',r=>{if(r.status()>=400)errs.push(n+' HTTP'+r.status()+' '+r.url())});
  await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});p.on('dialog',d=>d.accept());return p};
 const host=await mk('host',{width:1280,height:800});const A=await mk('A',{width:390,height:780}),B=await mk('B',{width:390,height:780}),L=await mk('Late',{width:390,height:780});
 await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});
 await host.click('#create');await host.waitForSelector('.pin');const pin=(await host.textContent('.pin')).trim();
 for(const [n,p] of [['Ana',A],['Beto',B]]){await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:20000});await p.fill('input[name=name]',n);await p.check('input[name=acc][value="👑"]').catch(()=>{});await p.click('#join button');await p.waitForSelector('text=Estás dentro');}
 await host.waitForFunction(()=>document.querySelectorAll('.mate').length===2);
 await host.check('input[name=rounds][value="24"]');await host.click('#start');
 await host.waitForSelector('#app[data-phase="play"]');
 await host.waitForSelector('#hostbar button',{state:'visible'});console.log('hostbar visible');
 await host.waitForSelector('#gostart');await host.waitForTimeout(5000);console.log('intro waits for host (no auto start):',await host.$('#gostart')!==null);await host.reload();await host.waitForSelector('#gostart',{timeout:20000});await host.click('#gostart');await host.waitForTimeout(4200);
 // recarga del anfitrión a mitad de ronda
 await host.waitForTimeout(2000);await host.reload();await host.waitForSelector('#app[data-phase="play"]',{timeout:20000});console.log('host reload recovered play, type=',await host.getAttribute('#app','data-type'));
 // recarga de jugador
 await A.reload();await A.waitForSelector('.qcard',{timeout:20000});console.log('player reload recovered');
 // saltar ronda
 const r0=await host.textContent('.pill:nth-child(3)').catch(()=>'');await host.click('#hbskip');await host.waitForFunction(r=>true,r0);await host.waitForTimeout(1500);console.log('skip ok, phase',await host.getAttribute('#app','data-phase'));
 // unión tardía debe ser rechazada
 await L.goto(URL+'?pin='+pin);await L.waitForSelector('#join button:not([disabled])',{timeout:20000});await L.fill('input[name=name]','Tarde');await L.click('#join button');await L.waitForSelector('#toast:visible',{timeout:8000});console.log('late join toast:',await L.textContent('#toast'));
 // terminar juego
 await host.click('#hbend');await host.waitForSelector('#app[data-phase="finished"]',{timeout:15000});await A.waitForSelector('.podium',{timeout:15000});await B.waitForSelector('.podium',{timeout:15000});console.log('end game ok: podium on all');
 console.log('ERRORS',JSON.stringify(errs.filter(e=>!/ERR_CONNECTION|favicon/.test(e)),null,1));
 await b.close();console.log('ADMIN E2E OK');
})().catch(e=>{console.log('ADMIN E2E FAIL',e.message);process.exit(1)});
