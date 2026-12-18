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
      localStorage.setItem('soulboundMastery1','[4,4,4,4,4,4]');
      start(4);s.map[0][0]='event';choose('event',0);
    });
    await page.locator('.tale summary').click();
    const names=await page.locator('.tale .card-name').allTextContents();
    assert.equal(names.length,5);
    assert(await page.locator('.tale .hand').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await page.locator('.tale button:not(.card)').last().click();
    await page.reload();
    await page.evaluate(()=>{resume();s.enemy.hp=1;s.enemy.bleed=1;end()});
    assert.deepEqual(await page.locator('.reward .card-name').allTextContents(),names);
    await page.locator('.reward .card').last().click();
    assert.equal(await page.evaluate(()=>card(s.deck.at(-1))[0]),names.at(-1));
    await page.evaluate(()=>{start(4);s.map[0][0]='shop';choose('shop',0)});
    const stock=await page.locator('.shop .offers>.hand .card-name').allTextContents();
    assert.equal(stock.length,7);
    await page.reload();await page.evaluate(()=>resume());
    assert.deepEqual(await page.locator('.shop .offers>.hand .card-name').allTextContents(),stock);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  assert.deepEqual(errors,[]);
  console.log('Duel previews, prizes, shop stock and reloads passed on three layouts.');
 }finally{await browser.close()}
})();
