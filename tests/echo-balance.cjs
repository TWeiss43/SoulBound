// Verify both evolutions with the regular and alternate ultimate.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const engine = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(match=>match[1]).find(script=>script.includes('function start(i)'));
new Function('document','localStorage','assert',engine+'\n'+`
render=()=>{};
for(let hero=0;hero<6;hero++){
  const bonus=echoBonuses[hero];
  for(const act of [2,3]) for(const alternate of [false,true]){
    function fight(path){
      start(hero);
      s.act=act;
      s.alternateUltimate=alternate;
      if(path!==null) evolve(path);
      beginBattle('fight');
      s.enemy.hp=500;
      assert.equal(s.charge,path===1?(bonus.charge||0):0);
      const opening=[s.block,s.str,s.energy,s.regen,s.enemy.bleed];
      s.charge=10;
      ultimate();
      return {opening,block:s.block-opening[0],damage:500-s.enemy.hp};
    }
    const base=fight(null), defensive=fight(0), offensive=fight(1);
    assert.deepEqual(base.opening,[0,0,3,0,0]);
    assert.deepEqual(defensive.opening,[bonus.guard,(bonus.guardPower||0)+(act===3?bonus.finalStrength[0]:0),3,bonus.regen||0,0]);
    assert.deepEqual(offensive.opening,[bonus.openingBlock||0,bonus.strength+(act===3?bonus.finalStrength[1]:0),3+(bonus.energy||0),0,bonus.bleed||0]);
    assert.equal(defensive.block-base.block,bonus.block);
    const scaling=alternate ? (hero===1 ? 3*bonus.bleed : hero===3 ? Math.ceil(1.5*bonus.openingBlock) : 0) : 0;
    assert.equal(offensive.damage-base.damage,bonus.damage+scaling);
  }
}
for(let act=1;act<=3;act++){
  start(4);
  s.act=act;
  beginBattle('fight');
  s.enemy.pattern=[['guard',1]];
  s.hp=10;
  s.regen=60;
  end();
  assert.equal(s.hp,10+regenCaps[act-1]);
  assert.equal(s.regen,60);
}
for(const action of ['guard','attack']){
  start(3);
  beginBattle('fight');
  s.enemy.pattern=[[action,5]];
  s.hand=['reflect'];
  s.awakening={reflect:awakeningRules.reflect[0]};
  const before=s.enemy.hp;
  play(0);
  const base=Number(C.reflect[5].match(/deal (\\d+)/)[1]);
  const extra=Number(awakeningRules.reflect[2].match(/\\d+/)[0]);
  assert.equal(before-s.enemy.hp,base+(action==='guard'?extra:0));
}
`)({getElementById:()=>({}),querySelector:()=>null},{getItem:()=>null,setItem:()=>{}},assert);
console.log('All six heroes passed both evolution and ultimate checks');
