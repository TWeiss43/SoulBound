// Playwright against a locally served game, or pass a deployed URL.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
  try{
    for(const [width,height] of [[390,844],[844,390],[1280,800]]){
      const page=await browser.newPage({viewport:{width,height},hasTouch:true});
      await page.goto(process.argv[2]||'http://127.0.0.1:8897/');
      const opener=page.getByRole('button',{name:'Soulbound Codex'});
      const list=page.locator('.codex-entries');
      const close=page.getByRole('button',{name:'Close',exact:true});
      for(const full of [false,true]){
        if(full)await page.evaluate(()=>localStorage.setItem('soulboundCodex1',JSON.stringify({
          cards:Object.keys(C),artifacts,enemies:E.map(e=>e[0])
        })));
        await opener.click();
        assert(await list.evaluate(el=>el.scrollTop===0&&el.clientWidth>=el.scrollWidth&&
          el.firstElementChild.textContent==='Hero mastery'&&document.activeElement===el));
        const header=await close.boundingBox();
        const y=await page.evaluate(()=>scrollY);
        const box=await list.boundingBox();
        const x=width/2,top=box.y+30,bottom=box.y+box.height-30;
        if(width<1000){
          const client=await page.context().newCDPSession(page);
          const touch=(type,y)=>client.send('Input.dispatchTouchEvent',{type,
            touchPoints:type==='touchEnd'?[]:[{x,y}]});
          await touch('touchStart',bottom);
          for(let i=1;i<=10;i++)await touch('touchMove',bottom+(top-bottom)*i/10);
          await touch('touchEnd');
          await client.detach();
        }else{
          await page.mouse.move(x,bottom);
          await page.mouse.wheel(0,500);
        }
        await page.waitForFunction(()=>document.querySelector('.codex-entries').scrollTop>0);
        await page.keyboard.press('End');
        await page.waitForFunction(()=>{
          const list=document.querySelector('.codex-entries');
          return list.lastElementChild.getBoundingClientRect().bottom<=list.getBoundingClientRect().bottom;
        });
        assert.deepEqual(await close.boundingBox(),header);
        assert.equal(await page.evaluate(()=>scrollY),y);
        if(full)await page.keyboard.press('Escape');
        else await close.click();
        await list.waitFor({state:'detached'});
      }
      console.log(width,height,'passed');
      await page.close();
    }
  }finally{await browser.close()}
})();
