// Test the actual engine, including upgrades and stacking with every artifact.
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={soulboundMastery1:'[5,5,5,5,5,5]'};
new Function('document','localStorage','assert','exists',engine+'\n'+`
render=()=>{};
assert.equal(Object.keys(C).length,204);
assert.equal(new Set(Object.values(C).map(c=>c[0])).size,204);
const owned=new Set();
for(let h=0;h<6;h++){
  start(h);
  const ids=Object.keys(C).filter(heroCard);
  assert.equal(ids.length,31);
  assert.equal(exclusive[h].length,23);
  assert.equal(ids.filter(k=>rarity(k)==='legendary').length,5);
  assert.equal(ids.filter(k=>rarity(k)==='mythical').length,3);
  assert(H[h][4].every(heroCard));
  ids.forEach(k=>owned.add(k));
  const seen=new Set(s.deck);
  beginBattle('fight');
  for(let i=0;i<400;i++){
    s.kind=['fight','elite','boss'][i%3];
    const shop=shopCards(),reward=rewardCards();
    assert.equal(new Set(shop).size,7);
    assert.equal(new Set(reward).size,5);
    for(const k of shop.concat(reward)){
      assert(heroCard(k)||(!exclusive.flat().includes(k)&&(expansionCards[k]?.hero??-1)===-1));
      seen.add(k);
    }
  }
  assert(ids.every(k=>seen.has(k)||taleIDs(h).includes(k)),ids.filter(k=>!seen.has(k)).join(','));
  for(const k of ids)for(const plus of ['','+']){
    start(h);
    s.relic=artifacts.slice();
    beginBattle('elite',[0,1]);
    s.enemy.hp=1000;
    const id=k+plus;
    s.draw=s.deck.slice();s.hand=[id];s.energy=5;s.charge=0;
    const markup=showCard(id,'');
    assert(exists(markup.match(/src="([^"]+)"/)[1]),id);
    assert(!markup.includes('undefined'));
    const hp=s.enemy.hp,block=s.block;
    play(0);
    assert.equal(s.screen,'battle');
    assert(s.charge>0&&s.charge<=9);
    assert(s.hp<=s.max);
    assert([s.str,s.energy,s.block,s.hp,s.weak,s.enemy.bleed,s.enemy.hp].every(Number.isFinite),id);
    if(signatureCards[k]){
      const {effect,hits}=signatureCards[k];
      assert.equal(s.energy,5-card(k)[1]+(effect.energy||0));
      assert.equal(s.exhaust.includes(id),!!effect.exhaust);
      assert.equal(s.hand.length,effect.draw||0);
      assert.equal(s.block-block,card(k)[4]+(plus&&card(k)[4]?3:0));
      if(card(k)[3])assert(hp-s.enemy.hp>=hits*(card(k)[3]+s.str+(plus?(hits>1?1:3):0)),id);
    }
  }
}
assert.equal(owned.size,186);
`)({getElementById:()=>({}),querySelector:()=>null},
 {getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},assert,fs.existsSync);
console.log('186 hero cards, 18 shared, ownership, offers, assets and 372 plays with all artifacts passed.');
