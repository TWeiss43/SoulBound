// Play the Standard benchmark from an empty profile. Only ordinary campaign
// actions contribute to progress, and no achievements are injected.
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const source=fs.readFileSync('tests/balance-archetypes.cjs','utf8');
const policy=JSON.parse(source.match(/^const policy=(.*);$/m)[1]);
const storage={};
const profile={getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v};
const documentStub={getElementById:()=>({}),querySelector:()=>null};
const simulate=new Function('document','localStorage','Math',engine+
  // Select unseen cards when collecting, then return to the build priorities.
  policy.replace('score(v)+', "score(v)+(codex().cards.length<100&&!codex().cards.includes(v.replace('+',''))?100:0)+").replace('render=()=>{};',`
    render=()=>{
      for(const k of s.deck||[])discover('cards',k.replace('+',''));
      for(const k of s.relic||[])discover('artifacts',k);
      achievementProgress();
    };`).replace('return campaign;',`
    return {campaign,check:()=>achievements.filter(([,,key,n])=>achievementProgress().best[key]<n).map(a=>a[0]),
      report:achievementBook,list:achievements};`));
const run=simulate(documentStub,profile,Object.create(Math));
assert.equal(new Set(run.list.map(a=>a[0])).size,30);
assert.equal(run.check().length,30);
let count=0;
for(let i=0;i<75&&run.check().length;i++){
  for(let h=0;h<6;h++){
    run.campaign(h,0,h===0?1+i%2:i%2,Math.imul(++count,2654435761)>>>0);
  }
}
console.log(count,'Standard campaigns. Remaining goals:',run.check());
assert.deepEqual(run.check(),[]);
const reload=simulate(documentStub,profile,Object.create(Math));
assert.match(reload.report(),/Achievements · 30\/30/);
assert.equal(reload.report().match(/10\/10/g).length,3);
