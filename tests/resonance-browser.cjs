const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.argv[2]);
  await page.click('#title-audio');
  await page.waitForFunction(()=>document.querySelector('#sb-track').dataset.cue==='start');
  for(let h=0;h<6;h++){
    await page.evaluate(h=>beginStory(h),h);
    assert(await page.locator('.story-page[open]').isVisible());
    const text=await page.locator('.story-page[open] p').innerText();
    assert(text.includes('Trials'));
    await page.locator('.story-page[open] button').click();
    await page.evaluate(()=>{resume();readChapter()});
    assert.equal(await page.locator('.story-page[open] p').innerText(),text);
    await page.locator('.story-page[open] button').click();
  }
  const results=await page.evaluate(async()=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=92;
    const g=canvas.getContext('2d',{willReadFrequently:true});
    const frames=new Set(),waves=new Set();
    for(const [key,score] of resonance.scores){
      g.setTransform(70,0,0,70,46,46);g.clearRect(-1,-1,2,2);
      resonance.draw(g,score,1,45,-1,0);
      frames.add(canvas.toDataURL());
      const audio=new OfflineAudioContext(1,12000,32000);
      const done=audio.startRendering.bind(audio);
      const model=new Proxy(audio,{get:(obj,k)=>k==='state'?'running':typeof obj[k]==='function'?obj[k].bind(obj):obj[k]});
      resonance.sound(model,score,.8,0,false,1);
      const data=(await done()).getChannelData(0);
      if(!data.some(v=>Math.abs(v)>.005)||data.some(v=>!Number.isFinite(v)||Math.abs(v)>1))throw Error('Bad level '+key);
      waves.add(data.reduce((a,b,i)=>a+b*b*i,0));
    }
    return [frames.size,waves.size];
  });
  console.log('Distinct canvas frames and rendered waveforms',results);
  assert.deepEqual(results,[204,204]);
  const events=await page.evaluate(()=>{
    const out=[];
    document.addEventListener('card-impact',e=>out.push([e.detail.n,e.detail.blocked]));
    start(1);beginBattle('fight');
    let now=0,next;
    performance.now=()=>now;
    requestAnimationFrame=cb=>{next=cb;return 1};
    const tick=n=>{now+=n;next(now)};
    s.hand=['storm'];s.energy=5;s.enemy.block=100;render();
    play(0);tick(10);if(out.length)throw Error('Premature audio');
    tick(300);tick(150);tick(150);tick(600);
    return out;
  });
  assert.deepEqual(events,[[1,true],[2,true],[3,true]]);
  assert.deepEqual(errors,[]);
  console.log('Saved stories, sound levels, blocked hits and multi-hit timing passed.');
 }finally{await browser.close()}
})();
