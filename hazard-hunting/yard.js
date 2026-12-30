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
 const sleeve=mesh(wind,new T.CylinderGeometry(.17,.14,.38,16,1,true),0xfff6e6,.155,-.105,0);
 sleeve.material.side=T.DoubleSide;sleeve.rotation.z=Math.PI/2-.6;
 for(let i=0;i<7;i++){
   const a=i*.9,o=block(wind,.34+.07*Math.cos(a),-.37+.11*Math.cos(a),.14*Math.sin(a),.014,.22+.09*Math.sin(i*2),.074,0xff6517);
   o.rotation.z=.27+i*.035;o.rotation.y=-a;
 }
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
 register('tag',tag);
 const cage=scene.getObjectByName('oxygen storage'),bottle=cage.children.filter(o=>o.name==='oxygen cylinder'&&o.position.x!==-.245).pop();
 const mixed=group(cage,...bottle.position.toArray()),fuel=scene.getObjectByName('acetylene cylinder').clone();
 fuel.position.set(0,0,0);mixed.add(fuel);register('mixed',mixed,[bottle]);
 const lead=group(reg.workshopb[0],0,.04,0);
 const path=[[.9,.96,.38],[1.24,.94,.38],[1.33,.82,.38],[1.38,.26,.38],[1.5,.036,.38],[1.8,.036,.19],[1.8,.036,-.19],[1.7,.036,-.5],[1.42,.036,-.56],[1.1,.036,-.34],[.7,.036,-.45]];
 path.slice(1).forEach((b,i)=>{if(i!==5)wire(lead,path[i],b,.036,dark)});
 for(let i=-3;i<=3;i++){
   const mid=[1.8+.019*i,.055+.028*Math.cos(i),0];
   for(const n of [5,6])wire(lead,path[n],mid,.009,0xf58b38);
 }
 block(lead,.64,.17,-.45,.48,.34,.44,0x215d88);block(lead,.89,.16,-.45,.025,.25,.36,dark);
 register('cable',lead);
 const stand=reg.wsgrinder[0],gr=group(stand,1.6,1.31,-1.93);
 block(gr,0,.064,0,.32,.128,.23,0x49683a);
 const axle=(x,r,w,c)=>{cyl(gr,x,.19,0,r,w,c).rotation.z=1.571};
 axle(0,.125,.32,0x45673a);axle(0,.024,.7,steel);axle(-.3,.165,.11,0x49683a);
 for(const s of [-1,1]){
   axle(s*.264,.14,.059,0xb7aea0);axle(s*.31,.044,.022,dark);
   block(gr,s*.26,.134,.177,.13,.017,.09,steel);
 }
 register('grinder',gr,()=>stand.children.filter(o=>o.isGroup||o.isScene));
 const kit=reg.chemstore[0].children.find(o=>o.geometry?.parameters?.width===.8&&o.geometry.parameters.height===.55);
 const {x,z}=kit.position;
 const spill=group(kit.parent,x+.62,floorAt(x+.62,z+1.86)+.006,z+1.86);
 cyl(spill,0,.43,0,.29,.86,0x205b96);
 for(const h of [.04,.24,.65,.86])cyl(spill,0,h,0,.302,.028,0x234064);
 print(spill,0,.47,.294,.33,.12,'CHEMICAL');
 wire(spill,[0,.18,.285],[.02,.006,.4],.019,0xb6d929);
 for(const [a,b,r] of [[0,.64,.41],[.34,.8,.32],[.4,1.2,.28],[-.27,.87,.22],[.67,1.55,.081],[-.55,.59,.069]]){
   const wet=cyl(spill,a,.004+r*.01,b,r,.008,0xb2bd25);wet.material.roughness=.06;
 }
 register('chemical',spill);
 const cans=group(kit.parent,x-1.24,floorAt(x-1.24,z+.35),z+.35);
 for(const s of [-.25,.25]){
   block(cans,s,.25,0,.42,.5,.32,0xefede2);
   cyl(cans,s+.11,.53,0,.055,.066,red);
   for(const a of [-.17,-.036])block(cans,s+a,.54,0,.035,.08,.056,dark);
   block(cans,s-.103,.58,0,.17,.04,.056,dark);
   if(s<0){block(cans,s,.27,.163,.32,.24,.005,red);print(cans,s,.27,.167,.31,.11,'SOLVENT')}
 }
 register('label',cans);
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
 const door=group(panel,-.43,0,.12);door.rotation.y=-1.92;
 block(door,.43,0,0,.86,1.2,.04,0x9ba9b4);block(door,.76,0,.046,.045,.21,.06,dark);
 print(door,.43,.24,.022,.46,.16,'415 V');
 register('panel',panel);
 return out;
};
