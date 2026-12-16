const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
 const p=await b.newPage({viewport:{width:390,height:844}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.argv[2]);
 const results=await p.evaluate(async()=>{
   const sheet=new Image();sheet.src='wilds.webp';await sheet.decode();
   const seen=[];
   for(let act=1;act<=3;act++){
     start(1);s.act=act;
     const names=new Set();
     for(let i=0;i<100&&names.size<6;i++){
       const old=s.enemy?.name;
       beginBattle('fight');
       if(s.enemy.name===old)throw Error('Immediate repeat');
       names.add(s.enemy.name);
       if(wilds.some(row=>row[0]===s.enemy.name)&&!document.querySelector('.wild'))throw Error('Missing art');
     }
     seen.push(names.size);
   }
   start(1);s.relic=artifacts.slice();beginBattle('fight');inspectArtifacts();
   const sets=document.querySelectorAll('dialog section').length;
   const entries=artifacts.every(k=>document.querySelector('dialog').textContent.includes(k));
   document.querySelector('dialog').close();
   const charged=s.charge;
   s.charge=8;render();previewUltimate();
   if(!document.getElementById('ult-confirm').disabled)throw Error('8 charges allowed a cast');
   const d=document.getElementById('ultimate-preview');d.close();d.remove();
   s.charge=10;save();resume();
   previewUltimate();
   return [seen,sets,entries,charged,s.charge,!document.getElementById('ult-confirm').disabled];
 });
 assert.deepEqual(results,[[6,6,6],9,true,9,9,true]);
 for(let i=0;i<9;i++){
   await p.evaluate(i=>{
     document.querySelector('dialog[open]')?.close();
     start(0);s.act=1+Math.floor(i/3);beginBattle('fight');
     s.enemy.name=wilds[i][0];s.enemy.pattern=[['attack',6]];render();
   },i);
   await p.locator('.wild-'+i).waitFor();
   await p.evaluate(()=>end());
   await p.waitForFunction(()=>s.turn===1&&!document.querySelector('canvas.action'));
 }
 assert.deepEqual(errors,[]);
 console.log('18 regular opponents, nine attack animations, 36 artifact entries and old-save charge cap passed.');
 }finally{await b.close()}
})();
