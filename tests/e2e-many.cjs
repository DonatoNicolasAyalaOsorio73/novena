// Prueba de carga ligera: 12 jugadores entrando a la vez.
const {chromium}=require('playwright-core');const URL=process.env.URL||'http://localhost:8099/';const N=Number(process.env.N||12);
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const mk=async v=>{const c=await b.newContext({viewport:v});const p=await c.newPage();await p.addInitScript(()=>{window.PEER_OPTS={host:'127.0.0.1',port:9100,path:'/',secure:false}});return p};
 const host=await mk({width:1280,height:800});await host.goto(URL);await host.waitForSelector('#create:not([disabled])',{timeout:20000});await host.click('#create');await host.waitForSelector('.pin');const pin=(await host.textContent('.pin')).trim();
 const ps=await Promise.all(Array.from({length:N},()=>mk({width:390,height:780})));
 await Promise.all(ps.map(async(p,i)=>{await p.goto(URL+'?pin='+pin);await p.waitForSelector('#join button:not([disabled])',{timeout:30000});await p.fill('input[name=name]','J'+i);await p.click('#join button');await p.waitForSelector('text=Estás dentro',{timeout:40000});}));
 await host.waitForFunction(n=>document.querySelectorAll('.mate').length===n,N,{timeout:20000});console.log(N,'jugadores conectados');
 await host.click('#start');await host.waitForSelector('#gostart');await host.click('#gostart');await host.waitForTimeout(2500);
 console.log('en juego:',await host.getAttribute('#app','data-type'));await b.close();console.log('MANY OK');
})().catch(e=>{console.log('MANY FAIL',e.message);process.exit(1)});
