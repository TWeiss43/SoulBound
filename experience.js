// Browser presentation and local run records. Gameplay owns all numbers.
function preference(key,fallback){
  try{return JSON.parse(localStorage.getItem('soulbound.'+key)??'null')??fallback}catch{return fallback}
}
function remember(key,value){
  try{localStorage.setItem('soulbound.'+key,JSON.stringify(value))}catch{}
}
function battleSpeed(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return 0;
  const speed=preference('speed',1);
  return [0,1,1.8].includes(speed)?speed:1;
}
function showDeck(deck=s.deck){
  if(!deck)return;
  openInfo('Deck · '+deck.length+' cards','<label>Sort by <select id="sort-cards">'+
    ['Original order','Energy','Rarity','Type','Upgraded first','Name'].map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+
    '</select></label><div class="deck-grid"></div>');
  const sort=document.getElementById('sort-cards');
  function populate(){
    const rank=['mythical','legendary','rare','uncommon','common'];
    const ordered=deck.filter(id=>typeof id==='string'&&Object.hasOwn(C,id.replace('+',''))&&/^\w+\+?$/.test(id));
    const compare=[null,(a,b)=>card(a)[1]-card(b)[1],(a,b)=>rank.indexOf(rarity(a.replace('+','')))-rank.indexOf(rarity(b.replace('+',''))),
      (a,b)=>card(a)[2].localeCompare(card(b)[2]),(a,b)=>up(b)-up(a),(a,b)=>card(a)[0].localeCompare(card(b)[0])][sort.value];
    if(compare)ordered.sort(compare);
    sort.closest('dialog').querySelector('.deck-grid').innerHTML=ordered.map(id=>showCard(id,'',true,deck!==s.deck)).join('');
  }
  sort.onchange=populate;populate();
}
function recentRuns(){
  const runs=preference('runs',[]);
  return Array.isArray(runs)?runs.filter(r=>r&&H[r.hero]&&Array.isArray(r.deck)):[];
}
function showJournal(){
  const runs=recentRuns();
  openInfo('Run history','<p>Last 30 completed runs on this device</p><div id="journal"></div>');
  const root=document.getElementById('journal');
  if(!runs.length)root.textContent='Your first result will appear here when your journey ends.';
  for(let i=0;i<H.length;i++){
    const heroRuns=runs.filter(r=>r.hero===i&&!r.loop&&!r.daily);
    if(!heroRuns.length)continue;
    const count=heroRuns.filter(r=>r.won).length;
    const stat=document.createElement('p');
    stat.textContent=H[i][0]+' · '+count+' wins from '+heroRuns.length+' runs';
    root.append(stat);
  }
  for(const r of runs){
    const section=document.createElement('section'),title=document.createElement('h3'),line=document.createElement('p');
    title.textContent=H[r.hero][0]+' · '+(r.won?'Victory':'Fell to '+r.cause)+' · '+new Date(r.id).toLocaleDateString();
    line.textContent='Trial '+r.act+' · Floor '+r.floor+' · A'+r.difficulty+' · '+r.wins+' wins · '+r.damage+' damage · '+r.casts+' ultimates · '+r.perfect+' flawless fights';
    const powers=[r.loop?'Endless '+r.loop:'',r.daily?'Daily '+r.daily:'',r.hardRoad?'Hard Road':'',omens[r.omen]?.[0],paths[r.hero]?.[r.evolution],['Crown of Shelter','Crown of Thorns'][r.crown]].filter(Boolean);
    if(powers.length)line.textContent+=' · '+powers.join(' · ');
    const deck=document.createElement('button');deck.textContent='Review '+r.deck.length+' cards';
    deck.onclick=()=>showDeck(r.deck);
    section.append(title,line,deck);root.append(section);
  }
}
function finishJourney(){
  const j=s.journey;
  if(!j)return;
  const runs=recentRuns(),won=s.screen==='victory';
  if(!runs.some(r=>r.id===j.id)){
    const cause=(j.fatal==='bleed'?'bleed against ':'')+(s.enemy?.name||'Unknown foe');
    remember('runs',[{...j,daily:s.daily,loop:s.loop,hardRoad:s.hardRoad,omen:s.omen,evolution:s.evolution,crown:s.crown,hero:s.hero,act:s.act,floor:Math.min(13,s.floor+1),difficulty:s.difficulty,deck:s.deck,won,cause},...runs].slice(0,30));
  }
  const summary=document.createElement('p');
  const medals=[j.perfect?'Untouched · '+j.perfect+' flawless fights':'',j.elites>=3?'Elite hunter':'',
    artifactSets().includes(3)?'Set collector':'',won?'Fatebreaker':''].filter(Boolean);
  summary.textContent=[j.wins+' battles won',j.damage+' damage',j.casts+' ultimates',...medals].join('  ·  ');
  const panel=$.querySelector('.offers');
  panel.prepend(summary);
  panel.insertAdjacentHTML('beforeend',btn('Run history','showJournal()'));
}
function incoming(){
  const [move,power]=intent();
  if(s.enemy.hp<=s.enemy.bleed)return 'Bleed defeats enemy before it acts';
  const attacks=['attack','bleed'].includes(move);
  const direct=attacks?Math.max(0,power-s.weak-s.block):0;
  const bleed=s.bleed+(move==='bleed'&&direct?(s.kind==='boss'&&s.act===3?3:2):0);
  const total=direct+bleed;
  let action=attacks?(direct?direct+' hit damage':'Hit blocked'):move==='guard'?'Enemy gains '+power+' block':'Enemy gains '+power+' strength';
  if(s.kind==='boss'&&s.enemy.phase===2){
    if(move==='guard'&&s.act===1)action+=' and heals up to 4 HP';
    if(move==='buff'&&s.act===2)action+=' and 6 block';
  }
  const heal=regenerationHeal(s.hp-total);
  return action+(bleed?' + '+bleed+' bleed':'')+(total>=s.hp?' · Lethal':
    (s.regen?' · Regen +'+heal+' HP':'')+(total||heal?' · '+(s.hp-total+heal)+' HP after turn':''));

}
function quickGuide(){
  const j=s.journey;
  if(!j?.fights||j.fights>3||!preference('guide',true))return;
  const tip=document.createElement('aside');tip.className='battle-guide';
  const hints=[
    s.turn?'Block resets every turn. Spend your energy, then end your turn.':s.energy<3?'The damage forecast updates as you play. End your turn to refill energy.':'Tap a card to play it. Red numbers show damage after armor. Blue shows block.',
    'Read the enemy intent. Use block against attacks and attack when they guard.',
    'Cards charge your Echo. Tap Echo to see its power or unleash it at '+ECHO_COST+'/'+ECHO_COST+'.'
  ];
  tip.innerHTML='<b>'+j.fights+'/3</b><span>'+hints[j.fights-1]+'</span><button>Skip guide</button>';
  tip.querySelector('button').onclick=()=>{
    remember('guide',false);document.getElementById('guidance').checked=false;tip.remove();
  };
  $.querySelector('.combat-summary').append(tip);
}
let lastOpponent,phase;
function battleView(){
  const summary=$.querySelector('.combat-summary');
  const stats=summary.textContent;
  summary.innerHTML='<strong class="risk"></strong><details><summary>Battle stats</summary><span></span></details>';
  summary.querySelector('span').textContent=stats;
  if(s.kind==='boss')summary.querySelector('details').insertAdjacentHTML('beforeend',omenText());
  const risk=summary.querySelector('.risk');
  risk.textContent=incoming();
  if(risk.textContent.includes('Lethal'))risk.classList.add('lethal');
  $.querySelectorAll('.hand .card').forEach((button,i)=>{
    const view=forecast(i);
    const tags=[];
    if(view.hit||view.armor>0)tags.push('<b class="loss">'+(view.lethal?'Finish':view.hit+' dmg')+'</b>');
    if(view.armor<0)tags.push('<b>Foe +'+(-view.armor)+' block</b>');
    if(view.armor>0)tags.push('<b>−'+view.armor+' armor</b>');
    if(view.guard)tags.push('<b>+'+view.guard+' block</b>');
    if(view.heal)tags.push('<b class="gain">+'+view.heal+' HP</b>');
    if(view.regen)tags.push('<b class="gain">+'+view.regen+' regen</b>');
    if(view.strength)tags.push('<b>+'+view.strength+' strength</b>');
    if(view.draw)tags.push('<b>Draw '+view.draw+'</b>');
    if(view.energy)tags.push('<b>+'+view.energy+' energy</b>');
    if(view.charge>1)tags.push('<b>+'+view.charge+' Echo</b>');
    if(view.bleed)tags.push('<b class="loss">+'+view.bleed+' bleed</b>');
    const [move,power]=intent();
    const reduction=Math.min(view.weak,Math.max(0,power-s.weak));
    if(view.weak&&!['attack','bleed'].includes(move)&&['delay','gravity'].includes(s.hand[i].replace('+','')))
      tags.push('<b>−'+view.weak+' next attack</b>');
    if(reduction&&['attack','bleed'].includes(move))tags.push('<b>−'+reduction+' atk</b>');
    if(tags.length)button.querySelector('.type').insertAdjacentHTML('afterend','<span class="projection">'+tags.join(' ')+'</span>');
    if(view.lethal&&!button.disabled)button.classList.add('finisher');
  });
  if(s.charge===ECHO_COST){
    const charge=$.querySelector('.echo-button');
    charge.classList.add('primed');charge.textContent='Echo ready';
  }
  if(s.kind==='elite'&&!s.enemy.pair){
    const e=s.enemy,info=document.createElement('div');
    info.className='trial-info';
    if(e.rival!=null){
      info.textContent=rivals[e.rival][3]+(e.minions?' · '+e.minions+' active':'');
      if(e.minions){
        const sprite=$.querySelector('.rival').parentElement;
        for(let n=0;n<Math.min(3,e.minions);n++){
          const pet=document.createElement('span');
          pet.className='summon'+(e.rival===0?' flock':'');
          pet.style.left=(-10+20*n)+'%';
          sprite.append(pet);
        }
      }
    }else if(e.trait!=null)info.textContent=traits[e.trait]+' · +25 gold on victory';
    else if(!s.turn&&!s.acted)info.innerHTML=btn('Give elite a random power for +25 gold','challengeElite()');
    summary.append(info);
  }
  quickGuide();
  if((s.kind==='boss'||s.enemy.pair||s.enemy.rival!=null)&&(lastOpponent!==s.enemy||phase!==s.enemy.phase)&&battleSpeed()){
    const phaseTwo=s.enemy.phase===2;
    const intro=document.createElement('button');
    intro.className='arrival';
    intro.style.setProperty('--speed',battleSpeed());
    intro.innerHTML='<small></small><strong></strong><span>Tap to skip</span>';
    intro.querySelector('small').textContent=s.enemy.pair?'CONVERGENCE':s.enemy.rival!=null?(s.enemy.rival<2?'SECRET BOSS':'STORY DUEL'):phaseTwo?'PHASE II · +3 STRENGTH':'TRIAL '+s.act+' · BOSS';
    intro.querySelector('strong').textContent=s.enemy.name;
    intro.onclick=()=>intro.remove();
    $.querySelector('.arena').append(intro);
    setTimeout(()=>intro.remove(),1450/battleSpeed());
  }
  lastOpponent=s.enemy;phase=s.enemy.phase;
}
let lastPrize;
function enrich(){
  const notice=$.querySelector('.awakening-notice');
  const token=s.screen==='reward'?s.reward:s.discoveryNotice;
  if(token&&token!==lastPrize&&battleSpeed()){
    const hand=$.querySelector('.reward .hand');
    hand?.classList.add('reveal');
    notice?.classList.add('prize-flash');
    const tier=hand?.querySelector('.rarity-mythical')?'mythical':hand?.querySelector('.rarity-legendary')?'legendary':notice?'artifact':null;
    if(tier)document.dispatchEvent(new CustomEvent('treasure',{detail:{tier}}));
  }
  lastPrize=token;
  const deck=document.getElementById('browse-deck');
  if(deck)deck.hidden=!s.deck;
  if(s.screen==='battle')battleView();
  if(s.screen==='dead'||s.screen==='victory')finishJourney();
  if(s.screen==='reward'){
    const prize=document.createElement('p');
    if(s.kind==='boss')prize.classList.add('boss-win');
    const gold=s.prizeGold?' · +'+s.prizeGold+' gold':'';
    prize.textContent=(combatTotals().taken?'Victory':'Flawless victory')+(s.kind==='boss'?' · Full heal to '+s.max+' HP':'')+gold+' · '+combatTotals().dealt+' damage';
    $.querySelector('.offers').prepend(prize);
  }
}
const renderGame=render;
render=()=>{renderGame();enrich();encounterCue();announceAchievements()};
document.addEventListener('DOMContentLoaded',()=>{
  const speed=document.getElementById('battle-speed'),guide=document.getElementById('guidance');
  speed.value=String(battleSpeed());
  speed.onchange=()=>remember('speed',Number(speed.value));
  guide.checked=preference('guide',true);
  guide.onchange=()=>{remember('guide',guide.checked);if(!guide.checked)$.querySelector('.battle-guide')?.remove();else if(s.screen==='battle'&&!$.querySelector('.battle-guide'))quickGuide()};
  enrich();
});

// Import completed journeys once. New records are checked after each rendered action.
achievementProgress(recentRuns());
function announceAchievements(){
  const {fresh}=achievementProgress();
  if(!fresh.length)return;
  const notice=document.createElement('aside');
  notice.className='award-notice';
  notice.setAttribute('role','status');
  notice.textContent='Achievement earned · '+fresh.join(' · ');
  document.querySelector('.award-notice')?.remove();
  document.body.append(notice);
  setTimeout(()=>notice.remove(),3400);
}

// Story cues are presentation only. Keep them separate from the campaign RNG.
function bossNumber(id=bossIndex()){return trialBosses.flat().indexOf(id)}
const storyColors=['#ac90ff','#ed667f','#efba66','#74d7ff','#80e1ac','#8a9cff','#b292fc','#5acbcc','#e05a65'];
const bossColors=['#7ad58c','#badd9a','#d78afa','#ffd881','#64b4f0','#ff8144','#b292fc','#5acbcc','#e05a65'];
function playStory(el,kind,id,variation=0){
  const boss=kind==='boss'||kind==='release';
  el.style.setProperty('--glow',(boss?bossColors:storyColors)[id]);
  el.classList.add('story-lit');
  const chapter=el.querySelector('.chapter');
  if(chapter&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const dust=document.createElement('div');
    dust.className='story-dust';
    dust.dataset.shape=id%6;
    dust.setAttribute('aria-hidden','true');
    for(let n=0;n<18;n++){
      const particle=document.createElement('i');
      const drift=(n*19+variation*23)%81-40;
      particle.style.cssText=`--x:${(n*41+id*7)%100}%;--wait:${(n*17+variation*5)%43/40}s;--drift:${drift}px;--spin:${id%6===1?drift/4:drift*5}deg`;
      dust.append(particle);
    }
    chapter.append(dust);
  }
  document.dispatchEvent(new CustomEvent('story-cue',{detail:{kind,id,variation}}));
}
document.addEventListener('toggle',e=>{
  const el=e.target;
  if(!el.open)return;
  if(el.matches('.boss-memory'))playStory(el,'boss',bossNumber(+el.dataset.boss));
  if(el.matches('.tale[data-scene]'))playStory(el,'duel',s.hero,rivalIndex());
},true);
let lastStory;
function encounterCue(){
  const el=$.querySelector('.place');
  if(!el){lastStory=null;return}
  const token=[s.journey?.id,s.act,s.floor,s.screen].join('/');
  if(token===lastStory)return;
  lastStory=token;
  const name=el.dataset.place;
  if(name==='reward'){
    if(s.kind==='boss')playStory(el,'release',bossNumber());
    else if(s.enemy?.rival!=null)playStory(el,'return',s.hero,s.enemy.rival);
  }else if(s.screen==='event')playStory(el,'mystery',s.eventId||0);
  else if(['victory','dead','convergence','evolve'].includes(name))playStory(el,name,s.hero);
}
