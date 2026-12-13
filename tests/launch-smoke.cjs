// Run: node tests/launch-smoke.cjs
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(x=>new Function(x));
const count=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"render=()=>{};let checks=0;function assert(v,m){if(!v)throw Error(m);checks++}for(let hero=0;hero<6;hero++)for(let diff=0;diff<6;diff++){difficulty=diff;start(hero);assert(s.hero===hero&&s.difficulty===diff,'start');for(let i=0;i<100;i++){let map=makeMap();assert(map.length===13&&map.flat().filter(x=>x==='shop').length===3&&map[12][0]==='boss'&&map[11].every(x=>x==='rest'),'map');}choose('boss',0);assert(s.screen==='map','invalid choice');choose('fight',0);assert(s.screen==='battle'&&s.hand.length===5,'battle start');}return checks;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:()=>null,setItem:()=>{}});
console.log(count+' assertions passed');

const store={};
const regressions=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"let n=0;for(let hero=0;hero<6;hero++){for(let e=0;e<4;e++)for(let i=0;i<2;i++){start(hero);s.map[0][0]='event';choose('event',0);s.eventId=e;render();if(!$.innerHTML.includes('resolveMystery('+i+')'))throw Error('missing handler');resolveMystery(i);if(s.screen!=='map'||s.floor!==1)throw Error('mystery progression');resolveMystery(i);if(s.floor!==1)throw Error('duplicate action');n++;}start(hero);let saved=localStorage.getItem('soulbound04');s={screen:'start'};render();if(localStorage.getItem('soulbound04')!==saved)throw Error('startup overwrites save');resume();if(s.hero!==hero||s.screen!=='map')throw Error('resume');n++;}return n;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v});
console.log(regressions+' mystery and save regression cases passed');
