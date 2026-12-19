// Prueba end-to-end local: 1 anfitrión + 3 jugadores, 12 rondas. Requiere: servidor estático en :8099, PeerServer en :9100, playwright-core.
const {chromium}=require('playwright-core');global.window={};eval(require('fs').readFileSync(__dirname+'/../nav-content.js','utf8'));const FR=window.NAV.FRASES;
const URL=process.env.URL||'http://localhost:8099/';const SHOT=process.env.SHOT||'/tmp/peerwork/shots';
(async()=>{
 require('fs').mkdirSync(SHOT,{recursive:true});
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const mk=async(n,vp)=>{const c=await b.newContext({viewport:vp});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))console.log(n,'CONSOLE',m.text())});
  await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false};document.addEventListener('DOMContentLoaded',()=>{window.__fakeCam=true;
  if(!navigator.mediaDevices)Object.defineProperty(navigator,'mediaDevices',{value:{},configurable:true});
  navigator.mediaDevices.getUserMedia=async()=>{const cv=document.createElement('canvas');cv.width=480;cv.height=360;const cx=cv.getContext('2d');const div=document.createElement('div');new QRCode(div,{text:window.__camTok||'x',width:240,height:240});await new Promise(r=>setTimeout(r,150));const src=div.querySelector('canvas')||div.querySelector('img');const draw=()=>{cx.fillStyle='#fff';cx.fillRect(0,0,480,360);try{cx.drawImage(src,120,60,240,240)}catch(e){}};draw();setInterval(draw,100);return cv.captureStream(10)};});});return p};
 const host=await mk('host',{width:1280,height:800});
 const ps=[];for(const n of ['Ana','Beto','Caro','Dani'])ps.push([n,await mk(n,{width:390,height:780})]);
 await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});await host.screenshot({path:SHOT+'/home.png'});
 await host.click('#create');await host.waitForSelector('.pin',{timeout:20000});const pin=(await host.textContent('.pin')).trim();console.log('PIN',pin);
 for(const [n,p] of ps){await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:20000});await p.fill('input[name=name]',n);await p.click('#join button');await p.waitForSelector('text=Estás dentro',{timeout:20000});}
 await host.waitForFunction(()=>document.querySelectorAll('.mate').length===4,null,{timeout:10000});
 await host.screenshot({path:SHOT+'/lobby-host.png'});await ps[0][1].screenshot({path:SHOT+'/lobby-player.png'});
 await host.check('input[name=rounds][value="36"]');await host.click('#start');
 const types=[];
 for(let i=0;i<36;i++){
  await host.waitForSelector('#app[data-phase="play"]',{timeout:20000});const ty=await host.getAttribute('#app','data-type');types.push(ty);
  await host.waitForSelector('#gostart',{timeout:10000});for(const [n,p] of ps)await p.waitForSelector('text=Esperando…',{timeout:10000});await host.screenshot({path:SHOT+'/intro-'+ty+'.png'});await host.click('#gostart');
  const SEL='.secret, .colbtn, #txt, #tapbtn, #light, .starbtn, button.opt, .watch';
  for(const [n,p] of ps)await p.waitForSelector(SEL,{timeout:15000});
  await host.waitForTimeout(600);
  await host.screenshot({path:SHOT+'/play-host-'+ty+'.png'});await ps[0][1].screenshot({path:SHOT+'/play-player-'+ty+'.png'});
  if(ty==='tap'||ty==='duel'){let k=0;for(const [n,p] of ps){k++;await p.evaluate(c=>{const b=document.querySelector('#tapbtn');for(let i=0;i<c;i++)b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))},5+k*4);}}
  else if(ty==='react'){
    await ps[0][1].click('#light');
    for(const [n,p] of ps.slice(1)){await p.waitForSelector('#light.go',{timeout:12000});await p.click('#light');}
  } else if(ty==='find'){
    const info=[];
    for(const [n,p] of ps){await p.waitForFunction(()=>/^\d+$/.test((document.querySelector('.bignum')||{}).textContent||''),null,{timeout:10000});
      info.push({p,animal:(await p.textContent('.secret.find b')).trim(),num:Number(await p.textContent('.bignum'))});}
    const g={};info.forEach(x=>(g[x.animal]=g[x.animal]||[]).push(x));
    console.log('find teams',Object.entries(g).map(([a,m])=>a+':'+m.map(x=>x.num).join(',')).join(' | '));
    await ps[0][1].screenshot({path:SHOT+'/secret-find.png'});
    for(const m of Object.values(g)){const seq=m.map(x=>x.num).sort((a,b)=>a-b).join(' ');await m[0].p.fill('#txt',seq);await m[0].p.click('#ans button');}
  } else if(['scan','mate','team','next','sync'].includes(ty)){
    const d=await host.evaluate(()=>({it:curItem,pl:Object.fromEntries(Object.entries(players).map(([i,p])=>[p.name,i]))}));
    for(const [n,p] of ps){const id=d.pl[n];
      if(ty==='sync'){await p.waitForSelector('.bigtap',{timeout:10000});await p.click('.bigtap');continue;}
      if(ty==='scan'){const gi=d.it.groups.findIndex(g=>g.ids.includes(id));const g=d.it.groups[gi];const pid=g.ids.find(x=>x!==id);
        await p.waitForSelector('#scanbtn',{timeout:10000});await p.waitForSelector('#qrbox img',{timeout:5000,state:'attached'});
        await p.evaluate(t=>{window.__camTok=t},'NAV|'+pid+'|'+gi);await p.click('#scanbtn');continue;}
      let target;
      if(ty==='next'){if(id===d.it.top)continue;target=Object.keys(d.it.vals).filter(o=>d.it.vals[o]>d.it.vals[id]).sort((a,b)=>d.it.vals[a]-d.it.vals[b])[0];}
      else{const gi=d.it.groups.findIndex(g=>g.ids.includes(id));const g=d.it.groups[gi];const k=g.ids.indexOf(id);target=g.ids.find((x,j)=>x!==id&&(ty==='team'||j%2!==k%2));}
      await p.waitForSelector('[data-v="'+target+'"]',{timeout:10000});await p.click('[data-v="'+target+'"]');}
    if(ty==='scan'){await ps[0][1].waitForTimeout(1500);await ps[0][1].screenshot({path:SHOT+'/scan-player.png'});}
  } else if(ty==='chain'){
    const d=await host.evaluate(()=>({ring:curItem.ring,pl:Object.fromEntries(Object.entries(players).map(([i,p])=>[p.name,i]))}));
    for(const [n,p] of ps){await p.waitForSelector('.chaintxt',{timeout:10000});const k=d.ring.findIndex(x=>x.id===d.pl[n]);await p.waitForSelector('[data-c]',{timeout:10000});await p.click('[data-c="'+d.ring[k].ci+'"]');}
    await ps[0][1].screenshot({path:SHOT+'/secret-chain.png'});
  } else if(ty==='high'){
    for(const [n,p] of ps){await p.waitForSelector('button.opt',{timeout:10000});await p.click('button.opt');}
  } else if(ty==='odd'){
    for(const [n,p] of ps){await p.click('button.opt');}
  } else if(ty==='frase'){
    const words=[];for(const [n,p] of ps)words.push(...await p.$$eval('.wordchips span',e=>e.map(x=>x.textContent)));
    const ph=FR.find(f=>f.split(' ').sort().join('|')===words.slice().sort().join('|'));console.log('frase:',ph);
    await ps[0][1].fill('#txt',ph||'x');await ps[0][1].click('#ans button');
  } else if(ty==='memo'){
    const idx=await host.evaluate(()=>state.seq.map(e=>state.set.indexOf(e)));
    for(const [n,p] of ps){await p.waitForSelector('[data-m]',{timeout:15000});for(const i of idx)await p.click('[data-m="'+i+'"]');}
  } else if(ty==='pair'){
    const info=[];for(const [n,p] of ps){await p.waitForFunction(()=>/^\d+$/.test((document.querySelector('.bignum')||{}).textContent||''),null,{timeout:10000});info.push({n,p,num:await p.textContent('.bignum')});}
    console.log('pair numbers',info.map(x=>x.n+':'+x.num).join(' '));await ps[0][1].screenshot({path:SHOT+'/secret-pair.png'});
    for(const x of info){const pt=info.find(y=>y!==x&&y.num===x.num);await x.p.click('button.opt:has-text("'+pt.n+'")');}
  } else if(ty==='perform'){
    await host.waitForSelector('#tovote');await ps[0][1].screenshot({path:SHOT+'/perform-player.png'});await host.click('#tovote');
    for(const [n,p] of ps){await p.waitForSelector('button.opt',{timeout:10000});await p.click('button.opt');}
  } else if(ty==='show'){
    for(const [n,p] of ps){const b=await p.$$('.starbtn');if(b.length)await b[3].click();}
  } else if(ty==='vote'){
    for(const [n,p] of ps){const b=await p.$$('button.opt');await b[0].click();}
  } else if(['quick','complete','vf','color','count','clue','code'].includes(ty)){
    const ans=await host.evaluate(()=>curItem.a);let k=0;
    for(const [n,p] of ps){await p.waitForSelector('[data-c]',{timeout:10000});const idx=(k++%2===0)?ans:(ans===0?1:0);await p.click('[data-c="'+idx+'"]');}
  } else if(ty==='type'||ty==='match'||ty==='estima'||ty==='speed'){
    let k=0;for(const [n,p] of ps){const val=ty==='estima'?String(50+(k++)*40):ty==='speed'?(await p.textContent('.qcard h2')).trim():ty==='match'||k++%2?'navidad':'respuesta';await p.fill('#txt',val);await p.click('#ans button');}
  }
  await host.waitForSelector('#app[data-phase="reveal"]',{timeout:20000});
  await ps[0][1].waitForSelector('.res',{timeout:10000});
  {await host.screenshot({path:SHOT+'/reveal-host-'+ty+'.png'});await ps[0][1].screenshot({path:SHOT+'/reveal-player-'+ty+'.png'});}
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
