// Run with node tests/floor-tools.cjs. Uses the actual packed assets and movement code.
const assert=require('node:assert/strict');
const {run}=require('../tools/headless.cjs')(undefined,'?bop=parts');
setImmediate(()=>{
 const stats=run(`(()=>{
  scene.updateMatrixWorld(true);
  let slipVertices=0;
  reg.slips[0].traverse(o=>{if(o.isMesh)slipVertices=Math.max(slipVertices,o.geometry.attributes.position.count)});
  const ids=['tongs','rotary','tugger','slips','standpipe','mudtree'];
  const inspected=ids.map(id=>{
    sel(id,true);
    const b=new THREE.Box3();
    reg[id].forEach(g=>b.expandByObject(g));
    return [id,sid===id&&info.innerHTML.includes(checks[id])&&[...b.min.toArray(),...b.max.toArray()].every(Number.isFinite)]
  });
  sel(null);
  const tree=reg.mudtree[0],bounds=new THREE.Box3().setFromObject(tree);
  const gates=tree.children.filter(o=>o.userData.mudValve);
  if(gates.length!==7||bounds.max.x>=7.7||bounds.max.z-bounds.min.z<4.4)throw Error('Manifold layout');
  const inlet=tree.localToWorld(new THREE.Vector3(mudTreeLayout.spacing,0,0));
  const feed=MR.localToWorld(new THREE.Vector3(...mudFeedInlet));
  if(Math.hypot(inlet.x-feed.x,inlet.z-feed.z)>.001||Math.abs(inlet.z+.9)<.4)throw Error('Pump alignment');
  const face=new THREE.Vector3(0,0,1).transformDirection(tree.matrixWorld);
  if(face.x<.999)throw Error('Manifold controls facing away from aisle');
  const lengths=[];
  $('bM').onclick();
  for(const height of [12,12.5,13,13.5,14,15,16,20,24,28]){
    BG.position.y=height;
    followRotaryHose(height);MS.upd(height);
    const p=hose.geometry.attributes.position.array;
    if(!p.every(Number.isFinite)||!MS.FL.visible||MS.FL.children.some(o=>!o.position.toArray().every(Number.isFinite)))throw Error('Bad flow path');
    if(hoseCurve.getPoint(1).distanceTo(new THREE.Vector3(1.12,FH+height-4,0))>.001)throw Error('Disconnected hose');
    lengths.push(hoseCurve.getLength());
  }
  $('bM').onclick();
  BG.position.y=20;followRotaryHose(20);
  const heads=[],leads=[];
  for(const g of reg.tongs)g.traverse(o=>{
   if(['Make-up cathead','Break-out cathead'].includes(o.name))heads.push(o.getWorldPosition(new THREE.Vector3()));
   if(['Tong pull line','Backup restraint'].includes(o.name))leads.push(o);
  });
  const dw=new THREE.Box3().setFromObject(reg.drawworks[0]);
  if(heads.length!==2||!heads.some(p=>p.x<dw.min.x)||!heads.some(p=>p.x>dw.max.x)||
     heads.some(p=>Math.abs(p.z-siteLayout.drawworks[1])>.01)||leads.length!==4)throw Error('Tong layout');
  for(const g of reg.tongs){
   const lever=g.getObjectByName('Parked tong'),jaw=g.getObjectByName('Open tong jaw');
   if(!lever||!jaw||Math.abs(jaw.rotation.y)<1||!g.getObjectByName('Corner hook-back'))throw Error('Unsecured tong');
   for(const [name,n] of [['Jaw dies',5],['Die retainers',10],['Green handholds',2],['Diamond teeth',5]]){
    let count=0;lever.traverse(o=>{if(o.name===name)count++});
    if(count!==n)throw Error('Wrong count for '+name);
   }
   if(new THREE.Box3().setFromObject(lever).distanceToPoint(new THREE.Vector3(0,FH+1.12,0))<1.45)throw Error('Tong in rotary area');
  }
  for(const o of leads){
   const path=o.geometry.parameters.path;
   if(path.getPoint(.5).y>Math.min(path.getPoint(0).y,path.getPoint(1).y)-.25)throw Error('Taut line during drilling');
   const points=path.getPoints(16).map(p=>o.localToWorld(p));
   for(let i=1;i<points.length;i++){
    const a=points[i-1],d=points[i].clone().sub(a);
    const ray=new THREE.Raycaster(a,d.clone().normalize(),0,d.length());
    for(const hit of ray.intersectObjects(scene.children,true)){
     let owner=hit.object;
     while(owner.parent&&!owner.userData.id)owner=owner.parent;
     if(owner.userData.id!=='tongs')throw Error(o.name+' crosses '+owner.userData.id+' at '+hit.point.toArray());
    }
   }
  }
  const tug=reg.tugger[0],handle=new THREE.Vector3();
  tug.getObjectByName('Standing throttle').getWorldPosition(handle);
  const stand=[handle.x,handle.z+.52];
  if(handle.y-FH<1.1||handle.y-FH>1.5||stand[1]>=6.6)throw Error('Standing handle clearance');
  if(tug.position.x<5.5||tug.position.z<4.8)throw Error('Winch location');
  WK.enter();WK.build();
  const s=WK.S;
  Object.assign(s,{x:-8.2,y:FH,z:-5.7,locked:true,grounded:true,vx:0,vy:0,vz:0});
  WK.keys.KeyW=true;
  const corners=[];
  for(const [x,z] of [[8.3,-5.7],[8.3,7.25],[-8.2,7.25],[-8.2,-5.7]]){
    for(let i=0;i<650&&Math.hypot(s.x-x,s.z-z)>.06;i++){
      s.yaw=Math.atan2(s.x-x,s.z-z);WK.step(1/50)
    }
    corners.push([s.x,s.y,s.z]);
    if(Math.hypot(s.x-x,s.z-z)>.09||Math.abs(s.y-FH)>.15)break;
  }
  Object.assign(s,{x:stand[0],y:FH,z:7.25,vx:0,vy:0,vz:0,yaw:0});
  for(let i=0;i<160&&s.z>stand[1]+.04;i++)WK.step(1/50);
  if(Math.abs(s.z-stand[1])>.09||Math.abs(s.y-FH)>.09)throw Error('Operator position inaccessible');
  Object.assign(s,{x:8.3,y:FH,z:-.55,vx:0,vy:0,vz:0,yaw:Math.PI/2});
  for(let i=0;i<120&&s.x>6.68;i++)WK.step(1/50);
  if(s.x>6.75||Math.abs(s.y-FH)>.09)throw Error('No standing access to crossover');
  WK.keys.KeyW=false;WK.leave();
  return {slipVertices,inspected,lengths,corners,flowHidden:!MS.FL.visible};
 })()`,'floor tools');
 console.log(stats);
 assert.ok(stats.slipVertices>50000);
 assert.ok(stats.inspected.every(q=>q[1])&&stats.flowHidden);
 assert.ok(stats.lengths.every(x=>Math.abs(x-24)<.16));
 assert.equal(stats.corners.length,4);
 assert.ok(Math.hypot(stats.corners[3][0]+8.2,stats.corners[3][2]+5.7)<.09);
});
