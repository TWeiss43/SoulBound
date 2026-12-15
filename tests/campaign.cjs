const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={};
new Function('document','localStorage','assert',engine+'\n'+`
for(let n=0;n<500;n++){
  const map=makeMap();
  assert.equal(map.length,13);
  assert.equal(map.flat().filter(t=>t==='shop').length,3);
  assert.deepEqual(map.flatMap((row,i)=>row.includes('rest')?[i+1]:[]),[5,12]);
  assert.equal(map[4][1],'rest');
  assert(map[11].every(t=>t==='rest'));
  assert.deepEqual(map[12],['boss']);
}
for(let h=0;h<6;h++)for(let path=0;path<2;path++)for(let crown=0;crown<2;crown++){
  start(h);
  const omen=s.omen;
  for(let act=1;act<=3;act++){
    s.relic=[];s.floor=12;s.hp=1;choose('boss',0);
    assert.equal(s.enemy.block,[7,0,5][omen]);
    assert.equal(s.enemy.str,Number(omen===1));
    if(act===3){
      assert.equal(s.evolution,path);
      assert.equal(s.crown,crown);
      assert.equal(s.enemy.bleed,(path?echoBonuses[h].bleed||0:0)+3*crown);
      assert.equal(s.block,(path?echoBonuses[h].openingBlock||0:echoBonuses[h].guard)+(crown?0:5)+(omen===1?9:0));
    }
    s.enemy.hp=1;s.enemy.bleed=1;
    end();
    assert.equal(s.hp,s.max);assert.equal(s.screen,'reward');
    resume();assert.equal(s.hp,s.max);assert.equal(s.omen,omen);
    reward(null);
    if(act!==3){
      assert.equal(s.screen,'evolve');resume();evolve(act===1?path:crown);
      assert.equal(s.screen,'map');
    }else assert.equal(s.screen,'victory');
  }
}
for(let e=4;e<6;e++)for(let i=0;i<2;i++){
  start(2);s.screen='event';s.eventId=e;render();resume();
  assert.equal(s.eventId,e);
  const max=s.max;
  resolveMystery(i);
  assert.equal(s.gold,[[85,45],[15,61]][e-4][i]);
  if(e===4)assert.equal(s.hp,max+(i?2:-5));
  if(e===5&&!i)assert(s.potions.includes('fire'));
}
hardRoad=true;start(0);
for(let act=1;act<=3;act++){
  assert.equal(s.map.filter(row=>row.includes('rest')).length,1);
  assert.deepEqual(s.map[4],['fight','elite','fight']);
  s.floor=12;advance();
}
start(0);beginBattle('fight');s.hp=5;s.enemy.hp=1;s.hand=['jab'];play(0);
assert.equal(s.hp,5);
`)({getElementById:()=>({}),querySelector:()=>null},{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},assert);
console.log('Camp access, full boss recovery, branching paths, omens, saves and mysteries passed.');
