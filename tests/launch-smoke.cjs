// Run: node tests/launch-smoke.cjs
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(x=>new Function(x));
const count=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"render=()=>{};let checks=0;function assert(v,m){if(!v)throw Error(m);checks++}for(let hero=0;hero<6;hero++)for(let diff=0;diff<6;diff++){difficulty=diff;start(hero);assert(s.hero===hero&&s.difficulty===diff,'start');for(let i=0;i<100;i++){let map=makeMap();assert(map.length===13&&map.flat().filter(x=>x==='shop').length===3&&map[12][0]==='boss'&&map[11].every(x=>x==='rest'),'map');}choose('boss',0);assert(s.screen==='map','invalid choice');choose('fight',0);assert(s.screen==='battle'&&s.hand.length===5,'battle start');}return checks;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:k=>k==='soulboundMastery1'?'[5,5,5,5,5,5]':null,setItem:()=>{}});
console.log(count+' assertions passed');

const store={};
const regressions=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"let n=0;for(let hero=0;hero<6;hero++){for(let e=0;e<4;e++)for(let i=0;i<2;i++){start(hero);s.map[0][0]='event';choose('event',0);s.eventId=e;render();if(!$.innerHTML.includes('resolveMystery('+i+')'))throw Error('missing handler');resolveMystery(i);if(s.screen==='convergence'){resolveMystery(i);if(s.screen!=='convergence')throw Error('duplicate convergence action');declineConvergence();}if(s.screen!=='map'||s.floor!==1)throw Error('mystery progression');resolveMystery(i);if(s.floor!==1)throw Error('duplicate action');n++;}start(hero);let saved=localStorage.getItem('soulbound04');s={screen:'start'};render();if(localStorage.getItem('soulbound04')!==saved)throw Error('startup overwrites save');resume();if(s.hero!==hero||s.screen!=='map')throw Error('resume');n++;}return n;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v});
console.log(regressions+' mystery and save regression cases passed');

const expansionStore={};
const expansionChecks=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"let n=0;function assert(v,m){if(!v)throw Error(m);n++}for(let hero=0;hero<6;hero++){localStorage.setItem('soulboundMastery1',JSON.stringify(Array(6).fill(-1)));difficulty=0;start(hero);choose('fight',0);s.enemy.pair=[0,1];let cards=rewardCards();assert(expansionCards[cards[0]]?.tier==='legendary','locked reward');localStorage.setItem('soulboundMastery1',JSON.stringify(Array.from({length:6},(_,i)=>i===hero?5:-1)));cards=rewardCards();assert(expansionCards[cards[0]]?.tier==='mythical'&&expansionCards[cards[0]].hero===hero,'secret reward');assert(art('',false).includes('mastered'),'skin');assert(showCard('guard','').includes('Awakening:'),'progress');s.awakening={guard:100};assert(showCard('guard','').includes('awakened-card'),'awake');assert(showCard(cards[0],'').includes('rarity-mythical'),'rarity');}return n;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:k=>expansionStore[k]??null,setItem:(k,v)=>expansionStore[k]=v});console.log(expansionChecks+' expansion assertions passed');

const assert=require('node:assert/strict');
new Function('document','localStorage','assert',scripts.find(x=>x.includes('function start(i)'))+'\n'+`
  start(0);
  s.screen='shop';
  s.deck=Array(10).fill('jab');
  s.gold=29;
  assert.match(encounter(),/Remove a card · 30 gold — Requires 30 gold/);
  removeCard(0);
  assert.equal(s.deck.length,10);
  assert.equal(s.gold,29);
  s.gold=30;
  assert.match(encounter(),/Remove a card · 30 gold<\\/summary>/);
  removeCard(0);
  assert.equal(s.gold,0);
  assert.equal(s.deck.length,9);
  s.gold=75;
  removeCard(0);
  assert.equal(s.gold,75);
  s.removed=false;
  removeCard(0);
  assert.equal(s.gold,45);
  s.removed=false;
  removeCard(0);
  assert.equal(s.deck.length,8);
  assert.equal(s.gold,45);
`)({getElementById:()=>({}),querySelector:()=>null},{getItem:()=>null,setItem:()=>{}},assert);
console.log('Card removal price, one per shop and minimum deck size passed');
