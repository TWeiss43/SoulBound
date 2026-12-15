const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.argv[2]);
  assert.deepEqual(await page.evaluate(async()=>{
    start(1);beginBattle('boss');
    document.querySelector('.arrival').click();
    const guide=document.querySelector('.battle-guide b').textContent;
    document.querySelector('.battle-guide button').click();
    s.charge=10;render();ultimate();
    document.querySelector('.skip-echo').click();
    const deck=s.deck.join();
    showDeck();
    const sort=document.querySelector('#sort-cards');
    sort.value='5';sort.onchange();
    await Promise.all([...document.querySelectorAll('.deck-grid img')].map(i=>i.decode()));
    document.querySelector('dialog').close();
    return [guide,!!document.querySelector('.battle-guide'),s.journey.casts,s.deck.join()===deck];
  }),['1/3',false,1,true]);
  assert.deepEqual(await page.evaluate(()=>{
    const speed=document.querySelector('#battle-speed');
    speed.value='0';speed.onchange();
    s.hp=1;s.block=0;s.enemy.bleed=0;s.enemy.pattern=[['attack',99]];render();
    const warn=document.querySelector('.risk').textContent.includes('Lethal');
    end();render();showJournal();
    document.querySelector('#journal button').click();
    return [warn,s.screen,recentRuns().length,document.querySelectorAll('.deck-grid .card').length===s.deck.length];
  }),[true,'dead',1,true]);
  await page.reload();
  assert.deepEqual(await page.evaluate(()=>[battleSpeed(),recentRuns().length,preference('guide',true)]),[0,1,false]);
  assert.deepEqual(errors,[]);
  console.log('Guide, intro, Echo skip, deck sorting, lethal warning, history and preferences passed.');
 }finally{await browser.close()}
})();
