const assert=require('node:assert/strict');
const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
setImmediate(()=>{
 const r=run(`(()=>{
   const count=(id,name)=>{
     let n=0;
     for(const g of reg[id])g.traverse(o=>{if(o.name===name)n++});
     sel(id,true);
     if(!hl.visible||!Number.isFinite(di2))throw Error('Selection failed for '+id);
     return n
   };
   const sand=count('desander','Desander cone'), silt=count('desilter','Desilter cone');
   const screen=reg.desilter[0].getObjectByName('Desilter vibrating basket');
   MS.drive(0);const start=screen.position.clone();
   MS.drive(.11);const motion=start.distanceTo(screen.position);
   for(const t of [0,1,3,90]) {
     MS.upd(t);
     if(MS.FL.children.some(o=>!o.position.toArray().every(Number.isFinite)))throw Error('Flow marker error')
   }
   return {sand,silt,motion,shakers:baskets.length}
 })()`);
 console.log(r);
 assert.equal(r.sand,3);assert.equal(r.silt,8);assert.ok(r.motion>.001&&r.motion<.025);assert.equal(r.shakers,2);
});
