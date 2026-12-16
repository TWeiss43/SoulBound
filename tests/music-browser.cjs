// Run with Playwright and the game served over HTTP.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='warning')console.log(m.text())});
  await page.addInitScript(()=>{
   window.played=[];
   const start=AudioBufferSourceNode.prototype.start;
   AudioBufferSourceNode.prototype.start=function(...args){
    if(this.loop){
     const data=this.buffer.getChannelData(0);
     let sum=0;
     for(let i=0;i<data.length;i+=10)sum+=data[i]**2;
     played.push({duration:this.buffer.duration,rms:Math.sqrt(sum*10/data.length)});
    }
    return start.apply(this,args);
   };
  });
  await page.goto(process.argv[2]||'http://127.0.0.1:8893/');
  const wait=id=>page.waitForFunction(id=>document.querySelector('#sb-track').dataset.cue===id,id,{timeout:12000});
  await page.click('#title-audio');
  await wait('start');
  await page.evaluate(()=>start(0));
  await wait('map');
  for(const [i,key] of ['mirror','caravan','fountain','shrine'].entries()){
   await page.evaluate(i=>{s.screen='event';s.eventId=i;render()},i);
   await wait(key);
  }
  for(const key of ['shop','rest','convergence','reward','evolve','victory','dead']){
   await page.evaluate(key=>{s.screen=key;s.secretPair=[0,1];s.reward=['jab'];render()},key);
   await wait(key);
  }
  for(const [i,key] of ['grove','radiant','dragon'].entries()){
   await page.evaluate(i=>{start(0);s.act=i+1;beginBattle('fight')},i);
   await wait('fight'+(i+1));
   await page.evaluate(()=>{s.bossRoll=0;beginBattle('boss')});
   await wait(key);
   await page.evaluate(()=>{s.enemy.phase=2;render()});
   await wait(key+'2');
  }
  for(const [i,key] of ['hart','moth','scarab','pyre','depths','regent'].entries()){
    await page.evaluate(i=>{
      s.act=1+Math.floor(i/2);
      s.bossRoll=(1+i%2)*3**(s.act-1);
      beginBattle('boss');
    },i);
    await wait(key);
    await page.evaluate(()=>{s.enemy.phase=2;render()});
    await wait(key+'2');
  }
  await page.evaluate(()=>beginBattle('elite'));
  await wait('elite');
  for(const [i,cue] of ['rook','current'].entries()){
   await page.evaluate(i=>beginBattle('elite',null,i),i);
   await wait(cue);
  }
  await page.evaluate(()=>beginBattle('elite',[4,9]));
  await wait('duo');
  await page.evaluate(()=>{render();render()});
  await page.waitForTimeout(200);
  const tracks=await page.evaluate(()=>played);
  assert.equal(tracks.length,38);
  assert(tracks.every(t=>t.duration>19&&t.rms>.05&&t.rms<.25));
  await page.evaluate(()=>document.querySelector('#sb-audio').click());
  await page.waitForFunction(()=>document.querySelector('#sb-audio').textContent==='Enable audio');
  assert.deepEqual(errors,[]);
  console.log('Passed 38 looping cues, decoded levels, phase changes, rerenders and mute.');
 }finally{await browser.close()}
})()
