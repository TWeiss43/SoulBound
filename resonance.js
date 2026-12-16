// One score per card, shared by the canvas, character motion and Web Audio.
const resonance=(()=>{
  const families=['time','blood','iron','mirror','bloom','gravity'];
  const palette=['#ffcb59','#ff365c','#ff9143','#66eaff','#88f899','#bb84ff'];
  const scores=new Map();
  for(const [key,[sheet,slot]] of illustrations){
    const owner=sheet>=8?(sheet-8)*2+Math.floor(slot/8):sheet===7?Math.floor(slot/3):sheet;
    const family=owner<6?owner:[2,3,5,0,1,4,5,1,4,0,3,2,0,2,3,4,5,1][slot];
    const index=sheet*20+slot;
    const [name,cost,type,hit,block]=C[key];
    const tier=['common','uncommon','rare','legendary','mythical'].indexOf(rarity(key));
    const form=type==='attack'||hit?'strike':block?'ward':/heal|regeneration/i.test(C[key][5])?'restore':'focus';
    const voice=2**(((index*7)%29-14)/36);
    scores.set(key,{name,family,element:families[family],color:palette[family],form,index,tier,
      count:3+slot%5,tilt:((index*13)%31-15)*.047,voice,reach:.9+(slot%4)*.057,cost});
  }
  function opponent(e,move){
    const family=e.rival!=null?[0,5,1,3][e.rival]:move==='bleed'?1:Math.max(0,E.findIndex(row=>row[0]===e.name))%6;
    const index=204+(e.rival!=null?E.length+e.rival:Math.max(0,E.findIndex(row=>row[0]===e.name)));
    return {index,family,voice:.72+(index%11)*.05,count:3+index%5,tier:s.kind==='boss'?3:s.kind==='elite'?2:1,form:move==='guard'?'ward':move==='buff'?'focus':'strike'};
  }
  const arc=Math.PI*2;
  function draw(g,q,p,age,origin,hit){
    const u=Math.min(1,Math.max(0,age/300)),growth=Math.min(1,p*1.65);
    const alpha=growth*(1-u);
    if(!alpha)return;
    const ward=q.form==='ward',strike=q.form==='strike',travel=Math.max(0,(p-.3)/.7);
    const r=(.27+.027*q.tier+.009*q.count)*growth;
    g.save();
    g.globalAlpha=alpha;g.lineCap='round';g.lineJoin='round';
    g.globalCompositeOperation='lighter';
    g.shadowColor=q.color;g.shadowBlur=5+q.tier;
    const stroke=(width,color=q.color)=>{g.lineWidth=width;g.strokeStyle=color;g.stroke()};
    const point=(x,y,w,h,angle,color)=>{
      g.beginPath();g.ellipse(x,y,w,h,angle,0,arc);g.fillStyle=color;g.fill();
    };
    const phase=q.tilt+hit*.7+q.index*.113;
    g.translate(strike?origin*(1-travel):ward?.23:0,strike?Math.sin(travel*Math.PI)*q.tilt*.38:0);
    g.rotate(strike?q.tilt*(hit%2?-1:1):q.tilt*.18);
    if(ward){
      g.scale(.53,1);
      for(let i=0;i<q.count;i++){
        const y=(i/(q.count-1)-.5)*r*2,w=r*(1.1-Math.abs(y));
        g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(0,y+.15*(1-p),w,y);stroke(.014);
      }
    }
    if(q.form==='restore'||q.form==='focus'){
      for(let i=0;i<q.count;i++){
        const a=arc*i/q.count+phase+p*2;
        point(r*Math.cos(a),.4-(p+u)*.58+.08*Math.sin(a),.014,.054,a*.3,q.color);
      }
    }
    for(let i=0;i<q.count;i++){
      const a=i*arc/q.count+phase+(p+u)*(1+q.index%3);
      const x=Math.cos(a),y=Math.sin(a),f=i/(q.count-1);
      g.save();
      switch(q.family){
        case 0: // Sweeping clock hands and delayed arcs.
          g.rotate(a);
          g.beginPath();g.arc(0,0,r*(.7+.45*f+u),0,.42+f*.57);stroke(.009+f*.012);
          point(r*(.7+.45*f+u),0,.018,.009,0,'white');
          if(i===0){g.beginPath();g.moveTo(0,.06);g.lineTo(0,-r);stroke(.012,'white')}
          break;
        case 1: // Woven silk and loose droplets.
          g.beginPath();g.moveTo(-r,(f-.5)*.55);
          g.bezierCurveTo(-.1,r*x,.14,-r*y,r,(.5-f)*.55);stroke(.009+.009*f);
          point(r*x*(1+u),r*y+u*u*.37,.012,.029,a,q.color);
          break;
        case 2: // Forged plates or a spreading ground fracture.
          if(ward){g.rotate(a);g.translate(0,-r);g.fillStyle='#ff913366';g.fillRect(-.08,-.08,.16,.14);g.strokeStyle=q.color;g.lineWidth=.012;g.strokeRect(-.08,-.08,.16,.14)}
          else{
            g.translate(0,.36);g.scale(1,.36);g.rotate(a);g.beginPath();g.moveTo(0,0);
            const w=r*(1+u*1.8);g.lineTo(.32*w,.02);g.lineTo(.53*w,-.06);g.lineTo(w,.05);stroke(.027);
            point(.7*w,-u*.52,.032,.052,a,'#ffce83');
          }
          break;
        case 3: // Rotating panes break away from the point of impact.
          g.translate(x*r*(1+u),y*r*(1+u));g.rotate(a+u*3);
          g.beginPath();g.moveTo(-.09,-.047);g.lineTo(.09,-.066);g.lineTo(.12,.021);g.lineTo(-.05,.056);g.closePath();
          g.fillStyle=i%2?'#89ffff66':'#966bff88';g.fill();stroke(.008,'#d6fbff');break;
        case 4: // Vines grow up from the floor and unfold leaves.
          g.translate((f-.5)*r*2,.41);g.beginPath();g.moveTo(0,0);
          const h=(.51+.24*Math.sin(i+phase))*growth;
          g.quadraticCurveTo(x*.28,-h*.55,y*.14,-h);stroke(.014);
          point(y*.14,-h,.025,.086,a,'#a8ef76');point(y*.14+.035,-h,.016,.045,a+1.5,'#fff5ac');break;
        case 5: // Orbiting debris accelerates toward the center.
          g.rotate(q.tilt+f*.95);
          const d=r*(1.5-u)*(1.25-.5*p);
          g.beginPath();g.ellipse(0,0,d,d*.35,0,a-.9,a);stroke(.011);
          point(x*d,y*d*.35,.03,.025,a,i%2?'#f0c8ff':'#987bff');break;
      }
      g.restore();
    }
    g.restore();
  }
  // A fixed noise buffer avoids consuming campaign randomness.
  let noise;
  function sound(ctx,q,level,hit,blocked,speed){
    if(!ctx||ctx.state!=='running'||level<=0||!q)return;
    const now=ctx.currentTime,rate=speed||1;
    const ward=q.form==='ward'||blocked;
    const base=[480,174,91,760,330,88][q.family]*q.voice*(1+hit*.12);
    const size=(.16+q.tier*.042+q.count*.01)/rate;
    function envelope(src,volume,duration,offset=0){
      const gain=ctx.createGain(),t=now+offset;
      gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume*level+.0001,t+.006);
      gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
      src.connect(gain);gain.connect(ctx.destination);
    }
    function sweep(a,b,volume,duration,offset=0,type='sine'){
      const o=ctx.createOscillator(),t=now+offset;
      o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+duration);
      envelope(o,volume,duration,offset);o.start(t);o.stop(t+duration+.01);
    }
    if(!noise){
      noise=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);
      const data=noise.getChannelData(0);
      for(let i=0,n=13;i<data.length;i++){n=(Math.imul(n,1664525)+1013904223)>>>0;data[i]=n/2147483648-1}
    }
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
    src.buffer=noise;filter.type='bandpass';filter.Q.value=ward?6:1.4;
    const band=[2800,3400,830,5200,1800,510][q.family]*q.voice;
    filter.frequency.setValueAtTime(band,now);filter.frequency.exponentialRampToValueAtTime(band*(ward?1.6:.2),now+size);
    src.connect(filter);envelope(filter,.19,size*.74);src.start(now);src.stop(now+size);
    if(blocked){sweep(460,365,.085,.14);sweep(1387,1340,.04,.22);return}
    const rise=q.form!=='strike';
    sweep(base*(rise?.68:1.8),base*(rise?1.5:.52),.092,size,0,q.family===2?'triangle':'sine');
    const ratio=[2,1.51,2.77,2.03,1.33,.5][q.family];
    for(let i=0;i<1+Math.min(3,q.tier);i++){
      const pitch=base*ratio*(1+i*.25);
      sweep(pitch,pitch*(rise?1.2:.91),.038,size*.86,(.012+i*.038)/rate);
    }
    if(ward)sweep(330,660,.05,size,.02);
    else if(q.form==='strike')sweep(145+q.index%45,46,.09,.12/rate);
  }
  return {scores,draw,sound,opponent};
})();
