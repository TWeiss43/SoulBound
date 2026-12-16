const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try{
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.argv[2]);
    await page.getByRole('button',{name:'Achievements',exact:true}).click();
    assert.equal(await page.locator('.award').count(),30);
    assert.equal(await page.locator('.award.earned').count(),0);
    await page.locator('.award-tier summary').first().click();
    await page.locator('.codex-nav button',{hasText:'Bosses'}).click();
    await page.keyboard.press('Escape');
    await page.evaluate(()=>{
      start(0);
      s.bossRoll=13;
      save();resume();
      beginBattle('boss');
      s.hand=['jab'];
      play(0);
    });
    await page.waitForSelector('.award-notice');
    await page.reload();
    await page.evaluate(()=>{resume();readChapter(true)});
    assert.match(await page.locator('.story-page').innerText(),/Ivory Hart/);
    await page.locator('.story-page img').evaluate(img=>img.decode());
    await page.keyboard.press('Escape');
    await page.evaluate(()=>openCodex());
    assert.match(await page.locator('#book-bosses').innerText(),/1\/9/);
    assert.match(await page.locator('.award.earned').allTextContents().then(a=>a.join(' ')),/Opening Move/);
    await page.locator('.boss-memory summary').click();
    assert.match(await page.locator('.boss-memory').innerText(),/The Walking Wood/);
    assert.deepEqual(errors,[]);
    console.log('Achievement notice, reload, mobile navigation and boss artwork passed.');
  }finally{await browser.close()}
})();
