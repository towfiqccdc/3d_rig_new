const assert=require('node:assert/strict');
const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
setImmediate(()=>{
 const result=run(`(()=>{
   scene.updateMatrixWorld(true);
   WK.enter(); WK.build();
   const s=WK.S, x=siteLayout.eastTankX+siteLayout.mudOffsetX;
   const deck=6+tankShiftZ, foot=deck+7;
   Object.assign(s,{x,y:.2,z:foot,yaw:0,locked:true,grounded:true,vx:0,vy:0,vz:0});
   WK.keys.KeyW=true;
   const walk=(dir,target)=>{
     s.yaw=dir<0?0:Math.PI;
     for(let i=0;i<320 && dir*(target-s.z)>.03;i++)WK.step(.02);
     return [s.x,s.y,s.z];
   };
   const up=walk(-1,deck-.2), down=walk(1,foot);
   WK.keys.KeyW=false; WK.leave();
   MS.upd(1);
   const flames=MS.FL.children.filter(m=>m.geometry?.type==='ConeGeometry')
     .map(m=>m.getWorldPosition(new THREE.Vector3()).z);
   return {up,down,foot,deck,flames,flareZ,separator:reg.gasbuster[0].position.z};
 })()`);
 console.log(result);
 assert.ok(result.up[2]<result.deck && result.up[1]>2.55,'Cannot reach shaker deck');
 assert.ok(result.down[2]>result.foot-.1 && result.down[1]<.3,'Cannot return to ground');
 assert.ok(result.flames.length===4 && result.flames.every(z=>Math.abs(Math.abs(z-result.flareZ)-.3)<.001));
 assert.ok(Math.abs(result.separator-result.flareZ+1.5)<.001);
});
