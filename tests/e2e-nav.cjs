// Prueba end-to-end local: 1 anfitrión + 3 jugadores, 8 rondas. Requiere: servidor estático en :8099, PeerServer en :9100, playwright-core.
const {chromium}=require('playwright-core');
const URL=process.env.URL||'http://localhost:8099/';const SHOT=process.env.SHOT||'/tmp/peerwork/shots';
(async()=>{
 require('fs').mkdirSync(SHOT,{recursive:true});
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const mk=async(n,vp)=>{const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))console.log(n,'CONSOLE',m.text())});
  await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});return p};
 const host=await mk('host',{width:1280,height:800});
 const ps=[];for(const n of ['Ana','Beto','Caro'])ps.push([n,await mk(n,{width:390,height:780})]);
 await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});await host.screenshot({path:SHOT+'/home.png'});
 await host.click('#create');await host.waitForSelector('.pin',{timeout:20000});const pin=(await host.textContent('.pin')).trim();console.log('PIN',pin);
 for(const [n,p] of ps){await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:20000});await p.fill('input[name=name]',n);await p.click('#join button');await p.waitForSelector('text=Estás dentro',{timeout:20000});}
 await host.waitForFunction(()=>document.querySelectorAll('.mate').length===3,null,{timeout:10000});
 await host.screenshot({path:SHOT+'/lobby-host.png'});await ps[0][1].screenshot({path:SHOT+'/lobby-player.png'});
 await host.check('input[name=rounds][value="8"]');await host.click('#start');
 const types=[];
 for(let i=0;i<8;i++){
  await host.waitForSelector('#app[data-phase="play"]',{timeout:20000});const ty=await host.getAttribute('#app','data-type');types.push(ty);
  const SEL='.secret, button.opt:not([disabled]), .starbtn, #tapbtn, #light';
  for(const [n,p] of ps)await p.waitForSelector(SEL,{timeout:15000});
  if(i<8){await host.screenshot({path:SHOT+'/play-host-'+ty+'.png'});await ps[0][1].screenshot({path:SHOT+'/play-player-'+ty+'.png'});}
  if(ty==='tap'){let k=0;for(const [n,p] of ps){k++;for(let t=0;t<5+k*4;t++)await p.click('#tapbtn',{delay:5});}}
  else if(ty==='react'){
    // el primero se adelanta (salida en falso), los otros esperan la luz verde
    await ps[0][1].click('#light');
    for(const [n,p] of ps.slice(1)){await p.waitForSelector('#light.go',{timeout:12000});await p.click('#light');}
  } else {
    for(const [n,p] of ps){ if(await p.$('.secret')){ if(i<8)await p.screenshot({path:SHOT+'/secret-'+ty+'.png'}); continue;}
      const btns=await p.$$('button.opt:not([disabled]), .starbtn');await btns[Math.floor(Math.random()*btns.length)].click();}
  }
  await host.waitForSelector('#app[data-phase="reveal"]',{timeout:20000});
  await ps[0][1].waitForSelector('.res',{timeout:10000});
  if(i<8){await host.screenshot({path:SHOT+'/reveal-host-'+ty+'.png'});await ps[0][1].screenshot({path:SHOT+'/reveal-player-'+ty+'.png'});}
  await host.click('#next');
  await host.waitForFunction(()=>['play','podium','finished'].includes(document.querySelector('#app').dataset.phase),null,{timeout:15000});
  if(await host.getAttribute('#app','data-phase')==='podium'){console.log('mid podium after round',i+1);await host.waitForTimeout(3500);await host.screenshot({path:SHOT+'/podium-mid.png'});await host.click('#next');}
 }
 console.log('types',types.join(','));
 await host.waitForSelector('#app[data-phase="finished"]',{timeout:15000});await host.waitForTimeout(5500);
 await host.screenshot({path:SHOT+'/final-host.png',fullPage:true});await ps[1][1].screenshot({path:SHOT+'/final-player.png',fullPage:true});
 console.log('PODIUM',(await host.textContent('.podium')).replace(/\s+/g,' '));
 console.log('AWARDS',(await host.$$eval('.award',e=>e.map(x=>x.textContent.replace(/\s+/g,' ')))).join(' | '));
 // reload recovery during a new game isn't repeated here; check player reload keeps seat
 await ps[0][1].reload();await ps[0][1].waitForSelector('.podium',{timeout:15000});console.log('player reload recovered final');
 await b.close();console.log('NAV E2E OK');
})().catch(e=>{console.log('NAV E2E FAIL',e.message);process.exit(1)});
