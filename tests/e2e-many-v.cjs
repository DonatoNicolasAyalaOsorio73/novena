// Carga: N jugadores (por defecto 24) entran a la vez y juegan R rondas contestando todos.
const {chromium}=require('playwright-core');const URL=process.env.URL||'http://localhost:8099/';const N=Number(process.env.N||24),R=Number(process.env.R||8);
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const errs=[];const mk=async v=>{const c=await b.newContext({viewport:v});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});return p};
 const host=await mk({width:1280,height:800});await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});await host.click('#create');await host.waitForSelector('.pin');const pin=(await host.textContent('.pin')).trim();
 const ps=[];for(let i=0;i<N;i++)ps.push(await mk({width:Number(process.env.W||360),height:Number(process.env.H||700)}));
 const t0=Date.now();
 await Promise.all(ps.map(async(p,i)=>{await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:60000});await p.fill('input[name=name]','J'+i);await p.click('#join button');await p.waitForSelector('text=Estás dentro',{timeout:60000});}));
 await host.waitForFunction(n=>document.querySelectorAll('.mate').length===n,N,{timeout:30000});console.log(N,'jugadores conectados en',Math.round((Date.now()-t0)/1000),'s');
 await host.screenshot({path:'/tmp/peerwork/shots/many-lobby.png',fullPage:true});await host.check('input[name=rounds][value="16"]');await host.click('#start');
 const types=[];
 for(let i=0;i<R;i++){
  await host.waitForSelector('#app[data-phase="play"]',{timeout:30000});const ty=await host.getAttribute('#app','data-type');types.push(ty);
  await host.waitForSelector('#gostart',{timeout:15000});await host.click('#gostart');
  await host.waitForTimeout(4200);
  if(ty==='perform'){await host.waitForSelector('#tovote');await host.click('#tovote');await host.waitForTimeout(800);}
  if(process.env.SHOT){await ps[0].screenshot({path:'/tmp/peerwork/shots/pl'+(process.env.W||360)+'-'+ty+'.png'});}
  {const ov=await ps[0].evaluate(()=>{const w=innerWidth,bad=[];document.querySelectorAll('#app *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>w+1||r.left<-1))bad.push(e.className+'|'+(e.textContent||'').slice(0,20))});return {sw:document.documentElement.scrollWidth-w,bad:bad.slice(0,4)}});if(ov.sw>0||ov.bad.length)console.log('  DESBORDE',ty,JSON.stringify(ov));}
  // todos contestan lo que haya
  await Promise.all(ps.map(async(p,k)=>{try{
    if(ty==='tap'||ty==='duel'){await p.evaluate(()=>{const x=document.querySelector('#tapbtn');if(x)for(let i=0;i<8;i++)x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))});}
    else if(ty==='react'){await p.waitForSelector('#light.go',{timeout:12000});await p.click('#light');}
    else if(ty==='memo'){const idx=await host.evaluate(()=>state.seq.map(e=>state.set.indexOf(e)));await p.waitForSelector('[data-m]',{timeout:15000});for(const x of idx)await p.click('[data-m="'+x+'"]');}
    else{if(ty==='scan')await p.evaluate(()=>{const d=document.querySelector('#scanlist');if(d)d.open=true});const el=await p.waitForSelector('button.opt,.colbtn,.starbtn',{timeout:15000,state:'visible'});await el.click();}
  }catch(e){}}));
  await host.screenshot({path:'/tmp/peerwork/shots/many-play-'+ty+'.png'});await host.waitForSelector('#app[data-phase="reveal"]',{timeout:60000});await host.waitForTimeout(500);await host.screenshot({path:'/tmp/peerwork/shots/many-rev-'+ty+'.png'});
  const got=await host.evaluate(k=>{const a=answersAll[state.round]||{};return Object.keys(a).length+'/'+Object.keys(players).length},0);console.log('ronda',i+1,ty,'respuestas',got);
  await host.click('#next');await host.waitForFunction(()=>['play','podium','finished'].includes(document.querySelector('#app').dataset.phase),null,{timeout:20000});
  if(await host.getAttribute('#app','data-phase')==='podium'){await host.waitForTimeout(3000);await host.click('#next');}
 }
 console.log('tipos',types.join(','));console.log('errores de página:',errs.length,errs.slice(0,3));await b.close();console.log('MANY OK');
})().catch(e=>{console.log('MANY FAIL',e.message);process.exit(1)});
