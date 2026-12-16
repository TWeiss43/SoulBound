// The combat engine owns outcomes. This presentation layer uses elapsed time
// and deterministic particle paths, never the campaign's random stream.
(()=>{
const actions={play,end,ultimate};
const sheets=[
  ['hero_lucien','hero_seraph','hero_mira'],
  ['hero_iris','hero_orion'],
  ['enemy_goblin','enemy_ranger','enemy_wolf'],
  ['enemy_knight','enemy_windmage','enemy_griffin'],
  ['enemy_astral_stalker','enemy_void_mage','enemy_sky_drake'],
  ['enemy_stone_golem','enemy_shieldbreaker','enemy_crystal_golem'],
  ['boss_grove_guardian','boss_radiant_champion','boss_celestial_dragon']
];
const atlases=new Map();
function atlas(face){
  const key=face.src.split('/').pop().split('.')[0];
  const index=sheets.findIndex(list=>list.includes(key));
  if(index<0&&key!=='hero_cassian')return;
  if(!atlases.has(index)){
    const img=new Image();
    img.src=index<0?'./cassian-motion.png':'./motion'+index+'.png';
    atlases.set(index,img);
  }
  return {img:atlases.get(index),index,row:sheets[index]?.indexOf(key)};
}
// Load just the participants' sheets as soon as a battle appears.
new MutationObserver(()=>document.querySelectorAll('.arena .combatant').forEach(atlas))
  .observe(document.getElementById('app'),{childList:true});
// Hand-painted frame boundaries vary slightly, especially around wings.
const cuts=[
  [[0,348,703,1086],[724,716,724],[1111,1097,1113]],
  [[0,443,887],[886,870],[1337,1330]],
  [[0,359,724,1086],[674,724,674]],
  [[0,353,724,1086],[722,721,716]],
  [[0,346,724,1086],[704,724,714]],
  [[0,324,673,1086],[709,750,673]],
  [[0,358,721,1086],[714,693,706]]
];
function poses(body){
  const faces=[...body.querySelectorAll('.combatant')];
  return faces.map((face,i)=>{
    const data=atlas(face);
    if(!data?.img.naturalWidth)return;
    const {img,index,row}=data, sprite=document.createElement('div');
    sprite.className='posing';
    let cells;
    if(index>=0){
      sprite.classList.add('pose-sheet');
      sprite.style.backgroundImage='url("'+img.src+'")';
      const [ys,mid,last]=cuts[index],w=img.naturalWidth,h=img.naturalHeight;
      const xs=[0,w/4,mid[row],last?.[row]||w*.75,w];
      const top=ys[row],height=ys[row+1]-top,scale=111/(faces.length*w/4);
      cells=xs.slice(0,4).map((left,j)=>{
        const width=xs[j+1]-left;
        return {
          backgroundSize:w*100/width+'% '+h*100/height+'%',
          backgroundPosition:left*100/(w-width)+'% '+top*100/(h-height)+'%',
          width:width*scale+'%',height:height*scale+'%',
          left:((i+.5)*100/faces.length-width*scale/2)+'%',bottom:-6/faces.length+'%'
        };
      });
    }
    sprite.style.opacity=0;
    body.append(sprite);
    return (p,t,after,age)=>{
      const swing=after<0?(age<65?3:age<121?4:2):after<64?3:after<150?4:5;
      const frame=p<.33?0:p<.66?1:p<.9?2:swing;
      if(cells)Object.assign(sprite.style,cells[[0,1,2,2,3,0][frame]]);
      else sprite.style.backgroundPosition=(frame%3*50)+'% '+(frame>2?100:0)+'%';
      const mix=smooth(t/50)*(1-smooth((after-(index<0?200:137))/112));
      face.style.opacity=1-mix;sprite.style.opacity=mix;
    };
  }).filter(Boolean);
}
const defs=document.createElementNS('http://www.w3.org/2000/svg','svg');
defs.style.cssText='position:absolute;pointer-events:none;width:0;height:0';
// Key the near-white registration paper in the frame atlas.
defs.innerHTML='<filter id="paper-key" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -5 -5 -5 1 13.4"/></filter>';
defs.innerHTML+='<filter id="ink-key" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 7 7 7 0 -0.26"/></filter>';
document.body.append(defs);
const tau=2*Math.PI, clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
const hues={time:'#ffce58',mirror:'#53edff',blood:'#ff466b',bloom:'#6dff92',gravity:'#b583ff',iron:'#ffa44a',storm:'#7aaeff',slash:'#ffe98b',enemy:'#ff784d',arrow:'#bdff85'};
const schools=['time','blood','iron','mirror','bloom','gravity'];
const names=['Chrono Lock','Crimson Binding','Heaven Breaker','Prismatic Aegis','Eternal Bloom','Astral Collapse'];
const elements={delay:'time',rewind:'time',clock:'time',freeze:'time',repeat:'time',curse:'blood',thread:'blood',knot:'blood',sew:'blood',harvest:'blood',drain:'blood',thorn:'bloom',seed:'bloom',bark:'bloom',mend:'bloom',collapse:'gravity',gravity:'gravity',orbit:'gravity',storm:'storm',spark:'storm',prism:'mirror',reflect:'mirror',mirror:'mirror',aegis:'mirror',crush:'iron',rage:'iron'};
function unleash(arena,label,color,speed){
  const shot=document.createElement('div');
  shot.className='unleash echo-'+s.hero;
  shot.style.setProperty('--accent',color);
  shot.style.setProperty('--speed',speed);
  shot.innerHTML='<div class="echo-wake"></div><img alt=""><div class="callout"><small></small><strong></strong></div>';
  shot.querySelector('img').src='./echo_'+heroArt[s.hero]+'.png';
  shot.querySelector('small').textContent=H[s.hero][1];
  shot.querySelector('strong').textContent=label;
  arena.append(shot);
  document.dispatchEvent(new CustomEvent('soul-cast',{detail:{hero:s.hero,speed}}));
}
let busy=false;
function animate(kind,args){
  if(busy || s.screen!=='battle')return;
  const enemy=kind==='end',ult=kind==='ultimate',id=kind==='play'?s.hand[args[0]]:null;
  if(kind==='play'&&(!id||card(id)[1]>s.energy)||ult&&s.charge<ECHO_COST)return;
  const arena=document.querySelector('.arena');
  const speed=battleSpeed();
  const key=id?.replace('+',''),extra=expansionCards[key],score=resonance.scores.get(key);
  const prediction=id?forecast(args[0]):null;
  const count=hitCount(key);
  const armor=s.enemy.block;
  function contact(n){
    if(enemy){
      if(!bleedKill)document.dispatchEvent(new CustomEvent('card-impact',{detail:{score:resonance.opponent(s.enemy,move),n,blocked:attack&&power<=s.block+s.weak,speed}}));
      return;
    }
    if(!score)return;
    const blocked=attack&&!!prediction.armor&&(!prediction.hit||armor>=n*(card(id)[3]+s.str+up(id)));
    document.dispatchEvent(new CustomEvent('card-impact',{detail:{score,n,blocked,speed}}));
  }
  if(speed)arena?.querySelector('.arrival')?.remove();
  const [move,power]=intent();
  const bleedKill=enemy && s.enemy.hp<=s.enemy.bleed;
  const attack=enemy?!bleedKill&&['attack','bleed'].includes(move):ult?
    (s.alternateUltimate?s.hero>=1:[2,3,5].includes(s.hero))||s.evolution===1:
    card(id)[3]>0||['reflect','harvest'].includes(key)||card(id)[2]==='attack';
  const debuff=ult?s.hero<2:['thread','curse','freeze','delay','gravity','knot'].includes(key);
  const guard=!attack&&!debuff;
  if(!arena||!speed){
    for(let n=1;n<=count;n++)contact(n);
    return actions[kind](...args);
  }
  const foeType=enemy&&!s.enemy.pair?E.find(e=>e[0]===s.enemy.name)?.[3]:'';
  const ranged=['boss_regent','boss_moth','boss_depths','stump','falcon','lantern','salamander','windmage','void_mage','ranger','sky_drake','boss_celestial_dragon'].includes(foeType);
  const leap=['boss_hart','boss_pyre','mantis','lion','panther','griffin','wolf','astral_stalker','boss_radiant_champion'].includes(foeType);
  const magic={boss_hart:'bloom',boss_moth:'mirror',boss_scarab:'iron',
    boss_pyre:'time',boss_depths:'storm',boss_regent:'gravity',boar:'iron',mantis:'bloom',stump:'bloom',lion:'time',falcon:'storm',brass:'iron',panther:'gravity',lantern:'mirror',salamander:'iron',ranger:'arrow',windmage:'storm',void_mage:'gravity',sky_drake:'mirror',boss_celestial_dragon:'storm',
    boss_grove_guardian:'bloom',boss_radiant_champion:'time',wolf:'mirror',astral_stalker:'gravity',
    crystal_golem:'mirror',stone_golem:'storm',shieldbreaker:'iron',griffin:'time',knight:'storm'};
  const spell=ranged||(!enemy&&s.hero>=3&&attack)||ult||!!extra||['collapse','prism','storm','gravity','drain','thread','sew','curse','reflect','freeze','delay','harvest'].includes(key);
  const heavy=ult||!!extra||['quake','crush','collapse'].includes(key)||enemy&&['elite','boss'].includes(s.kind);
  const element=enemy&&s.enemy.rival!=null&&!bleedKill?['time','gravity','blood','mirror'][s.enemy.rival]:bleedKill?'blood':enemy?(attack?magic[foeType]||'enemy':'mirror'):ult?schools[s.hero]:score?.element||elements[key]||schools[signatureCards[key]?.hero]||schools[extra?.hero]||(guard?'mirror':schools[s.hero]);
  const color=score?.color||hues[element],dir=enemy?-1:1;
  if(score){
    arena.style.setProperty('--impact',color);
    if(score.tier>=3)arena.classList.add(score.tier===4?'mythic-cast':'legend-cast');
  }
  const [hero,foe]=arena.querySelectorAll('.fighter'),actor=enemy?foe:hero,target=enemy?hero:foe;
  const body=actor.querySelector('.sprite'),victim=target.querySelector('.sprite');
  const echo=body.querySelector('.echo-art');
  const area=arena.getBoundingClientRect();
  const center=node=>{const r=node.getBoundingClientRect();return [r.left+r.width/2-area.left,r.top+r.height*.52-area.top]};
  const [x,y]=center(body),[tx,ty]=center(victim),size=body.offsetHeight;
  const dest=guard?x:tx,reach=attack&&!spell?Math.max(0,Math.abs(tx-x)-size*.64):size*.07;
  const blocked=enemy ? power<=s.block+s.weak :
    attack && id && card(id)[3]>0 && key!=='quake' && !signatureCards[key]?.effect.breakGuard &&
    (card(id)[3]+s.str+up(id)*(count>1?1:3))*count<=s.enemy.block;
  const wind=ult?840:heavy?295:spell?235:guard?145:leap?270:215;
  const gap=count===2?166:116,final=wind+(count-1)*gap,duration=final+(heavy?400:guard?235:315)+(prediction?.lethal?135:0);
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  if(!g)return actions[kind](...args);
  const ratio=Math.min(2,devicePixelRatio||1);
  canvas.width=area.width*ratio;canvas.height=area.height*ratio;
  canvas.className='action';canvas.setAttribute('aria-hidden','true');
  g.scale(ratio,ratio);arena.append(canvas);
  const label=ult?(s.alternateUltimate?alternateNames[s.hero]:names[s.hero]):id&&rarity(key)!=='common'?card(id)[0]:null;
  if(ult)unleash(arena,label,color,speed);
  else if(label){
    const el=document.createElement('div');el.className='strike-name';el.textContent=label;el.style.color=color;arena.append(el);
  }
  const frames=!bleedKill&&(attack||spell||debuff)?poses(body):[];
  const beforeBleed=[s.bleed,s.enemy.bleed];
  const drops=[0,0];
  const state=s,old=[s.hp,s.enemy.hp],start=performance.now();
  let hit=0,done=false,committed=false;
  busy=true;
  const buttons=[...document.querySelectorAll('#app button:not(:disabled)')];
  buttons.forEach(b=>b.disabled=true);
  actor.classList.add('acting',enemy?'sbEnemyAttack':attack?'sbAttack':'sbGuard');
  function resolve(){
    if(committed||s!==state||s.screen!=='battle')return;
    committed=true;
    // Keep the old arena for the short follow-through, including on a knockout.
    const drawUI=render;
    try{render=()=>{};actions[kind](...args)}finally{render=drawUI}
    save();
    const loss=Math.max(old[0]-s.hp,old[1]-s.enemy.hp);
    if(loss>0){
      const shake=Math.min(7,.35+loss*.18);
      arena.animate([0,-1,.72,-.42,.2,0].map(n=>({translate:n*shake+'px '+Math.abs(n)*shake*.42+'px'})),{duration:190/speed});
      if(s.kind==='boss'||s.enemy.rival<2&&s.enemy.rival!=null)arena.classList.add('rupture');
    }
    if(s.enemy.hp<=0||s.hp<=0){
      const fallen=s.enemy.hp<=0?foe:hero;
      fallen.style.setProperty('--fade-time',(duration-final)/speed+'ms');
      fallen.classList.add('fallen', ['scatter','sink','recede'][(s.hero+s.act)%3]);
      document.dispatchEvent(new CustomEvent('soul-fall',{detail:{boss:s.kind==='boss'}}));
    }
    // End resolves enemy bleed before the enemy can act. Newly inflicted
    // hero bleed also ticks immediately, so include the consumed stack.
    drops[1]=enemy?beforeBleed[1]:s.enemy.bleed-beforeBleed[1];
    if(enemy&&!bleedKill&&beforeBleed[0]+s.bleed>0)drops[0]=s.bleed+1;
    [old[0]-s.hp,old[1]-s.enemy.hp].forEach((loss,i)=>{
      if(!loss)return;
      const el=document.createElement('span');el.className='sbFloat';
      el.textContent=loss>0?'−'+loss:'+'+(-loss);el.style.color=loss>0?'#fff1cd':'#94ffac';
      (i?foe:hero).append(el);
    });
  }
  function contacts(t){
    while(hit<count&&t>=wind+hit*gap){
      hit++;contact(hit);
      document.dispatchEvent(new CustomEvent('soul-hit',{detail:{heavy,spell,guard:guard||blocked}}));
      if(hit===count)resolve();
    }
  }
  function finish(){
    if(done)return;done=true;clearTimeout(watchdog);
    // A slow frame can skip the final impact. Emit each missed contact once.
    try{
      if(state===s&&arena.isConnected)contacts(duration);
      resolve();
    }finally{
      busy=false;buttons.forEach(b=>b.disabled=false);
      if(state===s)render();
    }
  }
  const watchdog=setTimeout(finish,duration/speed+200);
  if(ult){
    const skip=document.createElement('button');
    skip.className='skip-echo';skip.textContent='Skip';
    skip.onclick=finish;arena.append(skip);
  }
  function paint(now){
    if(done)return;
    if(state!==s||!arena.isConnected||(now-start)*speed>=duration)return finish();
    const elapsed=Math.max(0,(now-start)*speed);
    const t=prediction?.lethal&&elapsed>final?final+(elapsed-final)*.66:elapsed,p=clamp(ult?(t-345)/(wind-345):t/wind),after=t-final;
    const retreat=smooth((after-78)/(duration-final-78)),load=Math.sin(Math.PI*smooth(p/.7));
    const dash=smooth((p-.5)*2),hitIndex=Math.max(0,Math.min(count-1,Math.floor((t-wind)/gap)));
    const age=t-wind-hitIndex*gap;
    const recoil=age<0?0:Math.sin(Math.PI*clamp(age/218)**.55)*(blocked?.35:1);
    const combo=t>=wind&&after<0?Math.sin(Math.PI*age/gap):0;
    const dx=dir*((reach*(score?.reach||1)*dash-size*.065*load)*(1-retreat)-size*.11*combo);
    const lift=attack&&!spell?-size*((leap?.23:.075)*Math.sin(Math.PI*dash)+.055*Math.sin(Math.PI*retreat)):-size*.05*load;
    if(!bleedKill)body.style.transform='translate3d('+dx+'px,'+lift+'px,0)';
    if(echo){
      const amount=Math.sin(Math.PI*clamp(t/duration));
      echo.style.opacity=String(ult?.65+.35*amount:.65-.5*dash*(1-retreat));
      if(spell||ult)echo.style.transform='translate('+amount*36+'%,'+(-amount*14)+'%)';
    }
    frames.forEach(show=>show(p,ult?Math.max(0,t-345):t,after,age));
    if(attack){
      const kick=dir*recoil*size*(heavy?.115:.074);
      victim.style.transform='translate3d('+kick+'px,'+(-Math.abs(kick)*.35)+'px,0)';
      victim.style.filter=age>=0&&age<75?'brightness(1.7)':'';
    }
    contacts(t);
    g.clearRect(0,0,area.width,area.height);
    g.save();g.translate(dest,guard?y:ty);g.scale(size*dir,size);
    if(!bleedKill)drawFX(g,{t,p,age,after,element,color,spell,guard,heavy,attack,blocked,ult,hitIndex,count,origin:(x-dest)*dir/size,blade:(x+dx-dest)*dir/size+.64});
    if(score)resonance.draw(g,score,p,age,(x-dest)*dir/size,hitIndex);
    g.restore();
    if(after>=0)drops.forEach((amount,i)=>{
      if(amount<=0)return;
      const [cx,cy]=i===Number(enemy)?[x,y]:center(victim);
      bleedDrops(g,cx,cy,size,after,amount);
    });
    requestAnimationFrame(tick);
  }
  function tick(time){try{paint(time)}catch(err){console.error(err);finish()}}
  requestAnimationFrame(tick);
}
// Parallel silk strands travel together, then loosen into flowing bands at contact.
function crimsonSilk(g,{p,t,after,origin,guard,ult,spell,blade,hitIndex}){
  const reach=smooth(p/.96);
  const release=clamp(after/(ult?360:260));
  const alpha=smooth(p*5)*(1-smooth(release));
  const from=guard?-.38:spell?origin+.22:Math.min(-.53,blade-.82);
  const head=from+(.43-from)*reach;
  const tail=from+(-.42-from)*smooth((p-.55)/.45)+release*.64;
  if(head<=tail||!alpha)return;
  g.save();
  g.lineCap='round';
  const bands=ult?4:3;
  for(let i=0;i<bands;i++){
    const lane=i-(bands-1)/2;
    const lift=lane*(.14+.06*(1-reach)+.14*release);
    const curve=(u,offset)=>{
      const x=tail+u*(head-tail);
      const y=lift+.115*Math.sin(5*x-t/116+hitIndex)+.06*Math.sin(8*x-t/76)
        -.17*release-.07*(1-reach)+offset;
      return [x,y];
    };
    // A tapered fabric edge and a thin highlight move along each ribbon.
    const width=u=>(ult?.039:.026)*Math.sin(Math.PI*u)**.65;
    g.beginPath();
    for(let j=0;j<=40;j++)g.lineTo(...curve(j/40,width(j/40)));
    for(let j=40;j>=0;j--)g.lineTo(...curve(j/40,-width(j/40)));
    g.closePath();
    g.globalAlpha=alpha;
    g.fillStyle=i%2?'#f23b62':'#be0b39';
    g.shadowBlur=9;g.shadowColor='#ff134d';g.fill();
    g.shadowBlur=0;
    g.beginPath();
    for(let j=0;j<=40;j++)g.lineTo(...curve(j/40,-width(j/40)*.76));
    g.lineWidth=.007;g.strokeStyle='#ffb0a9';g.stroke();
  }
  g.restore();
}

// Droplets follow the affected body, including a moving enemy on its own turn.
function bleedDrops(g,x,y,size,age,amount){
  g.save();g.translate(x,y);g.scale(size,size);
  const count=Math.min(7,3+Math.ceil(amount/3));
  for(let i=0;i<count;i++){
    const u=clamp((age-i*13)/205);
    if(!u||u===1)continue;
    const r=(.024+.007*(i%3))*Math.sin(Math.PI*u)**.45;
    g.save();
    g.translate((i%2?1:-1)*(.10+.05*i+.03*u),-.21+.13*(i%3)+.46*u*u);
    g.scale(r,r);
    g.globalAlpha=1-smooth((u-.62)/.38);
    g.fillStyle='#c50e3b';g.strokeStyle='#670826';g.lineWidth=.16;
    g.beginPath();g.moveTo(0,-1.95);
    g.bezierCurveTo(-.16,-1.15,-1,-.58,-1,0);
    g.arc(0,0,1,Math.PI,0,true);
    g.bezierCurveTo(1,-.58,.16,-1.15,0,-1.95);
    g.fill();g.stroke();
    g.fillStyle='#ffb7bc';g.beginPath();g.ellipse(-.42,-.08,.19,.37,.35,0,tau);g.fill();
    g.restore();
  }
  g.restore();
}
function drawFX(g,{t,p,age,after,element,color,spell,guard,heavy,attack,blocked,ult,hitIndex,count,origin,blade}){
  if(element==='blood')return crimsonSilk(g,{p,t,after,origin,guard,ult,spell,blade,hitIndex});
  const fade=1-clamp(after/(heavy?390:295)),burst=age<0?0:1-clamp(age/250);
  g.lineCap='round';g.lineJoin='round';
  function line(points,w,c,a){
    g.globalAlpha=clamp(a);g.strokeStyle=c;g.lineWidth=w;g.beginPath();
    points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
  }
  function ring(r,w,a,c=color,n=0,rot=0){
    if(n)return line(Array.from({length:n+1},(_,i)=>[r*Math.cos(rot+tau*i/n),r*Math.sin(rot+tau*i/n)]),w,c,a);
    g.beginPath();g.arc(0,0,r,0,tau);g.globalAlpha=clamp(a);g.strokeStyle=c;g.lineWidth=w;g.stroke();
  }
  function flare(x,y,r,a){
    const f=g.createRadialGradient(x,y,0,x,y,r);
    f.addColorStop(0,'#fffffa');f.addColorStop(.2,color);f.addColorStop(1,color+'00');
    g.globalAlpha=clamp(a);g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);
  }
  if(element==='arrow'&&age<0){
    const u=smooth((p-.42)/.58),x=origin*(1-u),y=-.13*Math.sin(u*Math.PI);
    line([[x-.38,y],[x,y]],.023,color,u);
    line([[x-.06,y-.035],[x,y],[x-.06,y+.035]],.014,'white',u);
    flare(x,y,.08,u);
  }else if((spell||guard)&&element!=='arrow'){
    const grow=smooth(p*1.6),opacity=fade*grow;
    g.save();g.translate(guard?.23:0,0);
    g.scale(guard?.74:1,1);
    const r=(ult?.5:.39)*grow+.09*(1-fade);
    ring(r,.016,opacity*.7);ring(r,.004,opacity,'white');
    ring(r*.86,.006,opacity,color,6,t/420);
    if(element==='time'){
      for(let j=0;j<36;j++){
        g.rotate(tau/36);
        line([[0,-r],[0,-r*(j%3?.93:.8)]],j%3?.006:.014,'#fff4ae',opacity);
      }
      g.rotate(-p*tau*1.3);line([[0,-.7*r],[0,0],[r*.45,0]],.017,'white',opacity);
    }else if(element==='bloom'){
      for(let j=0;j<8;j++){
        g.rotate(tau/8);
        line([[0,0],[r*.2,r*.54],[0,r],[-r*.2,r*.54],[0,0]],.01,color,opacity);
      }
    }else if(element==='gravity'){
      for(let j=0;j<3;j++){g.rotate(tau/3+t/640);g.save();g.scale(1,.34);ring(r*1.24,.023,opacity,'#eeccff');g.restore()}
      g.globalAlpha=opacity*.82;g.fillStyle='#1a0736';g.beginPath();g.arc(0,0,r*.48,0,tau);g.fill();
    }else if(element==='iron'){
      for(let i=0;i<8;i++){
        g.rotate(tau/8);
        line([[-r*.12,-r*.69],[0,-r],[r*.12,-r*.69]],.022,color,opacity);
      }
      if(burst){
        g.save();g.translate(0,.43);g.scale(1,.21);
        ring(.16+.67*(1-burst),.038,burst,'#fff3ab');
        g.restore();
      }
    }else if(element==='mirror'&&!guard){
      for(let j=0;j<6;j++){
        g.rotate(tau/6);
        const q=r*(.85+.56*(1-fade));
        line([[0,-q],[-.06,-q*.6],[0,-q*.35],[.06,-q*.6],[0,-q]],.01,j%2?'#ccadff':'#a7ffff',opacity);
      }
    }else if(guard){
      line([[0,-.29],[.21,-.2],[.16,.09],[0,.28],[-.16,.09],[-.21,-.2],[0,-.29]],.018,'white',opacity);
    }else ring(r*.65,.014,opacity,'white',4,-t/340);
    g.restore();
    if(!guard&&age<0){
      const travel=smooth((p-.23)/.77);
      for(let j=-1;j<2;j++){
        const pts=[];
        for(let k=0;k<22;k++){
          const u=clamp(travel-k*.023);
          pts.push([origin*(1-u),Math.sin(u*Math.PI)*(.22*j-.1)+.045*Math.sin(10*u+j*3)]);
        }
        line(pts,.044,color,p*.67);line(pts,.008,'white',p);flare(...pts[0],.105,p);
      }
    }
  }
  // Tapered blade ribbons follow the active swing. Additional hits alternate direction.
  if(attack&&!spell&&heavy&&burst){
    g.save();g.translate(0,.41);g.scale(1,.22);
    ring(.16+.8*(1-burst),.04,burst,color);
    ring(.1+.65*(1-burst),.018,burst,'#fffbdd');
    g.restore();
  }
  if(attack&&!spell&&age>-86&&age<180){
    const sweep=clamp((age+86)/146);
    g.save();g.translate(Math.min(0,blade),0);if(hitIndex%2)g.scale(1,-1);
    for(let j=0;j<32;j++){
      const u=sweep-j*.019;
      if(u<=0)break;
      const point=v=>[-.63+.71*Math.sin(v*2.55),-.59+1.12*v];
      const pts=[point(u),point(u-.022)],a=(1-j/32)*(1-clamp((age-40)/140));
      line(pts,.076*a+.001,color,a*.55);line(pts,.021*a+.001,'#fffde9',a);
    }
    g.restore();
  }
  if(element==='storm'&&burst){
    const pts=Array.from({length:10},(_,i)=>[.18*Math.sin(i*16+hitIndex*5)*(1-i/9),-.82+i*.091]);
    line(pts,.055,color,burst*.65);line(pts,.014,'#fff',burst);
  }
  if(spell&&p<1){
    for(let i=0;i<18;i++){
      const angle=i*2.4+p*1.3;
      const r=(.22+.035*(i%7))*(1-p);
      flare(origin+r*Math.cos(angle),r*Math.sin(angle),.023,Math.sin(Math.PI*p));
    }
  }
  if(!burst)return;
  if(blocked&&attack)color='#83eaff';
  flare(0,0,heavy?.55:.35,burst**3);
  ring(.06+(1-burst)*(heavy?.68:.43),.018*burst,burst*.85);
  if(blocked&&attack)ring(.32,.03,burst,color,6);
  const particles=heavy?34:guard?12:19;
  for(let j=0;j<particles;j++){
    const angle=j*2.399+hitIndex*.47;
    const speed=(.22+.045*(j%9))*(heavy?1.36:1);
    const u=1-burst**2;
    const path=v=>[Math.cos(angle)*speed*v,Math.sin(angle)*speed*v+(guard?-.25:.15)*v*v];
    line([path(u),path(Math.max(0,u-.22*burst))],j%3?.009:.019,j%2?'#fffbe2':color,burst);
  }
}
play=(...args)=>animate('play',args);
end=(...args)=>animate('end',args);
ultimate=(...args)=>animate('ultimate',args);
})();
