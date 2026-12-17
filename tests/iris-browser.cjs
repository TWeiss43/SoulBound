const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.argv[2]);
  for(const [width,height] of [[390,844],[844,390],[1200,850]]){
    await page.setViewportSize({width,height});
    await page.evaluate(()=>{
      start(4);
      s.screen='rest';s.deck[0]='seed';render();previewUpgrade(0);
    });
    const compare=page.locator('.upgrade-compare');
    assert.match(await compare.innerText(),/Gain 3 regeneration/);
    await page.keyboard.press('Escape');
    await page.evaluate(()=>{
      beginBattle('fight');
      Object.assign(s,{hp:40,energy:5,hand:['seed+','nettle','thorn+','vine']});
      Object.assign(s.enemy,{hp:200,max:200,pattern:[['attack',4]],scale:1,next:0});
      render();
    });
    const hand=page.locator('.hand .card');
    assert.match(await hand.nth(0).innerText(),/\+3 regen/);
    await hand.first().click();
    assert.match(await page.locator('.risk').innerText(),/Regen \+3 HP · 39 HP after turn/);
    assert.match(await hand.first().innerText(),/14 dmg/);
    await hand.first().click();
    await hand.first().click();
    assert.match(await hand.first().innerText(),/22 dmg/);
    await hand.first().click();
    await page.evaluate(()=>end());
    assert.deepEqual(await page.evaluate(()=>[s.hp,s.regen,s.enemy.hp,s.enemy.bleed]),[43,3,146,4]);
    await page.evaluate(()=>{s.hp=s.max;s.charge=9;s.alternateUltimate=true;previewUltimate()});
    assert.match(await page.locator('#ultimate-preview').innerText(),/27 damage before armor, heal 0 HP/);
    await page.keyboard.press('Escape');
    await page.reload();
  }
  assert.deepEqual(errors,[]);
  console.log('Iris upgrade, forecast, regeneration, bleed and alternate ultimate passed on three layouts.');
 }finally{await browser.close()}
})();
