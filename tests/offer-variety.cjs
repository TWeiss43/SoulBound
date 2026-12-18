const assert=require('node:assert/strict'),fs=require('node:fs');
const engine=fs.readFileSync('index.html','utf8').split('<body>')[1].split('<script>')[1].split('</script>')[0];
function check(){
  let seed=731;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const rates=[[0,0],[0,0]];
  for(let h=0;h<6;h++){
    for(const level of [-1,1,2,4]){
      localStorage.setItem('soulboundMastery1',JSON.stringify(Array(6).fill(level)));
      start(h);
      const seen=[new Set(),new Set()];
      const trials=level===4?2000:300;
      for(let i=0;i<trials;i++){
        const shop=shopCards(),duel=duelCards();
        assert.equal(shop.length,7);
        assert.equal(duel.length,5);
        assert.deepEqual(duel.slice(0,3),taleIDs(h));
        assert(shop.some(k=>k.startsWith('tech')));
        assert(duel.every(heroCard));
        for(const [j,offer] of [shop,duel].entries()){
          assert.equal(new Set(offer).size,offer.length);
          const special=offer.filter(k=>expansionCards[k]);
          assert(special.length<=1);
          for(const k of offer){
            assert(k!=='twin');
            assert(heroCard(k)||(!exclusive.flat().includes(k)&&(expansionCards[k]?.hero??-1)===-1));
            if(!j)assert(!k.startsWith('tale'));
            if(rarity(k)==='mythical')assert(level>=expansionCards[k].unlock);
            if(!expansionCards[k]&&!k.startsWith('tale'))assert(!(j?s.duelOffer:s.shopStock)?.includes(k));
            seen[j].add(k);
          }
          if(level===4&&special.length)rates[j][Number(rarity(special[0])==='mythical')]++;
        }
        s.shopStock=shop;s.duelOffer=duel;
      }
      for(const k of Object.keys(C).filter(heroCard)){
        if(k==='twin'||expansionCards[k]?.tier==='mythical'&&expansionCards[k].unlock>level)continue;
        if(!k.startsWith('tale'))assert(seen[0].has(k),k);
        assert(seen[1].has(k),k);
      }
    }
    start(h);s.map[0][0]='event';choose('event',0);
    const choices=s.duelOffer.slice();
    assert(choices.every(k=>trialPanel().includes(C[k][0])));
    resume();assert.deepEqual(s.duelOffer,choices);
    takeTrial();resume();win();resume();assert.deepEqual(s.reward,choices);
    reward(choices[4]);assert.equal(s.deck.at(-1),choices[4]);
    start(h);s.map[0][0]='shop';choose('shop',0);
    const shop=s.shopStock.slice();resume();assert.deepEqual(s.shopStock,shop);
    // A pre-update duel had no stored preview and promised the three story cards.
    start(h);s.screen='event';s.eventId=0;takeTrial();resume();win();resume();
    assert.deepEqual(s.reward,taleIDs(h));
    const daily=()=>{
      startDaily();s.map[0][0]='event';choose('event',0);
      const choices=s.duelOffer.slice(),stock=shopCards();
      assert(![...choices,...stock].some(k=>rarity(k)==='mythical'));
      return [choices,stock];
    };
    const first=daily();
    localStorage.setItem('soulboundMastery1','[]');
    assert.deepEqual(daily(),first);
  }
  for(const [i,row] of rates.entries()){
    const pct=row.map(n=>n/120);
    console.log(i?'Duel':'Shop',pct.map(n=>n.toFixed(2)),'legendary / mythical percentages in 12,000 eligible offers');
    pct.forEach((n,j)=>assert(Math.abs(n-[[20,5],[30,10]][i][j])<1.5));
  }
}
const data={};
new Function('document','localStorage','assert','Math',engine+'\n('+check.toString()+')()')(
 {getElementById:()=>({}),querySelector:()=>null},{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},assert,Object.create(Math));
