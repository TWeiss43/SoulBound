// Music and combat effects share the browser's user-activated audio context.
const soundtrack = (() => {
  const titles = {
    start:'Echoes of Fate', map:'The Long Road', shop:'The Gilded Fox',
    rest:'Moonrise Lullaby', mirror:'Through Silver', caravan:'Autumn Caravan',
    fountain:'Petals on Water', shrine:'A Heart Offered', reward:'Spoils of Fate',
    evolve:'Two Horizons', dead:'Last Ember', victory:'Daybreak',
    convergence:'The Rift Opens', duo:'Bound in Battle',
    fight1:'Briar Run', fight2:'Above the Clouds', fight3:'Starfall',
    elite:'Iron Pursuit', hart:'A Forest Kneels',moth:'Wings of Sleep',scarab:'The Sapphire Vault',
    pyre:'Flight of Embers',depths:'Blackwater Hymn',regent:'The Empty Throne',
    grove:'Roots of Wrath', radiant:'Crown of Dawn',
    dragon:'Devourer of Stars',rook:'The Gilded Flock',current:'Beneath the Pale Tide'
  };
  function cue(state) {
    if(state.screen==='event')return ['mirror','caravan','fountain','shrine','shrine','caravan'][state.eventId||0];
    if(state.screen!=='battle')return state.screen;
    if(state.enemy.rival===0)return 'rook';
    if(state.enemy.rival===1)return 'current';
    if(state.enemy.pair)return 'duo';
    if(state.kind==='boss')return (state.enemy.theme||['grove','radiant','dragon'][state.act-1])+(state.enemy.phase===2?'2':'');
    return state.kind==='elite'?'elite':'fight'+state.act;
  }
  const volume=document.getElementById('sb-music');
  const label=document.getElementById('sb-track');
  let ctx,master,current,requested,controller,active=false;
  const cache=new Map();
  function adjust(){
    if(master)master.gain.setTargetAtTime(active&&!document.hidden?Number(volume.value)/100:0,ctx.currentTime,.04);
  }
  function fadeOut(voice){
    if(!voice)return;
    const now=ctx.currentTime;
    const gain=voice.level.gain;
    const level=gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(level,now);
    gain.linearRampToValueAtTime(0,now+.65);
    voice.source.stop(now+.68);
  }
  async function sync(){
    if(!active||document.hidden)return;
    const id=cue(s);
    if(!id||requested===id)return;
    requested=id;
    controller?.abort();
    const request=controller=new AbortController();
    const title=titles[id]||titles[id.slice(0,-1)]+' · Phase II';
    label.textContent='Loading music…';
    try{
      let buffer=cache.get(id);
      if(!buffer){
        const response=await fetch('./music/'+id+'.mp3',{signal:request.signal});
        if(!response.ok)throw Error('Music HTTP '+response.status);
        buffer=await ctx.decodeAudioData(await response.arrayBuffer());
      }
      if(request.signal.aborted)return;
      cache.delete(id);
      cache.set(id,buffer);
      if(cache.size>2)cache.delete(cache.keys().next().value);
      const source=ctx.createBufferSource(),level=ctx.createGain();
      source.buffer=buffer;
      source.loop=true;
      source.connect(level).connect(master);
      source.onended=()=>{source.disconnect();level.disconnect()};
      const now=ctx.currentTime;
      level.gain.setValueAtTime(0,now);
      level.gain.linearRampToValueAtTime(1,now+(current?.72:.22));
      source.start(now);
      fadeOut(current);
      current={source,level};
      label.textContent='♫ '+title;
      label.dataset.cue=id;
    }catch(err){
      if(request.signal.aborted)return;
      fadeOut(current);
      current=null;
      requested=null;
      label.textContent=location.protocol==='file:'?'Open the hosted game for music.':'Music unavailable · tap to retry';
      console.warn('Soundtrack',err);
    }
  }
  function enable(context){
    ctx=context;
    if(!master){
      master=ctx.createGain();
      master.gain.value=0;
      master.connect(ctx.destination);
    }
    active=true;
    adjust();
    update();
  }
  function disable(){
    active=false;
    controller?.abort();
    requested=null;
    if(current)current.source.stop();
    current=null;
    label.textContent='';
    delete label.dataset.cue;
    update();
    adjust();
  }
  function update(){
    const toggle=document.getElementById("title-audio");
    if(toggle)toggle.textContent=active?"♫ Mute audio":"♫ Enable audio";
    sync();
  }
  volume.addEventListener('input',adjust);
  label.addEventListener('click',sync);
  document.addEventListener('visibilitychange',()=>{adjust();sync()});
  new MutationObserver(update).observe(document.getElementById('app'),{childList:true});
  return {enable,disable,cue};
})();
