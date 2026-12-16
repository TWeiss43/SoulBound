// Run with Playwright and the game URL. Check sound output at the oscillator,
// including that replaying a menu render does not restart the same cue.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
    window.notes=[];
    const start=OscillatorNode.prototype.start;
    OscillatorNode.prototype.start=function(...args){notes.push(this.frequency.value);return start.apply(this,args)};
  });
  await page.goto(process.argv[2]);
  await page.click('#title-audio');
  await page.waitForFunction(()=>document.querySelector('#sb-track').dataset.cue==='start');
  const scenes=await page.evaluate(()=>{
    const cues=new Set(),bossCues=new Set();
    const sample=(boss=false)=>{
      notes.length=0;
      readChapter(boss);
      const dialog=document.querySelector('.story-page[open]');
      if(!dialog.querySelector('.story-dust')||dialog.scrollTop>0||notes.length!==8)throw Error('Missing story effect or clipped opening');
      (boss?bossCues:cues).add(notes.join(','));
      dialog.close();
    };
    for(let hero=0;hero<6;hero++){
      start(hero);
      for(let i=0;i<3;i++){s.passage=i;sample()}
    }
    for(let act=1;act<=3;act++)for(let j=0;j<3;j++){
      s.act=act;s.bossRoll=j*3**(act-1);
      sample(true);
      beginBattle('boss');
      win();
      if(!document.querySelector('.passage')?.textContent.includes(bossChapter()[2]))throw Error('Wrong aftermath');
    }
    start(0);s.screen='event';s.eventId=1;render();
    notes.length=0;render();
    if(notes.length)throw Error('Replayed event cue');
    return [cues.size,bossCues.size];
  });
  assert.deepEqual(scenes,[18,9]);
  await page.locator('.tale summary').click();
  await page.waitForSelector('.tale.story-lit');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.evaluate(()=>{
    document.querySelector('#sb-sfx').value=0;
    notes.length=0;readChapter();
  });
  assert.equal(await page.locator('.story-page[open] .story-dust').count(),0);
  assert.equal(await page.evaluate(()=>notes.length),0);
  assert.deepEqual(errors,[]);
  console.log('18 prologues, 9 boss cues and aftermaths, duel, replay, reduced motion and zero SFX passed.');
 }finally{await browser.close()}
})();
