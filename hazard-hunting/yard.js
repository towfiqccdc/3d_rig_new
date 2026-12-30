// Yard props use the equipment's local coordinates. Keep them detached outside a hunt.
window.huntYard=()=>{
 const T=THREE,out={},dark=0x252d34,steel=0x87919a,red=0xbd2c21,amber=0xffbc24;
 const group=(p,x=0,y=0,z=0)=>{
   const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;
 };
 const mesh=(g,geo,color,x,y,z)=>{
   const o=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.58}));
   o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;
 };
 const block=(g,x,y,z,w,h,d,c)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z);
 const cyl=(g,x,y,z,r,h,c)=>mesh(g,new T.CylinderGeometry(r,r,h,24),c,x,y,z);
 const wire=(g,a,b,r,c)=>{
   const v=new T.Vector3(...a),u=new T.Vector3(...b),delta=u.clone().sub(v);
   const o=cyl(g,...v.lerp(u,.5).toArray(),r,delta.length(),c);
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
 };
 const print=(g,x,y,z,w,h,txt)=>{
   const cv=document.createElement('canvas');cv.width=384;cv.height=128;
   const q=cv.getContext('2d');q.fillStyle='#fff7db';q.fillRect(0,0,384,128);
   q.fillStyle='#221f1d';q.font='bold 88px sans-serif';q.textAlign='center';q.fillText(txt,192,97,365);
   mesh(g,new T.PlaneGeometry(w,h),0xffffff,x,y,z).material.map=new T.CanvasTexture(cv);
 };
 function register(key,g,hide=[]) {
   const p=g.parent;g.updateWorldMatrix(true,true);
   const box=new T.Box3().setFromObject(g);p.remove(g);
   const saved=new Map();
   out[key]={box,set(active){
     if(active&&!g.parent){
       for(const o of typeof hide==='function'?hide():hide){saved.set(o,o.visible);o.visible=false}
       p.add(g);g.updateMatrixWorld(true);
     }else if(!active&&g.parent){
       p.remove(g);saved.forEach((v,o)=>o.visible=v);saved.clear();
     }
   }};
 }
 // Account for the yard slab and the containment floor under containers.
 function floorAt(x,z){
   const ray=new T.Raycaster(new T.Vector3(x,.32,z),new T.Vector3(0,-1,0),0,.4);
   const hits=[];
   for(const it of WK.gather(x,z,1))if(!it.nostand)it.m.raycast(ray,hits);
   return Math.max(0,...hits.map(hit=>hit.point.y));
 }
 const gate=reg.entrance[0];
 const wind=group(gate,-52.45,3.5,52.9);
 // Build the sock in rings, from the rigid mouth to a collapsed, torn hem.
 const fabric=(a,t)=>{
   const r=.15-.049*t+.016*t*Math.sin(7*a+3*t);
   return [.44*t-.12*t*t+r*t*Math.cos(a),-.49*t*t+r*(1-.79*t)*Math.cos(a),r*Math.sin(a)]
 };
 for(let band=0;band<3;band++){
   const pts=[],idx=[];
   for(let j=0;j<=48;j++){
     const a=j*Math.PI/24,end=.87+.14*Math.sin(5*a)+.08*Math.cos(13*a);
     for(let k=0;k<=4;k++){
       const t=[0,.26,.61,end];
       pts.push(...fabric(a,t[band]+(t[band+1]-t[band])*k/4));
       if(j&&k){
         const n=j*5+k;
         idx.push(n-6,n-1,n,n-6,n,n-5);
       }
     }
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();
   mesh(wind,geo,band===1?0xfff6e6:0xff6517,0,0,0).material.side=T.DoubleSide;
 }
 const hoop=mesh(wind,new T.TorusGeometry(.15,.009,8,32),steel,0,0,0);
 hoop.rotation.y=Math.PI/2;
 register('wind',wind,gate.children.filter(({position:p})=>p.x>-52.4&&p.x<-51.4&&p.y===3.5&&p.z===52.9));
 const bd=gate.children.find(o=>o.userData.sign?.title==='Emergency numbers');
 const contacts=group(gate,...bd.position.toArray());
 block(contacts,0,0,0,.018,1.24,1.64,0xcbc7b8);
 for(const s of [-1,1])for(const t of [-1,1])cyl(contacts,.018,.54*s,.74*t,.031,.03,dark).rotation.z=1.571;
 register('contacts',contacts,gate.children.filter(o=>o!==contacts&&o.position.distanceTo(bd.position)<.04));
 function crate(g,x,y,z){
   block(g,x,y+.4,z,1.24,.8,.88,0xb78853);
   for(const s of [-1,1]){
     for(const h of [.09,.71])block(g,x,y+h,z+s*.46,1.26,.11,.04,0xe0af79);
     block(g,x+s*.43,y+.4,z,.046,.808,.973,dark);
   }
 }
 const lawn=reg.muster[0].children.find(o=>o.geometry?.type==='PlaneGeometry'||o.geometry?.type==='PlaneBufferGeometry');
 const pile=group(lawn.parent,lawn.position.x,.24,lawn.position.z+1.25);
 crate(pile,-.65,0,0);crate(pile,.65,0,0);crate(pile,0,.8,0);register('muster',pile);
 const room=reg.fireroom[0],decor=room.children.find(o=>o.isGroup&&o.userData.nocol);
 const empty=group(room,2.25,.24,2.36);
 for(const x of [-.25,.25]){
   block(empty,x,.014,0,.41,.015,.39,0x741e18);
   block(empty,x,.46,.16,.2,.05,.09,dark);
 }
 register('fireMissing',empty,decor.children.filter(o=>Math.abs(o.position.x-2.25)<.29&&Math.abs(o.position.z-2.36)<.025));
 const tag=group(room,1.5,.24,2.36);tag.rotation.y=Math.PI;
 wire(tag,[0,.54,0],[.09,.44,.14],.006,dark);
 const paper=group(tag,.09,.44,.14);paper.rotation.z=.31;
 block(paper,0,-.088,0,.16,.176,.004,amber);print(paper,0,-.04,.003,.15,.05,'INSPECT');
 for(let i=0;i<6;i++)block(paper,-.066+i*.026,-.17,0,.025,.045+.07*Math.sin(i*3.8)**2,.003,amber).rotation.x=i*.11;
 for(let i=0;i<3;i++)block(paper,0,-.09-i*.03,.003,.13,.004,.002,dark);
 const replacement=group(tag,.09,.44,.14);
 block(replacement,0,-.113,0,.16,.226,.004,0xf4eab7);
 print(replacement,0,-.04,.003,.15,.05,'INSPECT');
 for(let j=0;j<5;j++)block(replacement,0,-.09-.026*j,.003,.13,.004,.002,dark);
 replacement.visible=false;
 register('tag',tag);
 out.tag.corrected=on=>{paper.visible=!on;replacement.visible=on};
 const cage=scene.getObjectByName('oxygen storage'),bottle=cage.children.filter(o=>o.name==='oxygen cylinder'&&o.position.x!==-.245).pop();
 const mixed=group(cage,...bottle.position.toArray()),fuel=scene.getObjectByName('acetylene cylinder').clone();
 fuel.position.set(0,0,0);mixed.add(fuel);register('mixed',mixed,[bottle]);
 const lead=group(reg.workshopb[0],0,.04,0);
 const path=[[.9,.96,.38],[1.24,.94,.38],[1.33,.82,.38],[1.38,.26,.38],[1.5,.036,.38],[1.8,.036,.19],[1.8,.036,-.19],[1.7,.036,-.5],[1.42,.036,-.56],[1.1,.036,-.34],[.7,.036,-.45]];
 const tube=(g,points,r,c)=>{
   const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
   return mesh(g,new T.TubeGeometry(curve,points.length*6,r,12,false),c,0,0,0);
 };
 const torn=group(lead),intact=group(lead);
 tube(lead,path.slice(0,6),.036,dark);
 tube(lead,path.slice(6),.036,dark);
 wire(intact,path[5],path[6],.036,dark);
 // Copper bundles remain seated inside both jacket ends.
 wire(torn,path[5],path[6],.019,0xb55b25);
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6,dx=.022*Math.cos(a),dy=.022*Math.sin(a);
   const strand=tube(torn,[[1.8+dx,.036+dy,.19],[1.8+dx,.036+dy,.12],
     [1.8+dx*(i%3?1.24:2.6),.043+dy+.035*(i%4===0),.04*Math.sin(3*a)],
     [1.8+dx,.036+dy,-.13],[1.8+dx,.036+dy,-.19]],.006,i%2?0xfa9a4e:0xd86a25);
   strand.material.metalness=.36;
 }
 for(const side of [-1,1]){
   wire(torn,[1.8,.036,.19*side],[1.8,.036,.132*side],.036,dark);
   tube(torn,[[1.8,.052,.16*side],[1.824,.069,.12*side],[1.847,.073,.085*side]],.012,dark);
 }
 intact.visible=false;
 block(lead,.64,.17,-.45,.48,.34,.44,0x215d88);block(lead,.89,.16,-.45,.025,.25,.36,dark);
 register('cable',lead);
 out.cable.corrected=on=>{torn.visible=!on;intact.visible=!!on};
 const stand=reg.wsgrinder[0],gr=group(stand,1.6,1.31,-1.93);
 block(gr,0,.064,0,.32,.128,.23,0x49683a);
 const axle=(x,r,w,c)=>{cyl(gr,x,.19,0,r,w,c).rotation.z=1.571};
 axle(0,.125,.32,0x45673a);axle(0,.024,.7,steel);axle(-.3,.165,.11,0x49683a);
 for(const s of [-1,1]){
   axle(s*.264,.14,.059,0xb7aea0);axle(s*.31,.044,.022,dark);
   block(gr,s*.26,.134,.177,.13,.017,.09,steel);
 }
 // The same wheel and tool rest stay in place in both review frames.
 const guard=group(gr,.264,.19,0);
 const shellGeo=new T.CylinderGeometry(.166,.166,.108,42,1,true,.82,4.94);
 const hood=mesh(guard,shellGeo,0x49683a,0,0,0);hood.rotation.z=Math.PI/2;hood.material.side=T.DoubleSide;
 for(const side of [-1,1]){
  const cheek=mesh(guard,new T.RingGeometry(.031,.166,42,1,.82,4.94),0x49683a,side*.054,0,0);
  cheek.rotation.y=-Math.PI/2;cheek.material.side=T.DoubleSide;
 }
 guard.visible=false;
 register('grinder',gr,()=>stand.children.filter(o=>o.isGroup||o.isScene));
 out.grinder.corrected=on=>guard.visible=on;
 const kit=reg.chemstore[0].children.find(o=>o.geometry?.parameters?.width===.8&&o.geometry.parameters.height===.55);
 const {x,z}=kit.position;
 const spill=group(kit.parent,x+.62,floorAt(x+.62,z+1.86)+.006,z+1.86);
 cyl(spill,0,.43,0,.29,.86,0x205b96);
 for(const h of [.04,.24,.65,.86])cyl(spill,0,h,0,.302,.028,0x234064);
 print(spill,0,.47,.294,.33,.12,'CHEMICAL');
 tube(spill,[[0,.18,.285],[.015,.148,.306],[.02,.008,.319]],.011,0xb6d929);
 const pool=new T.Shape();
 pool.moveTo(-.07,.27);
 pool.bezierCurveTo(-.18,.55,-.68,.42,-.49,.8);
 pool.bezierCurveTo(-.29,1.19,-.02,.83,.12,1.21);
 pool.bezierCurveTo(.24,1.67,.8,1.39,.62,1.06);
 pool.bezierCurveTo(.46,.79,.85,.62,.44,.58);
 pool.bezierCurveTo(.17,.55,.22,.2,-.07,.27);
 const wet=mesh(spill,new T.ShapeGeometry(pool),0xb2bd25,0,.001,0);
 wet.rotation.x=Math.PI/2;wet.material.side=T.DoubleSide;wet.material.roughness=.08;
 wet.castShadow=false;
 register('chemical',spill);
 const cans=group(kit.parent,x-1.24,floorAt(x-1.24,z+.35),z+.35);
 for(const s of [-.25,.25]){
   block(cans,s,.25,0,.42,.5,.32,0xefede2);
   cyl(cans,s+.11,.53,0,.055,.066,red);
   for(const a of [-.17,-.036])block(cans,s+a,.54,0,.035,.08,.056,dark);
   block(cans,s-.103,.58,0,.17,.04,.056,dark);
   const label=group(cans,s,.27,.163);
   block(label,0,0,0,.32,.24,.005,red);print(label,0,0,.004,.31,.11,'SOLVENT');
   if(s>0){label.visible=false;label.name='Restored label'}
 }
 register('label',cans);
 out.label.corrected=on=>cans.getObjectByName('Restored label').visible=on;
 const [ox,oz]=siteLayout.oilYard,drum=group(scene,ox-6.5,Math.max(.09,floorAt(ox-6.5,oz+4.4)),oz+4.4);
 const shell=mesh(drum,new T.CylinderGeometry(.33,.33,.89,32,1,true),0xad371e,0,.445,0);
 shell.material.side=T.DoubleSide;
 for(const h of [.03,.22,.69])cyl(drum,0,h,0,.342,.025,steel);
 const rim=mesh(drum,new T.TorusGeometry(.33,.014,8,32),steel,0,.89,0);rim.rotation.x=1.571;
 const liquid=cyl(drum,0,.78,0,.327,.01,0x976322);liquid.material.roughness=.08;
 print(drum,0,.46,.334,.38,.14,'DIESEL');register('openFuel',drum);
 const power=reg.powerhouse[0],access=group(power,2.4,0,5.68);
 const ground=access.getWorldPosition(new T.Vector3());access.position.y=floorAt(ground.x,ground.z);
 crate(access,0,0,0);crate(access,0,.8,0);register('genAccess',access);
 const panel=group(power,5,1.6,4.33);
 block(panel,0,0,0,.86,1.2,.22,steel);block(panel,0,0,.112,.78,1.1,.018,dark);
 for(let i=-2;i<=2;i++){
   const a=i*.137;
   for(const s of [-1,1]){
     block(panel,a,s*.24,.164,.115,.21,.09,0xdfdfd6);block(panel,a,s*.24,.223,.071,.074,.033,dark);
     wire(panel,[a,s*.32,.16],[a,s*.5,.14],.019,[red,amber,0x245aaf][(i+2)%3]);
   }
 }
 const door=group(panel,-.43,0,.14);door.rotation.y=-1.92;
 block(door,.43,0,0,.86,1.2,.04,0x9ba9b4);block(door,.76,0,.046,.045,.21,.06,dark);
 print(door,.43,.24,.022,.46,.16,'415 V');
 const inside=panel.children.slice(2,-1);
 register('panel',panel);
 out.panel.corrected=on=>{
   door.rotation.y=on?0:-1.92;
   inside.forEach(o=>o.visible=!on);
 };
 return out;
};
