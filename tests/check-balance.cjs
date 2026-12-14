// node tests/check-balance.cjs results.ndjson [second-shard.ndjson ...]
const fs = require('node:fs');
const assert = require('node:assert/strict');
const rows = process.argv.slice(2).flatMap(f=>fs.readFileSync(f,'utf8').trim().split('\n').map(JSON.parse));
const {imperfect} = rows[0];
assert.equal(rows.length,72);
for(const row of rows) {
  assert(row.count>0);
  assert(row.totals.every((n,i)=>Number.isInteger(n) && n>=0 && n<=(i?row.totals[i-1]:row.count)));
  assert.equal(row.imperfect,imperfect);
}
const names = ['Timekeeper','Endless Cycle','Crimson Weaver','Blood Reaper','Iron Juggernaut','Armor Breaker','Mirror Sentinel','Prismblade','Eternal Bloom','Thornwarden','Gravity Master','Astral Surge'];
const heroes = ['Cassian','Lucien','Seraph','Mira','Iris','Orion'];
let passes=0, means=0, distinct=0;
const cards=[];
console.log('## '+(imperfect?'Imperfect play':'Launch builds'));
console.log(`\nEach cell gives cumulative Act I / II / III clear percentages. Each build and difficulty has equal weight. Bold cells miss at least one threshold.\n`);
console.log('|Hero|Runs per build and difficulty|Seed IDs|\n|---|---|---|');
heroes.forEach((hero,h)=>{
  const {offset,count}=rows.find(r=>r.hero===h);
  console.log('|'+hero+'|'+count+'|'+(offset+1)+'–'+(offset+count)+'|');
});
console.log('\n|Hero or build|Standard|A1|A2|A3|A4|A5|Mean win %|Acts in range|\n|---|'+'---|'.repeat(8));
function report(name,group,build=false) {
  let passed=0,wins=0;
  const cells=[];
  for(let d=0;d<6;d++){
    const g=group.filter(r=>r.diff===d);
    assert.equal(g.length,group.length/6);
    let ok=true;
    const cell=[70,45,30].map((target,a)=>{
      const total=g.reduce((v,r)=>v+r.totals[a]/r.count,0);
      const size=g.length;
      const good=Math.abs(total*100-(target-5*d)*size)<=8*size+1e-10 &&
        !(a===2 && d===5 && total*100<size);
      if(good) passed++;
      else ok=false;
      if(a===2) wins+=total;
      return (100*total/size).toFixed(1);
    }).join(' / ');
    cells.push(ok?cell:'**'+cell+'**');
  }
  const mean=100*wins/group.length;
  console.log('|'+[name,...cells,mean.toFixed(1),passed+'/18'].join('|')+'|');
  if(build){
    passes+=passed;
    if(mean>=9.5 && mean<=25.5) means++;
    const tally={};
    for(const r of group)for(const [k,n] of Object.entries(r.cards))tally[k]=(tally[k]||0)+n;
    cards.push(Object.entries(tally).sort((a,b)=>b[1]-a[1]).slice(0,4));
  }
}
report('All',rows);
heroes.forEach((name,h)=>{
  const group=rows.filter(r=>r.hero===h);
  assert.equal(group.length,12);
  assert(group.every(r=>r.count===group[0].count && r.offset===group[0].offset));
  report(name,group);
  for(let j=0;j<2;j++){
    const build=group.filter(r=>r.style===j+Number(h===0));
    assert.equal(build.length,6);
    report(names[2*h+j],build,true);
  }
  if(cards[2*h][0][0]!==cards[2*h+1][0][0])distinct++;
});
console.log(`\n${passes}/216 act results and ${means}/12 mean win rates in range. ${distinct}/6 heroes have different most acquired cards across builds.\n\n### Top cards acquired through shops and rewards\n`);
cards.forEach((list,i)=>console.log('- '+names[i]+' — '+list.map(([k,n])=>k+' ('+n+')').join(', ')));
if(!imperfect && (passes!==216 || means!==12 || distinct!==6))process.exitCode=1;
