// Effects spanning turns, saved battles, armor reactions and capped healing.
const assert=require('node:assert/strict'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
function verify(){
  render=()=>{};
  function setup(hero,pattern=[['attack',2]]){
    start(hero);beginBattle('fight');
    Object.assign(s.enemy,{hp:900,max:900,scale:1,next:0,pattern});
    s.hp=30;s.energy=9;
  }
  function use(id){s.hand=[id];play(0)}
  for(const [id,amount] of [['delay',1],['gravity',5],['gravity+',9]]){
    setup(id==='delay'?0:5,[['guard',2],['buff',1],['attack',15]]);
    use(id);end();save();resume();end();
    assert.equal(s.weak,amount);
    end();assert.equal(s.hp,30-16+amount);assert.equal(s.weak,0);
  }
  setup(0,[['bleed',175]]);
  use('freeze');end();assert.equal(s.hp,30);assert.equal(s.bleed,0);
  setup(0);s.draw=[];s.discard=['guard','jab'];use('rewind');
  assert.deepEqual(s.hand.sort(),['guard','jab']);assert.deepEqual(s.discard,['rewind']);
  setup(0);s.enemy.rival=1;s.awakening={repeat:15};use('repeat');
  assert.equal(s.enemy.hp,879);assert.equal(s.enemy.block,4);
  for(const [act,limit] of [[1,12],[2,9],[3,40]]){
    setup(4);s.act=act;s.hp=12;s.regen=45;
    use('nettle');assert.equal(s.enemy.hp,802);
    end();assert.equal(s.hp,10+limit);assert.equal(s.regen,45);
    s.alternateUltimate=true;s.charge=9;ultimate();
    assert.equal(s.enemy.hp,397);assert.equal(s.hp,18+limit);
    s.hp=1;end();assert.equal(s.screen,'dead');
  }
  setup(4);use('seed+');assert.equal(s.regen,3);assert.equal(s.hp,30);
  end();end();assert.equal(s.hp,32);assert.equal(s.regen,3);
  use('canopy');end();use('orchard');end();assert.equal(s.regen,6);
  use('thorn+');assert.equal(s.enemy.bleed,5);
  use('vine');assert.equal(s.enemy.hp,865);
  end();assert.equal(s.enemy.hp,860);assert.equal(s.enemy.bleed,4);
  s.hp=s.max-1;use('myth4_2');assert.equal(s.hp,s.max);
  s.charge=9;s.block=0;ultimate();assert.equal(s.hp,s.max);assert.equal(s.block,16);
  beginBattle('fight');assert.equal(s.regen,0);assert.equal(s.enemy.bleed,0);
  console.log('Turn timing, shuffle, armor, next attack and Iris regeneration, bleed, healing and ultimates passed.');
}
const data={};
new Function('document','localStorage','assert',engine+'\n('+verify.toString()+')()')(
  {getElementById:()=>({}),querySelector:()=>null},{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},assert);
