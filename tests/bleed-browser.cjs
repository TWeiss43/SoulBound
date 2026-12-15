// Step the animation clock through both sides of a bleed turn.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
  const page=await browser.newPage({reducedMotion:'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.argv[2]||'http://127.0.0.1:8898/');
  const results=await page.evaluate(()=>{
    let next,now=0;
    performance.now=()=>now;
    window.requestAnimationFrame=callback=>{next=callback;return 1};
    const step=ms=>{now+=ms;next(now)};
    const setup=()=>{
      start(1);beginBattle('fight');
      s.enemy.name='Test foe';s.enemy.pattern=[['bleed',5]];s.enemy.next=0;
      s.hand=['thread'];s.charge=10;render();
    };
    const drops=new Set();
    const proto=CanvasRenderingContext2D.prototype,curve=proto.bezierCurveTo;
    proto.bezierCurveTo=function(...args){
      drops.add(this.getTransform().e<this.canvas.width/2?'hero':'foe');
      return curve.apply(this,args);
    };
    setup();
    play(0);step(160);
    const canvas=document.querySelector('canvas.action');
    const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
    const silk=pixels.some((v,i)=>i%4===0&&v>170&&pixels[i+1]<100&&pixels[i+3]>100);
    step(170);step(900);
    const thread=[silk,s.enemy.bleed,...drops];
    ultimate();step(910);step(900);
    const binding=s.enemy.bleed;
    drops.clear();
    end();step(305);step(900);
    const both=[s.bleed,s.enemy.bleed,...drops];
    setup();s.enemy.hp=2;s.enemy.bleed=3;
    const hp=s.hp;
    drops.clear();
    end();step(215);step(900);
    const lethal=[s.screen,s.hp===hp,...drops];
    setup();s.block=100;
    drops.clear();
    end();step(305);step(900);
    return {thread,binding,both,lethal,blocked:[s.bleed,...drops]};
  });
  assert.deepEqual(results,{thread:[true,4,'foe'],binding:19,both:[1,18,'hero','foe'],
    lethal:['reward',true,'foe'],blocked:[0]});
  assert.deepEqual(errors,[]);
  console.log('Passed ribbons, bleed application, ultimate, simultaneous ticks, knockout and block.');
 }finally{await browser.close()}
})();
