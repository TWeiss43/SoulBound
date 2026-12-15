const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.argv[2]);
  for(const [width,height] of [[390,844],[844,390],[1120,850]]){
    await page.setViewportSize({width,height});
    await page.evaluate(()=>start(1));
    assert(await page.locator('.omen').isVisible());
    assert.equal(await page.getByRole('button',{name:'Rest',exact:true}).count(),2);
    for(const id of [4,5]){
      await page.evaluate(id=>{s.screen='event';s.eventId=id;render()},id);
      await page.evaluate(async()=>{const img=new Image();img.src='omens.png';await img.decode()});
      assert.equal(await page.locator('.place .choice').count(),2);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.locator('.place .choice').last().click();
    }
    for(let act=1;act<=3;act++){
      await page.evaluate(()=>{s.floor=12;s.hp=3;choose('boss',0);s.enemy.hp=1;s.enemy.block=0;s.hand=['jab'];render()});
      await page.locator('.story-page[open] [data-close]').click();
      await page.locator('.hand .card').first().click();
      assert.match(await page.locator('.boss-win').innerText(),/Full heal/);
      await page.evaluate(()=>reward(null));
      if(act<3){
        assert.equal(await page.locator('.evolve .choice').count(),2);
        await page.locator('.evolve .choice').nth(act-1).click();
      }
    }
    assert.deepEqual(await page.evaluate(()=>[s.screen,s.hp===s.max,s.evolution,s.crown]),['victory',true,0,1]);
  }
  await page.reload();
  await page.locator('#app .choice').first().click();
  await page.locator('.hard-road input').check();
  await page.locator('.hero-confirm').click();
  await page.locator('.story-page[open] [data-close]').click();
  assert.equal(await page.getByRole('button',{name:'Rest',exact:true}).count(),1);
  assert.deepEqual(await page.evaluate(()=>{resume();return [s.hardRoad,s.map[4],s.omen!=null]}),[true,['fight','elite','fight'],true]);
  assert.deepEqual(errors,[]);
  console.log('All new encounters and boss transitions passed on three layouts.');
 }finally{await browser.close()}
})();
