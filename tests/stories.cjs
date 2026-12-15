const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={};
new Function('document','localStorage','assert',engine+'\n'+`
assert.equal(new Set(chronicles.flatMap(c=>c[0])).size,18);
for(let h=0;h<6;h++){
 start(h);const page=s.passage;
 resume();assert.equal(s.passage,page);
 beginBattle('fight');s.charge=9;
 const before=JSON.stringify(s);ultimate();assert.equal(JSON.stringify(s),before);
 s.charge=10;ultimate();assert.equal(s.charge,0);
 for(let act=1;act<4;act++){
  s.act=act;s.screen='event';s.eventId=(h+act)%6;
  takeTrial();
  assert.equal(s.enemy.rival<2,act>1);
  if([0,2].includes(s.enemy.rival)){
    s.enemy.next=s.enemy.rival?0:1;
    end();assert.equal(s.enemy.minions,1);
    assert.equal(intent()[1],Math.round(s.enemy.pattern[s.enemy.next][1]*s.enemy.scale)+s.enemy.str+2);
  }else{
    s.hand=['jab'];play(0);
    assert.equal(s.enemy.block,s.enemy.rival===3?3:4);
  }
  s.enemy.hp=1;s.enemy.bleed=1;end();
  assert.deepEqual(s.reward,taleIDs(h));
  reward(s.reward[2]);assert.equal(s.deck.at(-1),taleIDs(h)[2]);
  assert.equal(s.trials,act);
 }
 s.screen='victory';const deck=s.deck.slice();
 endless();resume();
 assert.equal(s.loop,1);assert.deepEqual(s.deck,deck);assert.equal(s.floor,0);
 beginBattle('boss');const boss=s.enemy.max;
 s.screen='victory';endless();beginBattle('boss');assert(s.enemy.max>boss);
 beginBattle('elite');challengeElite();const trait=s.enemy.trait;
 assert(traits[trait]);challengeElite();assert.equal(s.enemy.trait,trait);
}
start(2);const regular=localStorage.getItem('soulbound04');
const daily=()=>{
 startDaily();choose('fight',0);
 const first=JSON.stringify([s.map,s.hand,s.draw,s.enemy,s.passage]);
 save();resume(true);
 assert.equal(s.screen,'battle');
 return [first,rewardCards(),shopCards()];
};
assert.deepEqual(daily(),daily());
assert.equal(localStorage.getItem('soulbound04'),regular);
resume();assert.equal(s.hero,2);
`)({getElementById:()=>({}),querySelector:()=>null},{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},assert);
console.log('18 openings, 10-charge casts, story fights, elite traits, Endless, daily seeds and saves passed.');
