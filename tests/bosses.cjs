// Check every lineup and the legacy save fallback using the live campaign engine.
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).find(src=>src.includes('function start(i)'));
const storage={};
new Function('document','localStorage','assert','fs',engine+'\n'+`
start(0);
delete s.bossRoll;
save();resume();
for(let i=0;i<3;i++){s.act=i+1;assert.equal(bossIndex(),5*i+4)}
const lineups=new Set(),stories=new Set();
for(let roll=0;roll<27;roll++){
  start(0);s.bossRoll=roll;
  const ids=[];
  for(let act=1;act<=3;act++){
    s.act=act;
    const id=bossIndex(),row=E[id];
    ids.push(id);
    assert(fs.existsSync(portraitFile(row[3])));
    stories.add(bossChapter()[0]);
    beginBattle('boss');save();resume();
    assert.equal(s.enemy.name,row[0]);assert.equal(bossIndex(),id);
    assert.equal(s.enemy.phase,1);
    assert.deepEqual(s.enemy.pattern,row[2]);
    s.enemy.hp=Math.floor(s.enemy.max/2);s.block=999;
    end();assert.equal(s.enemy.phase,2);
    if(row[4]){
      assert.equal(s.enemy.theme,row[3].slice(5));
      assert.deepEqual(s.enemy.pattern,row[4]);
      for(const n of ['',2])assert(fs.existsSync('music/'+s.enemy.theme+n+'.mp3'));
    }
    s.hp=1;s.enemy.hp=1;s.enemy.bleed=1;end();
    assert.equal(s.hp,s.max);
  }
  lineups.add(ids.join(','));
}
assert.equal(lineups.size,27);
assert.equal(stories.size,9);
assert(codexHTML().includes('Trial bosses · 9/9'));
for(const row of [...wilds,...challengers])discover('enemies',row[0]);
for(const name of artifacts)discover('artifacts',name);
const book=codexHTML();
for(const name of [...stories,...artifacts,...artifactNames,...E.slice(wildStart).map(r=>r[0])])assert(book.includes(name),name);
`)({getElementById:()=>({}),querySelector:()=>null},{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},assert,fs);
console.log('All 27 lineups, 9 stories, phase changes, healing, Codex entries and legacy saves passed.');
