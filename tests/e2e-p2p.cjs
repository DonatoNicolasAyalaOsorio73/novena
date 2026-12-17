const {chromium}=require('playwright-core');
const URL=process.env.URL||'http://localhost:8099/';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const mk=async n=>{const c=await b.newContext();const p=await c.newPage();p.on('pageerror',e=>console.log(n,'PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log(n,'CONSOLE',m.text())});
  await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});return p};
 const host=await mk('host'),p1=await mk('p1'),p2=await mk('p2');
 await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});
 await host.click('#create');await host.waitForSelector('.pin',{timeout:20000});
 const pin=(await host.textContent('.pin')).trim();console.log('PIN',pin);
 for(const [p,n] of [[p1,'Ana'],[p2,'Beto']]){await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:20000});await p.fill('input[name=name]',n);await p.click('#join button');await p.waitForSelector('text=Estás dentro',{timeout:20000});}
 // bad pin
 const p3=await mk('p3');await p3.goto(URL);await p3.waitForSelector('#join button:not([disabled])');await p3.fill('input[name=pin]','123456');await p3.fill('input[name=name]','X');await p3.click('#join button');await p3.waitForSelector('#toast:visible',{timeout:15000});console.log('bad pin toast:',await p3.textContent('#toast'));
 await host.waitForFunction(()=>document.body.innerText.includes('2 participantes'),null,{timeout:10000});
 await host.click('#start');
 for(let i=0;i<20;i++){
  await p1.waitForSelector('[data-answer]:not([disabled])',{timeout:15000});await p2.waitForSelector('[data-answer]:not([disabled])',{timeout:15000});
  await p1.click('[data-answer="0"]');await p2.click('[data-answer="'+(i%3)+'"]');
  await host.waitForFunction(()=>/2 de 2 respuestas/.test(document.body.innerText),null,{timeout:10000});
  await host.click('#close');await host.waitForSelector('#next',{timeout:15000});
  await p1.waitForSelector('text=Explicación',{timeout:10000});
  if(i===9){ // refresh recovery
   await p1.reload();await p1.waitForSelector('text=Explicación',{timeout:20000});console.log('p1 recovered after reload');
   await host.reload();await host.waitForSelector('#next',{timeout:20000});console.log('host recovered after reload');}
  await host.click('#next');
 }
 await host.waitForSelector('text=Desafío completado',{timeout:15000});await p1.waitForSelector('text=Desafío completado',{timeout:15000});
 console.log('PODIUM host:',(await host.textContent('.podium')).replace(/\s+/g,' '));
 await host.screenshot({path:'/tmp/peerwork/host-end.png'});
 await host.click('#exit');host.once('dialog',d=>d.accept());
 await b.close();console.log('E2E OK');
})().catch(e=>{console.log('E2E FAIL',e.message);process.exit(1)});
