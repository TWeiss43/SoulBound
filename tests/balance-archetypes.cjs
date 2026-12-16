// Run node tests/balance-archetypes.cjs [sample count] [seed offset] [launch|sample] [hero IDs, e.g. 012] [competent|imperfect] [hard|trials]
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const engine=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(x=>x.includes('function start(i)'));
const policy="\nrender=()=>{};\nfunction campaign(hero,diff,style,seed){\nlet state=seed>>>0; Math.random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};\ndifficulty=diff;start(hero);let cleared=0,steps=0;const focus=[[[\"Temporal Striker\",\"repeat\",\"clock\",\"pierce\",\"storm\"],[\"Timekeeper\",\"delay\",\"freeze\",\"ward\",\"riposte\"],[\"Endless Cycle\",\"rewind\",\"mirror\",\"spark\",\"omen\"]],[[\"Crimson Weaver\",\"thread\",\"sew\",\"curse\"],[\"Blood Reaper\",\"harvest\",\"drain\",\"pierce\"],[\"Blood Guardian\",\"knot\",\"mend\",\"ward\",\"riposte\"]],[[\"Iron Juggernaut\",\"rage\",\"twin\",\"storm\"],[\"Armor Breaker\",\"quake\",\"crush\",\"pierce\"],[\"Eternal Bastion\",\"stance\",\"rush\",\"ward\",\"riposte\"]],[[\"Mirror Sentinel\",\"reflect\",\"ward\",\"riposte\"],[\"Prismblade\",\"prism\",\"pierce\",\"storm\"],[\"Infinite Reflection\",\"double\",\"spark\",\"omen\",\"reflect\"]],[[\"Eternal Bloom\",\"seed\",\"mend\",\"riposte\"],[\"Thornwarden\",\"thorn\",\"curse\",\"pierce\"],[\"Nature's Bulwark\",\"bark\",\"ward\",\"riposte\",\"aegis\"]],[[\"Gravity Master\",\"gravity\",\"ward\",\"riposte\"],[\"Astral Surge\",\"collapse\",\"storm\",\"pierce\"],[\"Orbital Engine\",\"orbit\",\"spark\",\"omen\",\"feint\"]]][hero][style].slice(1);let acquired=[];\nconst score=id=>{let c=card(id),k=id.replace('+','');return (c[3]*(hitCount(k))*(style===0?1.5:1)+c[4]*(style===1?(hero===0?1.1:1.5):.8)+(['rage','stance','seed','thread','sew','knot','orbit','spark','omen','mirror','gravity','freeze','delay'].includes(k)?(style===2?14:11):0)+(['mend','drain'].includes(k)?8:0))/(c[1]||.5)};\nconst best=a=>a.map((v,i)=>[v,i,score(v)+(focus.includes(v.replace('+',''))?12:0)]).sort((a,b)=>b[2]-a[2])[0];\nwhile(!['dead','victory'].includes(s.screen)){\nif(++steps>20000)throw Error('step limit '+hero+'/'+diff+'/'+seed+' '+s.screen);\nswitch(s.screen){\ncase 'map':{let a=s.map[s.floor].map((t,i)=>({t,i,v:({fight:4,elite:s.hp>s.max*.85?5:1,shop:s.gold>=45?8:1,rest:s.hp<s.max*.75?10:3,event:5,boss:20})[t]+Math.random()*2})).filter(x=>reachable(x.i)).sort((a,b)=>b.v-a.v)[0];choose(a.t,a.i);break}\ncase 'battle':{if(s.charge>=9&&!(s.hero===0&&style===1&&!s.alternateUltimate&&(!['attack','bleed'].includes(intent()[0])||s.weak>=intent()[1]))&&(s.hero!==1||s.enemy.bleed<8||s.enemy.hp>20)){ultimate();break}let [a,n]=intent(),need=['attack','bleed'].includes(a)?Math.max(0,n-s.block-s.weak):0;let p=s.potions.findIndex(k=>k==='heal'?s.hp<=s.max-12:k==='guard'?need>=10:k==='fire'?s.enemy.hp+s.enemy.block<=15||s.kind==='boss':k==='energy'?s.energy===0&&s.hand.length>0:false);if(p>=0){usePotion(p);break}let options=s.hand.map((id,i)=>{let c=card(id),k=id.replace('+',''),d=c[3]*(hitCount(k));return {i,v:score(id)+Math.min(need,c[4])*1.8-(hero===0&&style===1&&c[4]>0&&need===0?12:0)-(need===0?c[4]*1.2:0)+(d>=s.enemy.hp+s.enemy.block?100:0)+(['delay','gravity','freeze'].includes(k)?Math.min(need,6)*1.8:0)+(['rage','stance','seed'].includes(k)&&s.enemy.hp>25?8:0),cost:c[1]}}).filter(x=>x.cost<=s.energy&&x.v>0).sort((a,b)=>b.v-a.v);if(options.length)play(options[0].i);else end();break}\ncase 'reward':{let boss=s.kind==='boss';let b=best(s.reward);if(b&&b[2]>=7)acquired.push(b[0]);reward(b&&b[2]>=7?b[0]:null);if(boss)cleared++;break}\ncase 'rest':{let b=best(s.deck.filter(k=>!up(k)));if(s.hp<s.max*.75||!b)heal();else upgrade(s.deck.indexOf(b[0]));break}\ncase 'shop':{let b=best(s.shopStock);if(s.gold>=45&&b&&b[2]>=9){acquired.push(b[0]);buy(b[0]);}else if(s.gold>=REMOVAL_COST&&s.deck.includes('jab')&&!s.removed&&s.deck.length>8)removeCard(s.deck.indexOf('jab'));else if(s.gold>=30&&s.potions.length<2)buyPotion();else advance();break}\ncase 'event':resolveMystery(s.eventId===2&&s.hp<s.max-15?0:1);break;\ncase 'convergence':declineConvergence();break;\ncase 'evolve':evolve(style===1?0:1);break;\ndefault:throw Error('unknown screen '+s.screen);\n}}\nreturn {cleared,deck:s.deck,acquired,focus};\n}\nreturn campaign;\n";
const count=Number(process.argv[2]||100),offset=Number(process.argv[3]||0);
if(!Number.isSafeInteger(count)||count<1||!Number.isSafeInteger(offset)||offset<0)throw Error('invalid sample range');
// The two builds shown in each selection profile. Cassian skips Temporal Striker.
const launchStyles = [[1,2],[0,1],[0,1],[0,1],[0,1],[0,1]];
const sample = process.argv[4] === 'sample';
const heroes = process.argv[5] || '012345';
const imperfect = process.argv[6] === 'imperfect';
if(!/^[0-5]+$/.test(heroes)) throw Error('invalid hero list');
// Keep the competent benchmark intact. In the diagnostic variant the player
// sometimes misses a potion, picks the runner-up or takes a different route.
const strategy = imperfect ? policy
  .replace('if(p>=0)', 'if(p>=0 && Math.random()>.25)')
  .replace('play(options[0].i)', 'play(options[options.length>1 && Math.random()<.15?1:0].i)')
  .replace('Math.random()*2}', 'Math.random()*5}')
  .replace('12:0)]).sort', '12:0)+Math.random()*10]).sort') : policy;
const trialStrategy=process.argv[7]==='trials' ? strategy.replace('resolveMystery(s.eventId', 'if(trialReady())takeTrial();else resolveMystery(s.eventId') : strategy;
const compile = new Function('document','localStorage','Math',engine+(process.argv[7]==='hard'?'\nhardRoad=true;':'')+trialStrategy);
const documentStub = {getElementById:()=>({innerHTML:''}),querySelector:()=>null};
for(const hero of Array.from(heroes,Number)){
  for(const style of (sample || process.argv[4]==='launch' ? launchStyles[hero] : [0,1,2])){
    for(let diff=0;diff<6;diff++){
      let store={};
      const storage = {getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
      const totals=[0,0,0],cards={};
      const run=compile(documentStub,storage,Object.create(Math));
      for(let i=0;i<count;i++){
        store={soulboundMastery1:JSON.stringify(Array(6).fill(diff-1))};
        // Spread adjacent seed IDs across the 32-bit LCG state space.
        const seed=sample ? Math.imul(offset+i+1,2654435761)>>>0 : offset+i+1;
        const result=run(hero,diff,style,seed);
        for(let j=0;j<result.cleared;j++) totals[j]++;
        if(sample){
          for(const k of result.acquired) cards[k]=(cards[k]||0)+1;
        }else console.log(JSON.stringify({hero,diff,style,seed,...result}));
      }
      console.log(JSON.stringify({hero,diff,style,count,offset,totals,...(sample?{cards,imperfect,...(process.argv[7]==='hard'?{hardRoad:true}:{})}:{})}));
    }
  }
}
