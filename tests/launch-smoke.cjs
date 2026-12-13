// Run: node tests/launch-smoke.cjs
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(x=>new Function(x));
const count=new Function('document','localStorage',scripts.find(x=>x.includes('function start(i)'))+'\n'+"render=()=>{};let checks=0;function assert(v,m){if(!v)throw Error(m);checks++}for(let hero=0;hero<6;hero++)for(let diff=0;diff<6;diff++){difficulty=diff;start(hero);assert(s.hero===hero&&s.difficulty===diff,'start');for(let i=0;i<100;i++){let map=makeMap();assert(map.length===13&&map.flat().filter(x=>x==='shop').length===3&&map[12][0]==='boss'&&map[11].every(x=>x==='rest'),'map');}choose('boss',0);assert(s.screen==='map','invalid choice');choose('fight',0);assert(s.screen==='battle'&&s.hand.length===5,'battle start');}return checks;")({getElementById:()=>({innerHTML:''}),querySelector:()=>null},{getItem:()=>null,setItem:()=>{}});
console.log(count+' assertions passed');
