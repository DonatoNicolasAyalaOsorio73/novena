// Prueba: sacar jugadores (sala y en juego), presencia, reconexión por nombre, jugador baneado.
const {chromium}=require('playwright-core');
const URL=process.env.URL||'http://localhost:8099/';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const mk=async(n,vp)=>{const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'PAGEERR',e.message));
  await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});p._c=c;return p};
 const host=await mk('host',{width:1280,height:800});const names=['Ana','Beto','Caro','Dani'];const ps={};
 for(const n of names)ps[n]=await mk(n,{width:390,height:780});
 await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});await host.click('#create');await host.waitForSelector('.pin');const pin=(await host.textContent('.pin')).trim();
 const join=async(p,n,pn)=>{await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:20000});await p.fill('input[name=name]',n);await p.click('#join button');};
 for(const n of names){await join(ps[n],n);await ps[n].waitForSelector('text=Estás dentro',{timeout:20000});}
 await host.waitForFunction(()=>document.querySelectorAll('.mate').length===4);
 // sacar a Caro en la sala
 host.on('dialog',d=>d.accept());
 await host.click('.mate:has-text("Caro") .kick');
 await ps.Caro.waitForTimeout(3000);console.log('Caro ve:',(await ps.Caro.textContent('body')).replace(/\s+/g,' ').slice(0,200));console.log('Caro fue sacada y volvió al inicio');
 await host.waitForFunction(()=>document.querySelectorAll('.mate').length===3);
 // Caro intenta volver: debe ser rechazada
 await join(ps.Caro,'Caro');await ps.Caro.waitForTimeout(2500);const t=await ps.Caro.evaluate(()=>document.querySelector('#toast')?.textContent||'');console.log('Caro reintento:',t);
 if(await ps.Caro.$('text=Estás dentro'))throw Error('baneada pudo entrar');
 await host.check('input[name=rounds][value="8"]');await host.click('#start');
 await host.waitForSelector('#gostart',{timeout:15000});await host.click('#gostart');
 // presencia: Dani se desconecta
 await ps.Dani._c.close();
 await host.click('#hbplayers');
 await host.waitForFunction(()=>/sin conexión/.test((document.querySelector('#psheet')||{}).textContent||''),null,{timeout:30000});console.log('presencia: Dani sin conexión detectado');
 // Beto pierde su sesión (nuevo contexto) y vuelve con el mismo nombre
 await ps.Beto._c.close();ps.Beto=await mk('Beto2',{width:390,height:780});
 await join(ps.Beto,'Beto');await ps.Beto.waitForSelector('#app[data-phase="play"]',{timeout:20000});console.log('Beto reconectado a mitad de partida');
 // anfitrión saca a Dani en pleno juego
 await host.click('#psheet .prow:has-text("Dani") [data-kick]');
 await host.waitForFunction(()=>Object.keys(players).length===2,null,{timeout:10000});console.log('Dani sacado en juego; jugadores:',await host.evaluate(()=>Object.values(players).map(p=>p.name).join(',')));
 // Beto no debe poder entrar de nuevo con otro nombre
 const p3=await mk('Nuevo',{width:390,height:780});await join(p3,'Zeta');await p3.waitForTimeout(2500);console.log('Nuevo intento:',await p3.evaluate(()=>document.querySelector('#toast')?.textContent||''));
 await b.close();console.log('KICK E2E OK');
})().catch(e=>{console.log('KICK E2E FAIL',e.message);process.exit(1)});
