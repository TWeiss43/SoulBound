// Run with node tests/artifact-sets.cjs. Use the game engine with isolated storage.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={};
new Function('document','localStorage','assert',engine+'\n'+`
const stats=()=>[s.energy,s.hand.length,s.weak,s.enemy.bleed,s.block,s.str,s.regen,s.hp,s.charge];
assert.equal(new Set(artifacts).size,36);
assert.equal(artifactEffects.length,36);
start(1);
s.relic=artifacts.slice(-3);s.hp=20;s.gold=50;beginBattle('elite');
assert.deepEqual([s.hp,s.energy,s.str],[25,4,1]);
s.hp=s.max;s.gold=49;beginBattle('fight');
assert.deepEqual([s.hp,s.energy,s.str],[s.max,3,0]);
const expected=[
  [5,7,5,0,0,0,0,20,0],
  [3,5,0,8,2,0,0,22,0],
  [3,5,0,0,20,1,0,20,1],
  [3,6,6,0,8,2,0,20,0],
  [3,5,0,0,5,0,2,28,0],
  [3,5,4,0,0,0,0,20,6],
  [3,5,0,4,4,0,1,22,0],
  [4,7,4,0,6,0,0,20,1],
  [3,6,1,0,6,1,0,20,4]
];
const pairs=[
  [5,6,0,0,0,0,0,20,0],
  [3,5,0,5,0,0,0,22,0],
  [3,5,0,0,9,1,0,20,0],
  [3,6,2,0,2,1,0,20,0],
  [3,5,0,0,0,0,2,23,0],
  [3,5,4,0,0,0,0,20,2],
  [3,5,0,4,4,0,0,20,0],
  [3,6,0,0,6,0,0,20,1],
  [3,5,1,0,3,0,0,20,4]
];
for(let hero=0;hero<6;hero++){
  for(let i=0;i<9;i++){
    for(const n of [2,3]){
      start(hero);
      s.hp=20;
      s.relic=artifactPieces(i).slice(0,n);
      beginBattle('fight');
      const goal=n===2?pairs[i]:expected[i];
      assert.deepEqual(stats(),goal);
      save();
      s={screen:'start'};
      resume();
      assert.equal(s.screen,'battle');
      assert.deepEqual(stats(),goal);
    }
    start(hero);
    const last=artifactPieces(i)[2];
    s.relic=artifacts.filter(k=>k!==last);
    assert.equal(grantArtifact(),last);
    assert(s.discoveryNotice.includes(artifactNames[i]));
    assert(s.discoveryNotice.includes(fullSets[i].text));
    assert.equal(s.discoveryTone,'celestial');
    assert.equal(grantArtifact(),undefined);
    assert.equal(s.discoveryQueue.length,0);
    beginBattle('elite',[0,1]);
    assert.equal(s.hp,s.max);
    assert.equal(s.charge,9);
    assert.equal(s.block,7+2+20+8+5+4+6+6);
    start(hero);
    assert(codexHTML().includes(fullSets[i].text));
    beginBattle('boss');
    assert.deepEqual(stats(),[3+Number(s.omen===0),5,0,0,s.omen===1?9:0,0,0,s.max,s.omen===2?3:0]);
  }
}
`)({getElementById:()=>({innerHTML:''}),querySelector:()=>null},
  {getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},assert);
console.log('Passed 9 sets × 6 heroes, stacked bonuses, save/resume, notices, caps and new runs.');
