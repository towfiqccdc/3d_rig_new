const assert=require('node:assert/strict');
const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
setImmediate(()=>{
 const report=run(`(()=>{
   scene.updateMatrixWorld(true);
   const count=(id,name)=>{
     let total=0;
     for(const g of reg[id])g.traverse(o=>{if(o.name===name)total++});
     return total;
   };
   const ids=['tank1','tank2','tank3','tank4','tank5'];
   const agitators=ids.map(id=>count(id,'Agitator rotor'));
   const sensors=ids.map(id=>count(id,'Level sensor'));
   for(const id of [...ids,'pvt','degasser','centrifuge','hopper','mudeye']){
     sel(id,true);
     if(!hl.visible||!Number.isFinite(di2))throw Error(id);
   }
   const rotor=reg.tank3[0].getObjectByName('Agitator rotor');
   const nozzle=reg.tank4[0].getObjectByName('Mud gun swivel');
   const fill=reg.tank3[0].getObjectByName('Mud volume');
   MS.drive(0);
   const start=[rotor.rotation.y,nozzle.rotation.y];
   bC.onclick(); MS.drive(1);
   const cutaway=MS.shM.transparent && (!fill.visible || fill.material.transparent);
   const moving=rotor.rotation.y!==start[0] && nozzle.rotation.y!==start[1];
   bC.onclick();
   return {agitators,sensors,cutaway,moving,restored:!MS.shM.transparent&&fill.visible,
    shakers:baskets.length, guns:ids.map(id=>count(id,'Mud gun swivel')),
    drains:ids.map(id=>count(id,'Bottom drain'))};
 })()`);
 console.log(report);
 assert.equal(report.shakers,2);
 assert.equal(report.agitators.join(), '2,3,2,2,2');
 assert.equal(report.sensors.join(), '3,3,1,1,2');
 assert.equal(report.guns.join(), '0,0,2,2,2');
 assert.ok(report.drains.every(n=>n>0));
 assert.ok(report.cutaway&&report.moving&&report.restored);
});
