const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}: {})});
 const pages=[];
 async function newPage(mobile=false){const c=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:850},isMobile:mobile,hasTouch:mobile});const p=await c.newPage();p.on('pageerror',e=>console.error('PAGE ERROR',e));p.on('console',m=>{if(m.type()==='error')console.error('CONSOLE',m.text())});pages.push(p);return p}
 try{
  const host=await newPage(),p1=await newPage(true),p2=await newPage(true),base='http://localhost:8080/';
  await host.goto(base);await host.getByRole('button',{name:'Crear sala como anfitrión'}).click({timeout:20000});
  await host.locator('.pin').waitFor();const pin=await host.locator('.pin').textContent();console.log('Sala',pin);
  assert.match(pin,/^[0-9]{6}$/);assert.ok(await host.locator('#qr canvas').count());await host.screenshot({path:'/tmp/bib-lobby.png'});
  for(const [p,name] of [[p1,'Ana'],[p2,'Luis']]){await p.goto(base+'?pin='+pin);await p.waitForFunction(()=>!document.querySelector('#join button')?.disabled);await p.locator('input[name=name]').fill(name);await p.getByRole('button',{name:'Entrar a jugar'}).click();await p.getByText('¡Estás dentro, '+name+'!').waitFor()}
  await host.getByText('2 participantes',{exact:true}).waitFor();
  await host.locator('#duration').selectOption('120');
  await host.getByRole('button',{name:'Iniciar desafío'}).click();
  for(let i=0;i<20;i++){
   await p1.getByText('Pregunta '+(i+1)+' de 20',{exact:false}).waitFor();await p2.getByText('Pregunta '+(i+1)+' de 20',{exact:false}).waitFor();
   const correct=require('../questions.js')[i].correct;
   await p1.locator('[data-answer="'+correct+'"]').click();
   await p2.locator('[data-answer="'+((correct+1)%3)+'"]').click();
   await host.getByText('2 de 2 respuestas').waitFor();
   if(i===0){
    // Attempt to overwrite own vote, modify host state, or read all rooms.
    const result=await p1.evaluate(async(pin)=>{
     const db=firebase.database(),uid=firebase.auth().currentUser.uid, r=db.ref('rooms/'+pin);
     async function denied(fn){try{await fn();return false}catch{return true}}
     return Promise.all([denied(()=>r.child('answers/0/'+uid).set({choice:0,at:firebase.database.ServerValue.TIMESTAMP})),denied(()=>r.child('state/phase').set('finished')),denied(()=>db.ref('rooms').once('value')),denied(()=>r.child('answers').once('value'))])
    },pin);assert.deepEqual(result,[true,true,true,true]);
    await p1.screenshot({path:'/tmp/bib-player.png'});
   }
   await host.getByRole('button',{name:'Revelar respuesta'}).click();
   await p1.getByText('✓ ¡Acertaste!').waitFor();
   await p2.getByText('Tu respuesta:',{exact:false}).waitFor();
   assert.ok(await host.locator('.verse').count());
   if(i===0){await host.screenshot({path:'/tmp/bib-result.png',fullPage:true});await p1.reload();await p1.getByText('✓ ¡Acertaste!').waitFor()}
   await host.getByRole('button',{name:i===19?'Ver podio final':'Siguiente pregunta'}).click();
   console.log('Ronda',i+1,'OK');
  }
  await host.getByText('¡Celebremos lo aprendido!').waitFor();await p1.getByText('¡Celebremos lo aprendido!').waitFor();assert.match(await host.locator('.first').innerText(),/Ana/);assert.match(await host.locator('.second').innerText(),/Luis/);await host.screenshot({path:'/tmp/bib-podium.png'});
  host.on('dialog',d=>d.accept());await host.getByRole('button',{name:'Cerrar sala y volver'}).click();await p1.getByRole('button',{name:'Entrar a jugar'}).waitFor();console.log('E2E: 20 rondas en 3 contextos, reglas, recarga y cierre OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
