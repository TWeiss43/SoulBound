const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={};
new Function('document','localStorage','assert','Math',engine+'\n'+`
render=()=>{};
assert.equal(new Set(Object.keys(C).map(illustration)).size,204);
for(const key of Object.keys(C))for(const suffix of ['','+']){
  const id=key+suffix;
  start(expansionCards[key]?.hero??Math.max(0,exclusive.findIndex(a=>a.includes(key))));
  s.relic=artifacts.slice();
  beginBattle('fight');
  s.hand=[id];s.energy=9;s.hp-=9;s.enemy.hp=500;s.enemy.block=3;
  s.discard=s.draw;s.draw=[];
  const initial=JSON.stringify([s,localStorage]),random=Math.random;
  Math.random=()=>assert.fail('Forecast consumed RNG');
  const f=forecast(0);
  Math.random=random;
  assert.equal(JSON.stringify([s,localStorage]),initial,id);
  const [before]=JSON.parse(initial);
  play(0);
  assert.deepEqual(f,{hit:500-s.enemy.hp,lethal:false,armor:3-s.enemy.block,
    guard:s.block-before.block,bleed:s.enemy.bleed-before.enemy.bleed,
    heal:s.hp-before.hp,weak:s.weak-before.weak,
    regen:s.regen-before.regen,strength:s.str-before.str,draw:s.hand.length,
    energy:s.energy-before.energy+card(id)[1],charge:s.charge-before.charge},id);
}
`)({getElementById:()=>({}),querySelector:()=>null},Object.assign(storage,{
  getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v
}),assert,Object.create(Math));
console.log('204 distinct illustrations and 408 forecasts verified.');
