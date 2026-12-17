// Derive expected outcomes from the visible copy, without calling the forecast
// or reading the game's effect tables. Test both sides of conditional effects.
const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
function verify(){
  render=()=>{};
  let plays=0,iris=0;
  for(const [key,base] of Object.entries(C)){
    const hero=signatureCards[key]?.hero??expansionCards[key]?.hero??exclusive.findIndex(a=>a.includes(key));
    const owner=hero<0?0:hero;
    assert.notEqual(base[5],card(key+'+')[5],key+' has no visible improvement');
    for(const suffix of ['','+'])for(const active of [false,true])for(const awakenedCard of (awakeningRules[key]?[false,true]:[false])){
      start(owner);beginBattle('fight');
      const id=key+suffix;
      const [strength,block,bleed,regen,weak,armor]=active?[3,14,11,5,2,8]:[0,0,0,0,0,0];
      Object.assign(s,{energy:6,hand:[id],draw:Array(8).fill('jab'),discard:[],exhaust:[],
        str:strength,block,regen,weak,hp:30,charge:0,awakening:awakenedCard?{[key]:1000}:{}});
      Object.assign(s.enemy,{hp:600,max:600,bleed,block:armor,str:0,next:0,scale:1,pattern:[[active?'guard':'attack',132]]});
      const face=showCard(id,'');
      const text=face.match(/class="description">([^<]+)/)[1].split(' · Awakening')[0];
      const n=re=>Number(text.match(re)?.[1]||0);
      const cost=Number(face.match(/class="cost">(\d+)/)[1]);
      const guard=n(/(\d+) block/i)+n(/(\d+) extra block/);
      const hits=n(/× (\d+)/)||(/twice\./.test(text)?2:/three times/.test(text)?3:1);
      const hit=n(/deal (\d+)/i);
      let dmg=hits*(hit+(base[2]==='attack'?strength:0));
      if(/twice enemy bleed/.test(text))dmg+=2*bleed;
      else if(/equal to enemy bleed/.test(text))dmg+=bleed;
      if(/twice strength/.test(text))dmg+=2*strength;
      if(/current block/.test(text))dmg+=block+guard;
      if(/five times regeneration/.test(text))dmg+=5*regen;
      if(active)dmg+=n(/vs guard intent \+(\d+)/)+n(/(\d+) additional damage against a guard intent/);
      if(bleed)dmg+=n(/vs bleeding \+(\d+)/);
      if(block+guard)dmg+=n(/if blocking after this card \+(\d+)/);
      if(weak)dmg+=n(/vs weakened \+(\d+)/);
      dmg+=regen*n(/per regeneration \+(\d+)/)+strength*n(/per strength \+(\d+)/);
      dmg+=Math.min(block+guard,n(/equal to block, max (\d+)/))+Math.min(bleed,n(/equal to bleed, max (\d+)/));
      dmg+=n(/(\d+) (?:additional|more) damage[. ](?!against)/);
      const enemyArmor=/remove enemy block/i.test(text)?0:armor;
      const healing=n(/(?:heal|restore) (\d+)/i);
      const addedBleed=n(/apply (\d+) bleed/i)+n(/(\d+) extra bleed/);
      const reduction=/prevent this turn/.test(text)?(active?0:132):
        n(/weaken (?:next attack )?by (\d+)/i)+n(/apply (\d+) weakening/i)+n(/(\d+) additional weakening/);
      const energy=(!active&&/on guard intent/.test(text)?0:n(/(\d+) energy/i))+n(/energy \+(\d+)/i);
      const echo=n(/(\d+) Echo charges/)+n(/Echo \+(\d+)/);
      const affinity=[['delay','freeze','rewind'],['thread','sew','knot'],['rage','stance'],['mirror','reflect','double'],['seed','mend','bark'],['gravity','orbit']];
      const exhaust=/exhaust/i.test(text);
      play(0);
      const actual={hit:600-s.enemy.hp,armor:s.enemy.block,block:s.block,bleed:s.enemy.bleed,weak:s.weak,
        hp:s.hp,draw:s.hand.length,energy:s.energy,regen:s.regen,str:s.str,charge:s.charge,exhaust:s.exhaust,discard:s.discard};
      assert.deepEqual(actual,{hit:Math.max(0,dmg-enemyArmor),armor:Math.max(0,enemyArmor-dmg),block:block+guard,
        bleed:bleed+addedBleed,weak:weak+reduction,hp:30+healing,draw:n(/draw (\d+)/i),energy:6-cost+energy,
        regen:regen+n(/(\d+) regeneration/i)+n(/Regeneration \+(\d+)/)+n(/(\d+) additional regeneration/),
        str:strength+n(/(\d+) strength/i)+n(/Strength \+(\d+)/),charge:1+Number(affinity[owner].includes(key))+echo,
        exhaust:exhaust?[id]:[],discard:exhaust?[]:[id]},id+' '+text);
      plays++;if(hero===4)iris++;
    }
  }
  console.log(plays,'card face checks passed, including',iris,'Iris checks');
}
new Function('document','localStorage','assert',engine+'\n('+verify.toString()+')()')(
  {getElementById:()=>({}),querySelector:()=>null},{getItem:()=>null,setItem:()=>{}},assert);
