// Walk-in fire room, front facing the rig (-Z).
;(()=>{
 const [cx,cz]=siteLayout.fireRoom,g=G('fireroom',cx,0,cz);
 // Collision checks nocol on ancestors, so keep the visual shell under this group.
 const decor=new THREE.Group();
 decor.userData.nocol=true;
 g.add(decor);
 const L=13.4,D=5.4,T=.12,FL=.24,H=2.9,CE=FL+H,front=-D/2;
 const door=-1.5,width=1.6,height=2.2,left=door-width/2,right=door+width/2;
 const paint=color=>new THREE.MeshStandardMaterial({color,roughness:.68,metalness:.15});
 const red=paint(0xc82025),trim=paint(0xf4f4f1),lining=paint(0xf3f1ea);
 const steel=paint(0x808994),dark=paint(rigColors.charcoal);
 function box(w,h,d,m,x,y,z,solid=false){
  const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
  o.position.set(x,y,z);
  o.castShadow=o.receiveShadow=true;
  (solid?g:decor).add(o);
  return o;
 }
 box(L,.08,D,steel,0,FL-.04,0,true);
 box(L+.12,.12,D+.12,[red,red,red,lining,red,red],0,CE+.06,0,true);

 // Solid wall sections give the opening its own jambs and lintel. Batch the
 // trapezoidal ribs into a single decorative mesh with the camp's fold pitch.
 const ribs=[],pitch=9.5/32;
 function wall(alongX,side,a,b,bottom=FL){
  const edge=side*(alongX?D:L)/2,mid=(a+b)/2,h=CE-bottom;
  const mats=[red,red,red,red,red,red];
  mats[(alongX?4:0)+(side>0?1:0)]=lining;
  const center=edge-side*T/2;
  box(alongX?b-a:T,h,alongX?T:b-a,mats,alongX?mid:center,bottom+h/2,alongX?center:mid,true);
  const point=(u,y,d)=>alongX?[u,y,edge+side*d]:[edge+side*d,y,u];
  const origin=alongX?-L/2:front+T;
  for(let i=Math.floor((a-origin)/pitch);origin+i*pitch<b;i++){
   const start=origin+i*pitch;
   const profile=[[.2,0],[.35,.04],[.65,.04],[.8,0]];
   for(let k=1;k<profile.length;k++){
    const [p,d]=profile[k-1],[q,e]=profile[k];
    const u=start+p*pitch,v=start+q*pitch,lo=Math.max(a,u),hi=Math.min(b,v);
    if(hi-lo<1e-6)continue;
    const depth=x=>d+(e-d)*(x-u)/(v-u);
    const [l,r]=(alongX?side:-side)>0?[lo,hi]:[hi,lo];
    const A=point(l,bottom,depth(l)),B=point(r,bottom,depth(r));
    const C=point(r,CE,depth(r)),E=point(l,CE,depth(l));
    ribs.push(...A,...B,...C,...A,...C,...E);
   }
  }
 }
 wall(true,-1,-L/2,left);
 wall(true,-1,left,right,FL+height);
 wall(true,-1,right,L/2);
 wall(true,1,-L/2,L/2);
 for(const s of [-1,1]){
  wall(false,s,front+T,D/2-T);
  for(const t of [-1,1])box(.18,H,.18,trim,s*(L/2-.03),FL+H/2,t*(D/2-.03));
  box(L+.18,.12,.04,trim,0,CE+.025,s*(D/2+.07));
  box(.04,.12,D+.1,trim,s*(L/2+.07),CE+.025,0);
 }
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(ribs,3));
 geo.computeVertexNormals();
 const folds=new THREE.Mesh(geo,red);
 folds.castShadow=folds.receiveShadow=true;
 decor.add(folds);

 for(const s of [-1,1])box(.1,height,.22,trim,door+s*(width/2+.05),FL+height/2,front+.02);
 box(width+.2,.09,.22,trim,door,FL+height+.045,front+.02);
 box(width,.04,.24,steel,door,FL-.02,front-.12);

 // Keep the inventory face entirely blank for future content.
 const boardX=door+2,boardY=FL+1.38;
 box(1.76,1.26,.06,dark,boardX,boardY,front-.07);
 box(1.68,1.18,.018,new THREE.MeshBasicMaterial({color:0xffffff}),boardX,boardY,front-.102);

 const canvas=document.createElement('canvas');
 canvas.width=1024;canvas.height=128;
 const q=canvas.getContext('2d');
 q.fillStyle='#94151a';q.fillRect(0,0,1024,128);
 q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';
 q.font='bold 90px Arial,sans-serif';
 q.fillText('Fire Fighting Room',512,66,980);
 const tex=new THREE.CanvasTexture(canvas);
 tex.anisotropy=8;
 box(3.92,.54,.06,trim,door,FL+2.58,front-.07);
 const plate=new THREE.Mesh(new THREE.PlaneGeometry(3.84,.48),new THREE.MeshBasicMaterial({map:tex}));
 plate.rotation.y=Math.PI;
 plate.position.set(door,FL+2.58,front-.103);
 decor.add(plate);
 // ---- contents: 2 fire axes, 8 fire buckets, 6 shovels, 2 fire hooks, 3 x 35 kg and 10 x 8 kg dry powder, 2 x 5 kg CO2 ----
 {
  const inner=D/2-T,wz=inner-.04,Y=FL;   // back wall inner face at z=+inner
  const wood=paint(0x8a5a2b),pole=paint(0xc9a227),bucketRed=paint(0xd11f26),white=paint(0xf4f4f1);
  const add=(geo,m,x,y,z,p=decor,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const cyl=(r,h,seg=10)=>new THREE.CylinderGeometry(r,r,h,seg),bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  // tool wall (x -6.3 .. -3.3): backing board, shovel bar, two hook poles on brackets
  add(bx(3.0,1.6,.04),dark,-4.8,Y+1.35,wz+.02);
  add(bx(2.8,.05,.06),steel,-4.8,Y+1.95,wz-.02);                           // shovel bar
  const shG=[cyl(.016,1.0),bx(.19,.28,.012),bx(.12,.03,.03)];
  for(let i=0;i<6;i++){const x=-6.0+i*.3,gr=new THREE.Group();gr.position.set(x,Y+1.93,wz-.05);decor.add(gr);
   add(shG[0],wood,0,-.5,0,gr);add(shG[1],steel,0,-1.14,0,gr);add(shG[2],dark,0,.0,0,gr);add(bx(.025,.07,.025),steel,0,-.98,0,gr)}
  const axG=[cyl(.016,.8),bx(.17,.1,.025)];                                     // axes hang head up from a bar
  add(bx(.9,.05,.06),steel,-3.7,Y+1.5,wz-.02);
  [-3.95,-3.45].forEach(x=>{const gr=new THREE.Group();gr.position.set(x,Y+1.5,wz-.06);decor.add(gr);
   add(axG[0],wood,0,-.42,0,gr);add(axG[1],steel,.04,-.03,0,gr);add(bx(.05,.14,.03),dark,-.045,-.03,0,gr)});
  [Y+2.28,Y+2.5].forEach(y=>{[-6.05,-3.55].forEach(x=>add(bx(.05,.1,.12),steel,x,y,wz-.06));
   const gr=new THREE.Group();gr.position.set(-4.8,y+.07,wz-.1);decor.add(gr);
   add(cyl(.02,2.6),pole,0,0,0,gr,0,Math.PI/2);                                 // pole
   const hk=add(new THREE.TorusGeometry(.09,.012,6,12,Math.PI*1.4),dark,1.34,-.07,0,gr);hk.rotation.z=-.3;
   add(new THREE.ConeGeometry(.018,.14,6),dark,1.31,.08,0,gr,0,-Math.PI/2)});   // iron hook and spike at one end
  // fire buckets: red, "FIRE" band, hung on a rail (x -2.2 .. 0.6)
  const bk=document.createElement('canvas');bk.width=128;bk.height=64;{const q=bk.getContext('2d');q.fillStyle='#f4f4f1';q.fillRect(0,0,128,64);q.fillStyle='#c4161c';q.font='bold 46px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('FIRE',64,34)}
  const bt=new THREE.CanvasTexture(bk),bandM=new THREE.MeshStandardMaterial({map:bt,roughness:.6,metalness:0});
  const bkG=new THREE.CylinderGeometry(.16,.12,.28,16),hdG=new THREE.TorusGeometry(.14,.007,5,16,Math.PI),bandG=new THREE.PlaneGeometry(.16,.08);
  add(bx(3.2,.05,.06),steel,-.8,Y+1.4,wz-.02);add(bx(3.2,.06,.02),dark,-.8,Y+1.0,wz+.0);
  for(let i=0;i<8;i++){const x=-2.2+i*.4,gr=new THREE.Group();gr.position.set(x,Y+1.18,wz-.2);decor.add(gr);
   add(bkG,bucketRed,0,0,0,gr);add(hdG,steel,0,.14,0,gr);add(bandG,bandM,0,.01,-.155,gr).rotation.y=Math.PI;add(new THREE.CylinderGeometry(.165,.165,.012,16),steel,0,.14,0,gr);
   add(bx(.03,.12,.12),steel,0,.27,.08,gr);add(bx(.03,.03,.2),steel,0,.33,.06,gr)}
  // dry powder and CO2 extinguishers (GLB models): 10 x 8 kg along the back wall on a floor rail, 3 x 35 kg wheeled units, 2 x 5 kg CO2
  add(bx(5.2,.04,.05),steel,3.8,Y+.45,wz,decor);add(bx(5.2,.04,.05),steel,3.8,Y+.1,wz);
  [1.3,3.8,6.3].forEach(x=>add(bx(.05,.4,.05),steel,x,Y+.28,wz));
  for(let i=0;i<10;i++)fireExt('dcp',decor,1.5+i*.5,Y,inner-.22,Math.PI);
  [-1.7,-.65,.4].forEach(z=>fireExt('w35',decor,-6.1,Y,z,Math.PI/2));
  [-.7,-.25].forEach(z=>fireExt('co2',decor,6.3,Y,z,-Math.PI/2));
 }
})();
