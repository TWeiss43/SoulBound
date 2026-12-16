// With Playwright installed, serve the project and pass the local URL.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try{
    const errors=[];
    const page=await browser.newPage();
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.argv[2]||'http://127.0.0.1:8877/');
    await page.evaluate(()=>{
      window.hits=0;
      document.addEventListener('soul-hit',()=>window.hits++);
      window.prepare=(hero,key)=>{
        start(hero);beginBattle('fight');
        s.enemy.hp=500;s.enemy.max=500;s.enemy.pattern=[['attack',12]];s.enemy.next=0;
        s.energy=4;s.hand=[key,'jab'];s.charge=9;window.hits=0;render();
      };
    });
    const settled=()=>page.waitForFunction(()=>!document.querySelector('canvas.action'));
    for(const [width,height] of [[390,844],[844,390],[1120,850]]){
      await page.setViewportSize({width,height});
      await page.evaluate(()=>prepare(0,'repeat'));
      assert(await page.evaluate(()=>[...document.querySelectorAll('.sprite')].every(el=>el.offsetHeight>=90)));
      await page.evaluate(()=>{play(0);play(0);end();});
      await settled();
      assert.deepEqual(await page.evaluate(()=>[s.enemy.hp,s.energy,s.hand.length,hits]),[484,3,1,2]);
    }
    for(const [hero,key,count] of [[2,'twin',2],[5,'meteor',3],[0,'guard',1],[1,'thread',1],[2,'storm',3],[3,'reflect',1],[4,'seed',1],[5,'collapse',1]]){
      await page.evaluate(([hero,key])=>{prepare(hero,key);play(0)},[hero,key]);
      await settled();
      assert.equal(await page.evaluate(()=>hits),count);
      await page.evaluate(()=>ultimate());
      await settled();
      assert.equal(await page.evaluate(()=>s.charge),0);
    }
    await page.evaluate(()=>{prepare(0,'jab');end()});
    await settled();
    assert.equal(await page.evaluate(()=>s.turn),1);
    await page.evaluate(()=>{prepare(0,'jab');s.enemy.hp=1;play(0)});
    await settled();
    assert.equal(await page.evaluate(()=>s.screen),'reward');
    // Exercise every frame sheet, including a simultaneous alliance strike.
    await page.evaluate(async ()=>{
      await Promise.all(Array.from({length:7},(_,i)=>{
        const img=new Image();img.src='./motion'+i+'.png';return img.decode();
      }));
    });
    for(let i=0;i<=15;i++){
      await page.evaluate(i=>{
        prepare(i%6,'jab');
        if(i===15){s.enemy.pair=[4,9];s.enemy.name=wilds[0][0]}
        else s.enemy.name=E[i][0];
        render();
      },i);
      await page.waitForTimeout(80);
      assert.equal(await page.evaluate(()=>{end();return document.querySelectorAll('.posing').length}),i===15?2:1);
      await settled();
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.deepEqual(await page.evaluate(()=>{prepare(0,'jab');play(0);return [s.enemy.hp,hits]}),[493,0]);
    await page.evaluate(()=>{
      start(1);s.gold=150;s.map[0][0]='shop';choose('shop',0);
    });
    const initial=await page.evaluate(()=>s.deck.length);
    await page.locator('.shop .card').first().click();
    await page.locator('[onclick="buyPotion()"]').click();
    await page.locator('.service summary').click();
    await page.locator('.service .card').first().click();
    assert.deepEqual(await page.evaluate(()=>[s.deck.length,s.gold,s.removed]),[initial,15,true]);
    for(const [width,height] of [[390,844],[844,390],[1120,850]]){
      await page.setViewportSize({width,height});
      const scenes=await page.evaluate(()=>{
        s.secretPair=[0,1];s.reward=['jab','guard'];
        const seen=new Set();
        for(const [index,screen] of ['event','event','event','event','rest','shop','convergence','evolve','reward','dead','victory'].entries()){
          s.screen=screen;s.eventId=index%4;render();
          if(document.documentElement.scrollWidth>innerWidth)throw Error('Overflow '+screen);
          seen.add(document.querySelector('.place').className);
        }
        return seen.size;
      });
      assert.equal(scenes,11);
    }
    assert.deepEqual(errors,[]);
    console.log('Passed layouts, multi-hit, input lock, six heroes, ultimates, enemy turn, victory and reduced motion');
  }finally{await browser.close()}
})();
